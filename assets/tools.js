/* 悠悠的口袋 · 工具箱逻辑（全部本地运行，不发起任何网络请求） */
(function () {
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }
  function setStatus(el, msg, type) {
    el.textContent = msg || '';
    el.className = 'status' + (type ? ' ' + type : '');
  }
  function copyText(text, onDone) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (onDone) onDone(ok);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () {
        if (onDone) onDone(true);
      }, fallback);
    } else {
      fallback();
    }
  }

  /* ========== 1. JSON 格式化 ========== */
  (function () {
    var input = $('jsonIn'), output = $('jsonOut'), status = $('jsonStatus'), indentSel = $('jsonIndent');
    if (!input) return;

    function indentValue() {
      var v = indentSel.value;
      return v === 'tab' ? '\t' : parseInt(v, 10);
    }
    function run(mode) {
      var raw = input.value.trim();
      if (!raw) { setStatus(status, '先粘贴一段 JSON 再试', 'err'); return; }
      var data;
      try {
        data = JSON.parse(raw);
      } catch (e) {
        setStatus(status, '解析失败：' + e.message, 'err');
        output.value = '';
        return;
      }
      var result = mode === 'min'
        ? JSON.stringify(data)
        : JSON.stringify(data, null, indentValue());
      output.value = result;
      var lines = result.split('\n').length;
      setStatus(status, (mode === 'min' ? '压缩完成' : '格式化完成') + ' · ' + lines + ' 行 · ' + result.length + ' 个字符', 'ok');
    }

    $('jsonFmt').addEventListener('click', function () { run('fmt'); });
    $('jsonMin').addEventListener('click', function () { run('min'); });
    $('jsonCopy').addEventListener('click', function () {
      if (!output.value) { setStatus(status, '还没有可复制的结果', 'err'); return; }
      copyText(output.value, function (ok) {
        setStatus(status, ok ? '结果已复制到剪贴板' : '复制失败，请手动全选复制', ok ? 'ok' : 'err');
      });
    });
    $('jsonClear').addEventListener('click', function () {
      input.value = ''; output.value = '';
      setStatus(status, '', '');
      input.focus();
    });
    indentSel.addEventListener('change', function () {
      if (output.value) run('fmt');
    });
    input.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); run('fmt'); }
    });
  })();

  /* ========== 2. 时间戳转换 ========== */
  (function () {
    var nowEl = $('nowSec');
    if (!nowEl) return;
    var tsIn = $('tsIn'), tsOut = $('tsOut'), dtIn = $('dtIn'), dtOut = $('dtOut'), status = $('timeStatus');

    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function fmtLocal(d) {
      return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' +
        pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
    }
    function fmtUTC(d) {
      return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()) + ' ' +
        pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) + ':' + pad(d.getUTCSeconds()) + ' UTC';
    }
    function fmtRelative(ms) {
      var diff = ms - Date.now();
      var abs = Math.abs(diff);
      var suffix = diff >= 0 ? '后' : '前';
      if (abs < 10000) return '刚刚';
      var units = [
        [31536000000, '年'], [2592000000, '个月'], [86400000, '天'],
        [3600000, '小时'], [60000, '分钟'], [1000, '秒']
      ];
      for (var i = 0; i < units.length; i++) {
        if (abs >= units[i][0]) {
          var v = Math.floor(abs / units[i][0]);
          return v + ' ' + units[i][1] + suffix;
        }
      }
      return '刚刚';
    }
    function kvRow(k, v) {
      return '<div class="kv"><span class="k">' + esc(k) + '</span><span class="v">' + esc(v) + '</span>' +
        '<button class="btn small copy-btn" type="button" data-copy="' + esc(v) + '">复制</button></div>';
    }

    function tick() {
      nowEl.textContent = Math.floor(Date.now() / 1000);
    }
    tick();
    setInterval(tick, 500);

    $('copyNowSec').addEventListener('click', function () {
      copyText(String(Math.floor(Date.now() / 1000)), function (ok) {
        setStatus(status, ok ? '已复制当前秒级时间戳' : '复制失败', ok ? 'ok' : 'err');
      });
    });
    $('copyNowMs').addEventListener('click', function () {
      copyText(String(Date.now()), function (ok) {
        setStatus(status, ok ? '已复制当前毫秒级时间戳' : '复制失败', ok ? 'ok' : 'err');
      });
    });

    tsIn.addEventListener('input', function () {
      var raw = tsIn.value.trim().replace(/[,\s]/g, '');
      if (!raw) { tsOut.innerHTML = ''; setStatus(status, '', ''); return; }
      if (!/^-?\d+$/.test(raw)) {
        tsOut.innerHTML = '';
        setStatus(status, '时间戳只能包含数字（10 位是秒，13 位是毫秒）', 'err');
        return;
      }
      if (raw.replace('-', '').length > 16) {
        tsOut.innerHTML = '';
        setStatus(status, '数字太长了，识别不了', 'err');
        return;
      }
      var num = Number(raw);
      var ms = Math.abs(num) >= 1e12 ? num : num * 1000;
      var d = new Date(ms);
      if (isNaN(d.getTime())) {
        tsOut.innerHTML = '';
        setStatus(status, '超出可识别的日期范围', 'err');
        return;
      }
      setStatus(status, Math.abs(num) >= 1e12 ? '按毫秒时间戳解析' : '按秒时间戳解析', 'ok');
      tsOut.innerHTML =
        kvRow('本地时间', fmtLocal(d)) +
        kvRow('UTC 时间', fmtUTC(d)) +
        kvRow('ISO 8601', d.toISOString()) +
        kvRow('相对现在', fmtRelative(d.getTime()));
    });

    function refreshFromPicker() {
      if (!dtIn.value) { dtOut.innerHTML = ''; return; }
      var d = new Date(dtIn.value);
      if (isNaN(d.getTime())) { dtOut.innerHTML = ''; setStatus(status, '日期格式无法识别', 'err'); return; }
      dtOut.innerHTML =
        kvRow('秒', String(Math.floor(d.getTime() / 1000))) +
        kvRow('毫秒', String(d.getTime())) +
        kvRow('ISO 8601', d.toISOString());
    }
    function resetPicker() {
      var now = new Date();
      dtIn.value = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate()) + 'T' +
        pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
      refreshFromPicker();
    }
    dtIn.addEventListener('input', refreshFromPicker);
    resetPicker();

    /* 复制按钮（事件委托） */
    $('time').addEventListener('click', function (e) {
      var btn = e.target.closest('.copy-btn');
      if (!btn) return;
      var text = btn.getAttribute('data-copy');
      copyText(text, function (ok) {
        if (!ok) return;
        var old = btn.textContent;
        btn.textContent = '已复制';
        setTimeout(function () { btn.textContent = old; }, 900);
      });
    });
  })();

  /* ========== 3. 编码解码 ========== */
  (function () {
    var input = $('codecIn'), output = $('codecOut'), status = $('codecStatus');
    if (!input) return;

    function b64Encode(str) {
      var bytes = new TextEncoder().encode(str);
      var bin = '';
      var chunk = 0x8000;
      for (var i = 0; i < bytes.length; i += chunk) {
        bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
      }
      return btoa(bin);
    }
    function b64Decode(str) {
      var clean = str.replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/');
      while (clean.length % 4) clean += '=';
      var bin = atob(clean);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
    }
    function run(kind) {
      var val = input.value;
      if (!val) { setStatus(status, '先输入一段文本', 'err'); return; }
      var result;
      try {
        if (kind === 'b64enc') { result = b64Encode(val); }
        else if (kind === 'b64dec') { result = b64Decode(val); }
        else if (kind === 'urlenc') { result = encodeURIComponent(val); }
        else { result = decodeURIComponent(val); }
      } catch (e) {
        output.value = '';
        setStatus(status, kind === 'b64dec' || kind === 'urldec'
          ? '解码失败：输入不是有效的 ' + (kind === 'b64dec' ? 'Base64' : 'URL 编码') + ' 文本'
          : '处理失败：' + e.message, 'err');
        return;
      }
      output.value = result;
      var names = { b64enc: 'Base64 编码完成', b64dec: 'Base64 解码完成', urlenc: 'URL 编码完成', urldec: 'URL 解码完成' };
      setStatus(status, names[kind] + ' · 共 ' + result.length + ' 个字符', 'ok');
    }

    document.querySelectorAll('[data-codec]').forEach(function (btn) {
      btn.addEventListener('click', function () { run(btn.getAttribute('data-codec')); });
    });
    $('codecCopy').addEventListener('click', function () {
      if (!output.value) { setStatus(status, '还没有可复制的结果', 'err'); return; }
      copyText(output.value, function (ok) {
        setStatus(status, ok ? '结果已复制到剪贴板' : '复制失败，请手动复制', ok ? 'ok' : 'err');
      });
    });
    $('codecClear').addEventListener('click', function () {
      input.value = ''; output.value = '';
      setStatus(status, '', '');
      input.focus();
    });
  })();

  /* ========== 4. 图片压缩 ========== */
  (function () {
    var drop = $('drop');
    if (!drop) return;
    var fileInput = $('file'), quality = $('quality'), qualityVal = $('qualityVal'), maxW = $('maxW'),
      formatSel = $('format'), doBtn = $('doCompress'), status = $('imgStatus'),
      resultBox = $('imgResult'), statsEl = $('imgStats'), prevBefore = $('prevBefore'), prevAfter = $('prevAfter'),
      downloadA = $('imgDownload');

    var state = { file: null, img: null, srcUrl: '', outUrl: '', origW: 0, origH: 0 };

    function fmtBytes(n) {
      if (n < 1024) return n + ' B';
      if (n < 1024 * 1024) return (n / 1024).toFixed(1) + ' KB';
      return (n / 1024 / 1024).toFixed(2) + ' MB';
    }
    function extOf(mime) {
      if (mime === 'image/webp') return 'webp';
      if (mime === 'image/png') return 'png';
      return 'jpg';
    }
    function targetType() {
      var f = formatSel.value;
      if (f === 'jpeg') return 'image/jpeg';
      if (f === 'webp') return 'image/webp';
      if (f === 'png') return 'image/png';
      var t = state.file && state.file.type;
      if (t === 'image/jpeg' || t === 'image/png' || t === 'image/webp') return t;
      return 'image/jpeg';
    }

    function compress() {
      if (!state.img) return;
      var type = targetType();
      var q = parseFloat(quality.value);
      var limit = parseInt(maxW.value, 10);
      var tw = state.origW, th = state.origH;
      if (limit > 0 && state.origW > limit) {
        tw = limit;
        th = Math.max(1, Math.round(state.origH * (limit / state.origW)));
      }
      var canvas = document.createElement('canvas');
      canvas.width = tw; canvas.height = th;
      var ctx = canvas.getContext('2d');
      if (type === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, tw, th);
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(state.img, 0, 0, tw, th);

      var isLossy = type === 'image/jpeg' || type === 'image/webp';
      canvas.toBlob(function (blob) {
        if (!blob) {
          setStatus(status, '压缩失败：当前浏览器不支持输出该格式，换个格式试试', 'err');
          return;
        }
        if (state.outUrl) URL.revokeObjectURL(state.outUrl);
        state.outUrl = URL.createObjectURL(blob);

        var before = state.file.size;
        var after = blob.size;
        var delta = before > 0 ? Math.round((before - after) / before * 100) : 0;
        var deltaHtml = delta >= 0
          ? '<span class="save">节省 ' + delta + '%</span>'
          : '<span class="grow">反而大了 ' + Math.abs(delta) + '%</span>';

        statsEl.innerHTML =
          '<span>原图 <b>' + fmtBytes(before) + '</b>（' + state.origW + '×' + state.origH + '）</span>' +
          '<span>压缩后 <b>' + fmtBytes(after) + '</b>（' + tw + '×' + th + '）</span>' +
          '<span>' + deltaHtml + '</span>';

        prevAfter.src = state.outUrl;
        var base = state.file.name.replace(/\.[^.]+$/, '');
        downloadA.href = state.outUrl;
        downloadA.download = base + '-压缩.' + extOf(type);
        resultBox.classList.add('show');

        var tip = '';
        if (type === 'image/png' && isLossy === false && tw === state.origW) {
          tip = '（PNG 无损压缩效果有限，想更小可以换 WebP 或限制宽度）';
        }
        if (delta < 0) tip += '（输出反而更大，可以调低质量或换 WebP）';
        setStatus(status, '处理完成：' + state.file.name + ' → ' + extOf(type).toUpperCase() + (isLossy ? '，质量 ' + Math.round(q * 100) + '%' : '') + '。' + tip, 'ok');
      }, type, isLossy ? q : undefined);
    }

    function handleFile(file) {
      if (!file) return;
      if (!/^image\//.test(file.type)) {
        setStatus(status, '这不是图片文件，换一张 JPG / PNG / WebP 试试', 'err');
        return;
      }
      if (file.size > 40 * 1024 * 1024) {
        setStatus(status, '图片超过 40 MB 了，浏览器画布可能处理不动，换张小点的吧', 'err');
        return;
      }
      if (state.srcUrl) URL.revokeObjectURL(state.srcUrl);
      state.file = file;
      state.srcUrl = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        state.img = img;
        state.origW = img.naturalWidth;
        state.origH = img.naturalHeight;
        prevBefore.src = state.srcUrl;
        doBtn.disabled = false;
        resultBox.classList.remove('show');
        setStatus(status, '已选择：' + file.name + '（' + fmtBytes(file.size) + '，' + state.origW + '×' + state.origH + '），正在压缩…', '');
        compress();
      };
      img.onerror = function () {
        state.img = null;
        doBtn.disabled = true;
        setStatus(status, '图片读取失败，可能是格式不受浏览器支持', 'err');
      };
      img.src = state.srcUrl;
    }

    drop.addEventListener('click', function () { fileInput.click(); });
    drop.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); }
    });
    fileInput.addEventListener('change', function () {
      handleFile(fileInput.files && fileInput.files[0]);
      fileInput.value = '';
    });
    ['dragenter', 'dragover'].forEach(function (evt) {
      drop.addEventListener(evt, function (e) { e.preventDefault(); drop.classList.add('over'); });
    });
    ['dragleave', 'dragend'].forEach(function (evt) {
      drop.addEventListener(evt, function (e) { e.preventDefault(); drop.classList.remove('over'); });
    });
    drop.addEventListener('drop', function (e) {
      e.preventDefault();
      drop.classList.remove('over');
      var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      handleFile(f);
    });

    quality.addEventListener('input', function () {
      qualityVal.textContent = Math.round(parseFloat(quality.value) * 100) + '%';
    });
    quality.addEventListener('change', function () { if (state.img) compress(); });
    formatSel.addEventListener('change', function () { if (state.img) compress(); });
    var maxTimer = null;
    maxW.addEventListener('input', function () {
      clearTimeout(maxTimer);
      maxTimer = setTimeout(function () { if (state.img) compress(); }, 350);
    });
    doBtn.addEventListener('click', function () { if (state.img) compress(); });
  })();
})();
