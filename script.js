const photos = [
  { src: "photos/1.jpg", date: "2025年12月23日", caption: "光从门缝延伸出来", category: "2023-2025", desc: "作为页面的背景图刚好合适。" },
  { src: "photos/2.jpg", date: "2013年11月", caption: "那时大伯还在", category: "山的这头", desc: "姑父看着也年轻的多。" },
  { src: "photos/3.jpg", date: "2016年", caption: "每个人都有自己的孤独时刻", category: "山的这头", desc: "奶奶在门口坐着。" },
  { src: "photos/4.jpg", date: "2017年", caption: "奶奶对着镜头笑", category: "山的这头", desc: "对她来说用手机拍照还很新奇，她也没用过手机。" },
  { src: "photos/5.jpg", date: "2020年5月4日", caption: "奶奶卧床几年了", category: "山的这头", desc: "找了一个栏杆防止奶奶摔下床，我却每次觉得像牢笼。没想到的是，仅仅三个月后，奶奶去世了。卧床那几年她常觉痛苦，意志几乎清醒，肉体却无法掌控。生老病死面前，有太多无奈。好在最后是安详的离开。" },
  { src: "photos/6.jpg", date: "2013年11月10日", caption: "唯一的合照", category: "山的这头", desc: "涛涛哥哥结婚时，可能是雷雷哥哥拿出相机提议拍个合照，所以照片里少了他，还少了大伯。" },
    { src: "photos/7.jpg", date: "2025年", caption: "玩偶", category: "2023-2025", desc: "好可爱。" },
  { src: "photos/8.jpg", date: "2026年1月30日", caption: "两个捣蛋鬼", category: "2026", desc: "如果问我那段时间除了一个人还记得什么，那就是我的安全屋来了小孩哥叮当和拉布拉多泡泡。" },
    { src: "photos/9.jpg", date: "2013年11月11日", caption: "四代同堂", category: "山的这头", desc: "照片从左往右分别是奶奶，姑姑，姑姑的小孙子，姑姑的婆婆。" },
    { src: "photos/10.jpg", date: "2018年4月24日", caption: "等火车也要很销魂", category: "2015-2019", desc: "汉口火车站最边缘洗手间出来看到这一幕，疲惫一扫而空。" },
  { src: "photos/11.jpg", date: "2017年", caption: "宿舍四人", category: "2015-2019", desc: "有两位已经是伟大的母亲啦。" },
  { src: "photos/12.jpg", date: "2016年9月21日", caption: "五号教学楼和十堰的蓝天", category: "2015-2019", desc: "很喜欢十堰的蓝天，常一个人去这栋楼复习。" },
  { src: "photos/13.jpg", date: "2017年7月", caption: "夜间硬座", category: "2015-2019", desc: "腰坐累了，起来活动身体的时候看到背后的乘客在看余华的书。" },
  { src: "photos/14.jpg", date: "2017年7月", caption: "火车站", category: "2015-2019", desc: "不知道看了多少次这场景。" },
  { src: "photos/15.jpg", date: "2026年11月29日", caption: "defence and attack", category: "2026", desc: "玉贤广场足球少年。" },
  { src: "photos/16.jpg", date: "2018年3月底", caption: "莎莎", category: "2015-2019", desc: "随州校区宿舍里，第二天的志愿者活动我主动报名做摄像拿到了相机，其实那还是我第一次用相机，先给莎莎拍了。" },
  { src: "photos/17.jpg", date: "2024年", caption: "窗", category: "2023-2025", desc: "安全屋那两年。" },
  { src: "photos/18.jpg", date: "2017年12月", caption: "背影", category: "2015-2019", desc: "回十堰考六级，考完和莎莎逛公园爬山。喜欢这张背影，曾经还找了很久照片里的背包和乌龟挂饰，我们俩都没找到。" },
   { src: "photos/19.jpg", date: "2025年12月25日", caption: "梧桐山两人", category: "2023-2025", desc: "深圳梧桐山，下山时遇到的一对人儿。" },
  { src: "photos/20.jpg", date: "2023年", caption: "2023至2025和莎莎的合照", category: "2023-2025", desc: "强迫症如我，也没法删掉一张。" },
  { src: "photos/21.jpg", date: "2026年9月5日", caption: "箭馆", category: "2026", desc: "以前是被带，现在轮到我带人了。" },
  { src: "photos/22.jpg", date: "2014年", caption: "高中课桌", category: "山的这头", desc: "只是觉得十几年前的照片很难得，是一个回到过去的入口。" },
  { src: "photos/23.jpg", date: "2026年10月24日", caption: "无人机拍摄湖里的鸬鹚", category: "2026", desc: "平静，治愈，还有种在梦里的感觉。" },
  { src: "photos/24.jpg", date: "2023年", caption: "那些时光", category: "2023-2025", desc: "每次看老照片都会盯着发呆半天，大概是因为大家都各奔东西了。" },
  { src: "photos/25.jpg", date: "2018年7月28日", caption: "眼睛", category: "山的这头", desc: "回看时，有些照片是不忍多看的，但是仅有的几张照片了。" },
  { src: "photos/26.jpg", date: "2017年1月1日", caption: "和莎莎一起下馆子的日子", category: "2015-2019", desc: "学校离武汉很远我们就很少回去，这家店美味还实惠，过节时总去吃。" },
  { src: "photos/27.jpg", date: "2023年9月21日", caption: "在书店工作的日子", category: "2023-2025", desc: "老李拍的我。" },
  { src: "photos/28.jpg", date: "2019年5月2日", caption: "西山水坑里的蝌蚪", category: "2019-2022", desc: "哈哈，单纯觉得我拍得好。" },
  { src: "photos/29.jpg", date: "2021年5月26日", caption: "上身肌肉", category: "2019-2022", desc: "无他，纯展示。" },
  { src: "photos/30.jpg", date: "2022年3月18日", caption: "深蹲", category: "2019-2022", desc: "动作质量很满意，我这该死的完美。" },
  { src: "photos/31.jpg", date: "2026年4月14日", caption: "一封回信", category: "2026", desc: "我知道那段手术经历对你来说很难忘，你曾和我说过，我不知道怎么安慰你。那些你忘记的和记住的事都是你的生活。我一个人走在小巷里，看着80年代的房子和柑橘树，蹲在地上伪装成静物拍摄燕子和蜜蜂，那时我无比满足。也正如学游泳和练力量时，我会闭上眼睛在心里预演几遍。专注是一份礼物，也是让时间静止的秘诀。纵使有许多悲伤，希望我们都不要忘了曾经那些平静的时刻。。" },
  { src: "photos/32.jpg", date: "2020年7月7日", caption: "高杠深蹲", category: "2019-2022", desc: "下身肌肉明显练出来了，很少穿紧身的衣服，记得这是迪卡侬的童装短裤。" },
  { src: "photos/33.jpg", date: "2021年4月29日", caption: "下身肌肉", category: "2019-2022", desc: "无他，纯展示。" },
  { src: "photos/34.jpg", date: "2020年7月7日", caption: "相扑硬拉", category: "2019-2022", desc: "最喜欢的一套衣服和相扑硬拉的动作。" },
  { src: "photos/35.jpg", date: "2023年10月13日", caption: "也是一位咖啡师", category: "2023-2025", desc: "背面。" },
  { src: "photos/36.jpg", date: "2025年12月28日", caption: "南丫岛码头", category: "2023-2025", desc: "即将坐船离开。" },
  { src: "photos/37.jpg", date: "2025年12月27日", caption: "伤心小熊", category: "2023-2025", desc: "岛上的最后一晚，在垃圾桶旁捡到这个小熊，像极了没等到人的我。" },
  { src: "photos/38.jpg", date: "2025年12月27日", caption: "清晨绿屋", category: "2023-2025", desc: "早上起来很安静，舒服。窗外是绿色，远处是沙滩、海边、岛屿。" },
  { src: "photos/39.jpg", date: "2025年12月27日", caption: "香港文化博物馆", category: "2023-2025", desc: "很不错的一个博物馆，还有周末开放活动。" },
  { src: "photos/40.jpg", date: "2025年12月26日", caption: "和南丫岛阿婆的合照", category: "2023-2025", desc: "和岛上其他热闹的店铺不同，阿婆一个人很安静的在吃饭，我便走进去看了看聊了起来，是一位很和蔼的长者，这大概也是我第一次主动找陌生人合照。" },
  { src: "photos/41.jpg", date: "2026年6月6日", caption: "平遥古城", category: "2026", desc: "好像每年这个时候都会有一点点伤心。" },
  { src: "photos/42.jpg", date: "2023年8月", caption: "第一束花", category: "2023-2025", desc: "美好的部分。" },
  { src: "photos/43.jpg", date: "2026年9月13日", caption: "送别", category: "2026", desc: "表哥这些年都没怎么回过，我很伤心，知道再见很难了，鼓起勇气提议给他们拍几张照片,哥哥和姑妈都害羞的笑了，说很久没拍照片了。" },
  { src: "photos/44.jpg", date: "2026年9月26日", caption: "天门天竺村", category: "2026", desc: "几乎整天都在开车。第一次在车上睡整夜，找的地方很不错。" },
  { src: "photos/45.jpg", date: "2026年6月4日", caption: "谢谢关心", category: "2026", desc: "跳下站台危险。" },
  { src: "photos/46.jpg", date: "2026年5月10日", caption: "东山村", category: "2026", desc: "无人机拍摄。" },
  { src: "photos/47.jpg", date: "2026年2月25日", caption: "带上我的眼睛", category: "2026", desc: "汉南纱帽沙滩。" },
   { src: "photos/48.jpg", date: "2026年6月3日", caption: "和莎莎在北京", category: "2026", desc: "借着去北京的机会，和莎莎碰了头。在此之前已经半年没见面，那之后到现在，又有半年了。" },
  { src: "photos/49.jpg", date: "2026年1月15日", caption: "种下一棵树", category: "2026", desc: "应该不会长出袜子。" },
  { src: "photos/50.jpg", date: "2026年10月23日", caption: "豆浆免费", category: "2026", desc: "还有可能是五元。" },
  { src: "photos/51.jpg", date: "2026年11月14日", caption: "可爱橘猫", category: "2026", desc: "长毛的大橘，像只毛绒娃娃。" },
  { src: "photos/52.jpg", date: "2017年9月17日", caption: "周末骑行", category: "2015-2019", desc: "还记得是去随州博物馆，同学在网上买的车，那是我第一次接触，真是好生羡慕呀。" },
  { src: "photos/53.jpg", date: "2026年7月12日", caption: "Markdown到现在还没入门", category: "2026", desc: "今年是用电脑最多的一年，那个时候家人总问我天天在电脑上干嘛。惭愧，待办放了这么久，只拍了照片。" },
  { src: "photos/54.jpg", date: "2026年5月10日", caption: "嵩阳寺", category: "2026", desc: "辞职那段日子，其实挺焦虑，常去这里落脚。很喜欢这段风吹麦地师傅的长衫被吹动的时刻" },
  { src: "photos/55.jpg", date: "2026年6月2日", caption: "长城", category: "2026", desc: "辞职后赶紧出去玩了半个月。" },
  { src: "photos/56.jpg", date: "2026年6月5日", caption: "恒山", category: "2026", desc: "有些遗憾，为什么当初没多爬一会，多些时间。" },











];

