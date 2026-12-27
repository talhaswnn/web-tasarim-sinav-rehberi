/* CSS Modül 5: s. 109–131 (Sözde Sınıflar / Pseudo-classes & Sözde Öğeler / Pseudo-elements) */
(function () {
  'use strict';

  var topics = [
    {
      id: 'css-pseudo-classes',
      course: 'css',
      title: 'CSS Sözde Sınıfları (Pseudo-classes)',
      pageBadge: 'CSS • s. 109-118',
      pageStart: 109,
      pageEnd: 118,
      summary: 'Tek iki nokta (:) sözdizimi, çapa (:link/:visited/:hover/:active) sınıfları, div:hover tooltip, :first-child farkları ve s. 115–118 egzersizleri.',
      blocks: [
        {
          type: 'text',
          title: 'Sözde Sınıf Nedir ve Sözdizimi',
          page: 's. 109-110',
          html: '<p>Bir sözde sınıf (pseudo-class), <strong>bir öğenin özel bir durumunu</strong> tanımlamak için kullanılır. Örneğin:</p>' +
            '<ul>' +
            '<li>Kullanıcı fareyi üzerine getirdiğinde bir öğeyi biçimlendirme (<code>:hover</code>)</li>' +
            '<li>Ziyaret edilen ve ziyaret edilmeyen bağlantıları farklı şekilde biçimlendirme (<code>:visited</code>, <code>:link</code>)</li>' +
            '<li>Odaklandığında bir öğeyi biçimlendirme (<code>:focus</code>)</li>' +
            '<li>Geçerli / geçersiz / zorunlu / isteğe bağlı form öğelerini biçimlendirme</li>' +
            '</ul>' +
            '<p><strong>Sözdizimi (tek iki nokta <code>:</code>):</strong> <code>selector:pseudo-class { property: value; }</code></p>'
        },
        {
          type: 'code',
          title: 'Çapa Sahte Sınıfları & Sınıf Birleştirme (s. 111)',
          page: 's. 111',
          lang: 'css',
          code: '/* Ziyaret edilmemiş bağlantı */\na:link { color: #FF0000; }\n\n/* Ziyaret edilmiş bağlantı */\na:visited { color: #00FF00; }\n\n/* Fare üzerine gelince */\na:hover { color: #FF00FF; }\n\n/* Seçili / tıklanırken */\na:active { color: #0000FF; }\n\n/* HTML sınıflarıyla birleştirme */\na.highlight:hover { color: #ff0000; }\n\n/* <div> üzerinde gezinme */\ndiv:hover { background-color: blue; }',
          outputText: 'Bağlantı durumuna göre renk sırasıyla kırmızı (link), yeşil (visited), eflatun (hover) ve mavi (active) olarak değişir.',
          note: 'Sıra hatırlatması (LVHA): :link → :visited → :hover → :active.'
        },
        {
          type: 'code',
          title: '<div> Üzerine Gelince İpucu (Tooltip) ve Arka Plan Değiştirme (s. 112)',
          page: 's. 112',
          lang: 'html',
          code: '<!-- İpucu (tooltip) olarak <p> gösterme -->\n<style>\n  p {\n    display: none;\n    background-color: yellow;\n    padding: 20px;\n  }\n  div:hover p {\n    display: block;\n  }\n</style>\n<div>Hover over this div element to show the p element\n  <p>Tada! Here I am!</p>\n</div>\n\n<!-- div:hover arka plan değiştirme -->\n<style>\n  div { background-color: green; color: white; padding: 25px; text-align: center; }\n  div:hover { background-color: blue; }\n</style>',
          outputText: 'Fare <div> üzerine getirildiğinde gizli <p> kutusu sarı arka planla görünür olur; ikinci örnekte yeşil kutu maviye döner.'
        },
        {
          type: 'text',
          title: ':first-child Sahte Sınıfı ve Kritik Farklar',
          page: 's. 113-114',
          html: '<p><strong><code>:first-child</code></strong> sözde sınıfı, başka bir öğenin <strong>ilk çocuğu</strong> olan belirtilen bir öğeyle eşleşir.</p>' +
            '<ul>' +
            '<li><strong><code>p:first-child</code> (s. 113 sol):</strong> Bir üst öğenin (ör. <code>&lt;body&gt;</code> veya <code>&lt;div&gt;</code>) ilk çocuğu olan her <code>&lt;p&gt;</code> öğesi mavi olur.</li>' +
            '<li><strong><code>p i:first-child</code> (s. 113 sağ):</strong> <strong>Tüm <code>&lt;p&gt;</code> öğelerindeki yalnızca ilk <code>&lt;i&gt;</code></strong> öğesi mavi olur (ikinci <code>&lt;i&gt;</code> etkilenmez).</li>' +
            '<li><strong><code>p:first-child i</code> (s. 114):</strong> Başka bir öğenin ilk çocuğu olan <code>&lt;p&gt;</code> öğelerindeki <strong>TÜM <code>&lt;i&gt;</code></strong> öğeleri mavi olur (ilk çocuk olmayan <code>&lt;p&gt;</code> içindekiler etkilenmez).</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: ':first-child Üçlü Karşılaştırma (s. 113–114)',
          page: 's. 113-114',
          lang: 'css',
          code: '/* 1) Üst öğenin ilk çocuğu olan <p> */\np:first-child { color: blue; }\n\n/* 2) Her <p> içindeki İLK <i> */\np i:first-child { color: blue; }\n\n/* 3) İlk çocuk olan <p> içindeki TÜM <i> */\np:first-child i { color: blue; }',
          outputText: '1) Üst öğesinin ilk çocuğu olan <p> mavi olur. 2) Her <p> içindeki yalnızca ilk <i> mavi olur. 3) İlk çocuk olan <p> içindeki tüm <i> etiketleri mavi olur.'
        },
        {
          type: 'exercises',
          title: 'Sözde Sınıf Egzersizleri (s. 115–118)',
          page: 's. 115-118',
          items: [
            {
              page: 's. 115',
              q: 'Bir bağlantının üzerine geldiğinizde arka plan rengini kırmızı olarak ayarlayın.',
              answer: 'a:hover {\n  background-color: red;\n}',
              explanation: 'Fare üzerine gelme durumu :hover sözde sınıfıdır.'
            },
            {
              page: 's. 116',
              q: '"master" sınıfına sahip öğelerin üzerine geldiğinizde arka plan rengini kırmızı olarak ayarlayın.',
              answer: '.master:hover {\n  background-color: red;\n}',
              explanation: 'Sınıf seçicisi (.master) ile :hover doğrudan birleştirilir.'
            },
            {
              page: 's. 117',
              q: 'Herhangi bir öğenin ilk çocuğu olan herhangi bir <p> öğesinin arka plan rengini kırmızı olarak ayarlayın.',
              answer: 'p:first-child {\n  background-color: red;\n}',
              explanation: 'İlk çocuk öğesi :first-child sözde sınıfıyla seçilir.'
            },
            {
              page: 's. 118',
              q: 'Odaktaki herhangi bir <input> öğesinin arka plan rengini kırmızı olarak ayarlayın.',
              answer: 'input:focus {\n  background-color: red;\n}',
              explanation: 'Form alanına tıklandığında/odaklandığında :focus devreye girer.'
            }
          ]
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 110, 113-114',
          level: 'danger',
          items: [
            'Sözde sınıflarda <strong>tek iki nokta (<code>:</code>)</strong> kullanılır (<code>:hover</code>, <code>:focus</code>, <code>:first-child</code>).',
            '<strong><code>p i:first-child</code></strong> (her paragrafın ilk <code>&lt;i&gt;</code>\'si) ile <strong><code>p:first-child i</code></strong> (ilk çocuk paragrafın tüm <code>&lt;i&gt;</code>\'leri) arasındaki farkı mutlaka ayırt edin!'
          ]
        }
      ]
    },
    {
      id: 'css-pseudo-elements',
      course: 'css',
      title: 'CSS Sözde Öğeleri (Pseudo-elements)',
      pageBadge: 'CSS • s. 119-131',
      pageStart: 119,
      pageEnd: 131,
      summary: 'Çift iki nokta (::) sözdizimi, ::first-line, ::first-letter, sınıf birleştirme, çoklu sözde öğeler, ::before, ::after, ::marker, ::selection ve s. 129–131 egzersizleri.',
      blocks: [
        {
          type: 'text',
          title: 'Sözde Öğe (Pseudo-element) Nedir ve Sözdizimi',
          page: 's. 119-120',
          html: '<p>Bir CSS sözde öğesi, <strong>bir öğenin belirli bölümlerine</strong> stil vermek için kullanılır. Örneğin:</p>' +
            '<ul>' +
            '<li>Bir öğenin ilk harfini veya satırını biçimlendirme (<code>::first-letter</code>, <code>::first-line</code>)</li>' +
            '<li>Bir öğeden önce veya sonra içerik ekleme (<code>::before</code>, <code>::after</code>)</li>' +
            '<li>Liste öğelerinin işaretleyicilerini biçimlendirme (<code>::marker</code>)</li>' +
            '<li>Bir iletişim kutusunun arkasındaki görünüm kutusunu biçimlendirme</li>' +
            '</ul>' +
            '<p><strong>Sözdizimi (çift iki nokta <code>::</code>):</strong> <code>selector::pseudo-element { property: value; }</code></p>'
        },
        {
          type: 'table',
          title: 'Slaytlarda İşlenen Tüm Sözde Öğeler',
          page: 's. 121-128',
          headers: ['Sözde Öğe', 'Sayfa', 'Görevi'],
          rows: [
            ['::first-line', 's. 121', 'Bir metnin ilk satırına özel bir stil eklemek için kullanılır.'],
            ['::first-letter', 's. 122', 'Bir metnin ilk harfine özel bir stil eklemek için kullanılır.'],
            ['::before', 's. 125', 'Bir elementin içeriğinden ÖNCE içerik (content) eklemek için kullanılır.'],
            ['::after', 's. 126', 'Bir elementin içeriğinden SONRA içerik (content) eklemek için kullanılır.'],
            ['::marker', 's. 127', 'Liste öğelerinin (<ul>/<ol>) işaretleyicilerini seçer.'],
            ['::selection', 's. 128', 'Bir öğenin kullanıcı tarafından fareyle seçilen kısmıyla eşleşir.']
          ]
        },
        {
          type: 'code',
          title: '::first-line, ::first-letter, Sınıf Birleştirme & Çoklu Sözde Öğeler (s. 121–124)',
          page: 's. 121-124',
          lang: 'css',
          code: '/* s. 121: İlk satır */\np::first-line {\n  color: #ff0000;\n  font-variant: small-caps;\n}\n\n/* s. 122: İlk harf */\np::first-letter {\n  color: #ff0000;\n  font-size: xx-large;\n}\n\n/* s. 123: Sınıf ile birleştirme */\np.intro::first-letter {\n  color: #ff0000;\n  font-size: 200%;\n}\n\n/* s. 124: Çoklu sözde öğeler (birlikte kullanım) */\np::first-letter { color: #ff0000; font-size: xx-large; }\np::first-line   { color: #0000ff; font-variant: small-caps; }',
          outputHtml: '<p style="margin:0;font-size:13.5px;line-height:1.5;"><span style="color:#ff5c5c;font-size:28px;font-weight:800;float:left;line-height:1;padding-right:4px;">Y</span><span style="color:#60a5fa;font-variant:small-caps;">azının ilk satırı mavi ve small-caps olur;</span> alt satırlar ise normal görünümde devam eder.</p>'
        },
        {
          type: 'code',
          title: '::before, ::after, ::marker ve ::selection (s. 125–128)',
          page: 's. 125-128',
          lang: 'css',
          code: '/* s. 125: İçerikten önce ekleme */\nh1::before {\n  content: url(smiley.gif);\n}\n\n/* s. 126: İçerikten sonra ekleme */\nh1::after {\n  content: url(smiley.gif);\n}\n\n/* s. 127: Liste işaretleyicileri (<ul> ve <ol>) */\n::marker {\n  color: red;\n  font-size: 23px;\n}\n\n/* s. 128: Kullanıcı tarafından seçilen metin */\n::selection {\n  color: red;\n  background: yellow;\n}',
          outputText: 'h1 öncesine ve sonrasına content ile belirtilen görsel/metin eklenir; liste işaretçileri kırmızı 23px olur; fareyle seçilen metin sarı arka planda kırmızı görünür.'
        },
        {
          type: 'playground',
          id: 'pg-css-pseudo',
          title: 'Canlı Deneme: Sözde Sınıflar (:hover, :first-child) ve Sözde Öğeler (::first-letter, ::before, ::marker, ::selection)',
          page: 's. 112-128',
          description: 'Hover tooltip, :first-child seçici karşılaştırması ve sözde öğeleri canlı önizleme alanında test edin.'
        },
        {
          type: 'exercises',
          title: 'Sözde Öğe Egzersizleri (s. 129–131)',
          page: 's. 129-131',
          items: [
            {
              page: 's. 129',
              q: 'Paragrafın (.intro sınıfına sahip) ilk satırının arka plan rengini kırmızı olarak ayarlayın.',
              answer: '.intro::first-line {\n  background-color: red;\n}',
              explanation: 'İlk satır için ::first-line sözde öğesi kullanılır.'
            },
            {
              page: 's. 130',
              q: '<p> öğesinin (.intro sınıfına sahip) ilk harfi için arka plan rengini kırmızı olarak ayarlayın.',
              answer: '.intro::first-letter {\n  background-color: red;\n}',
              explanation: 'İlk harf için ::first-letter sözde öğesi kullanılır.'
            },
            {
              page: 's. 131',
              q: 'Herhangi bir <p> öğesinin öncesine ve sonrasına ::before ve ::after sözde öğelerini kullanarak "smiley.gif" resmini ekleyin.',
              answer: 'p::before {\n  content: url(\'smiley.gif\');\n}\np::after {\n  content: url(\'smiley.gif\');\n}',
              explanation: '::before ve ::after ile içerik eklemek için her zaman content özelliği kullanılır.'
            }
          ]
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 110, 120-128',
          level: 'warning',
          items: [
            '<strong>Sözde sınıf (<code>:</code>) vs Sözde öğe (<code>::</code>):</strong> Sözde sınıf öğenin <em>durumunu</em> seçer (<code>:hover</code>, <code>:focus</code>, <code>:first-child</code>); sözde öğe öğenin <em>belirli bir bölümünü</em> seçer (<code>::first-line</code>, <code>::first-letter</code>, <code>::before</code>, <code>::after</code>, <code>::marker</code>, <code>::selection</code>).',
            '<code>::before</code> ve <code>::after</code> içinde mutlaka <strong><code>content</code></strong> özelliği kullanılmalıdır.'
          ]
        }
      ]
    }
  ];

  window.registerTopics('css', topics);
})();
