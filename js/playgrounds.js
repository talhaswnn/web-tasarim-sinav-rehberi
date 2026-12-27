/* Etkileşimli Canlı Önizleme ve Deneme Kutuları (12 Playground) */
(function (global) {
  'use strict';

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'className') node.className = attrs[k];
        else if (k === 'text') node.textContent = attrs[k];
        else if (k === 'html') node.innerHTML = attrs[k];
        else if (attrs[k] === null || attrs[k] === undefined || attrs[k] === false) return;
        else if (k.indexOf('on') === 0 && typeof attrs[k] === 'function') {
          node.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
        } else {
          node.setAttribute(k, attrs[k]);
        }
      });
    }
    if (Array.isArray(children)) {
      children.forEach(function (c) {
        if (c) node.appendChild(c);
      });
    }
    return node;
  }

  function labeledSelect(label, options, onChange) {
    var sel = el('select', { className: 'pg-select', 'aria-label': label });
    options.forEach(function (o) {
      var opt = el('option', { value: o.value, text: o.label });
      if (o.selected) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.addEventListener('change', function () { onChange(sel.value); });
    return el('label', { className: 'pg-control' }, [
      el('span', { text: label }),
      sel
    ]);
  }

  function labeledRange(label, min, max, step, val, unit, onChange) {
    var out = el('span', { className: 'pg-val', text: val + unit });
    var inp = el('input', {
      type: 'range',
      className: 'pg-range',
      min: String(min),
      max: String(max),
      step: String(step),
      value: String(val),
      'aria-label': label
    });
    inp.addEventListener('input', function () {
      out.textContent = inp.value + unit;
      onChange(inp.value);
    });
    return el('label', { className: 'pg-control' }, [
      el('span', { className: 'pg-label-row' }, [el('span', { text: label }), out]),
      inp
    ]);
  }

  function labeledCheck(label, checked, onChange) {
    var inp = el('input', { type: 'checkbox' });
    inp.checked = !!checked;
    inp.addEventListener('change', function () { onChange(inp.checked); });
    return el('label', { className: 'pg-check' }, [inp, el('span', { text: label })]);
  }

  function makeLiveCode() {
    var pre = el('pre', { className: 'pg-code-out' });
    return {
      el: pre,
      set: function (code, lang) {
        pre.innerHTML = global.SyntaxHL ? global.SyntaxHL.highlight(code, lang || 'css') : code;
      }
    };
  }

  var PLAYGROUNDS = {
    /* 1. CSS Öncelik Sırası */
    'pg-css-priority': function (root) {
      var state = { ext: true, intAfter: true, inline: false };
      var preview = el('div', { className: 'pg-preview-box' });
      var heading = el('div', { className: 'pg-prio-heading', text: 'Multiple Styles Will Cascade into One' });
      var winner = el('div', { className: 'pg-status-line' });
      var codeOut = makeLiveCode();
      preview.appendChild(heading);
      preview.appendChild(winner);

      function render() {
        var color = '#e6edf3';
        var reason = 'Tarayıcı varsayılanı (hiçbir stil aktif değil)';
        var bg = '#1e293b';
        if (state.ext) { color = '#60a5fa'; bg = '#0f2537'; reason = 'Harici CSS (navy/mavi)'; }
        if (state.intAfter) { color = '#fb923c'; bg = '#2b1b12'; reason = 'Dahili CSS (son okunduğu için hariciyi ezdi -> orange)'; }
        if (state.inline) { color = '#c084fc'; bg = '#261736'; reason = 'Inline CSS (en yüksek öncelik -> tüm stilleri ezdi)'; }
        heading.style.color = color;
        preview.style.background = bg;
        winner.textContent = 'Kazanan: ' + reason;
        codeOut.set(
          (state.ext ? '/* mystyle.css */\nh1 { color: navy; }\n' : '') +
          (state.intAfter ? '<style> h1 { color: orange; } </style>\n' : '') +
          (state.inline ? '<h1 style="color: violet;">...</h1>' : '<h1>...</h1>'),
          'html'
        );
      }

      var controls = el('div', { className: 'pg-controls-row' }, [
        labeledCheck('Harici CSS (mystyle.css)', state.ext, function (v) { state.ext = v; render(); }),
        labeledCheck('Dahili CSS (<style> sonra)', state.intAfter, function (v) { state.intAfter = v; render(); }),
        labeledCheck('Satır içi (Inline style="")', state.inline, function (v) { state.inline = v; render(); })
      ]);

      root.appendChild(controls);
      root.appendChild(preview);
      root.appendChild(codeOut.el);
      render();
    },

    /* 2. CSS Metin Özellikleri */
    'pg-css-text': function (root) {
      var st = { align: 'left', deco: 'none', transform: 'none', spacing: '0', lineH: '1.6', indent: '0', shadow: 'none' };
      var sample = el('p', {
        className: 'pg-text-sample',
        text: 'Web Tasarımının Temelleri sınavında CSS metin hizalama, çizgi, boşluk, harf dönüşümü ve gölge özellikleri bu şekilde canlı değişir.'
      });
      var preview = el('div', { className: 'pg-preview-box' }, [sample]);
      var codeOut = makeLiveCode();

      function render() {
        sample.style.textAlign = st.align;
        sample.style.textDecoration = st.deco;
        sample.style.textTransform = st.transform;
        sample.style.letterSpacing = st.spacing + 'px';
        sample.style.lineHeight = st.lineH;
        sample.style.textIndent = st.indent + 'px';
        sample.style.textShadow = st.shadow;
        codeOut.set(
          'p {\n' +
          '  text-align: ' + st.align + ';\n' +
          '  text-decoration: ' + st.deco + ';\n' +
          '  text-transform: ' + st.transform + ';\n' +
          '  letter-spacing: ' + st.spacing + 'px;\n' +
          '  line-height: ' + st.lineH + ';\n' +
          '  text-indent: ' + st.indent + 'px;\n' +
          '  text-shadow: ' + st.shadow + ';\n}',
          'css'
        );
      }

      var controls = el('div', { className: 'pg-controls-grid' }, [
        labeledSelect('text-align', [
          { value: 'left', label: 'left', selected: true },
          { value: 'center', label: 'center' },
          { value: 'right', label: 'right' },
          { value: 'justify', label: 'justify' }
        ], function (v) { st.align = v; render(); }),
        labeledSelect('text-decoration', [
          { value: 'none', label: 'none', selected: true },
          { value: 'underline', label: 'underline' },
          { value: 'overline', label: 'overline' },
          { value: 'line-through', label: 'line-through' },
          { value: 'underline #f87171 wavy', label: 'underline red wavy' }
        ], function (v) { st.deco = v; render(); }),
        labeledSelect('text-transform', [
          { value: 'none', label: 'none', selected: true },
          { value: 'uppercase', label: 'uppercase' },
          { value: 'lowercase', label: 'lowercase' },
          { value: 'capitalize', label: 'capitalize' }
        ], function (v) { st.transform = v; render(); }),
        labeledSelect('text-shadow', [
          { value: 'none', label: 'none', selected: true },
          { value: '2px 2px #000', label: '2px 2px' },
          { value: '2px 2px #ef4444', label: '2px 2px red' },
          { value: '2px 2px 5px #ef4444', label: '2px 2px 5px red' }
        ], function (v) { st.shadow = v; render(); }),
        labeledRange('letter-spacing', -2, 8, 1, 0, 'px', function (v) { st.spacing = v; render(); }),
        labeledRange('line-height', 1.0, 2.4, 0.2, 1.6, '', function (v) { st.lineH = v; render(); }),
        labeledRange('text-indent', -20, 60, 5, 0, 'px', function (v) { st.indent = v; render(); })
      ]);

      root.appendChild(controls);
      root.appendChild(preview);
      root.appendChild(codeOut.el);
      render();
    },

    /* 3. CSS Font Özellikleri */
    'pg-css-font': function (root) {
      var st = { family: 'Arial, sans-serif', size: '18', style: 'normal', variant: 'normal', weight: '400', lh: '1.5' };
      var sample = el('div', {
        className: 'pg-font-sample',
        text: 'CSS Font Özellikleri — 400 normal, 700 bold, Small-Caps & Shorthand.'
      });
      var preview = el('div', { className: 'pg-preview-box' }, [sample]);
      var codeOut = makeLiveCode();

      function render() {
        sample.style.fontFamily = st.family;
        sample.style.fontSize = st.size + 'px';
        sample.style.fontStyle = st.style;
        sample.style.fontVariant = st.variant;
        sample.style.fontWeight = st.weight;
        sample.style.lineHeight = st.lh;
        codeOut.set(
          'p {\n  font: ' + st.style + ' ' + st.variant + ' ' + st.weight + ' ' + st.size + 'px/' + st.lh + ' ' + st.family + ';\n}',
          'css'
        );
      }

      var controls = el('div', { className: 'pg-controls-grid' }, [
        labeledSelect('font-family', [
          { value: 'Arial, sans-serif', label: 'Arial, sans-serif', selected: true },
          { value: 'Georgia, serif', label: 'Georgia, serif' },
          { value: '"Courier New", monospace', label: 'Courier New, monospace' },
          { value: 'Verdana, sans-serif', label: 'Verdana, sans-serif' }
        ], function (v) { st.family = v; render(); }),
        labeledSelect('font-style', [
          { value: 'normal', label: 'normal', selected: true },
          { value: 'italic', label: 'italic' },
          { value: 'oblique', label: 'oblique' }
        ], function (v) { st.style = v; render(); }),
        labeledSelect('font-variant', [
          { value: 'normal', label: 'normal', selected: true },
          { value: 'small-caps', label: 'small-caps' }
        ], function (v) { st.variant = v; render(); }),
        labeledSelect('font-weight', [
          { value: '400', label: '400 (normal)', selected: true },
          { value: '700', label: '700 (bold)' },
          { value: '900', label: '900' },
          { value: 'lighter', label: 'lighter' }
        ], function (v) { st.weight = v; render(); }),
        labeledRange('font-size', 12, 34, 1, 18, 'px', function (v) { st.size = v; render(); }),
        labeledRange('line-height', 1.0, 2.5, 0.1, 1.5, '', function (v) { st.lh = v; render(); })
      ]);

      root.appendChild(controls);
      root.appendChild(preview);
      root.appendChild(codeOut.el);
      render();
    },

    /* 4. CSS Background: opacity vs RGBA + repeat/position */
    'pg-css-bg': function (root) {
      var st = { mode: 'rgba', alpha: '0.4', repeat: 'no-repeat', pos: 'top right' };
      var pattern = 'url("data:image/svg+xml;utf8,' + encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 44 44">' +
        '<rect x="4" y="4" width="36" height="36" rx="8" fill="#38bdf8" fill-opacity="0.28" stroke="#38bdf8" stroke-width="2"/>' +
        '<circle cx="22" cy="22" r="6" fill="#38bdf8"/></svg>'
      ) + '")';
      var card = el('div', { className: 'pg-bg-card', text: 'Bu metin opacity kullanıldığında soluklaşır; RGBA kullanıldığında net kalır!' });
      var preview = el('div', { className: 'pg-preview-box pg-bg-stage' }, [card]);
      var codeOut = makeLiveCode();

      function render() {
        preview.style.backgroundImage = pattern;
        preview.style.backgroundRepeat = st.repeat;
        preview.style.backgroundPosition = st.pos;
        if (st.mode === 'opacity') {
          card.style.backgroundColor = 'rgb(22, 163, 74)';
          card.style.opacity = st.alpha;
          codeOut.set(
            'div.box {\n  background-color: green;\n  opacity: ' + st.alpha + '; /* metin de saydam! */\n}\n.stage {\n  background-repeat: ' + st.repeat + ';\n  background-position: ' + st.pos + ';\n}',
            'css'
          );
        } else {
          card.style.opacity = '1';
          card.style.backgroundColor = 'rgba(22, 163, 74, ' + st.alpha + ')';
          codeOut.set(
            'div.box {\n  background: rgba(22, 163, 74, ' + st.alpha + '); /* metin net! */\n}\n.stage {\n  background-repeat: ' + st.repeat + ';\n  background-position: ' + st.pos + ';\n}',
            'css'
          );
        }
      }

      var controls = el('div', { className: 'pg-controls-grid' }, [
        labeledSelect('Şeffaflık Yöntemi', [
          { value: 'rgba', label: 'rgba() — metin net', selected: true },
          { value: 'opacity', label: 'opacity — tüm öğe saydam' }
        ], function (v) { st.mode = v; render(); }),
        labeledRange('Saydamlık', 0.1, 1.0, 0.1, 0.4, '', function (v) { st.alpha = v; render(); }),
        labeledSelect('background-repeat', [
          { value: 'no-repeat', label: 'no-repeat', selected: true },
          { value: 'repeat-x', label: 'repeat-x' },
          { value: 'repeat-y', label: 'repeat-y' },
          { value: 'repeat', label: 'repeat' }
        ], function (v) { st.repeat = v; render(); }),
        labeledSelect('background-position', [
          { value: 'top right', label: 'top right', selected: true },
          { value: 'top left', label: 'top left' },
          { value: 'center center', label: 'center center' },
          { value: 'bottom right', label: 'bottom right' }
        ], function (v) { st.pos = v; render(); })
      ]);

      root.appendChild(controls);
      root.appendChild(preview);
      root.appendChild(codeOut.el);
      render();
    },

    /* 5. CSS Kutu Modeli & box-sizing */
    'pg-css-boxmodel': function (root) {
      var st = { pad: 24, border: 8, margin: 14, radius: 6, sizing: 'content-box' };
      var marginWrap = el('div', { className: 'pg-bm-margin' });
      var box = el('div', { className: 'pg-bm-box', text: 'width: 260px' });
      var info = el('div', { className: 'pg-status-line' });
      marginWrap.appendChild(box);
      var preview = el('div', { className: 'pg-preview-box pg-bm-stage' }, [marginWrap, info]);
      var codeOut = makeLiveCode();

      function render() {
        var totalNoMargin = st.sizing === 'border-box'
          ? 260
          : 260 + st.pad * 2 + st.border * 2;
        box.style.width = '260px';
        box.style.padding = st.pad + 'px';
        box.style.borderWidth = st.border + 'px';
        box.style.borderRadius = st.radius + 'px';
        box.style.boxSizing = st.sizing;
        box.style.margin = st.margin + 'px';
        info.textContent = 'Görünür kutu genişliği (margin hariç): ' + totalNoMargin + 'px  |  Margin dâhil: ' + (totalNoMargin + st.margin * 2) + 'px';
        codeOut.set(
          'div {\n  width: 260px;\n  padding: ' + st.pad + 'px;\n  border: ' + st.border + 'px solid #38bdf8;\n  border-radius: ' + st.radius + 'px;\n  margin: ' + st.margin + 'px;\n  box-sizing: ' + st.sizing + ';\n}',
          'css'
        );
      }

      var controls = el('div', { className: 'pg-controls-grid' }, [
        labeledSelect('box-sizing', [
          { value: 'content-box', label: 'content-box (varsayılan)', selected: true },
          { value: 'border-box', label: 'border-box (sabit genişlik)' }
        ], function (v) { st.sizing = v; render(); }),
        labeledRange('padding', 0, 48, 2, 24, 'px', function (v) { st.pad = Number(v); render(); }),
        labeledRange('border-width', 0, 20, 1, 8, 'px', function (v) { st.border = Number(v); render(); }),
        labeledRange('margin', 0, 32, 2, 14, 'px', function (v) { st.margin = Number(v); render(); }),
        labeledRange('border-radius', 0, 28, 2, 6, 'px', function (v) { st.radius = Number(v); render(); })
      ]);

      root.appendChild(controls);
      root.appendChild(preview);
      root.appendChild(codeOut.el);
      render();
    },

    /* 6. CSS Layout: display: none vs visibility: hidden, overflow & z-index */
    'pg-css-layout': function (root) {
      var st = { hide: 'visible', overflow: 'auto', zFront: 'a' };
      var target = el('div', { className: 'pg-lay-box pg-lay-target', text: 'Hedef Kutu B' });
      var row = el('div', { className: 'pg-lay-row' }, [
        el('div', { className: 'pg-lay-box', text: 'Kutu A' }),
        target,
        el('div', { className: 'pg-lay-box', text: 'Kutu C' })
      ]);
      var ov = el('div', {
        className: 'pg-lay-overflow',
        text: 'Bu overflow deneme kutusunda taşan uzun bir metin vardır. visible, scroll, auto ve hidden değerlerinin davranış farkını buradan görebilirsiniz. Satırlar devam ediyor...'
      });
      var za = el('div', { className: 'pg-z-box pg-z-a', text: 'Katman A' });
      var zb = el('div', { className: 'pg-z-box pg-z-b', text: 'Katman B' });
      var zStage = el('div', { className: 'pg-z-stage' }, [za, zb]);
      var preview = el('div', { className: 'pg-preview-box' }, [row, el('div', { className: 'pg-lay-split' }, [ov, zStage])]);

      function render() {
        target.style.display = st.hide === 'none' ? 'none' : 'flex';
        target.style.visibility = st.hide === 'hidden' ? 'hidden' : 'visible';
        ov.style.overflow = st.overflow;
        za.style.zIndex = st.zFront === 'a' ? '2' : '1';
        zb.style.zIndex = st.zFront === 'b' ? '2' : '1';
        za.textContent = 'Katman A (z-index: ' + za.style.zIndex + ')';
        zb.textContent = 'Katman B (z-index: ' + zb.style.zIndex + ')';
      }

      var controls = el('div', { className: 'pg-controls-grid' }, [
        labeledSelect('Kutu B Gizleme Modu', [
          { value: 'visible', label: 'Görünür', selected: true },
          { value: 'hidden', label: 'visibility: hidden (yerini korur)' },
          { value: 'none', label: 'display: none (yer kaplamaz)' }
        ], function (v) { st.hide = v; render(); }),
        labeledSelect('overflow', [
          { value: 'auto', label: 'auto', selected: true },
          { value: 'visible', label: 'visible' },
          { value: 'scroll', label: 'scroll' },
          { value: 'hidden', label: 'hidden' }
        ], function (v) { st.overflow = v; render(); }),
        labeledSelect('Üstte Olacak Katman (z-index)', [
          { value: 'a', label: 'Katman A üstte (z: 2)', selected: true },
          { value: 'b', label: 'Katman B üstte (z: 2)' }
        ], function (v) { st.zFront = v; render(); })
      ]);

      root.appendChild(controls);
      root.appendChild(preview);
      render();
    },

    /* 7. CSS Kombinatörleri */
    'pg-css-combinators': function (root) {
      var active = 'desc';
      var map = {
        desc: { sel: 'div p', desc: '<div> içindeki TÜM <p> öğeleri (section içindeki torun dâhil).', ids: ['p1', 'p2', 'p3'] },
        child: { sel: 'div > p', desc: '<div> öğesinin yalnızca DOĞRUDAN çocuğu olan <p> öğeleri (p3 seçilmez!).', ids: ['p1', 'p2'] },
        adj: { sel: 'div + p', desc: '<div> öğesinden HEMEN sonra gelen tek kardeş <p> (sadece p4).', ids: ['p4'] },
        sib: { sel: 'div ~ p', desc: '<div> öğesinden SONRA gelen tüm kardeş <p> öğeleri (p4 ve p5; p0 seçilmez!).', ids: ['p4', 'p5'] }
      };
      var items = {};
      function node(id, label) {
        var n = el('div', { className: 'pg-dom-item', text: label });
        items[id] = n;
        return n;
      }
      var tree = el('div', { className: 'pg-dom-tree' }, [
        node('p0', '<p> Paragraph 0 (div öncesinde kardeş)'),
        el('div', { className: 'pg-dom-div' }, [
          el('div', { className: 'pg-dom-tag', text: '<div>' }),
          node('p1', '<p> Paragraph 1 (doğrudan çocuk)'),
          node('p2', '<p> Paragraph 2 (doğrudan çocuk)'),
          el('div', { className: 'pg-dom-section' }, [
            el('div', { className: 'pg-dom-tag', text: '<section>' }),
            node('p3', '<p> Paragraph 3 (torun — section içinde)')
          ])
        ]),
        node('p4', '<p> Paragraph 4 (div\'den hemen sonra)'),
        node('p5', '<p> Paragraph 5 (div sonrası ikinci kardeş)')
      ]);
      var info = el('div', { className: 'pg-status-line' });
      var btns = el('div', { className: 'pg-btn-group' });

      function render() {
        var cfg = map[active];
        Object.keys(items).forEach(function (k) {
          items[k].classList.toggle('is-matched', cfg.ids.indexOf(k) !== -1);
        });
        Array.prototype.forEach.call(btns.children, function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-k') === active);
        });
        info.textContent = cfg.sel + ' → ' + cfg.desc;
      }

      Object.keys(map).forEach(function (k) {
        var b = el('button', {
          type: 'button',
          className: 'pg-chip-btn',
          text: map[k].sel,
          'data-k': k,
          onClick: function () { active = k; render(); }
        });
        btns.appendChild(b);
      });

      root.appendChild(btns);
      root.appendChild(tree);
      root.appendChild(info);
      render();
    },

    /* 8. CSS Sözde Sınıflar & Sözde Öğeler */
    'pg-css-pseudo': function (root) {
      var tooltip = el('div', {
        className: 'pg-pseudo-hover',
        tabindex: '0',
        role: 'button',
        onClick: function () { tooltip.classList.toggle('is-open'); }
      }, [
        el('span', { text: 'Fareyi üzerine getirin veya dokunun (div:hover p)' }),
        el('div', { className: 'pg-pseudo-tip', text: 'Tada! :hover ile görünür oldum.' })
      ]);
      var article = el('p', {
        className: 'pg-pseudo-para',
        text: 'İlk harf (::first-letter) ve ilk satır (::first-line) özel biçimlendi. Ayrıca bu metni fareyle seçtiğinizde ::selection efekti görünür.'
      });
      var list = el('ul', { className: 'pg-pseudo-list' }, [
        el('li', { text: '::marker ile renklendirilmiş madde 1' }),
        el('li', { text: '::marker ile renklendirilmiş madde 2' })
      ]);
      var ba = el('div', { className: 'pg-pseudo-ba', text: '::before ve ::after içerikli başlık' });
      var preview = el('div', { className: 'pg-preview-box pg-pseudo-grid' }, [tooltip, ba, article, list]);
      root.appendChild(preview);
    },

    /* 9. JS DOM Manipülasyonu (s. 3–6 Birebir) */
    'pg-js-dom': function (root) {
      var bulbOn = false;
      var bigFont = false;
      var hidden = false;
      var demoP = el('p', { className: 'pg-js-demo-p', text: 'JavaScript can change HTML content.' });
      var bulbWrap = el('div', { className: 'pg-bulb-wrap' });
      var lastCode = makeLiveCode();

      function renderBulb() {
        bulbWrap.innerHTML = bulbOn
          ? '<svg width="56" height="68" viewBox="0 0 64 80" aria-label="Açık ampul"><circle cx="32" cy="28" r="22" fill="#fde047" stroke="#f59e0b" stroke-width="2"/><path d="M22 48h20v12a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6V48z" fill="#64748b"/><line x1="22" y1="54" x2="42" y2="54" stroke="#334155" stroke-width="2"/></svg>'
          : '<svg width="56" height="68" viewBox="0 0 64 80" aria-label="Kapalı ampul"><circle cx="32" cy="28" r="22" fill="#1e293b" stroke="#475569" stroke-width="2"/><path d="M22 48h20v12a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6V48z" fill="#475569"/><line x1="22" y1="54" x2="42" y2="54" stroke="#1e293b" stroke-width="2"/></svg>';
      }

      var btns = el('div', { className: 'pg-btn-group' }, [
        el('button', { type: 'button', className: 'pg-chip-btn', text: 'Metni Değiştir (innerHTML)', onClick: function () {
          demoP.textContent = demoP.textContent === 'Hello JavaScript!' ? 'JavaScript can change HTML content.' : 'Hello JavaScript!';
          lastCode.set('document.getElementById("demo").innerHTML = "' + demoP.textContent + '";', 'js');
        }}),
        el('button', { type: 'button', className: 'pg-chip-btn', text: 'Ampul Aç / Kapa (src)', onClick: function () {
          bulbOn = !bulbOn;
          renderBulb();
          lastCode.set("document.getElementById('myImage').src = '" + (bulbOn ? 'pic_bulbon.gif' : 'pic_bulboff.gif') + "';", 'js');
        }}),
        el('button', { type: 'button', className: 'pg-chip-btn', text: 'Font Boyutu (style.fontSize)', onClick: function () {
          bigFont = !bigFont;
          demoP.style.fontSize = bigFont ? '26px' : '15px';
          lastCode.set("document.getElementById('demo').style.fontSize = '" + (bigFont ? '35px' : '15px') + "';", 'js');
        }}),
        el('button', { type: 'button', className: 'pg-chip-btn', text: 'Gizle / Göster (style.display)', onClick: function () {
          hidden = !hidden;
          demoP.style.display = hidden ? 'none' : 'block';
          lastCode.set('document.getElementById("demo").style.display = "' + (hidden ? 'none' : 'block') + '";', 'js');
        }})
      ]);

      var stage = el('div', { className: 'pg-preview-box pg-js-stage' }, [bulbWrap, demoP]);
      renderBulb();
      lastCode.set('// Yukarıdaki butonlara tıklayarak ilgili DOM kodunu görün', 'js');
      root.appendChild(btns);
      root.appendChild(stage);
      root.appendChild(lastCode.el);
    },

    /* 10. JS Çıktı Yöntemleri */
    'pg-js-output': function (root) {
      var outArea = el('div', { className: 'pg-preview-box pg-out-area', text: 'Bir çıktı yöntemi seçin.' });
      var btns = el('div', { className: 'pg-btn-group' }, [
        el('button', { type: 'button', className: 'pg-chip-btn', text: 'innerHTML = "<h3>Hello World</h3>"', onClick: function () {
          outArea.className = 'pg-preview-box pg-out-area';
          outArea.innerHTML = '<h3 style="margin:0;color:#fbbf24;">Hello World</h3><small style="color:#94a3b8;">Etiketler HTML başlığı olarak yorumlandı.</small>';
        }}),
        el('button', { type: 'button', className: 'pg-chip-btn', text: 'innerText = "<h3>Hello World</h3>"', onClick: function () {
          outArea.className = 'pg-preview-box pg-out-area';
          outArea.textContent = '<h3>Hello World</h3>  (Etiketler düz metin olarak basıldı!)';
        }}),
        el('button', { type: 'button', className: 'pg-chip-btn', text: 'Simüle document.write(5 + 6)', onClick: function () {
          outArea.className = 'pg-preview-box pg-out-area is-danger';
          outArea.textContent = '11  — UYARI: Gerçek sayfada yüklendikten sonra çağrılırsa mevcut tüm HTML silinir!';
        }}),
        el('button', { type: 'button', className: 'pg-chip-btn', text: 'Simüle window.alert(5 + 6)', onClick: function () {
          outArea.className = 'pg-preview-box pg-out-area is-info';
          outArea.textContent = '[Tarayıcı Uyarı Kutusu] → 11  ("window" kelimesi isteğe bağlıdır.)';
        }}),
        el('button', { type: 'button', className: 'pg-chip-btn', text: 'Simüle console.log(5 + 6)', onClick: function () {
          outArea.className = 'pg-preview-box pg-out-area is-console';
          outArea.textContent = '> console.log(5 + 6)\n< 11';
        }})
      ]);
      root.appendChild(btns);
      root.appendChild(outArea);
    },

    /* 11. JS var vs let vs const Lab */
    'pg-js-scope': function (root) {
      var presets = {
        'var vs let (s. 40)': 'var x = 10;\n{\n  var x = 2;\n}\nconsole.log("var sonrası x:", x);\n\nlet y = 10;\n{\n  let y = 2;\n}\nconsole.log("let sonrası y:", y);',
        'const dizi (s. 43)': 'const cars = ["Saab", "Volvo", "BMW"];\ncars[0] = "Toyota";\ncars.push("Audi");\nconsole.log("cars:", cars);\n// Aşağıdaki satırın yorumunu kaldırırsanız TypeError alırsınız:\n// cars = ["Fiat"];',
        'const nesne (s. 44)': 'const car = { type: "Fiat", model: "500", color: "white" };\ncar.color = "red";\ncar.owner = "Johnson";\nconsole.log("car:", car);',
        '"5"+2+3 tuzağı (s. 38)': 'console.log(\'"5" + 2 + 3 =\', "5" + 2 + 3);\nconsole.log(\'2 + 3 + "5" =\', 2 + 3 + "5");'
      };
      var editor = el('textarea', { className: 'pg-editor', rows: '8', spellcheck: 'false', 'aria-label': 'JavaScript deneme kodu' });
      var out = el('pre', { className: 'pg-console-out', text: '// Çalıştırmak için "Çalıştır" butonuna basın' });
      var btnBar = el('div', { className: 'pg-btn-group' });

      Object.keys(presets).forEach(function (name) {
        btnBar.appendChild(el('button', {
          type: 'button',
          className: 'pg-chip-btn',
          text: name,
          onClick: function () { editor.value = presets[name]; runCode(); }
        }));
      });

      function formatArg(a) {
        if (typeof a === 'object' && a !== null) {
          try { return JSON.stringify(a); } catch (e) { return String(a); }
        }
        return String(a);
      }

      function runCode() {
        var logs = [];
        var fakeConsole = {
          log: function () {
            var parts = [];
            for (var i = 0; i < arguments.length; i++) parts.push(formatArg(arguments[i]));
            logs.push(parts.join(' '));
          }
        };
        try {
          var fn = new Function('console', editor.value);
          fn(fakeConsole);
          out.className = 'pg-console-out';
          out.textContent = logs.length ? logs.join('\n') : '(Konsol çıktısı yok — console.log() kullanabilirsiniz)';
        } catch (err) {
          out.className = 'pg-console-out is-error';
          out.textContent = err.name + ': ' + err.message;
        }
      }

      var runBtn = el('button', { type: 'button', className: 'pg-run-btn', text: 'Çalıştır ▶', onClick: runCode });
      editor.value = presets['var vs let (s. 40)'];
      root.appendChild(btnBar);
      root.appendChild(editor);
      root.appendChild(el('div', { className: 'pg-run-row' }, [runBtn]));
      root.appendChild(out);
      runCode();
    },

    /* 12. JS s. 45 — 8 Veri Tipi Etkileşimli Kartları */
    'pg-js-datatypes': function (root) {
      var types = [
        { name: 'String', tr: 'Tırnak içindeki metin', en: 'A text of characters enclosed in quotes', ex: 'let color = "Yellow";\nlet lastName = "Johnson";' },
        { name: 'Number', tr: 'Matematiksel sayı', en: 'A number representing a mathematical value', ex: 'let length = 16;\nlet weight = 7.5;' },
        { name: 'Bigint', tr: 'Büyük tam sayı', en: 'A number representing a large integer', ex: 'let x = 1234567890123456789012345n;' },
        { name: 'Boolean', tr: 'true veya false', en: 'A data type representing true or false', ex: 'let x = true;\nlet y = false;' },
        { name: 'Object', tr: 'Anahtar-değer koleksiyonu (Dizi & Tarih dâhil)', en: 'A collection of key-value pairs of data', ex: 'const person = {firstName:"John", lastName:"Doe"};\nconst cars = ["Saab", "Volvo", "BMW"];\nconst date = new Date("2022-03-25");' },
        { name: 'Undefined', tr: 'Değer atanmamış değişken', en: 'A primitive variable with no assigned value', ex: 'let x;\nlet y;' },
        { name: 'Null', tr: 'Nesne yokluğunu temsil eden değer', en: 'A primitive value representing object absence', ex: 'let x = null;\nlet y = null;' },
        { name: 'Symbol', tr: 'Benzersiz ve ilkel tanımlayıcı', en: 'A unique and primitive identifier', ex: 'const x = Symbol();\nconst y = Symbol();' }
      ];
      var grid = el('div', { className: 'pg-dt-grid' });
      var detail = el('div', { className: 'pg-preview-box pg-dt-detail' });
      var codeOut = makeLiveCode();

      function select(idx) {
        var t = types[idx];
        Array.prototype.forEach.call(grid.children, function (c, i) {
          c.classList.toggle('is-active', i === idx);
        });
        detail.innerHTML = '';
        detail.appendChild(el('strong', { text: t.name + ' — ' + t.tr }));
        detail.appendChild(el('div', { className: 'pg-muted', text: t.en }));
        codeOut.set(t.ex, 'js');
      }

      types.forEach(function (t, i) {
        grid.appendChild(el('button', {
          type: 'button',
          className: 'pg-chip-btn pg-dt-btn',
          text: (i + 1) + '. ' + t.name,
          onClick: function () { select(i); }
        }));
      });

      root.appendChild(grid);
      root.appendChild(detail);
      root.appendChild(codeOut.el);
      select(0);
    }
  };

  function mountPlayground(id, container) {
    var fn = PLAYGROUNDS[id];
    if (!fn) {
      container.textContent = 'Etkileşimli kutu bulunamadı: ' + id;
      return;
    }
    fn(container);
  }

  global.StudyPlaygrounds = {
    mount: mountPlayground,
    ids: Object.keys(PLAYGROUNDS)
  };
})(typeof window !== 'undefined' ? window : globalThis);
