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
  { src: "photos/20.jpg", date: "2023年1月29日", caption: "回武汉第一个春节", category: "2023-2025", desc: "莎莎来我家住了一段时间，那时每天骑着电动车一起出去到处走走玩玩看风景。" },
  { src: "photos/21.jpg", date: "2026年2月15日", caption: "箭馆", category: "2026", desc: "你也在。" },
  { src: "photos/22.jpg", date: "2014年", caption: "高中课桌", category: "山的这头", desc: "只是觉得十几年前的照片很难得，是一个回到过去的入口。" },
  { src: "photos/23.jpg", date: "2026年10月24日", caption: "无人机拍摄湖里的鸬鹚", category: "2026", desc: "平静，治愈，还有种在梦里的感觉。" },
  { src: "photos/24.jpg", date: "2026年2月28日", caption: "宜家小屋", category: "2026", desc: "像我的房间，也喜欢这种状态，也是目前主页的设计底图。" },
  { src: "photos/25.jpg", date: "2018年7月28日", caption: "眼睛", category: "山的这头", desc: "回看时，有些照片是不忍多看的，但是仅有的几张照片了。" },
  { src: "photos/26.jpg", date: "2017年1月1日", caption: "和莎莎一起下馆子的日子", category: "2015-2019", desc: "学校离武汉很远我们就很少回去，这家店美味还实惠，过节时总去吃。" },
  { src: "photos/27.jpg", date: "2023年9月21日", caption: "在书店工作的日子", category: "2023-2025", desc: "老李拍的我。" },
  { src: "photos/28.jpg", date: "2019年5月2日", caption: "西山水坑里的蝌蚪", category: "2019-2022",  },
  { src: "photos/29.jpg", date: "2021年5月26日", caption: "上身肌肉", category: "2019-2022", desc: "无他，纯展示。" },
  { src: "photos/30.jpg", date: "2015-2019", caption: "夜间火车", category: "2015-2019",  desc: "找了很久线索，已经不知道是哪一年拍的了。"},
  { src: "photos/31.jpg", date: "2026年4月14日", caption: "一封回信", category: "2026", desc: "我知道那段手术经历对你来说很难忘，你曾和我说过，我不知道怎么安慰你。那些你忘记的和记住的事都是你的生活。我一个人走在小巷里，看着80年代的房子和柑橘树，蹲在地上伪装成静物拍摄燕子和蜜蜂，那时我无比满足。也正如学游泳和练力量时，我会闭上眼睛在心里预演几遍。专注是一份礼物，也是让时间静止的秘诀。纵使有许多悲伤，希望我们都不要忘了曾经那些平静的时刻。" },
  { src: "photos/32.jpg", date: "2020年7月7日", caption: "高杠深蹲", category: "2019-2022", desc: "下身肌肉明显练出来了，很少穿紧身的衣服，记得这是迪卡侬的童装短裤。" },
  { src: "photos/33.jpg", date: "2021年4月29日", caption: "下身肌肉", category: "2019-2022", desc: "无他，纯展示。" },
  { src: "photos/34.jpg", date: "2020年7月7日", caption: "相扑硬拉", category: "2019-2022", desc: "最喜欢的一套衣服和相扑硬拉的动作。" },
  { src: "photos/35.jpg", date: "2023年10月13日", caption: "也是一位咖啡师", category: "2023-2025",  },
  { src: "photos/36.jpg", date: "2025年12月28日", caption: "南丫岛码头", category: "2023-2025", desc: "即将坐船离开。" },
  { src: "photos/37.jpg", date: "2025年12月27日", caption: "伤心小熊", category: "2023-2025", desc: "岛上的最后一晚，在垃圾桶旁捡到这个小熊，像极了没等到人的我。" },
  { src: "photos/38.jpg", date: "2026年6月3日", caption: "耶", category: "2026", desc: "天安门" },
  { src: "photos/39.jpg", date: "2025年12月27日", caption: "香港文化博物馆", category: "2023-2025", desc: "很不错的一个博物馆，周末还有开放的活动。" },
  { src: "photos/40.jpg", date: "2025年12月26日", caption: "和南丫岛阿婆的合照", category: "2023-2025", desc: "和岛上其他热闹的店铺不同，阿婆一个人很安静的在吃饭，我便走进去看了看聊了起来，是一位很和蔼的长者，这大概也是我第一次主动找陌生人合照。" },
  { src: "photos/41.jpg", date: "2026年6月6日", caption: "平遥古城", category: "2026", desc: "好像每年这个时候都会有一点点伤心。" },
  { src: "photos/42.jpg", date: "2023年8月", caption: "第一束花", category: "2023-2025", desc: "美好的部分。" },
  { src: "photos/43.jpg", date: "2026年9月13日", caption: "送别", category: "2026", desc: "表哥这些年都没怎么回过，我很伤心，知道再见很难了，鼓起勇气提议给他们拍几张照片,哥哥和姑妈都害羞的笑了，说很久没拍照片了。" },
  { src: "photos/44.jpg", date: "2026年9月26日", caption: "天门天竺村", category: "2026", desc: "几乎整天都在开车。第一次在车上睡整夜，找的地方很不错。" },
  { src: "photos/45.jpg", date: "2026年6月4日", caption: "谢谢关心", category: "2026" },
  { src: "photos/46.jpg", date: "2026年5月10日", caption: "东山村", category: "2026", desc: "无人机拍摄。" },
  { src: "photos/47.jpg", date: "2026年2月25日", caption: "带上我的眼睛", category: "2026", desc: "汉南纱帽沙滩。" },
   { src: "photos/48.jpg", date: "2026年6月3日", caption: "和莎莎在北京", category: "2026", desc: "借着去北京的机会，和莎莎碰了头。在此之前已经半年没见面，那之后到现在，又有半年了。" },
  { src: "photos/49.jpg", date: "2026年1月15日", caption: "种下一棵树", category: "2026", desc: "应该不会长出袜子。" },
  { src: "photos/50.jpg", date: "2026年10月23日", caption: "豆浆免费", category: "2026", desc: "还有可能是五元。" },
  { src: "photos/51.jpg", date: "2026年6月3日", caption: "我也是一位过客", category: "2026",  },
  { src: "photos/52.jpg", date: "2017年9月17日", caption: "青春的颜色", category: "2015-2019", desc: "偶然看到这张照片，惊奇不已，甚至想不起来怎么拍的了。" },
  { src: "photos/53.jpg", date: "2026年12月12日", caption: "郴州", category: "2026",  },
  { src: "photos/54.jpg", date: "2026年5月10日", caption: "嵩阳寺", category: "2026", desc: "辞职那段日子，其实挺焦虑，常去这里落脚。很喜欢这段风吹麦地师傅的长衫被风吹动的时刻" },
  { src: "photos/55.jpg", date: "2026年12月10日", caption: "猫和柿子树", category: "2026", desc: "也是出发那天的下午。" },
  { src: "photos/56.jpg", date: "2026年6月5日", caption: "恒山", category: "2026", desc: "北方的山光秃秃的，爬山的时候总是想到衡山，实在是太短暂了。" },
  { src: "photos/57.jpg", date: "2026年12月2日", caption: "圣诞快乐", category: "2026",  },
  { src: "photos/58.jpg", date: "2026年10月25日", caption: "小王子", category: "2026",  },
];

