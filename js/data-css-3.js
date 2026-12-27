/* CSS Modül 3: s. 53–80 (Arkaplan, Border, Margin/Padding, Kutu Modeli, box-sizing, Listeleme) */
(function () {
  'use strict';

  var topics = [
    {
      id: 'css-backgrounds',
      course: 'css',
      title: 'Arkaplan Özellikleri (Background)',
      pageBadge: 'CSS • s. 53-64',
      pageStart: 53,
      pageEnd: 64,
      summary: 'background-color, opacity vs RGBA şeffaflık, background-image, repeat, position, attachment, s. 63 egzersizleri ve background kısaltması.',
      blocks: [
        {
          type: 'text',
          title: 'Arkaplan Rengi ve Şeffaflık (background-color, opacity, RGBA)',
          page: 's. 53-55',
          html: '<ul>' +
            '<li><strong><code>background-color</code> (s. 53):</strong> CSS\'de arkaplan rengi bu özellikle belirlenir.</li>' +
            '<li><strong><code>opacity</code> (s. 54):</strong> Bir öğenin opaklığını/saydamlığını belirtir. <strong><code>0.0 – 1.0</code></strong> arasında değer alır. Değer ne kadar düşükse öğe (içindeki metin dâhil) o kadar şeffaftır (örnekte <code>1</code>, <code>0.6</code>, <code>0.3</code>, <code>0.1</code> gösterilir).</li>' +
            '<li><strong>RGBA ile Şeffaflık (s. 55):</strong> Alt öğelere/metne opaklık uygulamak istemiyorsanız <code>rgba(0, 128, 0, 0.3)</code> kullanılır.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'background-color, opacity ve rgba Örnekleri',
          page: 's. 53-55',
          lang: 'css',
          code: 'h1  { background-color: green; }\ndiv { background-color: lightblue; }\np   { background-color: yellow; }\n\n/* Opaklık: tüm öğe ve içindeki metin saydamlaşır */\ndiv.opak {\n  background-color: green;\n  opacity: 0.3;\n}\n\n/* RGBA: sadece arkaplan saydamlaşır, metin net kalır */\ndiv.rgba {\n  background: rgba(0, 128, 0, 0.3);\n}',
          outputHtml: '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:center;font-weight:600;font-size:13px;"><div style="background:green;opacity:0.3;color:#fff;padding:14px;border-radius:6px;">opacity: 0.3 (metin de soluk)</div><div style="background:rgba(0,128,0,0.3);color:#fff;padding:14px;border-radius:6px;">rgba(0,128,0,0.3) (metin net)</div></div>'
        },
        {
          type: 'text',
          title: 'Arkaplan Resmi (background-image) ve Döşeme (background-repeat)',
          page: 's. 56-58',
          html: '<ul>' +
            '<li><strong><code>background-image</code>:</strong> <code>url("paper.gif")</code> şeklinde adres verilir. Resim istenmiyorsa <code>none</code> değeri verilir.</li>' +
            '<li><strong><code>background-repeat</code>:</strong> Resmin kendisini tekrarlayıp tekrarlamayacağını belirler:</li>' +
            '<li><code>repeat</code>: Hem yatay hem düşey döşer (varsayılan).</li>' +
            '<li><code>repeat-x</code>: Sadece <strong>yatay</strong> olarak döşer (s. 58 üst örnek).</li>' +
            '<li><code>repeat-y</code>: Sadece <strong>düşey</strong> olarak döşer.</li>' +
            '<li><code>no-repeat</code>: Döşemeden <strong>tek bir resim</strong> halinde gösterir.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'background-image ve background-repeat Örnekleri',
          page: 's. 56-58',
          lang: 'css',
          code: 'body {\n  background-image: url("paper.gif");\n}\nbody {\n  background-image: url(duvar.gif);\n  background-repeat: repeat;\n}\ntd {\n  background-image: url(c:\\kaplamalar\\tiles.gif);\n  background-repeat: repeat-x;\n}',
          outputText: 'repeat değeri görseli hem yatay hem düşey eksende döşer; repeat-x ise yalnızca tek satır halinde yatayda tekrarlar.',
          note: 's. 58\'de gradient_bg.png resmi repeat-x verilmediğinde dikey olarak bantlar halinde tekrar eder; repeat-x verildiğinde yalnızca yatayda düzgün yayılır.'
        },
        {
          type: 'text',
          title: 'Arkaplan Resminin Konumu (background-position)',
          page: 's. 59-60',
          html: '<p>Tek bir arkaplan resmi yer alacaksa sayfa üzerindeki konumunu belirler. Slaytta listelenen 11 kullanım biçimi:</p>' +
            '<ul>' +
            '<li><code>top left</code>, <code>top center</code>, <code>top right</code></li>' +
            '<li><code>center left</code>, <code>center center</code>, <code>center right</code></li>' +
            '<li><code>bottom left</code>, <code>bottom center</code>, <code>bottom right</code></li>' +
            '<li><code>(yüzde) (yüzde)</code> — örn. <code>35% 35%</code></li>' +
            '<li><code>(değer) (değer)</code> — örn. <code>100px 60px</code></li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'background-position Örnekleri',
          page: 's. 60',
          lang: 'css',
          code: 'body {\n  background-image: url(monalisa.jbg);\n  background-repeat: no-repeat;\n  background-position: 100px 60px;\n}\ntd {\n  background-image: url(c:\\kaplamalar\\tiles.gif);\n  background-repeat: no-repeat;\n  background-position: top left;\n}\ndiv {\n  background-image: url(newworld.jpg);\n  background-repeat: no-repeat;\n  background-position: center center;\n}\nspan {\n  background-image: url(manzara.bmp);\n  background-repeat: no-repeat;\n  background-position: 35% 35%;\n}',
          outputText: 'no-repeat ile tek kopya olarak gösterilen görsel sırasıyla 100px 60px, sol üst köşe, tam merkez ve %35 %35 noktasına yerleşir.'
        },
        {
          type: 'text',
          title: 'Arkaplan Resmini Sabitleme (background-attachment)',
          page: 's. 61-62',
          html: '<p>Arkaplan resminin sayfayla birlikte kayıp kaymayacağını belirler:</p>' +
            '<ul>' +
            '<li><strong><code>scroll</code>:</strong> Sayfa kaydırıldığında arkaplan resmi de kaydırma çubuğu (scrollbar) ile beraber <strong>kayar</strong> (s. 62 örneği: <code>background-position: right top; margin-right: 200px; background-attachment: scroll;</code>).</li>' +
            '<li><strong><code>fixed</code>:</strong> Arkaplan resminin konumu kaydırma çubuğuna göre değişmez, <strong>sabit kalır</strong>.</li>' +
            '</ul>'
        },
        {
          type: 'text',
          title: 'Arkaplan Kısaltması (background shorthand)',
          page: 's. 64',
          html: '<p>Tüm arkaplan özellikleri tek bir <code>background</code> özelliğinde toplanabilir:</p>' +
            '<p><code>background: (background-color) (background-image) (background-repeat) (background-attachment) (background-position);</code></p>'
        },
        {
          type: 'code',
          title: 'background Kısaltma Örneği',
          page: 's. 64',
          lang: 'css',
          code: 'body {\n  background: #ffffcc url(monalisa.jbg) no-repeat fixed 100px 60px;\n}\n\n/* Doğru shorthand yazımı (slayt 64\'te "background-image:" yazım hatası yapılmıştır) */\ntd {\n  background: crimson url(c:\\kaplamalar\\tiles.gif) no-repeat scroll top left;\n}',
          outputText: 'Tüm arka plan özellikleri tek satırda color → image → repeat → attachment → position sırasıyla uygulanır.'
        },
        {
          type: 'playground',
          id: 'pg-css-bg',
          title: 'Canlı Deneme: opacity vs RGBA & background-repeat / position',
          page: 's. 54-60',
          description: 'Şeffaflık yöntemini (opacity vs RGBA), döşeme modunu ve arka plan konumunu canlı olarak değiştirip farkı görün.'
        },
        {
          type: 'exercises',
          title: 'Arkaplan Egzersizleri (s. 63)',
          page: 's. 63',
          items: [
            {
              page: 's. 63',
              q: '<h1> öğesinin arka plan rengini "açık mavi" olarak ayarlayın.',
              answer: 'h1 {\n  background-color: lightblue;\n}',
              explanation: 'background-color özelliğine lightblue verilir.'
            },
            {
              page: 's. 63',
              q: 'Sayfanın arka plan resmini "paper.gif" olarak ayarlayın.',
              answer: 'body {\n  background-image: url("paper.gif");\n}',
              explanation: 'Resim adresi url("...") içinde yazılır.'
            },
            {
              page: 's. 63',
              q: 'Arka plan görüntüsünün yalnızca dikey olarak tekrarlanmasını sağlayın.',
              answer: 'body {\n  background-image: url("img_tree.png");\n  background-repeat: repeat-y;\n}',
              explanation: 'Dikey tekrar için repeat-y kullanılır.'
            },
            {
              page: 's. 63',
              q: 'Arka plan resminin sağ üst köşede bir kez gösterilmesini belirtin.',
              answer: 'body {\n  background-image: url("img_tree.png");\n  background-repeat: no-repeat;\n  background-position: top right;\n}',
              explanation: 'Tek sefer için no-repeat, sağ üst için top right verilir.'
            },
            {
              page: 's. 63',
              q: 'Arka plan görüntüsünün sayfanın geri kalanıyla birlikte kaymamasını sağlayın.',
              answer: 'body {\n  background-image: url("img_tree.png");\n  background-attachment: fixed;\n}',
              explanation: 'Kaymaması (sabit kalması) için background-attachment: fixed kullanılır.'
            }
          ]
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 54-64',
          level: 'warning',
          items: [
            '<strong><code>opacity</code></strong> tüm öğeyi (içindeki metinle birlikte) saydamlaştırır; <strong><code>rgba()</code></strong> yalnızca arka plan rengini saydamlaştırır.',
            '<code>background</code> kısaltma sırası: <strong>color → image → repeat → attachment → position</strong>. (Slayt 64\'teki <code>td</code> kutusunda yanlışlıkla <code>background-image:</code> yazılmıştır; doğrusu <code>background:</code> özelliğidir.)',
            'Slayt 59\'da anahtar kelimeler için ilk değer düşey, ikinci değer yatay (<code>top left</code>) olarak anlatılır; sayısal/yüzde çiftlerinde ise CSS standardında ilk değer yatay (x), ikinci değer düşeydir (y).'
          ]
        }
      ]
    },
    {
      id: 'css-borders',
      course: 'css',
      title: 'Sınır Çizgisi Özellikleri (Border & border-radius)',
      pageBadge: 'CSS • s. 65-71',
      pageStart: 65,
      pageEnd: 71,
      summary: 'border-style değerleri, border-color ve border-width (1-4 değer saat yönü kuralı), border kısaltması ve border-radius.',
      blocks: [
        {
          type: 'text',
          title: 'Sınır Çizgi Şekilleri (border-style)',
          page: 's. 65-66',
          html: '<p>CSS\'de sınır çizgilerinin şeklini belirlemek için <strong><code>border-style</code></strong> özelliği kullanılır. Değerleri: <code>none</code>, <code>dotted</code>, <code>dashed</code>, <code>solid</code>, <code>double</code>, <code>groove</code>, <code>ridge</code>, <code>inset</code>, <code>outset</code> (ve s. 66 W3Schools örneğinde <code>hidden</code>).</p>' +
            '<p>Birden fazla değeri birlikte yazarak <strong>melez sınır çizgileri</strong> oluşturulabilir: <code>border-style: dotted dashed solid double;</code></p>'
        },
        {
          type: 'code',
          title: 'border-style Örneği',
          page: 's. 65-66',
          lang: 'css',
          code: 'p.dotted { border-style: dotted; }\np.dashed { border-style: dashed; }\np.solid  { border-style: solid; }\np.double { border-style: double; }\np.groove { border-style: groove; }\np.ridge  { border-style: ridge; }\np.inset  { border-style: inset; }\np.outset { border-style: outset; }\np.none   { border-style: none; }\np.hidden { border-style: hidden; }\np.mix    { border-style: dotted dashed solid double; }',
          outputHtml: '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;font-size:12px;text-align:center;">' +
            '<div style="border:3px dotted #94a3b8;padding:6px;">dotted</div>' +
            '<div style="border:3px dashed #94a3b8;padding:6px;">dashed</div>' +
            '<div style="border:3px solid #94a3b8;padding:6px;">solid</div>' +
            '<div style="border:4px double #94a3b8;padding:6px;">double</div>' +
            '<div style="border:4px groove #94a3b8;padding:6px;">groove</div>' +
            '<div style="border:4px ridge #94a3b8;padding:6px;">ridge</div>' +
            '<div style="border:4px inset #94a3b8;padding:6px;">inset</div>' +
            '<div style="border:4px outset #94a3b8;padding:6px;">outset</div>' +
            '<div style="border:3px;border-style:dotted dashed solid double;border-color:#38bdf8;padding:6px;">mix</div>' +
            '</div>'
        },
        {
          type: 'text',
          title: 'Sınır Çizgi Rengi (border-color) — 1 ila 4 Değer Kuralı',
          page: 's. 67',
          html: '<ul>' +
            '<li><strong>1 değer:</strong> Tüm kenarlar o rengi alır.</li>' +
            '<li><strong>2 değer:</strong> <strong>Üst ve alt</strong> ilk rengi, <strong>sol ve sağ</strong> ikinci rengi alır.</li>' +
            '<li><strong>3 değer:</strong> <strong>Üst</strong> ilk rengi, <strong>sol ve sağ</strong> ikinci rengi, <strong>alt</strong> üçüncü rengi alır.</li>' +
            '<li><strong>4 değer (saat yönü):</strong> <strong>Üst → Sağ → Alt → Sol</strong>.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'border-color Örnekleri',
          page: 's. 67',
          lang: 'html',
          code: '<p style="border-style: solid; border-color: red">Tek renk</p>\n<p style="border-style: solid; border-color: red blue">İki renk</p>\n<p style="border-style: solid; border-color: red blue green">Üç renk</p>\n<p style="border-style: solid; border-color: red blue green yellow">Dört renk</p>',
          outputHtml: '<div style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;">' +
            '<div style="border:3px solid red;padding:4px 8px;">Tek renk (hepsi kırmızı)</div>' +
            '<div style="border:3px solid;border-color:red blue;padding:4px 8px;">İki renk (üst/alt kırmızı, sağ/sol mavi)</div>' +
            '<div style="border:3px solid;border-color:red blue green;padding:4px 8px;">Üç renk (üst kırmızı, sağ/sol mavi, alt yeşil)</div>' +
            '<div style="border:3px solid;border-color:red blue green yellow;padding:4px 8px;">Dört renk (üst kırmızı, sağ mavi, alt yeşil, sol sarı)</div>' +
            '</div>'
        },
        {
          type: 'text',
          title: 'Sınır Çizgi Kalınlığı (border-width)',
          page: 's. 68-69',
          html: '<p><code>thick</code> (kalın), <code>medium</code> (orta kalın), <code>thin</code> (ince) gibi standart değerler veya <code>px/cm</code> gibi birimsel değerler verilir. 1–4 değer mantığı <code>border-color</code> ile aynıdır.</p>'
        },
        {
          type: 'table',
          title: 'Tek Kenar Kalınlık Özellikleri',
          page: 's. 69',
          headers: ['Özellik', 'Slayt Örneği', 'Açıklama'],
          rows: [
            ['border-top-width', 'border-top-width: thin', 'Üst sınır çizgisinin kalınlığını ifade eder.'],
            ['border-right-width', 'border-right-width: 1 cm', 'Sağ sınır çizgisinin kalınlığını ifade eder.'],
            ['border-left-width', 'border-left-width: thick', 'Sol sınır çizgisinin kalınlığını ifade eder.'],
            ['border-bottom-width', 'border-bottom-width: 20px', 'Alt sınır çizgisinin kalınlığını ifade eder.']
          ]
        },
        {
          type: 'text',
          title: 'Tek Kodla Border Kısaltması ve Kenar Kısaltmaları',
          page: 's. 70',
          html: '<p>Kullanım: <strong><code>border: (border-width) (border-style) (border-color);</code></strong></p>'
        },
        {
          type: 'table',
          title: 'Kenar Bazlı Kısaltma Özellikleri',
          page: 's. 70',
          headers: ['Özellik', 'Slayt Örneği', 'Açıklama'],
          rows: [
            ['border-top', 'border-top: thin outset green', 'Üst sınır çizgisinin özelliklerini ifade eder.'],
            ['border-right', 'border-right: 12px solid rgb(100%, 20%, 20%)', 'Sağ sınır çizgisinin özelliklerini ifade eder.'],
            ['border-left', 'border-left: thick dotted #ccffff', 'Sol sınır çizgisinin özelliklerini ifade eder.'],
            ['border-bottom', 'border-bottom: 1cm double rgb(218, 97, 255)', 'Alt sınır çizgisinin özelliklerini ifade eder.']
          ]
        },
        {
          type: 'text',
          title: 'Yuvarlak Kenarlıklar (border-radius)',
          page: 's. 71',
          html: '<p><strong><code>border-radius</code></strong> özelliği bir öğeye yuvarlak köşeli kenarlıklar eklemek için kullanılır.</p>'
        },
        {
          type: 'code',
          title: 'border-radius Örneği',
          page: 's. 71',
          lang: 'css',
          code: 'p.normal { border: 2px solid red; padding: 5px; }\np.round1 { border: 2px solid red; border-radius: 5px; padding: 5px; }\np.round2 { border: 2px solid red; border-radius: 8px; padding: 5px; }\np.round3 { border: 2px solid red; border-radius: 12px; padding: 5px; }',
          outputHtml: '<div style="display:flex;flex-direction:column;gap:6px;font-size:12.5px;">' +
            '<div style="border:2px solid #ef4444;padding:5px 8px;">Normal border</div>' +
            '<div style="border:2px solid #ef4444;border-radius:5px;padding:5px 8px;">Round border (5px)</div>' +
            '<div style="border:2px solid #ef4444;border-radius:8px;padding:5px 8px;">Rounder border (8px)</div>' +
            '<div style="border:2px solid #ef4444;border-radius:12px;padding:5px 8px;">Roundest border (12px)</div>' +
            '</div>'
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 67-69',
          level: 'warning',
          items: [
            '4 değer kuralı (<code>border-color</code>, <code>border-width</code>, <code>margin</code>, <code>padding</code> için aynı): <strong>Üst → Sağ → Alt → Sol</strong> (saat yönü!).',
            'Geçerli CSS\'te sayı ile birim arasında boşluk bırakılmaz (örn. <code>1cm</code>, <code>5px</code>); slayt 69\'da "1 cm" şeklinde boşluklu yazılmış olsa da kod yazarken <code>1cm</code> kullanın.'
          ]
        }
      ]
    },
    {
      id: 'css-margin-padding-boxmodel',
      course: 'css',
      title: 'Dışkenar / İçkenar Boşluğu, Kutu Modeli ve box-sizing',
      pageBadge: 'CSS • s. 72-77',
      pageStart: 72,
      pageEnd: 77,
      summary: 'margin (auto, 1-4 değer), padding, s. 74 egzersizleri, CSS Kutu Modeli (content, padding, border, margin) ve box-sizing: border-box.',
      blocks: [
        {
          type: 'text',
          title: 'Dışkenar Boşluğu (margin)',
          page: 's. 72-73',
          html: '<p>Bir öğenin <strong>dışındaki</strong> (kenarlık dışındaki) boşlukları belirler. <code>margin-top</code>, <code>margin-right</code>, <code>margin-bottom</code>, <code>margin-left</code> ayrı ayrı veya <code>margin</code> kısaltmasıyla verilebilir.</p>' +
            '<ul>' +
            '<li><strong><code>margin: auto;</code></strong> Genişliği tanımlı (örn. <code>width: 300px;</code>) bir blok öğeyi yatayda <strong>ortalamak</strong> için kullanılır.</li>' +
            '<li><strong>4 değer:</strong> <code>margin: 25px 50px 75px 100px;</code> → üst 25px, sağ 50px, alt 75px, sol 100px.</li>' +
            '<li><strong>3 değer:</strong> <code>margin: 25px 50px 75px;</code> → üst 25px, sağ/sol 50px, alt 75px.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'margin Kullanım Örnekleri (s. 73)',
          page: 's. 73',
          lang: 'css',
          code: '/* Dört kenar için ayrı ayrı */\np {\n  margin-top: 100px;\n  margin-bottom: 100px;\n  margin-right: 150px;\n  margin-left: 80px;\n}\n\n/* Otomatik ortalama */\ndiv {\n  width: 300px;\n  margin: auto;\n  border: 1px solid red;\n}\n\n/* Dört değerle kısaltma (üst sağ alt sol) */\np { margin: 25px 50px 75px 100px; }\n\n/* Üç değerle kısaltma (üst sağ/sol alt) */\np { margin: 25px 50px 75px; }',
          outputHtml: '<div style="width:240px;max-width:100%;margin:0 auto;border:1px solid #ef4444;padding:8px;text-align:center;font-size:12.5px;">margin: auto ile yatayda ortalanmış kutu</div>'
        },
        {
          type: 'exercises',
          title: 'Margin Egzersizleri (s. 74)',
          page: 's. 74',
          items: [
            {
              page: 's. 74',
              q: '<h1> öğesine 20 piksel sol kenar boşluğu ekleyin.',
              answer: 'h1 {\n  margin-left: 20px;\n}',
              explanation: 'Tek bir kenara boşluk için margin-left kullanılır.'
            },
            {
              page: 's. 74',
              q: '<h1> öğesine 20 piksel üst ve alt kenar boşluğu, 40 piksel sol ve sağ kenar boşluğu ekleyin.',
              answer: 'h1 {\n  margin: 20px 40px;\n}',
              explanation: 'İki değerli kısaltmada ilk değer üst/alt, ikinci değer sol/sağ kenardır.'
            },
            {
              page: 's. 74',
              q: '<h1> öğesini ortaya hizalamak için margin özelliği kullanın.',
              answer: 'h1 {\n  margin: auto;\n}',
              explanation: 'margin: auto öğeyi yatayda ortalar.'
            },
            {
              page: 's. 74',
              q: '<h1> öğesi için sol: 10px, sağ: 15px, üst: 20px, alt: 25px kenar boşluklarını kısa özellik (shorthand) ile yazın.',
              answer: 'h1 {\n  margin: 20px 15px 25px 10px;\n}',
              explanation: 'Saat yönü sırası ÜST (20px) → SAĞ (15px) → ALT (25px) → SOL (10px) şeklindedir.'
            }
          ]
        },
        {
          type: 'text',
          title: 'İçkenar Boşluğu (padding)',
          page: 's. 75',
          html: '<p>İçeriğin etrafındaki, kenarlık ile içerik arasındaki boşluğu tanımlar. Birim veya yüzde olarak değer verilir.</p>' +
            '<ul>' +
            '<li>Tek değer verilirse tüm içkenar boşlukları aynı değeri alır.</li>' +
            '<li><code>padding-top</code>, <code>padding-left</code>, <code>padding-right</code>, <code>padding-bottom</code> ayrı ayrı tanımlanabilir.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'padding Örnekleri (s. 75)',
          page: 's. 75',
          lang: 'html',
          code: '<p style="background-color: red; padding: 1cm">Tek değer.</p>\n<p style="background-color: red; padding: 1cm 20px">İki değer.</p>\n<p style="background-color: red; padding: 1cm 20px 10%">Üç değer.</p>\n<p style="background-color: red; padding: 1cm 20px 10% auto">Dört değer.</p>',
          outputHtml: '<div style="display:flex;flex-direction:column;gap:6px;font-size:12px;color:#fff;"><div style="background:#b91c1c;padding:12px;">Tek değer (her kenar eşit iç boşluk)</div><div style="background:#b91c1c;padding:12px 24px;">İki değer (üst/alt 12px, sağ/sol 24px)</div><div style="background:#b91c1c;padding:10px 20px 20px;">Üç değer (üst, sağ/sol, alt)</div></div>',
          note: 'Slayt 75\'te iki küçük hata vardır: metinde "dışkenar" yazılmıştır (doğrusu içkenar) ve 4. satırda padding için "auto" kullanılmıştır (CSS\'te auto yalnızca margin için geçerlidir, padding auto almaz).'
        },
        {
          type: 'text',
          title: 'CSS Kutu Modeli (Box Model)',
          page: 's. 76',
          html: '<p>İçten dışa doğru 4 katmandan oluşur:</p>' +
            '<ol>' +
            '<li><strong>İçerik (Content):</strong> Metin ve resimlerin göründüğü kutunun içeriği.</li>' +
            '<li><strong>Dolgu (Padding):</strong> İçeriğin etrafındaki alanı temizler. Dolgu <strong>şeffaftır</strong>.</li>' +
            '<li><strong>Kenarlık (Border):</strong> Dolgu ve içeriğin etrafına giden kenarlık.</li>' +
            '<li><strong>Margin:</strong> Sınırın dışındaki alanı temizler. Margin <strong>şeffaftır</strong>.</li>' +
            '</ol>'
        },
        {
          type: 'code',
          title: 'Kutu Modeli Örneği (s. 76)',
          page: 's. 76',
          lang: 'css',
          code: 'div {\n  width: 300px;\n  border: 15px solid green;\n  padding: 50px;\n  margin: 20px;\n}',
          outputText: 'Varsayılan (content-box) toplam kutu genişliği = 300 (content) + 50×2 (padding) + 15×2 (border) = 430px (margin hariç). Margin dahil kapladığı alan = 430 + 20×2 = 470px.'
        },
        {
          type: 'text',
          title: 'box-sizing: border-box Özelliği',
          page: 's. 77',
          html: '<p>Dolgu (padding) miktarı ne olursa olsun, öğenin toplam genişliğini tanımlanan değerde (örn. <code>300px</code>) tutmak için <strong><code>box-sizing: border-box;</code></strong> özelliği kullanılır.</p>'
        },
        {
          type: 'code',
          title: 'box-sizing Örneği (s. 77)',
          page: 's. 77',
          lang: 'css',
          code: 'div.ex1 {\n  width: 300px;\n  background-color: yellow;\n}\ndiv.ex2 {\n  width: 300px;\n  padding: 25px;\n  box-sizing: border-box;\n  background-color: lightblue;\n}',
          outputHtml: '<div style="display:flex;flex-direction:column;gap:8px;color:#111827;font-size:12.5px;"><div style="width:300px;max-width:100%;background:yellow;padding:4px 6px;">This div is 300px wide.</div><div style="width:300px;max-width:100%;padding:25px;box-sizing:border-box;background:lightblue;">The width of this div remains at 300px, in spite of the 50px of total left and right padding, because of the box-sizing: border-box property.</div></div>'
        },
        {
          type: 'playground',
          id: 'pg-css-boxmodel',
          title: 'Canlı Deneme: Kutu Modeli, Border & box-sizing Hesaplayıcı',
          page: 's. 71-77',
          description: 'Margin, padding, border, border-radius ve content-box / border-box geçişlerini değiştirerek toplam genişliğin nasıl değiştiğini görün.'
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 74-77',
          level: 'danger',
          items: [
            '<strong>s. 74 tuzak soru:</strong> Değerler soruda "sol: 10, sağ: 15, üst: 20, alt: 25" şeklinde karışık verilir! Kısaltmaya çevirirken her zaman <strong>Üst → Sağ → Alt → Sol</strong> sırasına dizin: <code>20px 15px 25px 10px</code>.',
            '<strong><code>box-sizing: border-box</code></strong> verilirse <code>padding</code> ve <code>border</code>, belirlenen <code>width</code> değerinin <strong>içinden</strong> alınır; toplam kutu genişliği büyümez.'
          ]
        }
      ]
    },
    {
      id: 'css-lists',
      course: 'css',
      title: 'Listeleme Özellikleri',
      pageBadge: 'CSS • s. 78-80',
      pageStart: 78,
      pageEnd: 80,
      summary: 'list-style-type değerleri, list-style-image ile resimli maddeleme ve list-style-position (inside/outside).',
      blocks: [
        {
          type: 'text',
          title: 'Maddeleme İşaretleri (list-style-type)',
          page: 's. 78',
          html: '<p>CSS\'de liste işareti <strong><code>list-style-type</code></strong> özelliğiyle tanımlanır. Bu özellikler sadece <strong><code>ol</code>, <code>ul</code> ve <code>li</code></strong> etiketlerine atanabilir.</p>'
        },
        {
          type: 'table',
          title: 'list-style-type Değerleri',
          page: 's. 78',
          headers: ['Değer', 'Kullanım', 'Açıklama'],
          rows: [
            ['none', 'list-style-type: none', 'Maddelerin önüne işaret koymaz.'],
            ['disc', 'list-style-type: disc', 'Maddelerin önüne disk (dolu daire) şeklinde işaret koyar.'],
            ['circle', 'list-style-type: circle', 'Maddelerin önüne çember şeklinde işaret koyar.'],
            ['square', 'list-style-type: square', 'Maddelerin önüne kare şeklinde işaret koyar.'],
            ['decimal', 'list-style-type: decimal', 'Maddelerin önüne sıralı rakam koyar.'],
            ['lower-roman', 'list-style-type: lower-roman', 'Maddelerin önüne sıralı küçük roma rakamı koyar.'],
            ['upper-roman', 'list-style-type: upper-roman', 'Maddelerin önüne sıralı büyük roma rakamı koyar.'],
            ['lower-alpha', 'list-style-type: lower-alpha', 'Maddelerin önüne sıralı küçük harf koyar.'],
            ['upper-alpha', 'list-style-type: upper-alpha', 'Maddelerin önüne sıralı büyük harf koyar.']
          ]
        },
        {
          type: 'text',
          title: 'Resimli Maddeleme İşareti (list-style-image)',
          page: 's. 79',
          html: '<p><code>list-style-image</code> özelliğine <code>url(...)</code> adres değeri vererek, maddelerin önüne dosya adresi verilen görüntünün gelmesi sağlanır.</p>'
        },
        {
          type: 'code',
          title: 'list-style-image Örneği',
          page: 's. 79',
          lang: 'html',
          code: '<ul style="list-style-image: url(top.gif)">\n  <li>CSS\'ye Giriş</li>\n  <li>Metin Formatı</li>\n  <li>Font Formatı</li>\n  <li>Arkaplan Formatı</li>\n  <li>Sınır Çizgisi</li>\n  <li>Dışkenar Boşluğu</li>\n  <li>İçkenar Boşluğu</li>\n</ul>',
          outputText: 'Her liste maddesinin önünde varsayılan madde işareti yerine top.gif görseli gösterilir.'
        },
        {
          type: 'text',
          title: 'Listeleme Boşluğu (list-style-position)',
          page: 's. 80',
          html: '<p><code>ol</code> ve <code>ul</code> gibi listeleme kodlarında maddeler sayfanın solunda belli bir mesafe bırakır:</p>' +
            '<ul>' +
            '<li><strong><code>inside</code>:</strong> Sol mesafeyi artırarak işareti içerik kutusunun içine alır.</li>' +
            '<li><strong><code>outside</code>:</strong> Maddeler sayfa solunda eskisi kadar boşluk bırakır (işaret dışarıdadır).</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'list-style-position: inside vs outside',
          page: 's. 80',
          lang: 'html',
          code: '<p>list-style-position: Inside</p>\n<ul style="list-style-type: square; list-style-position: inside">\n  <li>Madde1</li>\n  <li>Madde2</li>\n  <li>Madde3</li>\n</ul>\n\n<p>list-style-position: Outside</p>\n<ul style="list-style-type: square; list-style-position: outside">\n  <li>Madde1</li>\n  <li>Madde2</li>\n  <li>Madde3</li>\n</ul>',
          outputHtml: '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;font-size:13px;"><div><strong>inside</strong><ul style="list-style-type:square;list-style-position:inside;border:1px dashed rgba(255,255,255,0.2);padding-left:16px;margin:4px 0 0;"><li>Madde1</li><li>Madde2</li><li>Madde3</li></ul></div><div><strong>outside</strong><ul style="list-style-type:square;list-style-position:outside;border:1px dashed rgba(255,255,255,0.2);padding-left:16px;margin:4px 0 0;"><li>Madde1</li><li>Madde2</li><li>Madde3</li></ul></div></div>'
        }
      ]
    }
  ];

  window.registerTopics('css', topics);
})();
