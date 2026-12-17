/* 悠悠的口袋 · 首页：分类板块（子分类标签 + 查看更多）+ 全站搜索 */
(function () {
  var cats = window.HZK_CATS || [];
  var sites = window.HZK_SITES || [];
  var colorOf = {};
  cats.forEach(function (c) { colorOf[c.name] = c.color; });

  var sectionsEl = document.getElementById('sections');
  var chipBox = document.getElementById('chips');
  var search = document.getElementById('search');
  var clearBtn = document.getElementById('searchClear');
  var heroCount = document.getElementById('heroCount');

  var keyword = '';
  var subPick = {};
  var HOME_LIMIT = 8;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }
  function hostOf(u) {
    try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
  }
  function catUrl(name) {
    return 'category.html?cat=' + encodeURIComponent(name);
  }
  function sitesOf(name) {
    return sites.filter(function (s) { return s.c === name; });
  }
  function subsOf(name) {
    var seen = {}, out = [];
    sitesOf(name).forEach(function (s) {
      var k = s.s || '其他';
      if (!seen[k]) { seen[k] = 1; out.push(k); }
    });
    return out;
  }

  function cardHtml(s, showTag) {
    var color = colorOf[s.c] || 'var(--muted)';
    if (showTag === undefined) showTag = true;
    var tag = showTag
      ? '<span class="tag" style="--c:' + color + '">' + esc(s.s || s.c) + '</span>'
      : '';
    return '<a class="card" href="' + esc(s.u) + '" target="_blank" rel="noopener noreferrer" style="--c:' + color + '" title="' + esc(s.n + ' · ' + s.d) + '">' +
      '<span class="tile" aria-hidden="true">' + esc(s.n.trim().charAt(0)) + '</span>' +
      '<div class="card-title"><h3>' + esc(s.n) + '</h3><div class="host">' + esc(hostOf(s.u)) + '</div></div>' +
      '<p class="desc">' + esc(s.d) + '</p>' +
      '<div class="card-bottom' + (tag ? '' : ' only-go') + '">' + tag +
        '<span class="go">访问<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg></span>' +
      '</div></a>';
  }

  /* 顶部分类快捷跳转 */
  function renderChips() {
    chipBox.innerHTML = cats.map(function (c, i) {
      return '<a class="chip" href="#cat-' + i + '" style="--c:' + c.color + '">' +
        '<span class="swatch"></span>' + esc(c.name) + '<span class="count">' + sitesOf(c.name).length + '</span></a>';
    }).join('');
  }

  function matchesKeyword(s, words) {
    var hay = (s.n + ' ' + s.d + ' ' + s.c + ' ' + (s.s || '') + ' ' + hostOf(s.u)).toLowerCase();
    return words.every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function subTabsHtml(cat, subs, chosen) {
    if (subs.length < 2) return '';
    var all = ['全部'].concat(subs);
    return '<div class="subtabs" role="tablist" aria-label="' + esc(cat.name) + ' 子分类">' + all.map(function (name) {
      var active = name === chosen;
      return '<button type="button" role="tab" aria-selected="' + active + '" class="subtab' + (active ? ' active' : '') + '" data-cat="' + esc(cat.name) + '" data-sub="' + esc(name) + '">' + esc(name) + '</button>';
    }).join('') + '</div>';
  }

  function sectionHtml(cat, idx) {
    var all = sitesOf(cat.name);
    var subs = subsOf(cat.name);
    var chosen = subPick[cat.name] || '全部';
    var list = chosen === '全部' ? all : all.filter(function (s) { return (s.s || '其他') === chosen; });
    var shown = chosen === '全部' ? list.slice(0, HOME_LIMIT) : list;
    // 选中某个子分类时，卡片上不再重复显示同一个子分类标签
    var showTag = chosen === '全部';
    var rest = chosen === '全部' ? all.length - shown.length : 0;
    var moreRow = rest > 0
      ? '<a class="more-row" href="' + catUrl(cat.name) + '">这一栏还有 ' + rest + ' 个网站，查看全部 ' + all.length + ' 个 →</a>'
      : '';
    return '<section class="cat-section container" id="cat-' + idx + '">' +
      '<div class="cat-head">' +
        '<div class="cat-title"><span class="cat-dot" style="--c:' + cat.color + '"></span><h2>' + esc(cat.name) + '</h2>' +
          '<span class="cat-count">' + all.length + ' 个网站</span></div>' +
        '<a class="more-link" href="' + catUrl(cat.name) + '">查看更多 →</a>' +
      '</div>' +
      subTabsHtml(cat, subs, chosen) +
      '<div class="grid">' + shown.map(function (s) { return cardHtml(s, showTag); }).join('') + '</div>' +
      moreRow +
    '</section>';
  }

  function searchSectionHtml(words) {
    var list = sites.filter(function (s) { return matchesKeyword(s, words); });
    var head = '<div class="cat-head">' +
      '<div class="cat-title"><span class="cat-dot" style="--c:var(--brand)"></span><h2>搜索结果</h2>' +
        '<span class="cat-count">“' + esc(keyword) + '” · ' + list.length + ' 个网站</span></div>' +
      '<button type="button" class="more-link link-btn" id="resetBtn">清空搜索</button>' +
    '</div>';
    if (!list.length) {
      return '<section class="cat-section container" id="searchResult">' + head +
        '<div class="empty"><strong>没找到匹配的站点</strong>换个关键词试试：比如「简历」「字体」「流程图」「番剧」。</div></section>';
    }
    return '<section class="cat-section container" id="searchResult">' + head +
      '<div class="grid">' + list.map(cardHtml).join('') + '</div></section>';
  }

  function render() {
    heroCount.textContent = sites.length + ' 个好站 · ' + cats.length + ' 大分类 · 持续增补中';
    clearBtn.classList.toggle('show', !!keyword);
    if (keyword) {
      var words = keyword.toLowerCase().split(/\s+/).filter(Boolean);
      sectionsEl.innerHTML = searchSectionHtml(words);
      return;
    }
    sectionsEl.innerHTML = cats.map(sectionHtml).join('');
  }

  sectionsEl.addEventListener('click', function (e) {
    var tab = e.target.closest('.subtab');
    if (tab) {
      subPick[tab.getAttribute('data-cat')] = tab.getAttribute('data-sub');
      render();
      return;
    }
    if (e.target.closest('#resetBtn')) {
      search.value = '';
      keyword = '';
      render();
      search.focus();
    }
  });

  search.addEventListener('input', function () {
    keyword = search.value.trim();
    render();
  });

  document.addEventListener('keydown', function (e) {
    var tag = (document.activeElement && document.activeElement.tagName) || '';
    var typing = tag === 'INPUT' || tag === 'TEXTAREA';
    if (e.key === '/' && !typing) {
      e.preventDefault();
      search.focus();
      search.select();
    }
    if (e.key === 'Escape' && document.activeElement === search && search.value) {
      search.value = '';
      keyword = '';
      render();
    }
  });

  clearBtn.addEventListener('click', function () {
    search.value = '';
    keyword = '';
    render();
    search.focus();
  });

  renderChips();
  render();
})();