// 缩略图路径：photos/1.jpg -> photos/thumb/1.jpg
photos.forEach(p => { p.thumb = p.src.replace("photos/", "photos/thumb/"); });

// 显示用的完整说明：日期 + 文案（供时间轴卡片和开场图使用）
function fullCaption(p) {
  return p.date ? p.date + "，" + p.caption : p.caption;
}

// 从日期文字里解析日期，用于按时间顺序排列。
// 只有年份的，月/日默认取年中（6月15日），避免总是排在最前面。
// 解析不出日期的，沿用前一张有日期照片的日期，作为近似排序依据。
function parseCaptionDate(text) {
  const m = text.match(/(\d{4})年(?:(\d{1,2})月)?(?:(\d{1,2})日)?/);
  if (!m) return null;
  const year = parseInt(m[1], 10);
  const month = m[2] ? parseInt(m[2], 10) - 1 : 5;
  const day = m[3] ? parseInt(m[3], 10) : 15;
  return new Date(year, month, day);
}
(function attachDates() {
  let lastKnown = null;
  photos.forEach(p => {
    let d = parseCaptionDate(p.date || p.caption);
    if (!d) d = lastKnown;
    if (d) lastKnown = d;
    p._date = d;
  });
})();

const categoryOrder = [
"2026",
"2023-2025",
  "2019-2022",
  "2015-2019",
  "山的这头",
  
  
];
const allCategories = [...new Set(photos.map(p => p.category))];
const categories = [
  "全部",
  ...categoryOrder.filter(c => allCategories.includes(c)),
  ...allCategories.filter(c => !categoryOrder.includes(c))
];
let current = 0;
let filtered = [...photos];
const gallery = document.getElementById("gallery");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const nav = document.getElementById("nav");
function renderNav() {
  nav.innerHTML = "";
  categories.forEach(cat => {
    const btn = document.createElement("button");
    btn.textContent = cat;
    btn.onclick = () => {
      document.querySelectorAll("#nav button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      filtered = cat === "全部" ? [...photos] : photos.filter(p => p.category === cat);
      render(filtered);
    };
    nav.appendChild(btn);
  });
  nav.firstChild.classList.add("active");
}
function render(list) {
  gallery.innerHTML = "";
  // 按时间顺序排列（当前：新 -> 旧，从上往下延伸）
  const sorted = list
    .map((p, i) => ({ p, i }))
    .sort((a, b) => (b.p._date || 0) - (a.p._date || 0));
  filtered = sorted.map(x => x.p); // openPhoto 的上一张/下一张也按时间顺序走
  const timeline = document.createElement("div");
  timeline.className = "timeline";
  let lastYear = null;
  let side = "left";
  sorted.forEach(({ p }, sortedIndex) => {
    const year = p._date ? p._date.getFullYear() : null;
    if (year !== null && year !== lastYear) {
      const yearMarker = document.createElement("div");
      yearMarker.className = "tl-year";
      yearMarker.innerHTML = "<span>" + year + "</span>";
      timeline.appendChild(yearMarker);
      lastYear = year;
    }

    const item = document.createElement("div");
    item.className = "tl-item " + side;
    const hasDesc = p.desc && p.desc.trim().length > 0;
    item.innerHTML =
      "<div class='tl-card'>" +
        "<img src='" + p.thumb + "' alt='" + fullCaption(p) + "' loading='lazy' decoding='async'>" +
        "<div class='label'>" + fullCaption(p) + "</div>" +
        (hasDesc
          ? "<div class='tl-toggle'>展开 ▾</div><div class='tl-desc'>" + p.desc + "</div>"
          : "") +
      "</div>";

    item.querySelector("img").onclick = () => openPhoto(sortedIndex, filtered);

    if (hasDesc) {
      const toggle = item.querySelector(".tl-toggle");
      const descEl = item.querySelector(".tl-desc");
      toggle.onclick = (e) => {
        e.stopPropagation();
        const open = descEl.classList.toggle("open");
        toggle.textContent = open ? "收起 ▴" : "展开 ▾";
      };
    }

    timeline.appendChild(item);

    side = side === "left" ? "right" : "left"; // 左右交替分支
  });

  gallery.appendChild(timeline);
}

function openPhoto(i, list) {
  current = i;
  filtered = list;
  lbImg.src = filtered[i].src;
  const next = new Image();
  next.src = filtered[(i + 1) % filtered.length].src;
  lbImg.style.transform = "scale(1)";
  lbImg.dataset.scale = "1";
  lightbox.classList.remove("hidden");
}
document.getElementById("close").onclick = () => lightbox.classList.add("hidden");
document.getElementById("prev").onclick = () => openPhoto((current - 1 + filtered.length) % filtered.length, filtered);
document.getElementById("next").onclick = () => openPhoto((current + 1) % filtered.length, filtered);

renderNav();
lightbox.addEventListener("wheel", (e) => {
  e.preventDefault();
  let scale = parseFloat(lbImg.dataset.scale) || 1;
  scale += e.deltaY < 0 ? 0.1 : -0.1;
  scale = Math.min(Math.max(scale, 0.5), 4);
  lbImg.dataset.scale = scale;
  lbImg.style.transform = "scale(" + scale + ")";
}, { passive: false });
render(photos);