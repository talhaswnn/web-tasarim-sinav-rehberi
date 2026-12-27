/* JavaScript Modül 1: s. 1–19 (Neler Yapabilir, Nereye Yazılır, Harici JS, Çıktı Yöntemleri) */
(function () {
  'use strict';

  var topics = [
    {
      id: 'js-what-can-do',
      course: 'js',
      title: 'JavaScript Nedir ve Neler Yapabilir?',
      pageBadge: 'JS • s. 1-6',
      pageStart: 1,
      pageEnd: 6,
      summary: 'JavaScript\'in rolü; HTML içeriğini (innerHTML), öznitelik değerlerini (src), CSS stillerini (style.fontSize) değiştirme ve öğeleri gizleme/gösterme.',
      blocks: [
        {
          type: 'text',
          title: 'JavaScript Neler Yapabilir?',
          page: 's. 2',
          html: '<ul>' +
            '<li>JavaScript, <strong>web\'in programlama dilidir</strong>.</li>' +
            '<li>Verileri <strong>hesaplayabilir, işleyebilir ve doğrulayabilir</strong>.</li>' +
            '<li>Hem <strong>HTML</strong> hem de <strong>CSS\'i güncelleyebilir ve değiştirebilir</strong>.</li>' +
            '</ul>'
        },
        {
          type: 'text',
          title: '1. HTML İçeriğini Değiştirme (getElementById & innerHTML)',
          page: 's. 3',
          html: '<p><code>getElementById()</code> JavaScript HTML metotlarından biridir. Aşağıdaki örnek, <code>id="demo"</code> kimliğine sahip öğeyi bulur ve içeriğini (<code>innerHTML</code>) değiştirir.</p>'
        },
        {
          type: 'code',
          title: 'HTML İçeriğini Değiştirme Örneği (s. 3)',
          page: 's. 3',
          lang: 'html',
          code: '<html>\n<body>\n  <h2>What Can JavaScript Do?</h2>\n  <p id="demo">JavaScript can change HTML content.</p>\n  <button type="button"\n    onclick=\'document.getElementById("demo").innerHTML = "Hello JavaScript!"\'>\n    Click Me!\n  </button>\n</body>\n</html>',
          outputText: 'Butona tıklandığında #demo paragrafının içeriği "Hello JavaScript!" olarak değişir.'
        },
        {
          type: 'code',
          title: '2. HTML Öznitelik Değerlerini Değiştirme: src (s. 4)',
          page: 's. 4',
          lang: 'html',
          code: '<html>\n<body>\n  <h2>What Can JavaScript Do?</h2>\n  <p>JavaScript can change HTML attribute values.</p>\n  <p>In this case JavaScript changes the value of the src (source) attribute of an image.</p>\n\n  <button onclick="document.getElementById(\'myImage\').src=\'pic_bulbon.gif\'">Turn on the light</button>\n  <img id="myImage" src="pic_bulboff.gif" style="width:100px">\n  <button onclick="document.getElementById(\'myImage\').src=\'pic_bulboff.gif\'">Turn off the light</button>\n</body>\n</html>',
          outputText: 'İlk butona basınca ampulün src özniteliği "pic_bulbon.gif", ikinci butona basınca "pic_bulboff.gif" olur.'
        },
        {
          type: 'code',
          title: '3. HTML Stillerini (CSS) Değiştirme (s. 5)',
          page: 's. 5',
          lang: 'html',
          code: '<body>\n  <h2>What Can JavaScript Do?</h2>\n  <p id="demo">JavaScript can change the style of an HTML element.</p>\n  <button type="button"\n    onclick="document.getElementById(\'demo\').style.fontSize=\'35px\'">\n    Click Me!\n  </button>\n</body>',
          outputText: 'Bir HTML öğesinin stilini değiştirmek, bir HTML özniteliğini değiştirmenin bir çeşididir. Tıklandığında yazı boyutu 35px olur.'
        },
        {
          type: 'code',
          title: '4. HTML Öğelerini Gizleme ve Gösterme (s. 6)',
          page: 's. 6',
          lang: 'js',
          code: '// HTML öğesini gizlemek için display değiştirilir:\ndocument.getElementById("demo").style.display = "none";\n\n// Gizli HTML öğesini tekrar göstermek için:\ndocument.getElementById("demo").style.display = "block";',
          outputText: 'İlk satır #demo öğesini gizler (yer kaplamaz); ikinci satır öğeyi blok düzeyinde tekrar görünür yapar.'
        },
        {
          type: 'playground',
          id: 'pg-js-dom',
          title: 'Canlı Deneme: JavaScript Neler Yapabilir? (s. 3–6 Birebir)',
          page: 's. 3-6',
          description: 'Metin değiştirme, ampul aç/kapa (SVG), font boyutunu büyütme/küçültme ve öğeyi gizleme/gösterme işlemlerini canlı deneyin.'
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 3-6',
          level: 'warning',
          items: [
            'CSS\'te tireli yazılan <code>font-size</code> özelliği JavaScript\'in <code>style</code> nesnesinde <strong>camelCase (<code>style.fontSize</code>)</strong> olarak yazılır.',
            '<code>getElementById()</code> metodunun büyük/küçük harf yazımına dikkat edin: <code>B</code> ve <code>I</code> büyük, <code>d</code> küçüktür.'
          ]
        }
      ]
    },
    {
      id: 'js-where-to',
      course: 'js',
      title: 'JavaScript Nereye Yazılır? (<script>, <head>, <body>, Harici JS)',
      pageBadge: 'JS • s. 7-12',
      pageStart: 7,
      pageEnd: 12,
      summary: '<script> etiketi, fonksiyonlar ve olaylar, <head> vs <body> içinde script kullanımı, harici .js dosyaları ve avantajları.',
      blocks: [
        {
          type: 'text',
          title: '<script> Etiketi ve Fonksiyonlar/Olaylar',
          page: 's. 7-8',
          html: '<ul>' +
            '<li>HTML\'de JavaScript kodu <strong><code>&lt;script&gt;</code> ve <code>&lt;/script&gt;</code></strong> etiketleri arasına yerleştirilir.</li>' +
            '<li><strong>JavaScript fonksiyonu</strong>, çağrıldığında çalıştırılabilen bir JavaScript kod bloğudur (örneğin bir olay gerçekleştiğinde, kullanıcı bir düğmeye tıkladığında çağrılabilir).</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: '<body> İçinde Doğrudan Çalışan Script (s. 7)',
          page: 's. 7',
          lang: 'html',
          code: '<html>\n<body>\n  <h2>JavaScript in Body</h2>\n  <p id="demo"></p>\n  <script>\n    document.getElementById("demo").innerHTML = "My First JavaScript";\n  </script>\n</body>\n</html>',
          outputText: 'Sayfa yüklendiğinde boş #demo paragrafının içinde "My First JavaScript" yazar.'
        },
        {
          type: 'text',
          title: '<head> veya <body> İçinde JavaScript',
          page: 's. 9-10',
          html: '<ul>' +
            '<li>Bir HTML belgesine <strong>istediğiniz kadar</strong> script yerleştirebilirsiniz.</li>' +
            '<li>Script\'ler bir HTML sayfasının <strong><code>&lt;body&gt;</code></strong> veya <strong><code>&lt;head&gt;</code></strong> bölümüne veya <strong>her ikisine birden</strong> yerleştirilebilir.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'Fonksiyonun <head> ve <body> İçinde Kullanımı (s. 9–10)',
          page: 's. 9-10',
          lang: 'html',
          code: '<!-- s. 9: <head> içinde -->\n<head>\n  <script>\n    function myFunction() {\n      document.getElementById("demo").innerHTML = "Paragraph changed.";\n    }\n  </script>\n</head>\n<body>\n  <h2>Demo JavaScript in Head</h2>\n  <p id="demo">A Paragraph</p>\n  <button type="button" onclick="myFunction()">Try it</button>\n</body>\n\n<!-- s. 10: <body> içinde -->\n<body>\n  <h2>Demo JavaScript in Body</h2>\n  <p id="demo">A Paragraph</p>\n  <button type="button" onclick="myFunction()">Try it</button>\n  <script>\n    function myFunction() {\n      document.getElementById("demo").innerHTML = "Paragraph changed.";\n    }\n  </script>\n</body>',
          outputText: 'Her iki kullanımda da "Try it" butonuna tıklandığında myFunction() çağrılır ve "A Paragraph" metni "Paragraph changed." olarak değişir.'
        },
        {
          type: 'text',
          title: 'Harici JavaScript (.js) ve Avantajları',
          page: 's. 11-12',
          html: '<p>Aynı kodun birçok farklı web sayfasında kullanıldığı durumlarda harici komut dosyaları pratiktir. JavaScript dosyaları <strong><code>.js</code></strong> dosya uzantısına sahiptir ve <code>&lt;script&gt;</code> etiketinin <strong><code>src</code></strong> özniteliğiyle eklenir.</p>' +
            '<p><strong>Harici JavaScript\'in 3 Avantajı (s. 12):</strong></p>' +
            '<ol>' +
            '<li>HTML ve kodu birbirinden ayırır.</li>' +
            '<li>HTML ve JavaScript\'i okumayı ve bakımını kolaylaştırır.</li>' +
            '<li>Önbelleğe alınmış JavaScript dosyaları <strong>sayfa yükleme hızını artırabilir</strong>.</li>' +
            '</ol>'
        },
        {
          type: 'code',
          title: 'Harici Dosya Ekleme ve Çoklu Script (s. 11–12)',
          page: 's. 11-12',
          lang: 'html',
          code: '/* Harici dosya: myScript.js */\nfunction myFunction() {\n  document.getElementById("demo").innerHTML = "Paragraph changed.";\n}\n\n<!-- HTML içinde çağırma -->\n<script src="myScript.js"></script>\n\n<!-- Birden fazla harici dosya ekleme (s. 12) -->\n<script src="myScript1.js"></script>\n<script src="myScript2.js"></script>',
          outputText: 'Harici .js dosyası HTML\'den ayrılır; birden fazla dosya ayrı <script src="..."> etiketleriyle sırayla yüklenir.'
        }
      ]
    },
    {
      id: 'js-output',
      course: 'js',
      title: 'JavaScript Çıktı Yöntemleri ve Yazdırma',
      pageBadge: 'JS • s. 13-18',
      pageStart: 13,
      pageEnd: 18,
      summary: 'innerHTML, innerText, document.write() (ve sayfa yüklendikten sonraki riski), window.alert(), console.log() ve window.print().',
      blocks: [
        {
          type: 'text',
          title: '4 Temel Çıktı Yöntemi + Yazdırma İstisnası',
          page: 's. 13-18',
          html: '<p>JavaScript verileri farklı şekillerde görüntüleyebilir (s. 13):</p>' +
            '<ul>' +
            '<li><strong><code>innerHTML</code> (s. 14):</strong> HTML öğesinin <strong>HTML içeriğini</strong> (etiketlerle birlikte, örn. <code>"&lt;h2&gt;Hello World&lt;/h2&gt;"</code>) değiştirir.</li>' +
            '<li><strong><code>innerText</code> (s. 15):</strong> HTML öğesinin <strong>iç metnini</strong> (düz metin olarak) değiştirir.</li>' +
            '<li><strong><code>document.write()</code> (s. 16):</strong> HTML çıktısına doğrudan yazar. <strong>Yalnızca test amaçlı kullanılmalıdır.</strong></li>' +
            '<li><strong><code>window.alert()</code> (s. 17):</strong> Verileri bir uyarı kutusunda gösterir. <code>window</code> global kapsam nesnesidir; isteğe bağlıdır, doğrudan <code>alert()</code> yazılabilir.</li>' +
            '<li><strong><code>console.log()</code> (s. 18):</strong> <strong>Hata ayıklama (debugging)</strong> amacıyla verileri tarayıcı konsolunda görüntüler.</li>' +
            '<li><strong><code>window.print()</code> (s. 18):</strong> JavaScript\'te yazdırma nesnesi veya çıktı aygıtına doğrudan erişim yoktur. Tek istisna geçerli pencerenin içeriğini yazdırmak için <code>window.print()</code> çağırmaktır.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'Çıktı Yöntemleri Slayt Örnekleri (s. 14–18)',
          page: 's. 14-18',
          lang: 'html',
          code: '<!-- s. 14: innerHTML -->\ndocument.getElementById("demo").innerHTML = "<h2>Hello World</h2>";\n\n<!-- s. 15: innerText -->\ndocument.getElementById("demo").innerText = "Hello World";\n\n<!-- s. 16: document.write() -->\n<script>document.write(5 + 6);</script>\n<!-- DİKKAT: Butonla sayfa yüklendikten sonra çağrılırsa tüm HTML silinir! -->\n<button type="button" onclick="document.write(5 + 6)">Try it</button>\n\n<!-- s. 17: window.alert() ve alert() -->\n<script>window.alert(5 + 6);</script>\n<script>alert(5 + 6);</script>\n\n<!-- s. 18: console.log() ve window.print() -->\n<script>console.log(5 + 6);</script>\n<button onclick="window.print()">Print this page</button>',
          outputText: 'innerHTML → gerçek <h2> başlığı | innerText → düz "Hello World" | document.write(5+6) → 11 (yüklendikten sonra tüm HTML silinir) | alert(5+6) → uyarıda 11 | console.log(5+6) → konsolda 11 | window.print() → yazdırma penceresini açar.'
        },
        {
          type: 'playground',
          id: 'pg-js-output',
          title: 'Canlı Deneme: JavaScript Çıktı Yöntemleri Karşılaştırması',
          page: 's. 13-18',
          description: 'innerHTML ile innerText arasındaki HTML yorumlama farkını görün; document.write(), alert() ve console.log() davranışlarını güvenli şekilde simüle edin.'
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 14-18',
          level: 'danger',
          items: [
            '<strong>HTML belgesi yüklendikten sonra <code>document.write()</code> kullanmak mevcut tüm HTML\'i siler!</strong> Bu nedenle yalnızca test amaçlı kullanılmalıdır (s. 16).',
            '<strong><code>innerHTML</code> vs <code>innerText</code>:</strong> <code>"&lt;h2&gt;Merhaba&lt;/h2&gt;"</code> verildiğinde <code>innerHTML</code> bunu gerçek bir başlık etiketi olarak işler; <code>innerText</code> etiketleri düz yazı olarak ekrana basar.',
            '<code>window</code> global kapsam nesnesidir; <code>window.alert(5 + 6)</code> yerine <code>alert(5 + 6)</code> yazılabilir (s. 17).'
          ]
        }
      ]
    }
  ];

  window.registerTopics('js', topics);
})();
