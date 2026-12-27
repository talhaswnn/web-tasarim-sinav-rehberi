/* CSS Modül 1: s. 1–24 (Giriş, Söz Dizimi, Seçiciler, HTML İçinde CSS Kullanımı & Öncelik) */
(function () {
  'use strict';

  var topics = [
    {
      id: 'css-intro-syntax',
      course: 'css',
      title: 'CSS Nedir ve Söz Dizimi Kuralları',
      pageBadge: 'CSS • s. 1-4',
      pageStart: 1,
      pageEnd: 4,
      summary: 'CSS\'in HTML içindeki rolü, DHTML birleşimi, neden CSS kullanıldığı ve temel kural yapısı.',
      blocks: [
        {
          type: 'text',
          title: 'CSS Nedir?',
          page: 's. 2',
          html: '<ul>' +
            '<li>CSS, HTML\'den ayrı yeni bir dil değil, <strong>HTML\'in önemli bir parçasıdır</strong>.</li>' +
            '<li>Temel görevi web sayfalarının sunumunda <strong>esneklik ve kontrolü</strong> artırmaktır.</li>' +
            '<li>CSS ile HTML etiketleri <strong>renk, font, sınır çizgileri</strong> ve daha birçok açıdan kontrol edilebilir.</li>' +
            '<li>Kişiye özel renk ve fontlarla düzenlenmiş daha canlı web sayfaları yapmaya olanak sağlar.</li>' +
            '<li>Stil şablonları tanımlayarak sayfanın daha pratik şekilde oluşturulmasını ve görünümünün değiştirilmesini sağlar.</li>' +
            '<li><strong>HTML + CSS + JavaScript</strong> dillerinin birleşmesi sonucu <strong>DHTML (Dinamik HTML)</strong> oluşur.</li>' +
            '</ul>'
        },
        {
          type: 'text',
          title: 'Neden CSS Kullanılır? (Avantajı)',
          page: 's. 3',
          html: '<p>Sitedeki tüm başlıkların <code>&lt;h3&gt;</code> etiketiyle kırmızı ve Arial fontunda görünmesini istediğinizi düşünün. Sadece HTML ile her başlık için şunu tekrarlamak zahmetlidir:</p>' +
            '<p><code>&lt;h3&gt;&lt;font face="Arial" color="red"&gt;Başlık&lt;/font&gt;&lt;/h3&gt;</code></p>' +
            '<p>CSS ile tüm sayfalardaki <code>&lt;h3&gt;</code> etiketi için <strong>tek bir stil tanımlanır</strong>. Aynı ifade defalarca yazılmaz ve değişiklik gerektiğinde <strong>yalnızca CSS stili değiştirilerek</strong> tüm site güncellenir.</p>'
        },
        {
          type: 'text',
          title: 'Söz Dizim Kuralları (Syntax)',
          page: 's. 4',
          html: '<ul>' +
            '<li>Tipik bir stil ifadesi bir <strong>seçici (selector)</strong> ve <strong>tanımlamalarından</strong> oluşur.</li>' +
            '<li>Her tanımlama bir grup <strong>özellik: değer</strong> ikilisini içerir ve seçici adından sonra <strong>küme parantezleri <code>{ }</code></strong> içine yazılır.</li>' +
            '<li>Birden fazla özellik tanımlamak için <code>özellik: değer</code> ikilileri arasına <strong>noktalı virgül (<code>;</code>)</strong> konur.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'Genel CSS Kural Şablonu',
          page: 's. 4',
          lang: 'css',
          code: 'Seçici {\n  özellik1: değer1;\n  özellik2: değer2;\n  ...\n}',
          outputText: 'Örnek uygulama: P { font-family: Arial; color: Red } kuralı tüm <p> etiketlerini Arial ve kırmızı yapar.',
          note: 'Slayt örneği: P { font-family: Arial; color: Red } — burada P bir seçici, font-family ve color birer stil özelliğidir.'
        },
        {
          type: 'code',
          title: 'W3Schools Söz Dizimi Örneği',
          page: 's. 4',
          lang: 'css',
          code: 'p {\n  color: red;\n  text-align: center;\n}',
          outputHtml: '<p style="color:#ff6b6b; text-align:center; margin:0; font-size:15px;">Bu paragraf kırmızı ve ortalanmış olarak görünür.</p>',
          note: 'p → seçici | color → özellik, red → değer | text-align → özellik, center → değer.'
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 2-4',
          level: 'warning',
          items: [
            '<strong>DHTML = HTML + CSS + JavaScript</strong> birleşimidir (sınavda klasik tanım sorusudur).',
            'Özellik ile değer arasında <strong>iki nokta (<code>:</code>)</strong>, ikililer arasında ise <strong>noktalı virgül (<code>;</code>)</strong> kullanılır.'
          ]
        }
      ]
    },
    {
      id: 'css-selectors',
      course: 'css',
      title: 'CSS Seçicileri (Selectors)',
      pageBadge: 'CSS • s. 5-14',
      pageStart: 5,
      pageEnd: 14,
      summary: 'Etiket, bağımlı sınıf, bağımsız sınıf, ID, gruplama, alt/soy seçici, evrensel seçici (*) ve basit seçiciler tablosu.',
      blocks: [
        {
          type: 'text',
          title: '1. HTML Etiketi ile Seçici',
          page: 's. 5',
          html: '<p>Bir HTML etiketine ait genel bir format belirtmek için kullanılır. İfadeden sonraki <strong>tüm ilgili HTML etiketleri</strong> belirtilen formatta gösterilir.</p>'
        },
        {
          type: 'code',
          title: 'Etiket Seçici Örneği',
          page: 's. 5',
          lang: 'css',
          code: 'H2 { font-family: Arial; color: Red }\nBODY { font-family: Arial }',
          outputHtml: '<div style="font-family:Arial,sans-serif;"><div style="color:#ff5c5c;font-weight:700;font-size:16px;">H2 Başlık (Arial, Red)</div><div>Sayfa gövdesi metni (Arial)</div></div>'
        },
        {
          type: 'text',
          title: '2. HTML Etiketi ve Sınıf Adıyla (Bağımlı Sınıf)',
          page: 's. 5-6',
          html: '<p>Bir HTML etiketi için birden fazla formatlama sınıfı oluşturulabilir. HTML etiketi adından sonra <strong>nokta (<code>.</code>)</strong> ve <strong>sınıf adı</strong> yazılır.</p>' +
            '<p>Bu seçiciler etiketleri doğrudan formatlamaz; HTML içinde <code>class</code> özelliğiyle belirtilmelidir. <code>P.soru</code> ve <code>P.cevap</code> sınıfları <strong>yalnızca <code>&lt;P&gt;</code> etiketi içinde</strong> kullanılabilir (<strong>Bağımlı sınıf</strong>).</p>'
        },
        {
          type: 'code',
          title: 'Bağımlı Sınıf Tanımı ve Kullanımı',
          page: 's. 5-6',
          lang: 'html',
          code: '<style>\n  P.soru { color: Red; }\n  P.cevap { color: Green; }\n</style>\n\n<P class="soru">Soru Başlığı</P>\n<P class="cevap">Cevap Başlığı</P>',
          outputHtml: '<p style="color:#ff5c5c; margin:0 0 4px;">Soru Başlığı</p><p style="color:#4ade80; margin:0;">Cevap Başlığı</p>',
          note: 'Not: Slayt 5\'te yazım hatası olarak "Gren" yazılmıştır; geçerli CSS renk adı "Green"dir.'
        },
        {
          type: 'text',
          title: '3. Bağımsız Sınıf Adıyla (.sinif)',
          page: 's. 6',
          html: '<p>Bir HTML etiketine bağlı olmayan genel sınıflardır. Birden fazla farklı HTML etiketiyle kullanılabilirler. Seçici doğrudan <strong>nokta (<code>.</code>)</strong> ile başlar ve HTML\'de <code>class</code> özelliğiyle çağrılır.</p>'
        },
        {
          type: 'code',
          title: 'Bağımsız Sınıf Örneği',
          page: 's. 6',
          lang: 'html',
          code: '<style>\n  .baslik { font-family: Arial; color: Red; }\n</style>\n\n<P class="baslik">...</P>\n<H2 class="baslik">...</H2>\n<A class="baslik">...</A>',
          outputHtml: '<div style="font-family:Arial,sans-serif;color:#ff5c5c;line-height:1.6;"><p style="margin:0;">Paragraf (.baslik)</p><div style="font-weight:700;font-size:16px;">H2 Başlık (.baslik)</div><span style="text-decoration:underline;">Bağlantı (.baslik)</span></div>'
        },
        {
          type: 'text',
          title: '4. ID Seçiciler (#id)',
          page: 's. 7',
          html: '<p>Tanımlayıcı adlarının önüne <strong>diyez (<code>#</code>)</strong> işareti konularak tanımlanır. HTML etiketinin <code>id</code> özelliği ile kullanılır.</p>'
        },
        {
          type: 'code',
          title: 'ID Seçici Tanımı ve Kullanımı',
          page: 's. 7',
          lang: 'html',
          code: '<style>\n  #mavi {\n    background: blue;\n    color: white;\n  }\n  #yesil {\n    background: green;\n    color: white;\n  }\n</style>\n\n<span id="mavi">Bu yazının arkafon rengi mavi font rengi beyaz</span>\n<br><br>\n<span id="yesil">Bu yazının arkafon rengi yeşil font rengi beyaz</span>',
          outputHtml: '<span style="background:#2563eb;color:#fff;padding:2px 6px;border-radius:3px;">Bu yazının arkafon rengi mavi font rengi beyaz</span><br><br><span style="background:#16a34a;color:#fff;padding:2px 6px;border-radius:3px;">Bu yazının arkafon rengi yeşil font rengi beyaz</span>'
        },
        {
          type: 'text',
          title: 'Gruplama (,) ve Boşlukla Alt Öğe Seçme',
          page: 's. 8',
          html: '<ul>' +
            '<li><strong>Gruplama (<code>,</code>):</strong> Birden fazla seçici aynı stil özelliklerine sahipse aralarına <strong>virgül</strong> konularak gruplandırılır: <code>H1, H2, H3 { font-family: sans-serif }</code></li>' +
            '<li><strong>Boşlukla Tanımlama (Soy/Alt Seçici):</strong> <code>H1 EM { color: blue }</code> ifadesi <strong>yalnızca <code>&lt;H1&gt;</code> içindeki <code>&lt;EM&gt;</code></strong> etiketli bölümleri maviye dönüştürür.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'Gruplama ve İç İçe Seçici Örneği',
          page: 's. 8',
          lang: 'css',
          code: '/* Ayrı ayrı yazmak yerine: */\nH1, H2, H3 { font-family: sans-serif; }\n\n/* Yalnızca H1 içindeki EM etiketlerini seçer: */\nH1 EM { color: blue; }',
          outputHtml: '<div style="font-family:sans-serif;"><div style="font-weight:700;">H1 başlık — <em style="color:#60a5fa;">H1 içindeki EM (mavi)</em></div><div>Paragraf içindeki <em>EM</em> etkilenmez.</div></div>'
        },
        {
          type: 'text',
          title: 'CSS Evrensel Seçici (*)',
          page: 's. 9',
          html: '<p>Evrensel seçici (<code>*</code>) sayfadaki <strong>tüm HTML öğelerini</strong> seçer.</p>'
        },
        {
          type: 'code',
          title: 'Evrensel Seçici Örneği',
          page: 's. 9',
          lang: 'css',
          code: '* {\n  text-align: center;\n  color: blue;\n}',
          outputText: 'Sayfadaki her HTML öğesi ortalanır ve metin rengi mavi olur.'
        },
        {
          type: 'exercises',
          title: 'Seçici Egzersizleri (s. 10–13)',
          page: 's. 10-13',
          items: [
            {
              page: 's. 10',
              q: 'Tüm <p> öğelerinin metin rengini kırmızı olarak ayarlayın.',
              answer: 'p {\n  color: red;\n}',
              explanation: 'Doğrudan etiket adı (p) kullanılarak sayfadaki tüm <p> öğeleri seçilir.'
            },
            {
              page: 's. 11',
              q: 'id="para1" olan öğe için metin rengini kırmızı olarak ayarlayın.',
              answer: '#para1 {\n  color: red;\n}',
              explanation: 'id seçicisi her zaman # işaretiyle başlar.'
            },
            {
              page: 's. 12',
              q: 'class="colortext" özelliğine sahip öğeler için metin rengini kırmızı olarak ayarlayın.',
              answer: '.colortext {\n  color: red;\n}',
              explanation: 'Bağımsız sınıf seçicisi nokta (.) ile başlar.'
            },
            {
              page: 's. 13',
              q: '<h1> ve <p> öğelerinin metin rengini kırmızı olarak ayarlayın (kodu en aza indirmek için seçicileri gruplandırın).',
              answer: 'h1, p {\n  color: red;\n}',
              explanation: 'Seçiciler arasına virgül (,) konularak tek blokta gruplanır.'
            }
          ]
        },
        {
          type: 'table',
          title: 'Tüm CSS Basit Seçiciler',
          page: 's. 14',
          headers: ['Seçici', 'Örnek', 'Örnek Açıklaması'],
          rows: [
            ['#id', '#firstname', 'id="firstname" olan öğeyi seçer'],
            ['.class', '.intro', 'class="intro" olan tüm öğeleri seçer'],
            ['*', '*', 'Tüm öğeleri seçer'],
            ['element', 'p', 'Tüm <p> öğelerini seçer'],
            ['element,element,..', 'div, p', 'Tüm <div> ve tüm <p> öğelerini seçer']
          ]
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 5-14',
          level: 'danger',
          items: [
            '<strong>Bağımlı sınıf (<code>p.soru</code>)</strong> yalnızca <code>&lt;p&gt;</code> etiketinde çalışır; <code>&lt;h1 class="soru"&gt;</code> üzerinde çalışmaz!',
            '<strong><code>.class</code></strong> için nokta, <strong><code>#id</code></strong> için diyez kullanılır; en sık karıştırılan sınav sorusudur.',
            '<strong><code>H1, EM</code></strong> (virgül = ikisini de seç) ile <strong><code>H1 EM</code></strong> (boşluk = H1 içindeki EM) tamamen farklıdır!'
          ]
        }
      ]
    },
    {
      id: 'css-how-to-add',
      course: 'css',
      title: 'HTML İçinde CSS Kullanımı ve Öncelik Sırası',
      pageBadge: 'CSS • s. 15-24',
      pageStart: 15,
      pageEnd: 24,
      summary: 'Yerel (Inline), Genel (Internal), Harici (External / @import) CSS ekleme yöntemleri, çoklu stil sayfaları ve öncelik (cascading) sırası.',
      blocks: [
        {
          type: 'text',
          title: 'Üç Farklı Yerleştirme Yöntemi',
          page: 's. 15',
          html: '<p>CSS kodları HTML dokümanları içine <strong>üç farklı şekilde</strong> yerleştirilir:</p>' +
            '<ol>' +
            '<li>HTML etiketinin <code>STYLE</code> özelliği kullanılarak (<strong>Yerel CSS – Inline CSS</strong>)</li>' +
            '<li><code>&lt;STYLE&gt;</code> etiketi kullanılarak (<strong>Genel CSS – Internal CSS</strong>)</li>' +
            '<li>Dışarıdan CSS kaynak dosyası eklenerek (<strong>Harici CSS – External CSS</strong>)</li>' +
            '</ol>' +
            '<p>Örnek yerel kullanım: <code>&lt;P STYLE="color:blue; font-style:italic"&gt;</code> — bu kullanım şeklinde <strong>sadece style özelliğinin tanımlandığı nesne</strong> formatlanır.</p>'
        },
        {
          type: 'text',
          title: '1. Yerel Stil Şablonu (Inline CSS)',
          page: 's. 16',
          html: '<p>Stil yapıları tek bir nesne için tanımlanır. Bunun için HTML etiketinin <code>STYLE</code> özelliği kullanılır. Bu tanımlamada <strong>seçici adı kullanılmaz</strong>.</p>'
        },
        {
          type: 'code',
          title: 'Inline CSS Örnekleri',
          page: 's. 16',
          lang: 'html',
          code: '<h1>Deneme</h1>\n<h1 style="color:teal; font-size:15">Deneme</h1>\n<h1>Deneme</h1>\n\n<!-- W3Schools örneği -->\n<h1 style="color:blue;text-align:center;">This is a heading</h1>\n<p style="color:red;">This is a paragraph.</p>',
          outputHtml: '<h4 style="margin:0 0 4px;">Deneme</h4><h4 style="color:teal;font-size:15px;margin:0 0 4px;">Deneme</h4><h4 style="margin:0 0 10px;">Deneme</h4><div style="border-top:1px solid rgba(255,255,255,0.12);padding-top:8px;"><div style="color:#60a5fa;text-align:center;font-weight:700;">This is a heading</div><div style="color:#f87171;">This is a paragraph.</div></div>'
        },
        {
          type: 'text',
          title: '2. Genel Stil Şablonu (Internal CSS)',
          page: 's. 17',
          html: '<p>Stil ifadeleri <code>&lt;STYLE&gt; &lt;/STYLE&gt;</code> etiketleri arasındaki blokta tanımlanır. <code>STYLE</code> bloğu <strong><code>HEAD</code> bloğu içinde</strong> yer almalıdır. <code>&lt;STYLE&gt;</code> etiketinin <code>TYPE</code> özelliği <code>"text/css"</code> olarak oluşturulur.</p>'
        },
        {
          type: 'code',
          title: 'Internal CSS Örneği',
          page: 's. 17',
          lang: 'html',
          code: '<html>\n<head>\n  <title>CSS Etiketi</title>\n  <STYLE TYPE="text/css">\n    H2 { color:red; text-decoration:underline };\n    P  { color:red; font-style:italic };\n  </STYLE>\n</head>',
          outputHtml: '<div><div style="color:#ff5c5c;text-decoration:underline;font-weight:700;margin-bottom:4px;">H2 Başlık (kırmızı ve altı çizgili)</div><p style="color:#ff5c5c;font-style:italic;margin:0;">Paragraf (kırmızı ve italik)</p></div>',
          note: 'W3Schools örneğinde ayrıca body { background-color: linen; } ve h1 { color: maroon; margin-left: 40px; } kullanılmıştır.'
        },
        {
          type: 'text',
          title: '3. Harici Stil Şablonu (External CSS)',
          page: 's. 18',
          html: '<p>Stil yapıları ayrı bir dosyada tanımlanarak web dokümanından bu dosyaya link verilebilir. HTML\'nin <strong><code>&lt;LINK&gt;</code> etiketi</strong> veya Style Sheet\'in <strong><code>@import</code> operatörüyle</strong> web dokümanına eklenir.</p>' +
            '<ul>' +
            '<li><code>&lt;LINK REL="StyleSheet" TYPE="text/css" HREF="CSS dosya"&gt;</code></li>' +
            '<li><code>@import</code> operatörü <strong>sadece <code>&lt;STYLE&gt;&lt;/STYLE&gt;</code> bloğu içinde</strong> kullanılabilir çünkü <strong><code>@import</code> bir HTML etiketi değildir.</strong></li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'External CSS: <link> ve @import Kullanımı',
          page: 's. 18',
          lang: 'html',
          code: '<!-- Yöntem 1: <link> etiketi (W3Schools) -->\n<head>\n  <link rel="stylesheet" href="mystyle.css">\n</head>\n\n<!-- Yöntem 2: @import (sadece <style> içinde) -->\n<STYLE TYPE="text/css">\n  @import "mystyle.css";\n</STYLE>\n\n/* "mystyle.css" içeriği */\nbody {\n  background-color: lightblue;\n}\nh1 {\n  color: navy;\n  margin-left: 20px;\n}',
          outputHtml: '<div style="background:lightblue;padding:10px 12px;border-radius:6px;"><div style="color:navy;margin-left:20px;font-weight:700;font-size:16px;">This is a heading</div><div style="color:#111827;font-size:12.5px;margin-left:20px;">Arka plan açık mavi, başlık lacivert ve soldan 20px içeridedir.</div></div>',
          note: 'Slayt 18\'de yazım hatası olarak TYPE="txt/css" ve sonunda noktalı virgülsüz @import "mystyle.css" yazılmıştır; geçerli CSS yazımı "text/css" ve noktalı virgüllüdür.'
        },
        {
          type: 'text',
          title: 'Çoklu Stil Sayfaları ve Öncelik Sırası (Cascading)',
          page: 's. 19-20',
          html: '<p>Aynı eleman için farklı stil sayfalarında özellikler tanımlanmışsa, <strong>son okunan stil sayfasındaki değer</strong> kullanılır (s. 19).</p>' +
            '<p>Bir HTML öğesi için birden fazla stil belirtildiğinde aşağıdaki <strong>öncelik sırasına</strong> göre uygulanır (s. 20):</p>' +
            '<ol>' +
            '<li><strong>Satır içi stil (Inline)</strong> — bir HTML öğesinin içinde (en yüksek öncelik)</li>' +
            '<li><strong>Harici ve dahili stil sayfaları</strong> — başlık (<code>&lt;head&gt;</code>) bölümünde (hangisi son okunursa o baskın)</li>' +
            '<li><strong>Tarayıcı varsayılanı</strong> (en düşük öncelik)</li>' +
            '</ol>'
        },
        {
          type: 'code',
          title: 'Öncelik Sırası Örneği (s. 19–20)',
          page: 's. 19-20',
          lang: 'html',
          code: '<head>\n  <!-- Harici CSS: h1 { color: navy; } -->\n  <link rel="stylesheet" type="text/css" href="mystyle.css">\n  <style>\n    h1 { color: orange; }            /* Son okunan kazanır -> orange */\n    body { background-color: linen; }\n  </style>\n</head>\n<body style="background-color: lavender"> <!-- Inline kazanır -> lavender -->\n  <h1>Multiple Styles Will Cascade into One</h1>\n</body>',
          outputHtml: '<div style="background:lavender;color:#111827;padding:10px 12px;border-radius:6px;"><div style="color:orange;font-weight:700;font-size:15px;">Multiple Styles Will Cascade into One</div><div style="font-size:12px;">Arka plan inline (lavender), başlık rengi son okunan dahili stil (orange) oldu.</div></div>'
        },
        {
          type: 'playground',
          id: 'pg-css-priority',
          title: 'Canlı Deneme: CSS Öncelik Sırası (Inline > Son Okunan > İlk Okunan)',
          page: 's. 19-20',
          description: 'Harici, dahili ve satır içi stilleri açıp kapatarak hangi stilin baskın geldiğini ve son okunan kural etkisini canlı görün.'
        },
        {
          type: 'exercises',
          title: 'CSS Ekleme Egzersizleri (s. 21–24)',
          page: 's. 21-24',
          items: [
            {
              page: 's. 21',
              q: 'Egzersiz-1: "mystyle.css" URL\'sini kullanarak harici bir stil sayfası ekleyin.',
              answer: '<link rel="stylesheet" href="mystyle.css">',
              explanation: '<head> etiketi içine <link> etiketi eklenir.'
            },
            {
              page: 's. 22',
              q: 'Egzersiz-2: Dahili stil (<style>) kullanarak sayfanın arka plan rengini kırmızı olarak ayarlayın.',
              answer: '<style>\nbody {\n  background-color: red;\n}\n</style>',
              explanation: 'Sayfa arka planı body seçicisi ile hedeflenir.'
            },
            {
              page: 's. 23',
              q: 'Egzersiz-3: Sayfanın arka plan rengini, satır içi (inline) bir stil kullanarak kırmızı olarak ayarlayın.',
              answer: '<body style="background-color: red">',
              explanation: 'Eksik olan öznitelik adı style özelliğidir.'
            },
            {
              page: 's. 24',
              q: 'Egzersiz-4: CSS kodunun doğru olması için eksik kısımları ekleyin: p __ color __ red; __',
              answer: '<style>\np {\n  color: red;\n}\n</style>',
              explanation: 'Seçici sonrası "{", özellik ile değer arasında ":", blok sonunda "}" gereklidir.'
            }
          ]
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 16-20',
          level: 'warning',
          items: [
            'Inline CSS\'te <strong>seçici adı kullanılmaz</strong>.',
            '<strong><code>@import</code> bir HTML etiketi değildir</strong>; sadece <code>&lt;style&gt;&lt;/style&gt;</code> içinde kullanılır.',
            'Dahili ve harici stillerden <strong>son okunan</strong> baskındır; ancak <strong>satır içi (inline) stil her ikisini de ezer</strong>.'
          ]
        }
      ]
    }
  ];

  window.registerTopics('css', topics);
})();
