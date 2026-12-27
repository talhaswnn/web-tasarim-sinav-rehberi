/* JavaScript Modül 3: s. 33–45 (Değişkenler, let & Kapsam, const, Veri Tipleri Listesi — KESİN SINIR: s. 45) */
(function () {
  'use strict';

  var topics = [
    {
      id: 'js-variables',
      course: 'js',
      title: 'JavaScript Değişkenleri ve Bildirme Yöntemleri',
      pageBadge: 'JS • s. 33-38',
      pageStart: 33,
      pageEnd: 38,
      summary: '4 değişken tanımlama yolu (let, const, var, otomatik), alt çizgi (_) tanımlayıcılar, tek ifadede çoklu değişken, atama (=) ve string + sayı birleştirme tuzakları.',
      blocks: [
        {
          type: 'text',
          title: 'Değişken Tanımlamanın 4 Yolu',
          page: 's. 33, 35-36',
          html: '<p>JavaScript değişkenleri veriler için birer <strong>kap / etiket</strong> görevi görür. Bir değişken oluşturmaya <strong>değişken bildirme</strong> denir. 4 farklı şekilde tanımlanabilir:</p>' +
            '<ul>' +
            '<li><strong>Modern JavaScript (ES2015+):</strong> <code>let</code> ve <code>const</code> kullanımı (önerilen).</li>' +
            '<li><strong>Eski JavaScript:</strong> <code>var</code> (2015 öncesinde tüm kodlarda kullanılıyordu — <strong>önerilmez</strong>) ve otomatik tanımlama (<code>x = 5;</code> — <strong>tavsiye edilmez</strong>).</li>' +
            '<li><code>let carName;</code> şeklinde değer verilmeden tanımlanan değişken teknik olarak boştur (<strong><code>undefined</code></strong>).</li>' +
            '<li>Değerin değiştirilmemesi gerekiyorsa her zaman <strong><code>const</code></strong> kullanılır.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'let, const, var ve Karma Örnekler (s. 33–36)',
          page: 's. 33-36',
          lang: 'js',
          code: '// s. 33: let ve const\nlet x = 5;\nlet y = 6;\nlet z = x + y; // 11\n\nconst a = 5;\nconst b = 6;\nconst c = a + b; // 11\n\n// s. 34: Alt çizgi (_) harf gibi geçerlidir\nlet _lastName = "Johnson";\nlet _x = 2;\nlet _100 = 5;\n\n// s. 35: Değer atamadan bildirme (undefined) ve karma örnek\nlet carName;          // undefined\ncarName = "Volvo";    // sonradan değer atandı\nconst price1 = 5;     // değiştirilemez\nconst price2 = 6;     // değiştirilemez\nlet total = price1 + price2; // değiştirilebilir\n\n// s. 36: Otomatik ve var (önerilmez)\nx = 5; y = 6; z = x + y;\nvar vx = 5; var vy = 6; var vz = vx + vy;',
          outputText: 'z = 11 | c = 11 | _lastName = "Johnson" | carName: önce undefined, atama sonrası "Volvo" | total = 11 | vz = 11.'
        },
        {
          type: 'text',
          title: 'Tek İfadede Çoklu Değişken, Atama ve Aritmetik (s. 37–38)',
          page: 's. 37-38',
          html: '<ul>' +
            '<li><strong>Tek ifadede birden fazla değişken (s. 37):</strong> <code>let</code> veya <code>const</code> ile başlayıp değişkenleri <strong>virgülle</strong> ayırabilirsiniz. Birden fazla satıra da yayılabilir.</li>' +
            '<li><strong>Sayılar vs Dizeler (s. 37):</strong> Dizeler tırnak içine yazılır; sayılar tırnak olmadan yazılır. Bir sayıyı tırnak içine alırsanız metin dizesi (string) kabul edilir.</li>' +
            '<li><strong>Atama Operatörü <code>=</code> (s. 38):</strong> JavaScript\'te <code>=</code> bir <strong>atama</strong> operatörüdür, matematikteki "eşittir" değildir. Bu yüzden <code>x = x + 5</code> cebirden farklı olarak geçerlidir (eski <code>x</code> değerine 5 ekler).</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'Çoklu Değişken ve String + Sayı Birleştirme Örnekleri (s. 37–38)',
          page: 's. 37-38',
          lang: 'js',
          code: '// s. 37: Tek satır veya çok satırda birden fazla değişken\nlet person = "John Doe", carName = "Volvo", price = 200;\n\nconst pi = 3.14;\nlet answer = \'Yes I am!\';\n\n// s. 38: JavaScript aritmetiği ve metin birleştirme\nlet sum = 5 + 2 + 3;          // 10\nlet full = "John" + " " + "Doe"; // "John Doe"\n\n// KRİTİK SINAV TUZAĞI (soldan sağa değerlendirme!):\nlet s1 = "5" + 2 + 3;         // "523"\nlet s2 = 2 + 3 + "5";         // "55"',
          outputText: 'sum = 10 | full = "John Doe" | s1 ("5" + 2 + 3) = "523" | s2 (2 + 3 + "5") = "55"'
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 34-38',
          level: 'danger',
          items: [
            '<strong>Klasik sınav sorusu (s. 38):</strong> <code>"5" + 2 + 3</code> → <strong><code>"523"</code></strong> (baştan string olduğu için hepsi birleştirilir); <code>2 + 3 + "5"</code> → <strong><code>"55"</code></strong> (önce <code>2+3=5</code> toplanır, sonra <code>"5"</code> ile birleştirilir!).',
            'Alt çizgi (<code>_</code>) harf gibi ele alınır: <code>_lastName</code>, <code>_x</code>, <code>_100</code> geçerlidir; ancak ilk karakter rakam olamaz (s. 34).',
            'Değişken tanımlandıktan sonra değer atanmazsa değeri <strong><code>undefined</code></strong> olur (s. 35).'
          ]
        }
      ]
    },
    {
      id: 'js-let-scope',
      course: 'js',
      title: 'JavaScript let ve Kapsam (Block Scope vs Global Scope)',
      pageBadge: 'JS • s. 39-40',
      pageStart: 39,
      pageEnd: 40,
      summary: 'Blok kapsamı, var vs let kapsam farkı, aynı kapsamda yeniden tanımlama yasağı ve blok içi gölgeleme örnekleri.',
      blocks: [
        {
          type: 'text',
          title: 'let Anahtar Kelimesinin 3 Temel Kuralı',
          page: 's. 39',
          html: '<ol>' +
            '<li><code>let</code> ile tanımlanan değişkenler <strong>blok kapsamına (Block Scope)</strong> sahiptir.</li>' +
            '<li><code>let</code> ile tanımlanan değişkenler <strong>kullanılmadan önce tanımlanmalıdır</strong>.</li>' +
            '<li><code>let</code> ile tanımlanan değişkenler <strong>aynı kapsamda yeniden tanımlanamaz</strong>.</li>' +
            '</ol>' +
            '<p>2015 öncesinde JavaScript\'te blok kapsamı yoktu; yalnızca genel (global) kapsam ve fonksiyonel kapsam vardı. ES2015 ile eklenen <code>let</code> ve <code>const</code>, blok kapsamı özelliğini getirmiştir. <code>var</code> ile tanımlanan değişkenler ise blok kapsama sahip olamaz ve blok dışından erişilebilir.</p>'
        },
        {
          type: 'code',
          title: 'Blok Kapsamı: let vs var (s. 39)',
          page: 's. 39',
          lang: 'js',
          code: '// let: {} bloğu dışından ERİŞİLEMEZ!\n{\n  let x = 2;\n}\n// x burada kullanılamaz (ReferenceError)\n\n// var: {} bloğu dışından ERİŞİLEBİLİR!\n{\n  var y = 2;\n}\n// y burada kullanılabilir -> 2',
          outputText: 'Blok dışında x erişimi → ReferenceError: x is not defined | Blok dışında y değeri → 2.'
        },
        {
          type: 'code',
          title: 'Yeniden Tanımlama ve Blok İçi Gölgeleme (s. 40)',
          page: 's. 40',
          lang: 'js',
          code: '// let ile aynı kapsamda yeniden tanımlama -> HATA!\nlet a = "John Doe";\n// let a = 0;  // SyntaxError!\n\n// var ile aynı kapsamda yeniden tanımlama -> İZİN VERİLİR\nvar b = "John Doe";\nvar b = 0;\n\n// var: Blok içinde yeniden tanımlamak DIŞARIDAKİNİ de değiştirir!\nvar x = 10;   // Burada x = 10\n{\n  var x = 2;  // Burada x = 2\n}\n// Burada x = 2 !!\n\n// let: Blok içinde yeniden tanımlamak DIŞARIDAKİNİ ETKİLEMEZ!\nlet k = 10;   // Burada k = 10\n{\n  let k = 2;  // Burada k = 2\n}\n// Burada k = 10 !!',
          outputText: 'var bloğu bittikten sonra x = 2 olur | let bloğu bittikten sonra k = 10 olarak korunur!'
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 39-40',
          level: 'danger',
          items: [
            '<strong>Çıktı bulma sorusu:</strong> <code>var x = 10; { var x = 2; }</code> sonrası <code>x</code> = <strong><code>2</code></strong>; <code>let x = 10; { let x = 2; }</code> sonrası <code>x</code> = <strong><code>10</code></strong>.',
            '<code>let</code> aynı kapsamda iki kez bildirilemez; <code>var</code> bildirilebilir.'
          ]
        }
      ]
    },
    {
      id: 'js-const',
      course: 'js',
      title: 'JavaScript const (Sabit Değerler, Diziler ve Nesneler)',
      pageBadge: 'JS • s. 41-44',
      pageStart: 41,
      pageEnd: 44,
      summary: 'const kuralları, başlangıç atama zorunluluğu, ne zaman const kullanılır ve sabit referans (dizi/nesne içi değişiklik vs yeniden atama).',
      blocks: [
        {
          type: 'text',
          title: 'const Anahtar Kelimesi ve Kuralları',
          page: 's. 41-42',
          html: '<ul>' +
            '<li><code>const</code> ile tanımlanan değişkenler <strong>yeniden tanımlanamaz</strong>.</li>' +
            '<li><code>const</code> ile tanımlanan değişkenlere <strong>yeniden değer atanamaz</strong>.</li>' +
            '<li><code>const</code> ile tanımlanan değişkenler <strong>blok kapsamına</strong> sahiptir.</li>' +
            '<li><strong>Atanması zorunludur (s. 41):</strong> <code>const</code> değişkenlerine tanımlandıkları anda bir değer atanmalıdır!</li>' +
            '</ul>' +
            '<p><strong>Ne zaman <code>const</code> kullanılır? (s. 42)</strong> Değerinin değiştirilmemesi gerektiğini bildiğiniz durumlarda:</p>' +
            '<ul>' +
            '<li>Yeni bir <strong>Dizi</strong> (Array)</li>' +
            '<li>Yeni bir <strong>Nesne</strong> (Object)</li>' +
            '<li>Yeni bir <strong>Fonksiyon</strong> (Function)</li>' +
            '<li>Yeni bir <strong>Düzenli İfade</strong> (RegExp)</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'const Doğru ve Yanlış Kullanımlar (s. 41)',
          page: 's. 41',
          lang: 'js',
          code: '// Doğru: tanımlandığı anda değer atanır\nconst PI = 3.14159265359;\n\n// HATA: sonradan değer atanamaz (SyntaxError)\n// const PI2;\n// PI2 = 3.14159265359;\n\n// HATA: yeniden değer atanamaz (TypeError)\n// PI = 3.14;\n// PI = PI + 10;',
          outputText: 'PI = 3.14159265359. Değer vermeden const tanımlamak SyntaxError, yeniden atama yapmak TypeError verir.'
        },
        {
          type: 'text',
          title: 'Sabit Nesneler ve Diziler — Referans Sabitliği!',
          page: 's. 43-44',
          html: '<p><code>const</code> sabit bir değer tanımlamaz; <strong>bir değere sabit bir referans tanımlar</strong>. Bu nedenle:</p>' +
            '<ul>' +
            '<li><strong>YAPAMAZSINIZ:</strong> Sabit bir değeri, sabit bir diziyi veya sabit bir nesneyi <strong>yeniden atayamazsınız</strong> (<code>=</code> ile yeni dizi/nesne bağlamak HATA verir).</li>' +
            '<li><strong>YAPABİLİRSİNİZ:</strong> Sabit dizinin <strong>elemanlarını değiştirebilir / ekleyebilirsiniz</strong>; sabit nesnenin <strong>özelliklerini değiştirebilir / ekleyebilirsiniz</strong>.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'Sabit Dizi ve Sabit Nesne Örnekleri (s. 43–44)',
          page: 's. 43-44',
          lang: 'js',
          code: '// s. 43: Sabit Dizi\nconst cars = ["Saab", "Volvo", "BMW"];\ncars[0] = "Toyota";     // GEÇERLİ: eleman değiştirilebilir\ncars.push("Audi");      // GEÇERLİ: yeni eleman eklenebilir\n// cars = ["Toyota", "Volvo", "Audi"]; // HATA: dizi yeniden atanamaz!\n\n// s. 44: Sabit Nesne\nconst car = { type: "Fiat", model: "500", color: "white" };\ncar.color = "red";      // GEÇERLİ: özellik değiştirilebilir\ncar.owner = "Johnson";  // GEÇERLİ: yeni özellik eklenebilir\n// car = { type: "Volvo", model: "EX60", color: "red" }; // HATA: nesne yeniden atanamaz!',
          outputText: 'cars = ["Toyota", "Volvo", "BMW", "Audi"] | car = { type: "Fiat", model: "500", color: "red", owner: "Johnson" }'
        },
        {
          type: 'playground',
          id: 'pg-js-scope',
          title: 'Canlı Deneme: var vs let vs const Kapsam & Sabit Referans Lab\'ı',
          page: 's. 39-44',
          description: 'Hazır slayt örneklerini yükleyin veya kendi küçük JS kodunuzu güvenli alanda çalıştırıp konsol çıktısını ve hataları anında görün.'
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 41-44',
          level: 'danger',
          items: [
            '<code>const</code> <strong>sabit değer değil, sabit referans</strong> tanımlar! Bu yüzden <code>cars[0] = "Toyota"</code> ve <code>car.color = "red"</code> <strong>çalışır</strong>; fakat <code>cars = [...]</code> ve <code>car = {...}</code> <strong>TypeError</strong> verir.',
            '<code>const</code> ile değişken bildirirken <strong>tanımlama anında değer vermek zorunludur</strong> (<code>const PI; PI = 3.14;</code> yanlıştır).'
          ]
        }
      ]
    },
    {
      id: 'js-datatypes',
      course: 'js',
      title: 'JavaScript Veri Tipleri (8 Temel Tür)',
      pageBadge: 'JS • s. 45',
      pageStart: 45,
      pageEnd: 45,
      summary: 'Sadece s. 45\'te yer alan JavaScript\'in 8 veri türünün açıklamaları ve slayt örnekleri. (s. 46 ve sonrası kapsam dışıdır.)',
      blocks: [
        {
          type: 'text',
          title: 'JavaScript\'in 8 Veri Türü',
          page: 's. 45',
          html: '<p>Bir JavaScript değişkeni <strong>8 farklı veri türü</strong> tutabilir. Aşağıdaki tablo ve kod örnekleri doğrudan slayt 45\'ten alınmıştır.</p>'
        },
        {
          type: 'table',
          title: 'JavaScript has 8 Datatypes (s. 45 Tablosu)',
          page: 's. 45',
          headers: ['Veri Tipi', 'İngilizce Açıklama (Slayt)', 'Türkçe Karşılığı'],
          rows: [
            ['String', 'A text of characters enclosed in quotes', 'Tırnak içinde yazılmış karakterlerden oluşan metin'],
            ['Number', 'A number representing a mathematical value', 'Matematiksel bir değeri temsil eden sayı'],
            ['Bigint', 'A number representing a large integer', 'Büyük bir tam sayıyı temsil eden sayı'],
            ['Boolean', 'A data type representing true or false', 'Doğru (true) veya yanlış (false) temsil eden veri tipi'],
            ['Object', 'A collection of key-value pairs of data', 'Anahtar-değer (key-value) çiftlerinden oluşan veri koleksiyonu'],
            ['Undefined', 'A primitive variable with no assigned value', 'Değer atanmamış ilkel değişken'],
            ['Null', 'A primitive value representing object absence', 'Nesne yokluğunu temsil eden ilkel değer'],
            ['Symbol', 'A unique and primitive identifier', 'Benzersiz ve ilkel tanımlayıcı']
          ]
        },
        {
          type: 'code',
          title: '8 Veri Türü Slayt Örnekleri (s. 45)',
          page: 's. 45',
          lang: 'js',
          code: '// String\nlet color = "Yellow";\nlet lastName = "Johnson";\n\n// Number\nlet length = 16;\nlet weight = 7.5;\n\n// BigInt\nlet bi1 = 1234567890123456789012345n;\nlet bi2 = BigInt(1234567890123456789012345);\n\n// Boolean\nlet b1 = true;\nlet b2 = false;\n\n// Object\nconst person = { firstName: "John", lastName: "Doe" };\n\n// Array object\nconst cars = ["Saab", "Volvo", "BMW"];\n\n// Date object\nconst date = new Date("2022-03-25");\n\n// Undefined\nlet u1;\nlet u2;\n\n// Null\nlet n1 = null;\nlet n2 = null;\n\n// Symbol\nconst sym1 = Symbol();\nconst sym2 = Symbol();',
          outputText: '8 veri türü örneği: String ("Yellow"), Number (16, 7.5), Bigint (...n), Boolean (true/false), Object (nesne, dizi, tarih), Undefined (atamasız), Null (null), Symbol (Symbol()).'
        },
        {
          type: 'playground',
          id: 'pg-js-datatypes',
          title: 'Etkileşimli Kartlar: s. 45\'teki 8 Veri Tipi Özeti',
          page: 's. 45',
          description: 'Her veri tipine tıklayarak s. 45\'teki tanımını ve kod örneğini inceleyin.'
        },
        {
          type: 'examNote',
          title: 'Kapsam Sınırı Notu',
          page: 's. 45',
          level: 'tip',
          items: [
            'Sınav kapsamı gereği JavaScript bölümü <strong>s. 45\'te sona erer</strong>; bu sayfadan sonraki veri tipi detayları ve diğer konular dahil edilmemiştir.',
            'Diziler (<code>Array</code>) ve tarihler (<code>Date</code>), s. 45 örneğinde de görüldüğü üzere <strong>Object</strong> veri tipinin alt örnekleridir; toplam veri türü sayısı <strong>8</strong>\'dir.'
          ]
        }
      ]
    }
  ];

  window.registerTopics('js', topics);
})();
