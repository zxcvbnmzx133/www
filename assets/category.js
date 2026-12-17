/* 好站口袋 · 分类页：按 ?cat=分类名 渲染该分类下的子分类分组 */
(function () {
  var cats = window.HZK_CATS || [];
  var sites = window.HZK_SITES || [];
  var colorOf = {};
  cats.forEach(function (c) { colorOf[c.name] = c.color; });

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
  function cardHtml(s, color) {
    color = color || colorOf[s.c] || 'var(--muted)';
    return '<a class="card" href="' + esc(s.u) + '" target="_blank" rel="noopener noreferrer" style="--c:' + color + '" title="' + esc(s.n + ' · ' + s.d) + '">' +
      '<span class="tile" aria-hidden="true">' + esc(s.n.trim().charAt(0)) + '</span>' +
      '<div class="card-title"><h3>' + esc(s.n) + '</h3><div class="host">' + esc(hostOf(s.u)) + '</div></div>' +
      '<p class="desc">' + esc(s.d) + '</p>' +
      '<div class="card-bottom"><span class="tag" style="--c:' + color + '">' + esc(s.s || s.c) + '</span>' +
        '<span class="go">访问<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg></span>' +
      '</div></a>';
  }

  var wanted = new URLSearchParams(location.search).get('cat');
  var cat = cats.filter(function (c) { return c.name === wanted; })[0] || cats[0];
  if (!cat) return;

  document.title = cat.name + ' · 好站口袋';
  document.getElementById('crumbCat').textContent = cat.name;
  document.getElementById('catDot').style.setProperty('--c', cat.color);
  document.getElementById('catTitle').textContent = cat.name;
  document.getElementById('catDesc').textContent = cat.desc || '';

  var list = sites.filter(function (s) { return s.c === cat.name; });

  /* 按子分类分组（保持数据里的顺序） */
  var order = [], groups = {};
  list.forEach(function (s) {
    var k = s.s || '其他';
    if (!groups[k]) { groups[k] = []; order.push(k); }
    groups[k].push(s);
  });

  /* 顶部小标签：子分类锚点 + 数量 */
  var meta = document.getElementById('catMeta');
  meta.innerHTML = '<span class="cat-count">共 ' + list.length + ' 个网站</span>' +
    order.map(function (k, i) {
      return '<a href="#g-' + i + '">' + esc(k) + ' · ' + groups[k].length + '</a>';
    }).join('');

  document.getElementById('groups').innerHTML = order.map(function (k, i) {
    return '<section class="cat-section cat-group" id="g-' + i + '">' +
      '<div class="cat-head">' +
        '<div class="cat-title"><span class="cat-dot" style="--c:' + cat.color + '"></span><h2>' + esc(k) + '</h2>' +
          '<span class="cat-count">' + groups[k].length + ' 个网站</span></div>' +
      '</div>' +
      '<div class="grid">' + groups[k].map(function (s) { return cardHtml(s, cat.color); }).join('') + '</div>' +
    '</section>';
  }).join('');

  /* 上一个 / 下一个分类 */
  var idx = cats.indexOf(cat);
  var prev = cats[(idx - 1 + cats.length) % cats.length];
  var next = cats[(idx + 1) % cats.length];
  document.getElementById('prevCat').href = catUrl(prev.name);
  document.getElementById('prevCat').textContent = '← ' + prev.name;
  document.getElementById('nextCat').href = catUrl(next.name);
  document.getElementById('nextCat').textContent = next.name + ' →';
})();
