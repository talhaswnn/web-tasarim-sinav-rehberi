/* CSS Modül 4: s. 81–108 (Konumlandırma: float, position, width/height, visibility, z-index, overflow, display, cursor, Kombinatörler) */
(function () {
  'use strict';

  var topics = [
    {
      id: 'css-float',
      course: 'css',
      title: 'Konumlandırma: Nesne Yüzdürme (float)',
      pageBadge: 'CSS • s. 81-84',
      pageStart: 81,
      pageEnd: 84,
      summary: 'float özelliği (left, right, none), metin içinde resim yüzdürme ve kutuları yan yana dizme örnekleri.',
      blocks: [
        {
          type: 'text',
          title: 'float Özelliği Nedir?',
          page: 's. 81',
          html: '<p>HTML nesnelerini sayfada veya herhangi bir HTML elemanının içinde konumlandırmaya yarar; bu işleme <strong>yüzdürme</strong> denir. Örneğin bir resim nesnesi metin denizi içinde yüzdürülür:</p>' +
            '<ul>' +
            '<li><strong><code>float: right</code></strong> → nesne sağda konumlandırılır.</li>' +
            '<li><strong><code>float: left</code></strong> → nesne solda konumlandırılır.</li>' +
            '<li><strong><code>float: none</code></strong> → nesne yazıldığı yerde konumlandırılır.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'Metin İçinde Resim Yüzdürme (s. 82)',
          page: 's. 82',
          lang: 'html',
          code: '<p style="text-align: justify">\n  Augustus sonunda kararını verdi: Dünyayı gezip dolaşacak...\n  <img src="volkan.gif" style="float: right">\n  Yüzünü kimsenin görmek istememesine alışmıştı çaresiz...\n  <img src="volkan.gif" style="float: left">\n  Ne var ki, her gün yeni bir şey öğreniyor...\n  <img src="volkan.gif" style="float: right">\n  Dünyadaki onca sefalete karşın...\n</p>',
          outputText: 'Görseller sırasıyla paragraf metninin sağına, soluna ve tekrar sağına yaslanır; metin görsellerin etrafından akar.'
        },
        {
          type: 'code',
          title: 'Üç Kutuyu Yan Yana Yüzdürme (s. 83–84)',
          page: 's. 83-84',
          lang: 'css',
          code: '/* s. 83: Div 1, Div 2, Div 3 yan yana */\ndiv { float: left; padding: 15px; }\n.div1 { background: red; }\n.div2 { background: yellow; }\n.div3 { background: green; }\n\n/* s. 84: Eşit genişlikte 3 kutu (border-box ile) */\n* { box-sizing: border-box; }\n.box {\n  float: left;\n  width: 33.33%; /* 4 kutu için 25%, 2 kutu için 50% */\n  padding: 50px;\n}',
          outputHtml: '<div style="overflow:hidden;border-radius:6px;margin-bottom:8px;color:#111827;font-weight:700;font-size:12px;"><div style="float:left;padding:10px 14px;background:#ef4444;color:#fff;">Div 1</div><div style="float:left;padding:10px 14px;background:#eab308;">Div 2</div><div style="float:left;padding:10px 14px;background:#22c55e;color:#fff;">Div 3</div></div>' +
            '<div style="overflow:hidden;border-radius:6px;color:#111827;font-size:12px;text-align:center;"><div style="box-sizing:border-box;float:left;width:33.33%;padding:14px 6px;background:#9ca3af;">Kutu 1 (33.33%)</div><div style="box-sizing:border-box;float:left;width:33.33%;padding:14px 6px;background:#d1d5db;">Kutu 2 (33.33%)</div><div style="box-sizing:border-box;float:left;width:33.33%;padding:14px 6px;background:#e5e7eb;">Kutu 3 (33.33%)</div></div>'
        }
      ]
    },
    {
      id: 'css-position-size',
      course: 'css',
      title: 'Pozisyonlandırma (position) ve Boyut (width, height, max-width)',
      pageBadge: 'CSS • s. 85-93',
      pageStart: 85,
      pageEnd: 93,
      summary: 'position (static, relative, absolute, fixed, sticky), s. 88 absolute vs relative farkı, top/left/bottom/right ve boyut özellikleri.',
      blocks: [
        {
          type: 'text',
          title: 'Pozisyonlandırma Özellikleri Özeti',
          page: 's. 85',
          html: '<ul>' +
            '<li><strong><code>position</code>:</strong> <code>relative</code> / <code>absolute</code> / <code>static</code> / <code>fixed</code> / <code>sticky</code></li>' +
            '<li><strong><code>top</code>:</strong> üst sınırın orijine uzaklığı</li>' +
            '<li><strong><code>left</code>:</strong> sol sınırın orijine uzaklığı</li>' +
            '<li><strong><code>bottom</code> / <code>right</code>:</strong> alttan / sağdan uzaklığı (s. 91)</li>' +
            '<li><strong><code>width</code>:</strong> genişlik, <strong><code>height</code>:</strong> yükseklik</li>' +
            '<li><strong><code>overflow</code>:</strong> <code>visible</code> / <code>hidden</code> / <code>auto</code> / <code>scroll</code></li>' +
            '<li><strong><code>visibility</code>:</strong> <code>visible</code> / <code>hidden</code></li>' +
            '<li><strong><code>z-index</code>:</strong> derinlik (büyük tam sayı olan üstte)</li>' +
            '</ul>'
        },
        {
          type: 'text',
          title: 'position: absolute ve position: relative Farkı',
          page: 's. 86-88',
          html: '<ul>' +
            '<li><strong><code>absolute</code> (s. 86):</strong> Verilen <code>top</code> ve <code>left</code> değerleri <strong>sayfaya veya konumlandırılmış en yakın üst elemana</strong> göre hesaplanır.</li>' +
            '<li><strong><code>relative</code> (s. 87):</strong> Bağıl konumlandırmadır; verilen <code>top</code> ve <code>left</code> değerleri <strong>kendisinden önce tanımlanan nesneye / normal konumuna</strong> göre hesaplanır.</li>' +
            '</ul>' +
            '<p><strong>s. 88 Kritik Karşılaştırma (<code>h1</code>: top 100px, <code>p</code>: top 200px):</strong></p>' +
            '<ul>' +
            '<li><code>position: absolute</code> olduğunda: başlığın tepe çizgisi sayfa başından <strong>100px</strong>, paragrafın tepe çizgisi sayfa başından <strong>200px</strong> aşağıdadır.</li>' +
            '<li><code>position: relative</code> olduğunda: başlık aynı konumda, ancak paragraf sayfa başından değil <strong>başlıktan itibaren 200px aşağıda</strong> (yaklaşık sayfa başından <strong>300px</strong> aşağıda) yer alır.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'absolute vs relative Slayt Örneği (s. 86–87 & s. 91)',
          page: 's. 86-91',
          lang: 'css',
          code: '/* s. 86: absolute */\np  { position: absolute; top: 200px; left: 100px; }\nh1 { position: absolute; top: 100px; left: 100px; }\n\n/* s. 87: relative */\np  { position: relative; top: 200px; left: 100px; }\nh1 { position: relative; top: 100px; left: 100px; }\n\n/* s. 91: relative kapsayıcı içinde absolute kutu */\ndiv.relative {\n  position: relative;\n  width: 400px;\n  height: 200px;\n  border: 3px solid #73AD21;\n}\ndiv.absolute {\n  position: absolute;\n  top: 80px;\n  right: 0;\n  width: 200px;\n  height: 100px;\n  border: 3px solid #73AD21;\n}',
          outputHtml: '<div style="position:relative;height:140px;border:2px solid #73AD21;border-radius:6px;padding:6px;font-size:12px;">div.relative (400×200 kapsayıcı)<div style="position:absolute;top:52px;right:0;width:180px;height:68px;border:2px solid #73AD21;background:rgba(115,173,33,0.12);padding:6px;">div.absolute (top:80px; right:0)</div></div>'
        },
        {
          type: 'text',
          title: 'position: fixed ve position: sticky',
          page: 's. 89-90',
          html: '<ul>' +
            '<li><strong><code>position: fixed</code> (s. 89):</strong> <strong>Görünüm alanına (viewport)</strong> göre konumlandırılır; sayfa kaydırılsa bile her zaman aynı yerde kalır (<code>top</code>, <code>right</code>, <code>bottom</code>, <code>left</code> ile).</li>' +
            '<li><strong><code>position: sticky</code> (s. 90):</strong> Kullanıcının <strong>kaydırma pozisyonuna</strong> göre konumlandırılır (ör. <code>top: 0</code> verildiğinde kaydırma o noktaya ulaşınca üstte yapışıp kalır).</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'fixed ve sticky Örnekleri (s. 89–90)',
          page: 's. 89-90',
          lang: 'css',
          code: '/* s. 89: Ekranın sağ altında sabit kutu */\ndiv.fixed {\n  position: fixed;\n  bottom: 0;\n  right: 0;\n  width: 300px;\n  border: 3px solid #73AD21;\n}\n\n/* s. 90: Kaydırırken üste yapışan kutu */\ndiv.sticky {\n  position: sticky;\n  top: 0;\n  padding: 5px;\n  background-color: #cae8ca;\n  border: 2px solid #4CAF50;\n}',
          outputText: 'div.fixed sayfa kaydırılsa bile pencerenin sağ alt köşesinde sabit kalır; div.sticky ise kaydırma top: 0 noktasına ulaşınca üst kenara yapışır.'
        },
        {
          type: 'text',
          title: 'Nesne Boyutları (width, height, max-width)',
          page: 's. 92-93',
          html: '<p>Nesnelerin boyutlarını belirlemek için <strong><code>width</code> (en)</strong> ve <strong><code>height</code> (boy)</strong> özellikleri kullanılır:</p>' +
            '<ul>' +
            '<li><strong>Auto:</strong> Boyutları gözatıcı otomatik belirler (<code>width: auto; height: auto;</code>).</li>' +
            '<li><strong>Birimsel değer:</strong> CSS birimleriyle ifade edilir (<code>width: 20px; height: 1cm;</code>).</li>' +
            '<li><strong>Yüzde oran:</strong> Sayfaya/kapsayıcıya olan yüzde oranıyla belirler (<code>width: 50%; height: 25%;</code>).</li>' +
            '<li><strong><code>max-width</code> (s. 93):</strong> Pencere genişliği 500px\'in altına indiğinde <code>width: 500px</code> taşma/yatay kaydırma yaparken <code>max-width: 500px</code> pencereye göre küçülerek uyum sağlar.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'width vs max-width Örneği (s. 93)',
          page: 's. 93',
          lang: 'css',
          code: 'div.ex1 {\n  width: 500px;\n  margin: auto;\n  border: 3px solid #73AD21;\n}\ndiv.ex2 {\n  max-width: 500px;\n  margin: auto;\n  border: 3px solid #73AD21;\n}',
          outputText: 'Pencere 500px\'ten dar olduğunda div.ex1 taşma/yatay kaydırma oluşturur; div.ex2 ekran genişliğine göre küçülür.'
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 88-93',
          level: 'danger',
          items: [
            '<strong>s. 88</strong> doğrudan sınav sorusu adayıdır: <code>h1 { top: 100px }</code> ve <code>p { top: 200px }</code> için <code>absolute</code> ile <code>relative</code> farkını hesaplayın (<code>absolute</code>: 100 ve 200px; <code>relative</code>: paragraf başlıktan itibaren +200px yani sayfa başından 300px).',
            '<code>position: absolute</code> bir <code>position: relative</code> kapsayıcının içindeyse sayfaya göre değil, <strong>o kapsayıcıya göre</strong> konumlanır (s. 91).'
          ]
        }
      ]
    },
    {
      id: 'css-visibility-display-cursor',
      course: 'css',
      title: 'Görünürlük, Derinlik, Taşma, Display ve İmleç (cursor)',
      pageBadge: 'CSS • s. 94-99',
      pageStart: 94,
      pageEnd: 99,
      summary: 'visibility, z-index, overflow, display değerleri ve cursor fare imleci seçenekleri.',
      blocks: [
        {
          type: 'text',
          title: 'Görünürlük (visibility)',
          page: 's. 94',
          html: '<p>Bir nesnenin görünür olup olmamasını <strong><code>visibility</code></strong> özelliğine <code>visible</code> (görünür) veya <code>hidden</code> (gizli, görünmez) değerleri vererek sağlarız. (Not: Slaytta eski Netscape tarayıcısının bu özelliği desteklemediği belirtilir.)</p>'
        },
        {
          type: 'code',
          title: 'visibility Örneği (s. 94)',
          page: 's. 94',
          lang: 'html',
          code: '<style>\n  p  { visibility: visible; }\n  h1 { visibility: hidden; }\n</style>\n<h1>Halikarnas</h1>\n<p>Balıkçılar, sünger avcıları, dalgıçlar, gemiciler...</p>',
          outputHtml: '<div style="border:1px dashed rgba(255,255,255,0.2);padding:8px;border-radius:6px;"><div style="visibility:hidden;font-size:16px;font-weight:700;">Halikarnas</div><p style="margin:0;font-size:13px;">Balıkçılar, sünger avcıları, dalgıçlar, gemiciler... (Üstteki boşluk gizlenen h1\'e aittir.)</p></div>',
          note: 'h1 gizlenir fakat sayfadaki yerini korumaya devam eder (display: none gibi yeri silmez).'
        },
        {
          type: 'text',
          title: 'Nesne Derinliği (z-index)',
          page: 's. 95',
          html: '<p>Ekranda oluşturulan nesneler oluşum sırasına göre üst üste yerleştirilir. <strong><code>z-index</code></strong> özelliği ile nesnenin derinliği değiştirilebilir. Bu özelliğe bir <strong>tam sayı</strong> değer atanır. İki nesneden <code>z-index</code> değeri <strong>büyük olan üstte, küçük olan altta</strong> gösterilir.</p>'
        },
        {
          type: 'code',
          title: 'z-index Örneği (s. 95)',
          page: 's. 95',
          lang: 'css',
          code: 'img {\n  position: absolute;\n  left: 0px;\n  top: 0px;\n  z-index: -1;\n}',
          outputText: 'Resme z-index: -1 verildiği için başlık ve paragraf metninin arkasında kalır.'
        },
        {
          type: 'table',
          title: 'overflow ve display Değerleri (s. 96–97)',
          page: 's. 96-97',
          headers: ['Özellik', 'Değer', 'Açıklama'],
          rows: [
            ['overflow (s. 96)', 'visible', 'Taşan içerik kutu dışına çıkarak görünür kalır.'],
            ['overflow (s. 96)', 'scroll', 'Kaydırma çubuğu oluşur.'],
            ['overflow (s. 96)', 'auto', 'Gerekli olduğunda otomatik kaydırma çubuğu oluşur.'],
            ['overflow (s. 96)', 'hidden', 'Taşan kısım gizlenir (kırpılır).'],
            ['display (s. 97)', 'none', 'Eleman görünmez (sayfada yer kaplamaz).'],
            ['display (s. 97)', 'block', 'Elemanın başında ve sonunda bir satır boşluk olur (blok davranış).'],
            ['display (s. 97)', 'inline', 'Elemanın başında ve sonunda boşluk olmaz (satır içi davranış).'],
            ['display (s. 97)', 'list-item', 'Eleman liste formunda gösterilir.']
          ]
        },
        {
          type: 'text',
          title: 'Fare İmlecini Seçmek (cursor)',
          page: 's. 98-99',
          html: '<p>Fare imlecinin sembolünü değiştirmek için <strong><code>cursor</code></strong> özelliği kullanılır:</p>' +
            '<ul>' +
            '<li><strong><code>url</code>:</strong> Kendi tasarladığımız <code>.cur</code> uzantılı imleci seçebiliriz.</li>' +
            '<li><strong><code>default</code>:</strong> Varsayılan ok imleci.</li>' +
            '<li><strong>Diğer değerler:</strong> <code>hand</code>, <code>crosshair</code>, <code>pointer</code>, <code>move</code>, <code>e-resize</code>, <code>ne-resize</code>, <code>nw-resize</code>, <code>n-resize</code>, <code>se-resize</code>, <code>sw-resize</code>, <code>s-resize</code>, <code>w-resize</code>, <code>text</code>, <code>wait</code>, <code>help</code>.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'cursor Örneği (s. 99)',
          page: 's. 99',
          lang: 'html',
          code: '<table cellpadding="0" cellspacing="0" border="0"\n  bgcolor="green" width="350" height="200"\n  style="cursor:url(\'sat.cur\'),pointer,hand;">\n  <tr><td><p>Fareyle bu bölgeye geldiğinizde imleç değişecektir.</p></td></tr>\n</table>',
          outputHtml: '<div style="display:flex;flex-wrap:wrap;gap:8px;font-size:12px;">' +
            '<span style="padding:6px 10px;border:1px solid rgba(255,255,255,0.16);border-radius:6px;cursor:pointer;">pointer</span>' +
            '<span style="padding:6px 10px;border:1px solid rgba(255,255,255,0.16);border-radius:6px;cursor:crosshair;">crosshair</span>' +
            '<span style="padding:6px 10px;border:1px solid rgba(255,255,255,0.16);border-radius:6px;cursor:move;">move</span>' +
            '<span style="padding:6px 10px;border:1px solid rgba(255,255,255,0.16);border-radius:6px;cursor:wait;">wait</span>' +
            '<span style="padding:6px 10px;border:1px solid rgba(255,255,255,0.16);border-radius:6px;cursor:help;">help</span>' +
            '<span style="padding:6px 10px;border:1px solid rgba(255,255,255,0.16);border-radius:6px;cursor:text;">text</span>' +
            '<span style="padding:6px 10px;border:1px solid rgba(255,255,255,0.16);border-radius:6px;cursor:se-resize;">se-resize</span>' +
            '</div>'
        },
        {
          type: 'playground',
          id: 'pg-css-layout',
          title: 'Canlı Deneme: display: none vs visibility: hidden, overflow & z-index',
          page: 's. 86-97',
          description: 'Gizleme yöntemleri arasındaki yer kaplama farkını, taşma modlarını ve z-index katman sırasını canlı deneyin.'
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 94-97',
          level: 'warning',
          items: [
            '<strong><code>visibility: hidden</code> vs <code>display: none</code>:</strong> İkisi de elemanı gizler; ancak <code>visibility: hidden</code> elemanın <strong>boşluk alanını korur</strong>, <code>display: none</code> elemanı akıştan kaldırır ve <strong>yer kaplamaz</strong>.',
            '<code>z-index</code> değeri <strong>büyük olan üstte</strong>, küçük (ör. <code>-1</code>) olan altta görünür.'
          ]
        }
      ]
    },
    {
      id: 'css-combinators',
      course: 'css',
      title: 'CSS Kombinatörleri (boşluk, >, +, ~)',
      pageBadge: 'CSS • s. 100-108',
      pageStart: 100,
      pageEnd: 108,
      summary: 'Soyundan gelen (boşluk), Çocuk (>), Sonraki kardeş (+) ve Sonraki tüm kardeşler (~) kombinatörleri ve s. 105–108 egzersizleri.',
      blocks: [
        {
          type: 'text',
          title: 'Kombinatör Nedir?',
          page: 's. 100',
          html: '<p>Bir kombinatör, <strong>seçiciler arasındaki ilişkiyi</strong> açıklayan semboldür. Bir CSS seçicisi birden fazla basit seçici içerebilir ve aralarına bir kombinatör eklenir. CSS\'de <strong>dört farklı kombinatör</strong> vardır:</p>'
        },
        {
          type: 'table',
          title: '4 CSS Kombinatörü Karşılaştırması',
          page: 's. 100-104',
          headers: ['Kombinatör', 'Sözdizimi', 'Ne Seçer?'],
          rows: [
            ['Soyundan gelen (Descendant)', 'div p (boşluk)', '<div> içindeki TÜM <p> öğelerini seçer (torunlar / <section> içindekiler dâhil).'],
            ['Çocuk (Child)', 'div > p (>)', '<div> öğesinin yalnızca DOĞRUDAN çocuğu olan <p> öğelerini seçer (<section> içindeki torun <p> seçilmez).'],
            ['Sonraki kardeş (Next sibling)', 'div + p (+)', '<div> öğesinden HEMEN sonra gelen İLK bitişik kardeş <p> öğesini seçer.'],
            ['Sonraki-kardeş (Subsequent-sibling)', 'div ~ p (~)', '<div> öğesinden SONRA gelen ve aynı üst öğeye sahip TÜM kardeş <p> öğelerini seçer.']
          ]
        },
        {
          type: 'code',
          title: '4 Kombinatörün W3Schools Karşılaştırması (s. 101–104)',
          page: 's. 101-104',
          lang: 'html',
          code: '/* s. 101: div p — Paragraph 1, 2 ve 3 (<section> içi dâhil) sarı */\ndiv p { background-color: yellow; }\n\n/* s. 102: div > p — Paragraph 1, 2 ve 4 sarı; 3 (<section> içi) SEÇİLMEZ */\ndiv > p { background-color: yellow; }\n\n/* s. 103: div + p — her div\'den hemen sonraki ilk p (Paragraph 3 ve 7) sarı */\ndiv + p { background-color: yellow; }\n\n/* s. 104: div ~ p — div\'den sonra gelen tüm kardeş p\'ler (Paragraph 3 ve 4) sarı;\n   div öncesindeki Paragraph 1 ve div içindeki Paragraph 2 SEÇİLMEZ */\ndiv ~ p { background-color: yellow; }',
          outputText: 'DOM yapısına göre: boşluk = tüm alt soy | > = sadece doğrudan çocuk | + = hemen sonraki tek kardeş | ~ = sonraki tüm kardeşler.'
        },
        {
          type: 'playground',
          id: 'pg-css-combinators',
          title: 'Canlı Deneme: 4 CSS Kombinatörünü DOM Üzerinde Gör',
          page: 's. 100-104',
          description: 'div p, div > p, div + p ve div ~ p butonlarına tıklayarak aynı HTML ağacında hangi paragrafların eşleştiğini canlı vurgulayın.'
        },
        {
          type: 'exercises',
          title: 'Kombinatör Egzersizleri (s. 105–108)',
          page: 's. 105-108',
          items: [
            {
              page: 's. 105',
              q: '<div> öğelerinin alt öğesi (soyundan gelen) olan tüm <p> öğelerinin rengini "kırmızı" olarak değiştirin.',
              answer: 'div p {\n  color: red;\n}',
              explanation: 'Soy birleştiricisi iki seçici arasında boşluk (div p) ile yazılır.'
            },
            {
              page: 's. 106',
              q: '<div> öğelerinin doğrudan çocukları olan tüm <p> öğelerinin rengini "kırmızı" olarak değiştirin.',
              answer: 'div > p {\n  color: red;\n}',
              explanation: 'Doğrudan çocuk ilişkisi > kombinatörüyle kurulur.'
            },
            {
              page: 's. 107',
              q: '<div> öğesinden hemen sonra gelen ilk <p> öğesinin rengini "kırmızı" olarak değiştirin.',
              answer: 'div + p {\n  color: red;\n}',
              explanation: 'Hemen takip eden bitişik kardeş + kombinatörüyle seçilir.'
            },
            {
              page: 's. 108',
              q: '<div> öğesinin (sonraki) kardeşi olan <p> öğelerinin rengini "kırmızı" olarak değiştirin.',
              answer: 'div ~ p {\n  color: red;\n}',
              explanation: 'Sonraki tüm kardeşler ~ kombinatörüyle seçilir.'
            }
          ]
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 101-104',
          level: 'danger',
          items: [
            '<code>div > p</code> içinde <code>&lt;div&gt;&lt;section&gt;&lt;p&gt;...&lt;/p&gt;&lt;/section&gt;&lt;/div&gt;</code> yapısı varsa <code>&lt;p&gt;</code> doğrudan çocuk değil <strong>torun</strong> olduğu için <strong>seçilmez</strong>; <code>div p</code> ise onu <strong>seçer</strong>.',
            '<code>div ~ p</code>, <code>&lt;div&gt;</code> öğesinden <strong>önce</strong> gelen kardeş <code>&lt;p&gt;</code> öğelerini <strong>seçmez</strong> (s. 104\'teki Paragraph 1 seçilmedi).'
          ]
        }
      ]
    }
  ];

  window.registerTopics('css', topics);
})();
