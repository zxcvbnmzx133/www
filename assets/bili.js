/* 好站口袋 · 独立工具页 bili.html：B 站视频 → VRChat 播放器
 * 前端只负责收集链接和展示结果；解析与视频流转发由独立的 bili-vrc Worker 完成（源码在工作区 bili-vrc/）。
 * 部署好 Worker 后若它的地址不是下面的默认值，把 API_BASE 改掉，或在加载本文件前设置 window.HZK_BILI_API。
 */
(function () {
  var root = document.getElementById('bili');
  if (!root) return;
  /* Worker 地址候选：账户子域换过之后，新旧地址都先试一遍，哪个能连上用哪个。
     若换过自定义域名，把地址设到 window.HZK_BILI_API 即可优先使用。 */
  var API_BASES = [];
  (function () {
    var custom = String(window.HZK_BILI_API || '').replace(/\/+$/, '');
    if (custom) API_BASES.push(custom);
    API_BASES.push('https://bili-vrc.yoouu106698.workers.dev', 'https://bili-vrc.2550615034.workers.dev');
  })();
  var API_BASE = API_BASES[0];
  var activeBase = '';

  function $(id) { return document.getElementById(id); }
  var inp = $('biliIn'), go = $('biliGo'), status = $('biliStatus'), result = $('biliResult');
  var qnBox = $('biliQn'), cover = $('biliCover'), title = $('biliTitle'), tags = $('biliTags');
  var pageRow = $('biliPageRow'), pageSel = $('biliPage'), out = $('biliOut'), copyBtn = $('biliCopy'), note = $('biliNote');
  if (!inp || !go || !result) return;

  var qn = 64, lastRaw = '', page = 1, busy = false;

  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function fmtDur(sec) {
    sec = Math.round(sec || 0);
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    return h > 0 ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
  }
  function setStatus(msg, type) {
    status.textContent = msg || '';
    status.className = 'status' + (type ? ' ' + type : '');
  }
  function setQn(v) {
    qn = v;
    var bs = qnBox.getElementsByTagName('button');
    for (var i = 0; i < bs.length; i++) {
      bs[i].className = parseInt(bs[i].getAttribute('data-qn'), 10) === v ? 'on' : '';
    }
  }

  function doResolve(raw, p) {
    raw = String(raw || '').trim();
    if (!raw) { setStatus('先粘贴 B 站视频链接或分享文本', 'err'); inp.focus(); return; }
    if (busy) return;
    busy = true;
    lastRaw = raw;
    go.disabled = true; go.textContent = '解析中…';
    setStatus('正在解析视频信息…');
    var query = 'url=' + encodeURIComponent(raw) + '&qn=' + qn + '&p=' + (p || 1);
    var bases = activeBase
      ? [activeBase].concat(API_BASES.filter(function (b) { return b !== activeBase; }))
      : API_BASES.slice();
    var idx = 0;
    function tryNext() {
      if (idx >= bases.length) return Promise.reject(new Error('Failed to fetch'));
      var base = bases[idx++];
      return fetch(base + '/api/resolve?' + query).then(function (r) {
        return r.json().catch(function () {
          throw new Error('解析服务返回了看不懂的内容（HTTP ' + r.status + '）');
        });
      }).then(function (d) {
        if (d && d.ok) { activeBase = base; API_BASE = base; }
        return d;
      }, function (err) {
        if (/看不懂/.test(String((err && err.message) || ''))) throw err;
        return tryNext();
      });
    }
    tryNext().then(function (d) {
      busy = false; go.disabled = false; go.textContent = '解析';
      if (!d || !d.ok) {
        result.hidden = true;
        setStatus((d && d.error) || '解析失败，请稍后再试', 'err');
        return;
      }
      page = d.page || 1;
      render(d);
    }).catch(function (e) {
      busy = false; go.disabled = false; go.textContent = '解析';
      result.hidden = true;
      var msg = (e && e.message) || String(e);
      if (/Failed to fetch|NetworkError|Load failed|NetworkError when attempting/i.test(msg)) {
        setStatus('连不上解析服务（试过 ' + API_BASES.join(' 和 ') + '）。请确认 bili-vrc Worker 已经部署、地址填对，或者稍后再试。', 'err');
      } else {
        setStatus('解析失败：' + msg, 'err');
      }
    });
  }

  function render(d) {
    result.hidden = false;
    if (d.cover) { cover.src = d.cover; cover.style.visibility = 'visible'; }
    else { cover.removeAttribute('src'); cover.style.visibility = 'hidden'; }
    title.textContent = d.title || '';

    var list = [];
    if (d.owner) list.push('UP 主：' + d.owner);
    list.push('时长 ' + fmtDur(d.duration));
    if (d.pages && d.pages.length > 1) list.push('P' + d.page + ' / 共 ' + d.pages.length + 'P');
    list.push('实际清晰度 ' + d.qualityLabel);
    if (d.size) list.push('约 ' + (d.size / 1048576).toFixed(1) + ' MB');
    tags.innerHTML = '';
    for (var i = 0; i < list.length; i++) {
      var s = document.createElement('span');
      s.textContent = list[i];
      tags.appendChild(s);
    }

    if (d.pages && d.pages.length > 1) {
      pageRow.hidden = false;
      pageSel.innerHTML = '';
      for (var j = 0; j < d.pages.length; j++) {
        var pg = d.pages[j];
        var o = document.createElement('option');
        o.value = pg.page;
        o.textContent = 'P' + pg.page + (pg.part ? ' · ' + pg.part : '') + (pg.duration ? '（' + fmtDur(pg.duration) + '）' : '');
        if (pg.page === d.page) o.selected = true;
        pageSel.appendChild(o);
      }
    } else {
      pageRow.hidden = true;
      pageSel.innerHTML = '';
    }

    out.value = API_BASE + d.playPath;
    note.textContent = (d.quality < d.requestQn)
      ? '你选了更高的清晰度，但未登录状态下只能拿到 ' + d.qualityLabel + '，已自动降到这个档位；想更稳可以手动切 480P / 360P。'
      : '把上面这串地址复制下来，粘进 VRChat 播放器的 URL 输入框即可。地址长期有效，下次再用同一个地址也能正常播放。';
    setStatus('解析成功，复制下面的播放地址就行。', 'ok');
  }

  function copyOut() {
    var text = out.value;
    if (!text) return;
    function done(ok) {
      if (ok) {
        copyBtn.textContent = '已复制 ✓';
        setTimeout(function () { copyBtn.textContent = '复制'; }, 1600);
      } else {
        setStatus('浏览器不让自动复制，请手动全选地址复制', 'err');
      }
    }
    function fallback() {
      out.focus(); out.select();
      try { out.setSelectionRange(0, 99999); } catch (e) {}
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e2) {}
      done(ok);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else {
      fallback();
    }
  }

  go.addEventListener('click', function () { doResolve(inp.value, 1); });
  copyBtn.addEventListener('click', copyOut);
  out.addEventListener('focus', function () { out.select(); });
  qnBox.addEventListener('click', function (e) {
    var b = e.target;
    if (!b || b.tagName !== 'BUTTON') return;
    setQn(parseInt(b.getAttribute('data-qn'), 10));
    if (lastRaw) doResolve(lastRaw, page);
  });
  pageSel.addEventListener('change', function () {
    if (lastRaw) doResolve(lastRaw, parseInt(pageSel.value, 10) || 1);
  });
  inp.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') doResolve(inp.value, 1);
  });
})();
