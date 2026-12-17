/* 好站口袋 · 首页交互：渲染、搜索、分类筛选 */
(function () {
  var cats = window.HZK_CATS || [];
  var sites = window.HZK_SITES || [];
  var colorOf = {};
  cats.forEach(function (c) { colorOf[c.name] = c.color; });

  var grid = document.getElementById('grid');
  var chipBox = document.getElementById('chips');
  var search = document.getElementById('search');
  var clearBtn = document.getElementById('searchClear');
  var meta = document.getElementById('resultMeta');
  var heroCount = document.getElementById('heroCount');
  var sectionTitle = document.getElementById('sectionTitle');

  var activeCat = '全部';
  var keyword = '';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }
  function hostOf(u) {
    try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
  }
  function countOf(cat) {
    if (cat === '全部') return sites.length;
    return sites.filter(function (s) { return s.c === cat; }).length;
  }

  /* 顶部分类 chips */
  function renderChips() {
    var all = ['全部'].concat(cats.map(function (c) { return c.name; }));
    chipBox.innerHTML = all.map(function (name) {
      var color = colorOf[name] || 'var(--muted)';
      var sw = name === '全部' ? '' : '<span class="swatch" style="--c:' + color + '"></span>';
      var active = name === activeCat ? ' active' : '';
      return '<button type="button" class="chip' + active + '" data-cat="' + esc(name) + '" aria-pressed="' + (name === activeCat) + '">' +
        sw + esc(name) + '<span class="count">' + countOf(name) + '</span></button>';
    }).join('');
  }

  function matches(s) {
    if (activeCat !== '全部' && s.c !== activeCat) return false;
    if (!keyword) return true;
    var hay = (s.n + ' ' + s.d + ' ' + s.c + ' ' + hostOf(s.u)).toLowerCase();
    var words = keyword.toLowerCase().split(/\s+/).filter(Boolean);
    return words.every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function cardHtml(s) {
    var color = colorOf[s.c] || 'var(--muted)';
    return '<a class="card" href="' + esc(s.u) + '" target="_blank" rel="noopener noreferrer" style="--c:' + color + '" title="' + esc(s.n + ' · ' + s.d) + '">' +
      '<div class="card-top">' +
        '<span class="tile" aria-hidden="true">' + esc(s.n.trim().charAt(0)) + '</span>' +
        '<div class="card-top-text"><h3>' + esc(s.n) + '</h3><div class="host">' + esc(hostOf(s.u)) + '</div></div>' +
      '</div>' +
      '<p class="desc">' + esc(s.d) + '</p>' +
      '<div class="card-bottom"><span class="tag" style="--c:' + color + '">' + esc(s.c) + '</span>' +
        '<span class="go">访问<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg></span>' +
      '</div></a>';
  }

  function render() {
    var list = sites.filter(matches);
    if (list.length) {
      grid.innerHTML = list.map(cardHtml).join('');
    } else {
      grid.innerHTML = '<div class="empty"><strong>没找到匹配的站点</strong>换个关键词试试，或者看看别的分类。<br><button type="button" id="resetBtn">清空筛选，看全部</button></div>';
    }
    var base = activeCat === '全部' ? '全部好站' : activeCat;
    sectionTitle.textContent = keyword ? '搜索结果' : base;
    meta.textContent = keyword
      ? '“' + keyword + '” · 找到 ' + list.length + ' 个'
      : '共 ' + list.length + ' 个站点';
    heroCount.textContent = sites.length + ' 个精选站点，持续增补中';
    clearBtn.classList.toggle('show', !!keyword);
  }

  chipBox.addEventListener('click', function (e) {
    var btn = e.target.closest('.chip');
    if (!btn) return;
    activeCat = btn.getAttribute('data-cat');
    renderChips();
    render();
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

  grid.addEventListener('click', function (e) {
    if (e.target && e.target.id === 'resetBtn') {
      activeCat = '全部';
      keyword = '';
      search.value = '';
      renderChips();
      render();
    }
  });

  renderChips();
  render();
})();
