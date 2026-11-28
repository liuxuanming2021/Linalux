/* ============================================================
   Linalux · 站点脚本
   功能：复制、移动端菜单、滚动入场、回到顶部、服务器状态、
         规则页目录高亮
   无第三方依赖。
   ============================================================ */
(function () {
  'use strict';

  var serverHost = 'Linalux.nalxer.top'; // 服务器地址（仅用于在线状态查询）；页面文字请改 HTML 里的 data-copy

  /* ---------- 小工具 ---------- */
  function toast(text) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = text;
    el.style.opacity = '1';
    el.style.transform = 'translate(-50%, 0)';
    clearTimeout(el._t);
    el._t = setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translate(-50%, 20px)';
    }, 1600);
  }

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        toast('已复制：' + text);
      }, function () {
        legacyCopy(text);
      });
    } else {
      legacyCopy(text);
    }
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      toast('已复制：' + text);
    } catch (e) {
      toast('复制失败，请手动选择：' + text);
    }
    document.body.removeChild(ta);
  }

  /* ---------- 复制按钮 ---------- */
  document.addEventListener('click', function (e) {
    var target = e.target.closest('[data-copy]');
    if (!target) return;
    e.preventDefault();
    copy(target.getAttribute('data-copy'));
  });

  /* ---------- 移动端菜单 ---------- */
  var nav = document.getElementById('nav');
  var navToggle = document.getElementById('navToggle');
  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.textContent = open ? '✕' : '☰';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '☰';
      }
    });
  }

  /* ---------- 顶栏阴影 ---------- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-stuck', window.scrollY > 8);
    var top = document.getElementById('toTop');
    if (top) top.classList.toggle('show', window.scrollY > 520);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 回到顶部 ---------- */
  var toTop = document.getElementById('toTop');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 滚动入场 ---------- */
  var revealNodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealNodes.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealNodes.forEach(function (node) { io.observe(node); });
  } else {
    revealNodes.forEach(function (node) { node.classList.add('in'); });
  }

  /* ---------- 服务器状态（mcsrvstat，失败则保持「开放中」） ---------- */
  var statusEl = document.getElementById('statusText');
  if (statusEl && location.protocol.indexOf('http') === 0) {
    var ctrl = ('AbortController' in window) ? new AbortController() : null;
    if (ctrl) setTimeout(function () { ctrl.abort(); }, 6000);
    fetch('https://api.mcsrvstat.us/3/' + serverHost, ctrl ? { signal: ctrl.signal } : undefined)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data) return;
        if (data.online) {
          statusEl.textContent = '在线 ' + (data.players && data.players.online ? data.players.online : 0) + ' 人';
          statusEl.style.color = '';
        } else {
          statusEl.textContent = '开放中';
        }
      })
      .catch(function () {
        statusEl.textContent = '开放中';   // 查询失败也不隔着“正在检测”
      });
  }

  /* ---------- 规则页：目录高亮 ---------- */  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.toc a[href^="#"]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var sections = tocLinks
      .map(function (a) { return document.querySelector(a.getAttribute('href')); })
      .filter(Boolean);

    var tocBox = document.querySelector('.toc');

    function keepActiveVisible(a) {
      if (!tocBox || tocBox.scrollWidth <= tocBox.clientWidth + 4) return;
      var target = a.offsetLeft - (tocBox.clientWidth - a.offsetWidth) / 2;
      if (target < 0) target = 0;
      tocBox.scrollTo({ left: target, behavior: 'smooth' });
    }

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        tocLinks.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + entry.target.id;
          a.classList.toggle('is-current', on);
          if (on) keepActiveVisible(a);
        });
      });
    }, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });

    sections.forEach(function (s) { spy.observe(s); });
  }
})();
