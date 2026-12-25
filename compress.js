const sharp = require("sharp");
const fs = require("fs/promises");
const path = require("path");
const crypto = require("crypto");

const SRC = path.join(__dirname, "photos");
const THUMB = path.join(SRC, "thumb");
const BACKUP = path.join(__dirname, "..", "photos_original_backup");
const MANIFEST = path.join(SRC, ".compress-manifest.json");

const CONFIG = {
  fullWidth: 2000,
  fullQuality: 82,
  thumbWidth: 900,
  thumbQuality: 78
};

const CONFIG_ID = JSON.stringify(CONFIG);

const PARAM_VERSION = crypto
  .createHash("sha256")
  .update(CONFIG_ID)
  .digest("hex")
  .slice(0, 16);

// 同时处理的图片张数，防止内存峰值过高
const CONCURRENCY = 4;

async function ensureDirs() {
  await fs.mkdir(THUMB, { recursive: true });
  await fs.mkdir(BACKUP, { recursive: true });
}

function hash(buffer) {
  return crypto.createHash("sha256").update(buffer).digest("hex");
}

function saveFile(file, buffer) {
  return fs.writeFile(file, buffer);
}

async function readIfExists(file) {
  try {
    return await fs.readFile(file);
  } catch {
    return null;
  }
}

async function makeFull(input) {
  return sharp(input)
    .rotate()
    .resize({
      width: CONFIG.fullWidth,
      height: CONFIG.fullWidth,
      fit: "inside",
      withoutEnlargement: true
    })
    .jpeg({
      quality: CONFIG.fullQuality,
      progressive: true,
      mozjpeg: true
    })
    .toBuffer();
}

async function makeThumb(input) {
  return sharp(input)
    .rotate()
    .resize({
      width: CONFIG.thumbWidth,
      height: CONFIG.thumbWidth,
      fit: "inside",
      withoutEnlargement: true
    })
    .jpeg({
      quality: CONFIG.thumbQuality,
      progressive: true,
      mozjpeg: true
    })
    .toBuffer();
}

// 限制并发数的 map
async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;

  async function worker() {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index]);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, worker)
  );

  return results;
}

async function processOne(f, oldRecord, sameConfig) {
  const currentFile = path.join(SRC, f);
  const thumbFile = path.join(THUMB, f);

  const current = await fs.readFile(currentFile);
  const currentHash = hash(current);

  const backupName = oldRecord?.backupFile
    ? path.basename(oldRecord.backupFile)
    : f;

  const backupFile = path.join(BACKUP, backupName);

  let input;
  let rebuildFull = false;
  let isReplacement = false;

  // 情况一：网站大图与上次处理结果一致
  if (oldRecord && currentHash === oldRecord.outputHash) {
    // 优先使用之前保存的处理源文件
    const backup = await readIfExists(backupFile);

    // 确认备份内容确实与 manifest 记录一致
    if (backup && hash(backup) === oldRecord.sourceHash) {
      input = backup;
    }

    // 备份缺失或不匹配时，保留当前满意的大图
    if (!input) {
      input = current;
      await saveFile(backupFile, current);

      console.warn(
        `${f}：原备份缺失或不匹配，已用当前大图重新建立备份`
      );
    }

    // 只有压缩参数变化时，才重新生成网站大图
    if (
      !sameConfig ||
      oldRecord.paramVersion !== PARAM_VERSION
    ) {
      rebuildFull = true;
    }
  } else {
    // 情况二：新照片，或同名照片被替换
    input = current;
    await saveFile(backupFile, current);

    rebuildFull = true;
    isReplacement = !!oldRecord;
  }

  const oldThumbHash = oldRecord?.thumbHash;
  const existingThumb = await readIfExists(thumbFile);

  const thumbValid =
    existingThumb &&
    oldThumbHash &&
    hash(existingThumb) === oldThumbHash;

  // 大图不需要重做，缩略图也正常：完全跳过
  if (!rebuildFull && thumbValid) {
    return {
      record: {
        ...oldRecord,
        backupFile: backupName
      },
      action: "skipped"
    };
  }

  let fullBuffer;
  let thumbBuffer;

  if (rebuildFull) {
    // 新照片、同名替换，或压缩参数发生变化
    fullBuffer = await makeFull(input);
    thumbBuffer = await makeThumb(input);

    await saveFile(currentFile, fullBuffer);
    await saveFile(thumbFile, thumbBuffer);

    return {
      record: {
        status: "done",
        sourceHash: hash(input),
        backupFile: backupName,
        paramVersion: PARAM_VERSION,
        outputHash: hash(fullBuffer),
        thumbHash: hash(thumbBuffer)
      },
      action: isReplacement ? "replacement" : "processed"
    };
  }

  // 大图保持不动，只重建缩略图
  thumbBuffer = await makeThumb(input);
  await saveFile(thumbFile, thumbBuffer);

  return {
    record: {
      status: "done",
      sourceHash: hash(input),
      backupFile: backupName,
      paramVersion: PARAM_VERSION,
      outputHash: hash(current),
      thumbHash: hash(thumbBuffer)
    },
    action: "thumb-only"
  };
}

async function main() {
  await ensureDirs();

  let manifest = {
    version: 1,
    config: CONFIG_ID,
    files: {}
  };

  const rawManifest = await readIfExists(MANIFEST);

  if (rawManifest) {
    manifest = JSON.parse(rawManifest.toString("utf8"));
  }

  const oldFiles = manifest.files || {};
  const sameConfig = manifest.config === CONFIG_ID;

  const allEntries = await fs.readdir(SRC);
  const files = allEntries.filter(f => /\.(jpe?g)$/i.test(f));

  const results = await mapLimit(
    files,
    CONCURRENCY,
    f => processOne(f, oldFiles[f], sameConfig)
  );

  const newFiles = {};
  let processed = 0;
  let skipped = 0;
  let thumbOnly = 0;

  results.forEach((result, index) => {
    newFiles[files[index]] = result.record;

    if (result.action === "skipped") skipped++;
    else if (result.action === "thumb-only") thumbOnly++;
    else processed++;
  });

  // 只清理没有对应大图的缩略图，不删除任何备份
  const activeNames = new Set(
    files.map(f => f.toLowerCase())
  );

  const thumbEntries = await fs.readdir(THUMB);

  await Promise.all(
    thumbEntries
      .filter(f => /\.(jpe?g)$/i.test(f))
      .filter(f => !activeNames.has(f.toLowerCase()))
      .map(f => {
        fs.unlink(path.join(THUMB, f));
        console.log(`清理旧缩略图：${f}`);
        return Promise.resolve();
      })
  );

  const finalManifest = {
    version: 1,
    config: CONFIG_ID,
    files: newFiles
  };

  await fs.writeFile(
    MANIFEST,
    JSON.stringify(finalManifest, null, 2),
    "utf8"
  );

  console.log("----------------------------");
  console.log(`重新处理：${processed} 张`);
  console.log(`仅重建缩略图：${thumbOnly} 张`);
  console.log(`跳过未变化：${skipped} 张`);
  console.log("备份文件没有被自动清理");
  console.log("全部完成！");
}

main().catch(err => {
  console.error("压缩失败：", err);
});