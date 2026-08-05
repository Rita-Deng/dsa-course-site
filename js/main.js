/* 数据结构与算法 · 课程主页脚本 */
document.addEventListener('DOMContentLoaded', function () {
  // 移动端导航开关
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
    });
    // 点击导航链接后自动收起（移动端）
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 代码高亮
  if (window.hljs) {
    window.hljs.highlightAll();
  }

  // 页脚年份
  var year = document.getElementById('year');
  if (year) {
    year.textContent = new Date().getFullYear();
  }
});
