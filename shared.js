/* =================================
   各页面共用工具
   由 home / photos / writing 引入
================================= */

window.YAN = (function () {

  "use strict";

  function inFrame() {
    return window.parent !== window;
  }

  /* 页面跳转：在 iframe 内请外壳切换，独立打开时直接跳转 */
  function navigate(page) {

    if (inFrame()) {

      window.parent.postMessage({
        type: "navigate",
        page: page
      }, "*");

      return;

    }

    window.location.href = page === "home.html"
      ? "index.html"
      : page;

  }

  /* 打开音乐播放器（仅外壳内有效） */
  function openPlayer() {

    if (!inFrame()) return;

    window.parent.postMessage({
      type: "open-player"
    }, "*");

  }

  /* 绑定房间下拉菜单：开合、aria、外部点击、Esc、选项跳转 */
  function bindRoomMenu(button, menu) {

    const wrap = button.parentElement;

    function close() {

      menu.classList.remove("open");

      button.setAttribute(
        "aria-expanded",
        "false"
      );

    }

    button.addEventListener("click", function (e) {

      e.stopPropagation();

      const opened = menu.classList.toggle("open");

      button.setAttribute(
        "aria-expanded",
        String(opened)
      );

    });

    document.addEventListener("click", function (e) {

      if (!wrap.contains(e.target)) {
        close();
      }

    });

    document.addEventListener("keydown", function (e) {

      if (e.key === "Escape") {
        close();
      }

    });

    menu.querySelectorAll("button[data-page]").forEach(function (b) {

      b.addEventListener("click", function () {

        close();

        navigate(b.dataset.page);

      });

    });

  }

  return {
    navigate: navigate,
    openPlayer: openPlayer,
    bindRoomMenu: bindRoomMenu
  };

})();