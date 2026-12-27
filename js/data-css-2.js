/* CSS Modül 2: s. 25–52 (Metin Özellikleri & Font Özellikleri) */
(function () {
  'use strict';

  var topics = [
    {
      id: 'css-text-align',
      course: 'css',
      title: 'Metin Hizalama ve Yön (text-align, direction, vertical-align)',
      pageBadge: 'CSS • s. 25-30',
      pageStart: 25,
      pageEnd: 30,
      summary: 'Yatay hizalama (text-align), son satır hizalaması (text-align-last), metin yönü (direction, unicode-bidi) ve düşey hizalama (vertical-align).',
      blocks: [
        {
          type: 'text',
          title: 'Metin Hizalama (text-align & text-align-last)',
          page: 's. 25-26',
          html: '<ul>' +
            '<li><strong><code>text-align</code>:</strong> CSS\'de metni yatayda hizalamak için kullanılır. Değerleri: <code>left</code>, <code>right</code>, <code>center</code> ve <code>justify</code> (iki yana yasla).</li>' +
            '<li><strong><code>text-align-last</code>:</strong> Bir metnin <strong>son satırının</strong> nasıl hizalanacağını belirtir (<code>right</code>, <code>center</code>, <code>justify</code>).</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'text-align ve text-align-last Örnekleri',
          page: 's. 25-26',
          lang: 'css',
          code: 'h1 { text-align: center; }\nh2 { text-align: left; }\nh3 { text-align: right; }\n\np.a { text-align-last: right; }\np.b { text-align-last: center; }\np.c { text-align-last: justify; }',
          outputHtml: '<div style="font-size:13px;"><div style="text-align:center;font-weight:700;">Heading 1 (center)</div><div style="text-align:left;font-weight:700;">Heading 2 (left)</div><div style="text-align:right;font-weight:700;margin-bottom:8px;">Heading 3 (right)</div><div style="text-align-last:center;border-top:1px solid rgba(255,255,255,0.1);padding-top:6px;">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum volutpat tellus diam, consequat gravida.</div></div>'
        },
        {
          type: 'text',
          title: 'Metin Yönü (direction ve unicode-bidi)',
          page: 's. 27',
          html: '<p>Bir öğenin metin yönünü değiştirmek için <code>direction</code> ve <code>unicode-bidi</code> özellikleri birlikte kullanılabilir.</p>'
        },
        {
          type: 'code',
          title: 'Sağdan Sola Metin Yönü Örneği',
          page: 's. 27',
          lang: 'css',
          code: 'p.ex1 {\n  direction: rtl;\n  unicode-bidi: bidi-override;\n}',
          outputHtml: '<p style="margin:0 0 6px;">This is the default text direction.</p><p style="margin:0;direction:rtl;unicode-bidi:bidi-override;">This is right-to-left text direction.</p>',
          note: 'direction: rtl; unicode-bidi: bidi-override; kullanıldığında karakter sırası tamamen sağdan sola ters çevrilir.'
        },
        {
          type: 'table',
          title: 'Düşey Hizalama (vertical-align) Değerleri',
          page: 's. 28',
          headers: ['Değer', 'Açıklama'],
          rows: [
            ['baseline', 'Nesne ana elemanın taban hattına yerleşir (varsayılan).'],
            ['sub', 'Nesne alt simgeymiş gibi hizalanır.'],
            ['super', 'Nesne üst simgeymiş gibi hizalanır.'],
            ['top', 'Nesne satırdaki en yüksek elemanın yüksekliğini tepe hattı alacak şekilde hizalanır.'],
            ['text-top', 'Nesne metnin yüksekliğini tepe hattı alacak şekilde hizalanır.'],
            ['middle', 'Nesne ana elemanı ortalayacak şekilde hizalanır.'],
            ['bottom', 'Nesne satırdaki en aşağıdaki elemanın seviyesini taban hattı alacak şekilde hizalanır.'],
            ['text-bottom', 'Nesne metnin tabanını taban hattı alacak şekilde hizalanır.'],
            ['Yüzde (%)', 'Nesne satır hattına göre yüzde oranı ile hizalanır; negatif değerler geçerlidir (örn. vertical-align: 5%).']
          ]
        },
        {
          type: 'code',
          title: 'vertical-align Örneği',
          page: 's. 29',
          lang: 'css',
          code: 'img.a { vertical-align: baseline; }\nimg.b { vertical-align: text-top; }\nimg.c { vertical-align: text-bottom; }\nimg.d { vertical-align: sub; }\nimg.e { vertical-align: super; }',
          outputHtml: '<div style="font-size:14px;line-height:2;">' +
            'An <span style="display:inline-block;width:10px;height:10px;background:#a855f7;vertical-align:baseline;"></span> baseline<br>' +
            'An <span style="display:inline-block;width:10px;height:10px;background:#a855f7;vertical-align:text-top;"></span> text-top<br>' +
            'An <span style="display:inline-block;width:10px;height:10px;background:#a855f7;vertical-align:text-bottom;"></span> text-bottom<br>' +
            'An <span style="display:inline-block;width:10px;height:10px;background:#a855f7;vertical-align:sub;"></span> sub<br>' +
            'An <span style="display:inline-block;width:10px;height:10px;background:#a855f7;vertical-align:super;"></span> super' +
            '</div>'
        },
        {
          type: 'table',
          title: 'CSS Metin Hizalama / Yön Özellikleri Özeti',
          page: 's. 30',
          headers: ['Özellik', 'Açıklama'],
          rows: [
            ['direction', 'Metin yönünü / yazma yönünü belirtir.'],
            ['text-align', 'Metnin yatay hizalamasını belirtir.'],
            ['text-align-last', 'Bir metnin son satırının nasıl hizalanacağını belirtir.'],
            ['unicode-bidi', 'Aynı belgede birden çok dili desteklemek için direction ile birlikte metnin geçersiz kılınıp kılınmayacağını ayarlar.'],
            ['vertical-align', 'Bir öğenin düşey hizalamasını ayarlar.']
          ]
        }
      ]
    },
    {
      id: 'css-text-decoration-color',
      course: 'css',
      title: 'Metin Çizgileri ve Renkleri (text-decoration, color)',
      pageBadge: 'CSS • s. 31-36',
      pageStart: 31,
      pageEnd: 36,
      summary: 'text-decoration alt özellikleri, kısaltma yazımı, özet tablo ve metin rengi (color) tanımlama biçimleri.',
      blocks: [
        {
          type: 'text',
          title: 'Metinler ve Çizgiler (text-decoration)',
          page: 's. 31',
          html: '<ul>' +
            '<li><code>text-decoration-line</code>: Metne bir dekorasyon satırı eklemek için kullanılır.</li>' +
            '<li><code>text-decoration-color</code>: Dekorasyon çizgisinin rengini ayarlamak için kullanılır.</li>' +
            '<li><code>text-decoration-style</code>: Dekorasyon çizgisinin stilini belirlemek için kullanılır.</li>' +
            '<li><code>text-decoration-thickness</code>: Dekorasyon çizgisinin kalınlığını ayarlamak için kullanılır.</li>' +
            '<li><code>text-decoration</code>: Kısaltma (shorthand) özelliğidir.</li>' +
            '</ul>'
        },
        {
          type: 'table',
          title: 'text-decoration-line Değerleri',
          page: 's. 31-32',
          headers: ['Kullanım', 'Açıklama'],
          rows: [
            ['text-decoration: overline;', 'Yazının üstü çizgili'],
            ['text-decoration: line-through;', 'Yazının üzeri çizgili'],
            ['text-decoration: underline;', 'Yazının altı çizgili'],
            ['text-decoration: none;', 'Çizgisiz'],
            ['text-decoration: overline underline;', 'Hem üstü hem altı çizgili (s. 32 örneği)']
          ]
        },
        {
          type: 'code',
          title: 'Çizgi Stili, Kalınlığı, Rengi ve Kısaltma (s. 32–34)',
          page: 's. 33-34',
          lang: 'css',
          code: '/* Çizgi stilleri: solid, double, dotted, dashed, wavy */\nh1 { text-decoration-line: underline; text-decoration-style: solid; }\nh2 { text-decoration-line: underline; text-decoration-style: double; }\nh3 { text-decoration-line: underline; text-decoration-style: dotted; }\np.ex1 { text-decoration-line: underline; text-decoration-style: dashed; }\np.ex2 { text-decoration-line: underline; text-decoration-style: wavy; }\np.ex3 { text-decoration-line: underline; text-decoration-color: red; text-decoration-style: wavy; }\n\n/* Çizgi kalınlığı: auto, 5px, 25% */\nh2 { text-decoration-line: underline; text-decoration-thickness: 5px; }\nh3 { text-decoration-line: underline; text-decoration-thickness: 25%; }\n\n/* Kısaltma (Shorthand) örnekleri (s. 33–34) */\nh1 { text-decoration: underline; }\nh2 { text-decoration: underline red; }\nh3 { text-decoration: underline red double; }\np  { text-decoration: underline red double 5px; }',
          outputHtml: '<div style="line-height:2;font-size:14px;">' +
            '<div style="text-decoration:overline;">Overline text decoration</div>' +
            '<div style="text-decoration:line-through;">Line-through text decoration</div>' +
            '<div style="text-decoration:underline #f87171 wavy;">Wavy red underline</div>' +
            '<div style="text-decoration:underline #f87171 double 3px;">Double red thick underline</div>' +
            '<div style="text-decoration:overline underline;">Overline and underline together</div>' +
            '</div>'
        },
        {
          type: 'table',
          title: 'Tüm CSS text-decoration Özellikleri',
          page: 's. 35',
          headers: ['Özellik', 'Açıklama'],
          rows: [
            ['text-decoration', 'Tüm text-decoration özelliklerini tek bildirimde ayarlar.'],
            ['text-decoration-color', 'Dekorasyon çizgisinin rengini belirtir.'],
            ['text-decoration-line', 'Kullanılacak dekorasyon türünü belirtir (underline, overline vb.).'],
            ['text-decoration-style', 'Dekorasyon stilini belirtir (solid, dotted, dashed, double, wavy vb.).'],
            ['text-decoration-thickness', 'Dekorasyon çizgisinin kalınlığını belirtir.']
          ]
        },
        {
          type: 'text',
          title: 'Metin Renkleri (color)',
          page: 's. 36',
          html: '<p>Metnin renk özelliklerini tanımlamak için <strong><code>color</code></strong> özelliği kullanılır. Bu özelliğin aldığı değerler:</p>' +
            '<ul>' +
            '<li>İngilizce renk ismi olarak (<code>crimson</code>, <code>blue</code>, <code>green</code>)</li>' +
            '<li>Hekzadesimal (onaltılık sistem) RGB kodu olarak (<code>#8b008b</code>)</li>' +
            '<li>Ondalık RGB kodu olarak (<code>rgb(139,0,139)</code>)</li>' +
            '<li>Yüzdeli RGB kodu olarak (<code>rgb(54%,0%,54%)</code>)</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'color Değer Formatları Örneği',
          page: 's. 36',
          lang: 'css',
          code: 'h1 { color: crimson; }\nh2 { color: #8b008b; }\nh3 { color: rgb(139,0,139); }\nh4 { color: rgb(54%,0%,54%); }',
          outputHtml: '<div style="display:flex;flex-wrap:wrap;gap:12px;font-weight:700;">' +
            '<span style="color:crimson;">crimson</span>' +
            '<span style="color:#c04bc0;">#8b008b (DarkMagenta)</span>' +
            '<span style="color:rgb(139,0,139);background:#fff;padding:0 6px;border-radius:4px;">rgb(139,0,139)</span>' +
            '<span style="color:rgb(54%,0%,54%);background:#fff;padding:0 6px;border-radius:4px;">rgb(54%,0%,54%)</span>' +
            '</div>'
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 32, 36',
          level: 'tip',
          items: [
            'Bağlantı (link) olmayan metinlerin altını çizmek okuyucunun kafasını karıştırabileceği için önerilmez (s. 32 notu).',
            '<code>#8b008b</code>, <code>rgb(139,0,139)</code> ve <code>rgb(54%,0%,54%)</code> aynı rengi (koyu magenta) farklı gösterim biçimleriyle tanımlar.'
          ]
        }
      ]
    },
    {
      id: 'css-text-spacing-transform-shadow',
      course: 'css',
      title: 'Metin Boşlukları, Büyük/Küçük Harf ve Metin Gölgesi',
      pageBadge: 'CSS • s. 37-44',
      pageStart: 37,
      pageEnd: 44,
      summary: 'line-height, letter-spacing, word-spacing, text-indent, white-space, text-transform ve text-shadow özellikleri.',
      blocks: [
        {
          type: 'text',
          title: 'Satır Yüksekliği (line-height)',
          page: 's. 37',
          html: '<p>Metnin satırları arasındaki mesafeyi belirlemek için <strong><code>line-height</code></strong> özelliği kullanılır. Verilen değerler <strong>sayı</strong> (çarpan), <strong>birim</strong> (px, cm vb.) ve <strong>yüzde</strong> cinsinden olabilir.</p>'
        },
        {
          type: 'code',
          title: 'line-height Örnekleri',
          page: 's. 37',
          lang: 'css',
          code: 'p.iki   { line-height: 2; }\np.birim { line-height: 5px; }\np.yuzde { line-height: 200%; }\n\n/* W3Schools */\np.small { line-height: 0.8; }\np.big   { line-height: 1.8; }',
          outputHtml: '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px;"><div style="line-height:0.9;border:1px solid rgba(255,255,255,0.12);padding:8px;border-radius:6px;"><strong>line-height: 0.8</strong><br>Bu küçük satır yüksekliğiyle yazılmış örnek metindir.</div><div style="line-height:1.8;border:1px solid rgba(255,255,255,0.12);padding:8px;border-radius:6px;"><strong>line-height: 1.8</strong><br>Bu büyük satır yüksekliğiyle yazılmış örnek metindir.</div></div>'
        },
        {
          type: 'text',
          title: 'Harfler ve Kelimeler Arası Boşluk (letter-spacing, word-spacing)',
          page: 's. 38',
          html: '<p>Harfler arasındaki mesafeyi ayarlamak için <strong><code>letter-spacing</code></strong>, kelimeler arası mesafeyi belirlemek için ise <strong><code>word-spacing</code></strong> özelliği kullanılır. Negatif değer alabilir.</p>'
        },
        {
          type: 'code',
          title: 'letter-spacing Örnekleri',
          page: 's. 38',
          lang: 'css',
          code: 'h1 { letter-spacing: -3px; }\nh2 { letter-spacing: 1cm; }\nh3 { letter-spacing: 0cm; }\nh4 { letter-spacing: 5mm; }\n\n/* W3Schools */\nh1 { letter-spacing: 5px; }\nh2 { letter-spacing: -2px; }',
          outputHtml: '<div><div style="letter-spacing:5px;font-weight:700;margin-bottom:4px;">HARFLER ARASI +5px</div><div style="letter-spacing:-1px;font-weight:700;">HARFLER ARASI -1px</div></div>'
        },
        {
          type: 'text',
          title: 'Satırbaşı Boşluğu (text-indent)',
          page: 's. 39',
          html: '<p>Satır başı bırakmak için <strong><code>text-indent</code></strong> özelliği kullanılır. <code>cm</code>, <code>px</code> gibi birimlerle değer verilir ve <strong>negatif değerler</strong> atanabilir:</p>' +
            '<ul>' +
            '<li><strong>Pozitif değer:</strong> Paragrafın ilk satırı içeri girer (satır başı bırakılır).</li>' +
            '<li><strong>Negatif değer:</strong> Paragrafın ilk satırı diğer satırların <strong>solunda</strong> kalır.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'text-indent Örneği',
          page: 's. 39',
          lang: 'css',
          code: 'p { text-indent: 1cm; }\n/* W3Schools */\np { text-indent: 50px; }',
          outputHtml: '<p style="text-indent:50px;margin:0;font-size:13.5px;">Bu paragrafın ilk satırı 50px içeriden başlar; alt satırlar ise sol kenardan normal şekilde devam eder.</p>'
        },
        {
          type: 'text',
          title: 'White Space (white-space)',
          page: 's. 40',
          html: '<p><strong><code>white-space</code></strong>, bir öğenin içindeki boşlukların ve satır kaydırmanın nasıl işleneceğini belirtir. <code>nowrap</code> değeri verildiğinde metin alt satıra kaymaz, tek satırda devam eder.</p>'
        },
        {
          type: 'code',
          title: 'white-space: nowrap Örneği',
          page: 's. 40',
          lang: 'css',
          code: 'p {\n  white-space: nowrap;\n}',
          outputHtml: '<div style="overflow-x:auto;border:1px solid rgba(255,255,255,0.12);padding:8px;border-radius:6px;white-space:nowrap;font-size:13px;">This is some text that will not wrap. This is some text that will not wrap. This is some text that will not wrap.</div>'
        },
        {
          type: 'table',
          title: 'CSS Metin Boşluğu Özellikleri Özeti',
          page: 's. 41',
          headers: ['Özellik', 'Açıklama'],
          rows: [
            ['letter-spacing', 'Bir metindeki karakterler (harfler) arasındaki boşluğu belirtir.'],
            ['line-height', 'Satır yüksekliğini belirtir.'],
            ['text-indent', 'Bir metin bloğundaki ilk satırın girintisini (satırbaşı) belirtir.'],
            ['white-space', 'Bir öğe içindeki beyaz boşlukların nasıl işleneceğini belirtir.'],
            ['word-spacing', 'Bir metindeki kelimeler arasındaki boşluğu belirtir.']
          ]
        },
        {
          type: 'text',
          title: 'Büyük Harf, Küçük Harf (text-transform)',
          page: 's. 43',
          html: '<p>Not: s. 42 derste kalınan yer ayracı ("Burada kaldımmm!") içerir. s. 43\'te <strong><code>text-transform</code></strong> metinlerin harf büyüklüğünü dönüştürür:</p>' +
            '<ul>' +
            '<li><code>uppercase</code>: Tüm harfler <strong>büyük</strong> olur.</li>' +
            '<li><code>lowercase</code>: Tüm harfler <strong>küçük</strong> olur.</li>' +
            '<li><code>capitalize</code>: Sözcüklerin <strong>ilk harfleri büyük</strong> olur.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'text-transform Örneği',
          page: 's. 43',
          lang: 'html',
          code: '<style>\n  p.uppercase  { text-transform: uppercase; }\n  p.lowercase  { text-transform: lowercase; }\n  p.capitalize { text-transform: capitalize; }\n</style>\n<p class="uppercase">This text is transformed to uppercase.</p>\n<p class="lowercase">This text is transformed to lowercase.</p>\n<p class="capitalize">This text is capitalized.</p>',
          outputHtml: '<div style="font-size:13.5px;line-height:1.8;"><div style="text-transform:uppercase;">This text is transformed to uppercase.</div><div style="text-transform:lowercase;">This text is transformed to lowercase.</div><div style="text-transform:capitalize;">This text is capitalized.</div></div>'
        },
        {
          type: 'text',
          title: 'CSS Metin Gölgesi (text-shadow)',
          page: 's. 44',
          html: '<p><strong><code>text-shadow</code></strong> metne gölge ekler. Üç aşamada genişletilir:</p>' +
            '<ol>' +
            '<li>Yalnızca yatay ve dikey gölge: <code>text-shadow: 2px 2px;</code></li>' +
            '<li>Gölge rengi ekleme: <code>text-shadow: 2px 2px red;</code></li>' +
            '<li>Bulanıklık (blur) efekti ekleme: <code>text-shadow: 2px 2px 5px red;</code></li>' +
            '</ol>'
        },
        {
          type: 'code',
          title: 'text-shadow Örnekleri',
          page: 's. 44',
          lang: 'css',
          code: '/* 1. Yatay ve dikey gölge */\nh1 { text-shadow: 2px 2px; }\n\n/* 2. Renkli gölge */\nh1 { text-shadow: 2px 2px red; }\n\n/* 3. Bulanıklık efektli gölge */\nh1 { text-shadow: 2px 2px 5px red; }',
          outputHtml: '<div style="font-size:20px;font-weight:800;line-height:1.8;">' +
            '<div style="text-shadow:2px 2px #000;">Text-shadow effect! (2px 2px)</div>' +
            '<div style="text-shadow:2px 2px #ef4444;">Text-shadow effect! (2px 2px red)</div>' +
            '<div style="text-shadow:2px 2px 5px #ef4444;">Text-shadow effect! (2px 2px 5px red)</div>' +
            '</div>'
        },
        {
          type: 'playground',
          id: 'pg-css-text',
          title: 'Canlı Deneme: CSS Metin Özellikleri',
          page: 's. 25-44',
          description: 'Hizalama, çizgi, harf/satır boşluğu, satırbaşı girintisi, büyük-küçük harf dönüşümü ve metin gölgesini canlı test edin.'
        }
      ]
    },
    {
      id: 'css-fonts',
      course: 'css',
      title: 'CSS Font Özellikleri',
      pageBadge: 'CSS • s. 45-52',
      pageStart: 45,
      pageEnd: 52,
      summary: 'font-family, yedek yazı tipleri, font-size, font-style, font-variant, font-weight, font kısaltma sırası ve s. 52 font egzersizleri.',
      blocks: [
        {
          type: 'text',
          title: 'Font Türü (font-family) ve Yedek Yazı Tipleri',
          page: 's. 45-46',
          html: '<p>CSS\'de font türü <strong><code>font-family</code></strong> özelliği ile belirlenir. %100 tamamen web güvenli font yoktur; bir fontun bulunamaması veya düzgün kurulmaması ihtimaline karşı her zaman <strong>yedek yazı tipleri (fallback)</strong> kullanılmalıdır.</p>'
        },
        {
          type: 'table',
          title: 'Slayttaki Örnek Font Adları',
          page: 's. 45',
          headers: ['Font Grubu', 'Örnekler'],
          rows: [
            ['Serif', 'Times New Roman, Georgia, Garamond'],
            ['Sans-serif', 'Arial, Verdana, Helvetica'],
            ['Monospace', 'Courier New, Lucida Console, Monaco'],
            ['Cursive (El yazısı)', 'Brush Script MT, Lucida Handwriting'],
            ['Fantasy', 'Copperplate, Papyrus']
          ]
        },
        {
          type: 'code',
          title: 'font-family ve Yedek Font Örneği',
          page: 's. 45-46',
          lang: 'css',
          code: 'h1 { font-family: Arial; }\nh2 { font-family: Courier; }\nh3 { font-family: Comic Sans MS; }\nh4 { font-family: Verdana; }\n\n/* Yedek yazı tipleri (s. 46) */\np {\n  font-family: Tahoma, Verdana, sans-serif;\n}',
          outputHtml: '<div style="line-height:1.7;"><div style="font-family:Arial,sans-serif;">h1: Arial</div><div style="font-family:\'Courier New\',monospace;">h2: Courier</div><div style="font-family:\'Comic Sans MS\',cursive;">h3: Comic Sans MS</div><div style="font-family:Verdana,sans-serif;">h4: Verdana</div><div style="font-family:Tahoma,Verdana,sans-serif;font-size:13px;">p: Tahoma, Verdana, sans-serif</div></div>',
          note: 'İkinci ve üçüncü yazı tipleri, birincisi sistemde bulunamazsa sırasıyla yedek olarak kullanılır.'
        },
        {
          type: 'text',
          title: 'Font Büyüklüğü (font-size)',
          page: 's. 47',
          html: '<p>Font büyüklüğü <strong><code>font-size</code></strong> özelliğiyle belirlenir. Kullanılabilen değerler:</p>' +
            '<ul>' +
            '<li>Birim veya yüzde: <code>40px</code>, <code>10pt</code>, <code>160%</code></li>' +
            '<li>Gömlek ölçüleri (mutlak): <code>xx-large</code>, <code>x-large</code>, <code>large</code>, <code>medium</code>, <code>small</code>, <code>x-small</code>, <code>xx-small</code></li>' +
            '<li>Göreli ölçüler: <code>smaller</code>, <code>larger</code></li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'font-size Örnekleri',
          page: 's. 47',
          lang: 'css',
          code: 'h1 { font-size: xx-large; } /* slaytta xxlarge yazılmıştır */\nh2 { font-size: 160%; }\nh3 { font-size: larger; }\nh4 { font-size: 10pt; }\n\n/* W3Schools */\nh1 { font-size: 40px; }\nh2 { font-size: 30px; }\np  { font-size: 14px; }',
          outputHtml: '<div style="line-height:1.4;"><div style="font-size:32px;font-weight:700;">40px / xx-large başlık</div><div style="font-size:24px;font-weight:700;">30px / 160% alt başlık</div><div style="font-size:14px;">14px normal paragraf metni</div></div>'
        },
        {
          type: 'text',
          title: 'Font Eğikliği (font-style) ve Küçük-Büyük Harf (font-variant)',
          page: 's. 48-49',
          html: '<ul>' +
            '<li><strong><code>font-style</code> (s. 48):</strong> Fontun dik (<code>normal</code>) veya eğik (<code>italic</code>, <code>oblique</code>) görüntüleneceğini belirler.</li>' +
            '<li><strong><code>font-variant</code> (s. 49):</strong> Fontların tamamının küçük-büyük harf (<code>small-caps</code>) biçiminde yazılmasını sağlar. İstenmiyorsa <code>normal</code> verilir.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'font-style ve font-variant Örnekleri',
          page: 's. 48-49',
          lang: 'css',
          code: 'p.normal  { font-style: normal; }\np.italic  { font-style: italic; }\np.oblique { font-style: oblique; }\n\np.v-normal { font-variant: normal; }\np.small    { font-variant: small-caps; }',
          outputHtml: '<div style="line-height:1.8;font-size:14px;">' +
            '<div style="font-style:normal;">normal (dik) metin</div>' +
            '<div style="font-style:italic;">italic (italik eğik) metin</div>' +
            '<div style="font-style:oblique;">oblique (eğik) metin</div>' +
            '<div style="font-variant:small-caps;">Small-Caps Küçük Büyük Harf Görünümü</div>' +
            '</div>'
        },
        {
          type: 'text',
          title: 'Font Kalınlığı (font-weight)',
          page: 's. 50',
          html: '<p>Yazının kalınlığını belirlemek için <strong><code>font-weight</code></strong> kullanılır:</p>' +
            '<ul>' +
            '<li>Standart anahtar kelimeler: <code>normal</code>, <code>bold</code> (kalın), <code>bolder</code> (bir değer daha kalın), <code>lighter</code> (bir değer ince).</li>' +
            '<li>Sayısal değerler: <code>100, 200, ..., 900</code>.</li>' +
            '<li><strong><code>400</code> = <code>normal</code></strong>, <strong><code>700</code> = <code>bold</code> (kalın)</strong> font değerini verir.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'font-weight Örnekleri',
          page: 's. 50',
          lang: 'css',
          code: 'h1 { font-size: 14pt; font-weight: 900; }\nh2 { font-size: 14pt; font-weight: bold; }\nh5 { font-size: 14pt; font-weight: lighter; }\np.normal { font-weight: normal; }\np.thick  { font-weight: bold; }',
          outputHtml: '<div style="line-height:1.8;font-size:14pt;"><div style="font-weight:900;">font-weight: 900 (en kalın)</div><div style="font-weight:700;">font-weight: bold (700)</div><div style="font-weight:400;">font-weight: normal (400)</div><div style="font-weight:lighter;">font-weight: lighter</div></div>'
        },
        {
          type: 'text',
          title: 'Font Özelliklerini Tek Kodla Tanımlama (font kısaltması)',
          page: 's. 51',
          html: '<p>Tüm font özelliklerini tek satırda yazmak için <strong><code>font</code></strong> kısaltması kullanılır. Sıra şu şekildedir:</p>' +
            '<p><code>font: (font-style) (font-variant) (font-weight) (font-size)/(line-height) (font-family);</code></p>' +
            '<p><em>Not:</em> <code>line-height</code> özelliği metin format özelliğidir; burada <code>font-size/line-height</code> biçiminde birlikte yazılır.</p>'
        },
        {
          type: 'code',
          title: 'font Kısaltma Örnekleri',
          page: 's. 51',
          lang: 'css',
          code: 'h1 { font: italic bolder; }\np, h3, td, pre { font: italic normal bold 12px arial; }\nblockquote, sub, sup, strong {\n  font: oblique small-caps 900 10px/12px courier;\n}\n\n/* W3Schools */\np.a { font: 20px Arial, sans-serif; }\np.b { font: italic small-caps bold 12px/30px Georgia, serif; }',
          outputHtml: '<div style="font:20px Arial, sans-serif;margin-bottom:6px;">p.a: 20px Arial, sans-serif</div><div style="font:italic small-caps bold 12px/30px Georgia, serif;">p.b: italic small-caps bold 12px/30px Georgia, serif</div>'
        },
        {
          type: 'playground',
          id: 'pg-css-font',
          title: 'Canlı Deneme: CSS Font Özellikleri & Kısaltma Üreteci',
          page: 's. 45-51',
          description: 'font-family, font-size, font-style, font-variant, font-weight ve line-height ayarlarını değiştirerek canlı font kısaltma kodunu görün.'
        },
        {
          type: 'exercises',
          title: 'Font Egzersizleri (s. 52)',
          page: 's. 52',
          items: [
            {
              page: 's. 52',
              q: '<h1> yazı tipini "Verdana" olarak ayarlayın.',
              answer: 'h1 { font-family: Verdana; }',
              explanation: 'Yazı tipi ailesi font-family ile belirlenir.'
            },
            {
              page: 's. 52',
              q: '<h1> stilini "italik" metne ayarlayın.',
              answer: 'h1 { font-style: italic; }',
              explanation: 'Eğiklik font-style özelliği ile verilir.'
            },
            {
              page: 's. 52',
              q: '<h1> yazı tipi boyutunu 50px olarak ayarlayın.',
              answer: 'h1 { font-size: 50px; }',
              explanation: 'Boyut font-size özelliği ile verilir.'
            },
            {
              page: 's. 52',
              q: '<p> öğelerinin stilini "kalın" metin olarak ayarlayın.',
              answer: 'p { font-weight: bold; }',
              explanation: 'Kalınlık font-weight: bold (veya 700) ile verilir.'
            },
            {
              page: 's. 52',
              q: '<p> öğelerini "küçük-büyük" olarak biçimlendirmek için doğru font- özelliğini kullanın.',
              answer: 'p { font-variant: small-caps; }',
              explanation: 'Küçük-büyük harf görünümü font-variant: small-caps ile sağlanır.'
            }
          ]
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 50-51',
          level: 'warning',
          items: [
            '<code>font-weight: 400</code> = <code>normal</code>, <code>font-weight: 700</code> = <code>bold</code>.',
            '<code>font</code> kısaltma sırasını ezberleyin: <strong>style → variant → weight → size/line-height → family</strong>.',
            '<code>font-size</code> ve <code>font-family</code> dışındaki değerler isteğe bağlıdır; kısaltmada sıra bozulmamalıdır.'
          ]
        }
      ]
    }
  ];

  window.registerTopics('css', topics);
})();
