/* 好站口袋 · 侧边栏：根据分类数据生成导航、折叠/抽屉交互、底部卡片 */
(function () {
  var cats = window.HZK_CATS || [];
  var sites = window.HZK_SITES || [];
  var mount = document.getElementById('sidebar');
  if (!mount) return;

  var S = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
  var E = '</svg>';
  var ICONS = {
    home: S + '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>' + E,
    "AI 工具": S + '<path d="M12 3l1.9 4.8L18.8 9.7l-4.9 1.9L12 16.4l-1.9-4.8L5.2 9.7l4.9-1.9z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>' + E,
    "设计灵感": S + '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/>' + E,
    "开发编程": S + '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>' + E,
    "学习提升": S + '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>' + E,
    "效率办公": S + '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 12l3 3 5-6"/>' + E,
    "图片视频": S + '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>' + E,
    "资源素材": S + '<path d="M12 2l9 5-9 5-9-5 9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 17l9 5 9-5"/>' + E,
    "社区资讯": S + '<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.7-3.4A8.5 8.5 0 1 1 21 11.5z"/>' + E,
    "动漫游戏": S + '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="12" r="1"/><circle cx="18.5" cy="14" r="1"/>' + E,
    tools: S + '<path d="M14.7 6.3a4 4 0 0 0 5 5L21 21H3l8.2-8.2"/><path d="M9 3l6 6"/><path d="M14.5 3.5l6 6"/>' + E,
    toolbox: S + '<rect x="3" y="8" width="18" height="12" rx="3"/><path d="M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>' + E,
    collapse: S + '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16"/><path d="M15 10l-2 2 2 2"/>' + E,
    arrow: S + '<path d="M7 17L17 7"/><path d="M8 7h9v9"/>' + E
  };
  function icon(name) { return ICONS[name] || ICONS.home; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }
  function countOf(name) { return sites.filter(function (s) { return s.c === name; }).length; }
  function catUrl(name) { return 'category.html?cat=' + encodeURIComponent(name); }

  var page = document.body.getAttribute('data-page') || 'home';
  var activeCat = '';
  if (page === 'category') {
    activeCat = new URLSearchParams(location.search).get('cat') || (cats[0] && cats[0].name) || '';
  }

  var linkHtml = function (href, iconName, text, count, active, extra) {
    return '<a class="side-link' + (active ? ' active' : '') + '" href="' + href + '"' + (extra || '') + '>' +
      icon(iconName) + '<span class="side-text">' + esc(text) + '</span>' +
      (count != null ? '<span class="side-count">' + count + '</span>' : '') + '</a>';
  };

  mount.innerHTML =
    '<div class="side-head">' +
      '<a class="logo" href="index.html" aria-label="好站口袋 首页">' +
        '<span class="logo-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h12V13a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V3.5z"/><path d="M9.5 8.5h5"/></svg></span>' +
        '<span>好站口袋</span>' +
      '</a>' +
    '</div>' +
    '<nav class="side-nav" aria-label="分类导航">' +
      linkHtml('index.html', 'home', '全部好站', sites.length, page === 'home') +
      '<div class="side-sep" role="separator"></div>' +
      cats.map(function (c) {
        return linkHtml(catUrl(c.name), c.name, c.name, countOf(c.name), page === 'category' && activeCat === c.name);
      }).join('') +
      '<div class="side-sep" role="separator"></div>' +
      linkHtml('tools.html', 'tools', '口袋工具', 4, page === 'tools') +
    '</nav>' +
    '<div class="side-foot">' +
      '<a class="side-promo" href="tools.html">' +
        '<span class="promo-kicker">本站自制 · 4 个小工具</span>' +
        '<b>口袋工具箱</b>' +
        '<p>JSON 格式化、时间戳转换、编解码、图片压缩，纯浏览器本地运行</p>' +
        '<span class="promo-arrow">' + icon('arrow') + '</span>' +
      '</a>' +
      '<button class="side-collapse" id="collapseBtn" type="button">' + icon('collapse') + '折叠侧栏</button>' +
    '</div>';

  /* ===== 折叠 / 抽屉交互 ===== */
  var body = document.body;
  var KEY = 'hzk-side-collapsed';
  var toggleBtn = document.getElementById('sideToggle');
  var mask = document.getElementById('sideMask');
  var mq = window.matchMedia('(max-width: 900px)');

  try {
    if (localStorage.getItem(KEY) === '1') body.classList.add('side-collapsed');
  } catch (e) {}

  function syncAria() {
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', mq.matches ? body.classList.contains('side-open') : !body.classList.contains('side-collapsed'));
    }
  }
  function closeDrawer() { body.classList.remove('side-open'); syncAria(); }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      if (mq.matches) {
        body.classList.toggle('side-open');
      } else {
        body.classList.toggle('side-collapsed');
        try { localStorage.setItem(KEY, body.classList.contains('side-collapsed') ? '1' : '0'); } catch (e) {}
      }
      syncAria();
    });
  }
  var collapseBtn = document.getElementById('collapseBtn');
  if (collapseBtn) {
    collapseBtn.addEventListener('click', function () {
      if (mq.matches) {
        closeDrawer();
      } else {
        body.classList.add('side-collapsed');
        try { localStorage.setItem(KEY, '1'); } catch (e) {}
        syncAria();
      }
    });
  }
  if (mask) mask.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });
  var onChange = function () { if (!mq.matches) body.classList.remove('side-open'); syncAria(); };
  if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
  syncAria();
})();
