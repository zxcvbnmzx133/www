/* 好站口袋 · 侧边栏：根据分类数据生成导航、桌面折叠为图标栏 / 移动端抽屉、底部卡片与悬浮提示 */
(function () {
  var cats = window.HZK_CATS || [];
  var sites = window.HZK_SITES || [];
  var mount = document.getElementById('sidebar');
  if (!mount) return;

  var body = document.body;
  var KEY = 'hzk-side-collapsed';
  var mq = window.matchMedia('(max-width: 900px)');

  /* 先恢复折叠状态，再渲染内容，避免页面初次绘制时闪一下 */
  try {
    if (localStorage.getItem(KEY) === '1') body.classList.add('side-collapsed');
  } catch (e) {}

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
    "我的世界": S + '<path d="M12 2l9 5v10l-9 5-9-5V7l9-5z"/><path d="M3 7l9 5 9-5"/><path d="M12 12v10"/>' + E,
    "VRChat": S + '<rect x="3" y="8" width="18" height="9" rx="4.5"/><path d="M8 11v3M6.5 12.5h3"/><circle cx="15.5" cy="12" r="1"/><path d="M4 4.5h16"/>' + E,
    "游戏娱乐": S + '<rect x="6" y="10" width="12" height="8" rx="4"/><path d="M9.5 13v2M8.5 14h2"/><circle cx="15" cy="14" r=".8"/><path d="M8 10l1-4h6l1 4"/>' + E,
    tools: S + '<path d="M14.7 6.3a4 4 0 0 0 5 5L21 21H3l8.2-8.2"/><path d="M9 3l6 6"/><path d="M14.5 3.5l6 6"/>' + E,
    bili: S + '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.2l5.2 2.8L10 14.8z"/>' + E,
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
  function tip(text) { return ' data-tip="' + esc(text) + '"'; }

  var page = body.getAttribute('data-page') || 'home';
  var activeCat = '';
  if (page === 'category') {
    activeCat = new URLSearchParams(location.search).get('cat') || (cats[0] && cats[0].name) || '';
  }

  /* 侧栏只列主要分类，避免一列太长显得拥挤；没列出的分类在首页顶部标签、首页板块和分类页底部翻页里都能进。
     想换哪几个显示，改下面这个隐藏名单即可（进入对应分类页时会临时显示当前分类，保证高亮不丢）。 */
  var SIDEBAR_HIDE = ['设计灵感', '资源素材', '社区资讯'];
  var sideCats = cats.filter(function (c) {
    return SIDEBAR_HIDE.indexOf(c.name) < 0 || (page === 'category' && c.name === activeCat);
  });

  var linkHtml = function (href, iconName, text, count, active) {
    var label = text + (count != null ? ' · ' + count + ' 个网站' : '');
    return '<a class="side-link' + (active ? ' active' : '') + '" href="' + href + '"' + tip(label) +
      (active ? ' aria-current="page"' : '') + '>' +
      icon(iconName) + '<span class="side-text">' + esc(text) + '</span>' +
      (count != null ? '<span class="side-count">' + count + '</span>' : '') + '</a>';
  };

  mount.innerHTML =
    '<div class="side-head">' +
      '<a class="logo" href="index.html" aria-label="好站口袋 首页"' + tip('好站口袋 · 回到首页') + '>' +
        '<span class="logo-mark" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3.5h12V13a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5V3.5z"/><path d="M9.5 8.5h5"/></svg></span>' +
        '<span class="logo-text">好站口袋</span>' +
      '</a>' +
    '</div>' +
    '<nav class="side-nav" aria-label="分类导航">' +
      linkHtml('index.html', 'home', '全部好站', sites.length, page === 'home') +
      '<div class="side-sep" role="separator"></div>' +
      sideCats.map(function (c) {
        return linkHtml(catUrl(c.name), c.name, c.name, countOf(c.name), page === 'category' && activeCat === c.name);
      }).join('') +
      '<div class="side-sep" role="separator"></div>' +
      linkHtml('tools.html', 'toolbox', '口袋工具', 4, page === 'tools') +
      linkHtml('bili.html', 'bili', 'B 站 → VRChat', null, page === 'bili') +
    '</nav>' +
    '<div class="side-foot">' +
      '<a class="side-promo" href="tools.html"' + tip('口袋工具箱 · 4 个小工具') + '>' +
        '<span class="promo-mini" aria-hidden="true">' + icon('toolbox') + '</span>' +
        '<span class="promo-body">' +
          '<span class="promo-kicker">4 个小工具 · 持续更新</span>' +
          '<b>口袋工具箱</b>' +
          '<span class="promo-desc">JSON、时间戳、编解码、图片压缩</span>' +
        '</span>' +
        '<span class="promo-arrow" aria-hidden="true">' + icon('arrow') + '</span>' +
      '</a>' +
      '<button class="side-collapse" id="collapseBtn" type="button">' + icon('collapse') +
        '<span class="collapse-text">折叠侧栏</span></button>' +
    '</div>';

  /* ===== 悬浮提示（折叠成图标栏时显示名称） ===== */
  var tipEl = document.createElement('div');
  tipEl.className = 'side-tip';
  tipEl.setAttribute('role', 'tooltip');
  document.body.appendChild(tipEl);
  var tipFor = null;

  function canTip() { return body.classList.contains('side-collapsed') && !mq.matches; }
  function showTip(el) {
    var text = el.getAttribute('data-tip');
    if (!text || !canTip()) return;
    tipFor = el;
    tipEl.textContent = text;
    var r = el.getBoundingClientRect();
    tipEl.style.left = Math.round(r.right + 10) + 'px';
    tipEl.style.top = Math.round(r.top + r.height / 2) + 'px';
    tipEl.classList.add('show');
  }
  function hideTip() { tipFor = null; tipEl.classList.remove('show'); }

  mount.addEventListener('mouseover', function (e) {
    var el = e.target.closest ? e.target.closest('[data-tip]') : null;
    if (el && el !== tipFor) showTip(el);
  });
  mount.addEventListener('mouseout', function (e) {
    var el = e.target.closest ? e.target.closest('[data-tip]') : null;
    if (el && el === tipFor && !(e.relatedTarget && el.contains(e.relatedTarget))) hideTip();
  });
  mount.addEventListener('focusin', function (e) {
    var el = e.target.closest ? e.target.closest('[data-tip]') : null;
    if (el) showTip(el);
  });
  mount.addEventListener('focusout', hideTip);
  window.addEventListener('scroll', hideTip, true);
  window.addEventListener('resize', hideTip);

  /* ===== 折叠 / 抽屉交互 ===== */
  var toggleBtn = document.getElementById('sideToggle');
  var mask = document.getElementById('sideMask');
  var collapseBtn = document.getElementById('collapseBtn');
  var collapseText = collapseBtn ? collapseBtn.querySelector('.collapse-text') : null;

  function isCollapsed() { return body.classList.contains('side-collapsed'); }
  function closeDrawer() { body.classList.remove('side-open'); hideTip(); sync(); }

  function sync() {
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', String(mq.matches ? body.classList.contains('side-open') : !isCollapsed()));
      toggleBtn.setAttribute('aria-label', mq.matches ? '打开导航菜单' : (isCollapsed() ? '展开侧栏' : '折叠侧栏'));
    }
    if (collapseBtn) {
      var label = mq.matches ? '关闭侧栏' : (isCollapsed() ? '展开侧栏' : '折叠侧栏');
      collapseBtn.setAttribute('aria-label', label);
      collapseBtn.setAttribute('data-tip', label);
      if (collapseText) collapseText.textContent = label;
    }
  }

  function setCollapsed(v) {
    body.classList.toggle('side-collapsed', v);
    try { localStorage.setItem(KEY, v ? '1' : '0'); } catch (e) {}
    hideTip();
    sync();
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      if (mq.matches) {
        body.classList.toggle('side-open');
        hideTip();
        sync();
      } else {
        setCollapsed(!isCollapsed());
      }
    });
  }
  if (collapseBtn) {
    collapseBtn.addEventListener('click', function () {
      if (mq.matches) closeDrawer();
      else setCollapsed(!isCollapsed());
    });
  }
  if (mask) mask.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });
  var onChange = function () {
    if (!mq.matches) body.classList.remove('side-open');
    hideTip();
    sync();
  };
  if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
  sync();
})();