(function () {

  "use strict";

  if (photos.length === 0) {
    console.error("照片数据未加载");
    return;
  }

  const $ = id => document.getElementById(id);

  const photoGrid = $("photo-grid");
  const lightbox = $("lightbox");
  const lightboxImg = $("lightbox-img");
  const viewerStage = $("viewer-stage");
  const storyPanel = $("story-panel");
  const storyToggle = $("story-toggle");
  const storyDate = $("story-date");
  const storyTitle = $("story-title");
  const storyDesc = $("story-desc");

  const storyContent = storyPanel.querySelector(".story-content");
  const storyText = storyPanel.querySelector(".story-text");

  const viewerCounter = $("viewer-counter");

  const mobileLayout = window.matchMedia(
    "(max-width: 600px) and (pointer: coarse)"
  );

  let currentIndex = 0;
  let storyOpen = false;
  let zoom = 1;
  let imageVersion = 0;
  let previousOverflow = "";
  let photoRatio = 1.5;


  /* ==============================
     01. 缩略图路径
  ============================== */

  photos.forEach(photo => {

    photo.thumb = photo.src.replace(
      "photos/",
      "photos/thumb/"
    );

  });


  /* ==============================
     01.5 图片加载：按顺序尝试地址，
     全部失败时执行 onFail
  ============================== */

  function loadImage(img, sources, onOk, onFail) {

    let index = 0;

    img.onerror = function () {

      index++;

      if (index < sources.length) {

        img.src = sources[index];

        return;

      }

      onFail();

    };

    img.onload = function () {

      onOk();

    };

    img.src = sources[0];

    if (img.complete && img.naturalWidth > 0) {

      onOk();

    }

  }


  /* ==============================
     02. 照片墙
  ============================== */

  function renderGallery() {

    photoGrid.innerHTML = "";

    photos.forEach((photo, index) => {

      const item = document.createElement("button");

      item.className = "photo-item";
      item.type = "button";

      item.setAttribute(
        "aria-label",
        photo.caption || "查看照片"
      );

      const img = document.createElement("img");

      img.alt = photo.caption || "";
      img.loading = "lazy";
      img.decoding = "async";

      loadImage(
        img,
        [photo.thumb, photo.src],
        function () {},
        function () { item.hidden = true; }
      );

      item.appendChild(img);

      item.addEventListener("click", function () {
        openPhoto(index);
      });

      photoGrid.appendChild(item);

    });

  }


  /* ==============================
     03. 自适应照片布局
  ============================== */

  function updateViewerLayout() {

    if (lightbox.classList.contains("hidden")) {
      return;
    }

    const isMobile = mobileLayout.matches;

    const screenWidth = lightbox.clientWidth;
    const screenHeight = lightbox.clientHeight;

    const isWide = !isMobile && screenWidth >= 1100;

    const availableWidth = Math.max(
      1,
      screenWidth - (isMobile ? 24 : 48)
    );

    const availableHeight = Math.max(
      1,
      screenHeight - (isMobile ? 80 : 64)
    );

    const ratio = photoRatio || 1.5;

    let photoWidth;
    let photoHeight;
    let stageWidth;
    let stageHeight;

    let drawerWidth = 0;
    let drawerHeight = 0;

    lightbox.classList.toggle(
      "centered-story",
      storyOpen && isWide
    );

    // 在给定矩形内按比例拟合照片尺寸
    function fit(boxWidth, boxHeight) {

      const width = Math.min(
        boxWidth,
        Math.max(1, boxHeight) * ratio
      );

      return {
        width: width,
        height: width / ratio
      };

    }

    const reservedWidth = Math.min(
      300,
      Math.max(180, availableWidth * .20),
      availableWidth * .38
    );

    // 手机端：保持原有上下布局

    if (storyOpen && isMobile) {

      drawerHeight = Math.floor(
        availableHeight * .35
      );

      drawerWidth = availableWidth;

      const box = fit(
        availableWidth,
        availableHeight - drawerHeight
      );

      photoWidth = box.width;
      photoHeight = box.height;

      stageWidth = availableWidth;
      stageHeight = photoHeight;

    // 宽屏电脑：照片独立居中

    } else if (storyOpen && isWide) {

      stageHeight = availableHeight;

      const box = fit(
        screenWidth - 260 * 2,
        stageHeight
      );

      photoWidth = box.width;
      photoHeight = box.height;

      stageWidth = photoWidth;

      drawerWidth =
        (screenWidth - photoWidth) / 2 - 24;

      drawerHeight = stageHeight;

    // 窄屏电脑：保持原有左右布局

    } else if (storyOpen) {

      stageHeight = availableHeight;

      const box = fit(
        availableWidth - reservedWidth,
        stageHeight
      );

      photoWidth = box.width;
      photoHeight = box.height;

      stageWidth = photoWidth;

      drawerWidth = availableWidth - photoWidth;
      drawerHeight = stageHeight;

    // 未展开文字：照片正常居中

    } else {

      stageWidth = availableWidth;
      stageHeight = availableHeight;

      const box = fit(stageWidth, stageHeight);

      photoWidth = box.width;
      photoHeight = box.height;

      drawerWidth = isMobile
        ? availableWidth
        : reservedWidth;

      drawerHeight = 0;

    }

    lightbox.style.setProperty(
      "--photo-width",
      photoWidth + "px"
    );

    lightbox.style.setProperty(
      "--photo-height",
      photoHeight + "px"
    );

    lightbox.style.setProperty(
      "--stage-width",
      stageWidth + "px"
    );

    lightbox.style.setProperty(
      "--stage-height",
      stageHeight + "px"
    );

    lightbox.style.setProperty(
      "--story-width",
      drawerWidth + "px"
    );

    lightbox.style.setProperty(
      "--story-height",
      drawerHeight + "px"
    );

  }


  /* ==============================
     04. 清空文字介绍
  ============================== */

  function clearStory() {

    storyText.classList.remove("story-visible");

    storyDate.textContent = "";
    storyTitle.textContent = "";
    storyDesc.textContent = "";

    storyContent.scrollTop = 0;

  }


  /* ==============================
     05. 文字缓慢浮现
  ============================== */

  function typeStory() {

    clearStory();

    if (!storyOpen) return;

    const photo = photos[currentIndex];

    storyDate.textContent = photo.date || "";
    storyTitle.textContent = photo.caption || "";
    storyDesc.textContent = photo.desc || "";

    storyContent.scrollTop = 0;

    void storyText.offsetWidth;

    storyText.classList.add("story-visible");

  }


  /* ==============================
     06. 展示照片
  ============================== */

  function showPhoto(index) {

    currentIndex =
      (index + photos.length) % photos.length;

    const photo = photos[currentIndex];

    const version = ++imageVersion;

    zoom = 1;

    lightboxImg.style.transform = "scale(1)";
    lightboxImg.style.opacity = "0";

    lightboxImg.alt = photo.caption || "";

    viewerCounter.textContent =
      (currentIndex + 1) + " / " + photos.length;

    clearStory();

    let loaded = false;

    function imageLoaded() {

      if (
        version !== imageVersion ||
        loaded ||
        !lightboxImg.naturalWidth
      ) {
        return;
      }

      loaded = true;

      photoRatio =
        lightboxImg.naturalWidth /
        lightboxImg.naturalHeight;

      updateViewerLayout();

      lightboxImg.style.opacity = "1";

      if (storyOpen) {
        typeStory();
      }

    }

    loadImage(
      lightboxImg,
      [photo.src, photo.thumb],
      imageLoaded,
      function () {

        if (version !== imageVersion) return;

        lightboxImg.style.opacity = "1";

        if (storyOpen) {
          typeStory();
        }

      }
    );

  }


  /* ==============================
     07. 打开照片
  ============================== */

  function openPhoto(index) {

    previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    lightbox.classList.remove("hidden");

    closeStory();

    showPhoto(index);

  }


  /* ==============================
     08. 关闭照片
  ============================== */

  function closePhoto() {

    imageVersion++;

    closeStory();

    lightbox.classList.add("hidden");

    document.body.style.overflow = previousOverflow;

    zoom = 1;

    lightboxImg.style.transform = "scale(1)";

  }


  /* ==============================
     09. 展开文字介绍
  ============================== */

  function openStory() {

    if (storyOpen) return;

    storyOpen = true;

    zoom = 1;

    lightboxImg.style.transform = "scale(1)";

    lightbox.classList.add("story-open");

    storyPanel.setAttribute(
      "aria-hidden",
      "false"
    );

    storyToggle.setAttribute(
      "aria-expanded",
      "true"
    );

    updateViewerLayout();

    typeStory();

  }


  /* ==============================
     10. 收起文字介绍
  ============================== */

  function closeStory() {

    storyOpen = false;

    lightbox.classList.remove("story-open");
    lightbox.classList.remove("centered-story");

    storyPanel.setAttribute(
      "aria-hidden",
      "true"
    );

    storyToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    updateViewerLayout();

  }


  /* ==============================
     11. 切换照片
  ============================== */

  function prevPhoto() {
    showPhoto(currentIndex - 1);
  }

  function nextPhoto() {
    showPhoto(currentIndex + 1);
  }

  $("close").addEventListener(
    "click",
    closePhoto
  );

  $("prev").addEventListener(
    "click",
    prevPhoto
  );

  $("next").addEventListener(
    "click",
    nextPhoto
  );

  storyToggle.addEventListener(
    "click",
    openStory
  );


  /* ==============================
     12. 点击文字收起介绍
  ============================== */

  storyPanel.addEventListener("click", function (e) {

    e.stopPropagation();

    const selection = window.getSelection();

    if (
      selection &&
      selection.toString().trim()
    ) {
      return;
    }

    if (storyOpen) {
      closeStory();
    }

  });

  storyPanel.setAttribute("tabindex", "0");

  storyPanel.addEventListener("keydown", function (e) {

    if (
      storyOpen &&
      (e.key === "Enter" || e.key === " ")
    ) {

      e.preventDefault();

      closeStory();

      storyToggle.focus();

    }

  });


  /* ==============================
     13. 点击背景关闭照片
  ============================== */

  lightbox.addEventListener("click", function (e) {

    if (e.target === lightbox) {
      closePhoto();
    }

  });


  /* ==============================
     14. 键盘操作
  ============================== */

  document.addEventListener("keydown", function (e) {

    if (lightbox.classList.contains("hidden")) {
      return;
    }

    if (e.key === "Escape") {

      if (storyOpen) {
        closeStory();
      } else {
        closePhoto();
      }

    }

    if (e.key === "ArrowLeft") {

      e.preventDefault();

      prevPhoto();

    }

    if (e.key === "ArrowRight") {

      e.preventDefault();

      nextPhoto();

    }

  });


  /* ==============================
     15. 鼠标滚轮缩放
  ============================== */

  viewerStage.addEventListener("wheel", function (e) {

    if (storyOpen) return;

    e.preventDefault();

    zoom += e.deltaY < 0 ? .12 : -.12;

    zoom = Math.max(
      1,
      Math.min(3, zoom)
    );

    lightboxImg.style.transform =
      "scale(" + zoom + ")";

  }, {
    passive: false
  });

  viewerStage.addEventListener("dblclick", function () {

    zoom = 1;

    lightboxImg.style.transform = "scale(1)";

  });


  /* ==============================
     16. 手机滑动切换照片
  ============================== */

  let touchStartX = 0;
  let touchStartY = 0;

  viewerStage.addEventListener("touchstart", function (e) {

    if (e.touches.length !== 1) return;

    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;

  }, {
    passive: true
  });

  viewerStage.addEventListener("touchend", function (e) {

    if (
      zoom > 1 ||
      e.changedTouches.length !== 1
    ) {
      return;
    }

    const dx =
      e.changedTouches[0].clientX - touchStartX;

    const dy =
      e.changedTouches[0].clientY - touchStartY;

    if (
      Math.abs(dx) > 55 &&
      Math.abs(dx) > Math.abs(dy) * 1.4
    ) {

      if (dx < 0) {
        nextPhoto();
      } else {
        prevPhoto();
      }

    }

  }, {
    passive: true
  });


  /* ==============================
     17. 窗口自适应
  ============================== */

  window.addEventListener(
    "resize",
    updateViewerLayout
  );

  document.addEventListener(
    "fullscreenchange",
    updateViewerLayout
  );

  if (mobileLayout.addEventListener) {

    mobileLayout.addEventListener(
      "change",
      updateViewerLayout
    );

  }

  if (typeof ResizeObserver !== "undefined") {

    const viewerResizeObserver = new ResizeObserver(
      updateViewerLayout
    );

    viewerResizeObserver.observe(lightbox);

  }

  /* ==============================
     18. 每日指定照片 / 随机照片开场
  ============================== */

  function initIntro() {

    const intro = $("photo-intro");
    const introImage = $("intro-image");
    const introEnter = $("intro-enter");
    const introDate = $("intro-date");

    // 每日指定照片
    // 没有设置的日期，继续随机抽取
    const dailyPhotos = {
      
      "2026-12-24": "photos/57.jpg",
      "2026-12-25": "photos/57.jpg",
      "2026-12-26": "photos/57.jpg",
    };

    // 获取今天的日期
    const now = new Date();

    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0")
    ].join("-");

    // 根据日期选择照片
    const dailyPhoto = dailyPhotos[today];

    const photo = dailyPhoto
      ? photos.find(item => item.src === dailyPhoto) ||
        photos[Math.floor(Math.random() * photos.length)]
      : photos[Math.floor(Math.random() * photos.length)];

    const weeks = [
      "星期日",
      "星期一",
      "星期二",
      "星期三",
      "星期四",
      "星期五",
      "星期六"
    ];

    $("intro-date-ym").textContent =
      now.getFullYear() +
      "/" +
      String(now.getMonth() + 1).padStart(2, "0");

    $("intro-date-day").textContent =
      now.getDate();

    $("intro-date-week").textContent =
      weeks[now.getDay()];

    $("intro-caption-text").textContent =
      photo.caption || "";

    introImage.alt = photo.caption || "";

    function positionDate() {

      if (
        intro.hidden ||
        !introImage.naturalWidth ||
        !introImage.naturalHeight
      ) {
        return;
      }

      const cw = introEnter.clientWidth;
      const ch = introEnter.clientHeight;

      const nw = introImage.naturalWidth;
      const nh = introImage.naturalHeight;

      const scale = Math.min(
        cw / nw,
        ch / nh
      );

      const w = nw * scale;
      const h = nh * scale;

      introDate.style.width = w + "px";
      introDate.style.height = h + "px";

      introDate.style.left =
        (cw - w) / 2 + "px";

      introDate.style.top =
        (ch - h) / 2 + "px";

      introDate.style.setProperty(
        "--u",
        Math.min(w, h * .62) + "px"
      );

      introDate.classList.add("ready");

    }

    introImage.onload = function () {

      if (intro.classList.contains("leaving")) {
        return;
      }

      intro.hidden = false;

      document.body.style.overflow = "hidden";

      positionDate();

    };

    window.addEventListener(
      "resize",
      positionDate
    );

    introImage.src = photo.src;

  }


 
  /* ==============================
     19. 初始化
  ============================== */

  renderGallery();

  initIntro();

})();