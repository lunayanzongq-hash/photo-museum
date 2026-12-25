/* =================================
   静态资源版本号自动更新
   计算每个资源文件内容的短哈希，
   写入 HTML 中的 ?v=，内容变则 URL 变，
   浏览器才会重新下载。
   用法：npm run bump（或 pre-commit 钩子自动调用）
================================= */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");

const ASSET_PATTERN =
  /(script\.js|style\.css|base\.css|shared\.js|articles\.js|favicon\.png)/;

const PAGES = [
  "index.html",
  "home.html",
  "photos.html",
  "writing.html"
];

function hashOf(name) {

  const file = path.join(ROOT, name);

  if (!fs.existsSync(file)) return null;

  return crypto
    .createHash("sha256")
    .update(fs.readFileSync(file))
    .digest("hex")
    .slice(0, 8);

}

let changed = 0;

for (const page of PAGES) {

  const file = path.join(ROOT, page);

  if (!fs.existsSync(file)) continue;

  const before = fs.readFileSync(file, "utf8");

  const after = before.replace(
    /((?:href|src)=["'](?:\.\/)?)(script\.js|style\.css|base\.css|shared\.js|articles\.js|favicon\.png)(\?v=[^"']*)?/g,
    function (match, prefix, name) {

      const hash = hashOf(name);

      if (!hash) return match;

      return prefix + name + "?v=" + hash;

    }
  );

  if (after !== before) {

    fs.writeFileSync(file, after);

    changed++;

    console.log(page + "：已更新资源版本号");

  }

}

if (changed === 0) {
  console.log("资源内容无变化，无需更新");
}