/* JavaScript Modül 2: s. 19–32 (Sözdizimi Kuralları, Tanımlayıcılar, Camel Case, Deyimler/Statements, Yorumlar) */
(function () {
  'use strict';

  var topics = [
    {
      id: 'js-syntax-rules',
      course: 'js',
      title: 'JavaScript Sözdizimi Kuralları, Değerler ve Tanımlayıcılar',
      pageBadge: 'JS • s. 19-25',
      pageStart: 19,
      pageEnd: 25,
      summary: 'Literaller vs değişkenler, anahtar kelimeler, tanımlayıcı kuralları, temel atama/aritmetik operatörleri, ifadeler, büyük/küçük harf duyarlılığı ve Camel Case.',
      blocks: [
        {
          type: 'text',
          title: 'Sözdizimi (Syntax) ve Değer Türleri',
          page: 's. 19-20',
          html: '<p><strong>Sözdizimi</strong>, programların nasıl oluşturulması gerektiğine dair kurallardır. JavaScript sözdizimi iki tür değer tanımlar:</p>' +
            '<ul>' +
            '<li><strong>Literaller (Fixed values — sabit değerler):</strong>' +
            '<ul><li>Sayılar ondalıklı veya ondalıksız yazılır: <code>10.50</code>, <code>1001</code></li>' +
            '<li>Dizeler çift veya tek tırnak içinde yazılmış metinlerdir: <code>"John Doe"</code>, <code>\'John Doe\'</code></li></ul></li>' +
            '<li><strong>Değişkenler (Variable values):</strong> Veri değerlerini depolamak için kullanılan kaplardır (<code>let x; x = 6;</code>).</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'Temel Sözdizimi Örneği (s. 19)',
          page: 's. 19',
          lang: 'js',
          code: '// How to Declare variables:\nlet x = 5;\nlet y = 6;\n\n// How to Compute values:\nlet z = x + y;\n\n// I am a Comment. I do Nothing',
          outputText: 'x = 5, y = 6, z = 11 (yorum satırları çalıştırılmaz).'
        },
        {
          type: 'text',
          title: 'Anahtar Kelimeler, Tanımlayıcılar ve Operatörler',
          page: 's. 21-24',
          html: '<ul>' +
            '<li><strong>Anahtar Kelimeler (s. 21):</strong> Gerçekleştirilecek eylemleri tanımlamak için kullanılır (<code>let</code> ve <code>const</code> değişken oluşturur). <strong>Büyük/küçük harf duyarlıdır</strong>: <code>LET</code> veya <code>Let</code>, <code>let</code> olarak yorumlanmaz!</li>' +
            '<li><strong>Tanımlayıcı Kuralları (s. 22):</strong> Tanımlayıcı bir değişkene verdiğiniz isimdir:' +
            '<ul><li>Bir <strong>harf, <code>_</code> veya <code>$</code></strong> ile başlamalıdır.</li>' +
            '<li>İlk karakterden sonra <strong>rakamlar</strong> içerebilir.</li>' +
            '<li>Ayrılmış anahtar kelimelerden (<code>let</code>, <code>const</code>, <code>if</code> vb.) biri olamaz.</li>' +
            '<li><strong>Büyük/küçük harf duyarlıdır.</strong></li></ul></li>' +
            '<li><strong>Operatörler (s. 23):</strong> Atama operatörü (<code>=</code>) değişkenlere değer atar. Aritmetik operatörler (<code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>) değerleri hesaplar.</li>' +
            '<li><strong>İfadeler / Expressions (s. 24):</strong> Bir değere ulaşmak için bir araya getirilmiş değerler, değişkenler ve operatörlerden oluşan yapıdır. Örn: <code>(5 + 6) * 10</code> → <code>110</code>, <code>x * 10</code>, <code>"John" + " " + "Doe"</code> → <code>"John Doe"</code>.</li>' +
            '</ul>'
        },
        {
          type: 'text',
          title: 'Büyük/Küçük Harf Duyarlılığı ve Camel Case',
          page: 's. 25',
          html: '<p>JavaScript tanımlayıcıları büyük/küçük harf duyarlıdır: <code>lastName</code> ve <code>lastname</code> iki <strong>farklı değişkendir</strong>.</p>' +
            '<p>Birden fazla kelimeyi tek değişken adında birleştirme yöntemleri (s. 25):</p>' +
            '<ul>' +
            '<li><strong>Tire (Hyphens — YASAK!):</strong> <code>first-name</code>, <code>last-name</code>, <code>master-card</code> — JavaScript\'te tirelere izin verilmez, çıkarma işlemi için ayrılmıştır!</li>' +
            '<li><strong>Alt çizgi (Underscore):</strong> <code>first_name</code>, <code>last_name</code>, <code>master_card</code>, <code>inter_city</code></li>' +
            '<li><strong>Upper Camel Case (Pascal Case):</strong> <code>FirstName</code>, <code>LastName</code>, <code>MasterCard</code>, <code>InterCity</code></li>' +
            '<li><strong>Lower Camel Case (Tercih edilen):</strong> <code>firstName</code>, <code>lastName</code>, <code>masterCard</code>, <code>interCity</code></li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'Büyük/Küçük Harf Duyarlılığı Örneği (s. 25)',
          page: 's. 25',
          lang: 'js',
          code: 'let lastName = "Doe";\nlet lastname = "Peterson";\n// lastName ve lastname birbirinden tamamen farklı iki değişkendir!',
          outputText: 'lastName → "Doe"  |  lastname → "Peterson" (büyük/küçük harf duyarlılığı nedeniyle birbirini ezmez).'
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 21-25',
          level: 'danger',
          items: [
            'Değişken adında <strong>tire (<code>-</code>) kullanılamaz</strong> (çıkarma operatörü olarak ayrılmıştır).',
            'Anahtar kelimeler de büyük/küçük harf duyarlıdır: <code>LET x = 5;</code> hata verir!',
            'JavaScript programcıları genellikle <strong>lower camel case</strong> (örn. <code>firstName</code>) kullanır.'
          ]
        }
      ]
    },
    {
      id: 'js-statements-comments',
      course: 'js',
      title: 'JavaScript İfadeleri (Statements), Kod Blokları ve Yorumlar',
      pageBadge: 'JS • s. 26-32',
      pageStart: 26,
      pageEnd: 32,
      summary: 'Program talimatları, noktalı virgül, boşluk/satır uzunluğu kuralları, kod blokları, anahtar kelimeler tablosu (s. 30) ve tek/çok satırlı yorumlar.',
      blocks: [
        {
          type: 'text',
          title: 'JavaScript Programları ve İfadeleri (Statements)',
          page: 's. 26-27',
          html: '<ul>' +
            '<li>Bir bilgisayar <strong>programı</strong>, bilgisayar tarafından yürütülecek "talimatlar" listesidir; bu talimatlara <strong>ifadeler (statements)</strong> denir.</li>' +
            '<li>İfadeler yazıldıkları sırayla, tek tek yerine getirilir. HTML\'de JavaScript programları web tarayıcısı tarafından yürütülür.</li>' +
            '<li>Bir JavaScript ifadesi şu 5 bileşenden oluşur: <strong>Değerler, Operatörler, İfadeler (Expressions), Anahtar Kelimeler ve Yorumlar</strong>.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'Deyim Örnekleri ve Noktalı Virgül (s. 26–28)',
          page: 's. 26-28',
          lang: 'js',
          code: '// s. 26: Sıralı deyimler\nlet x, y, z;   // Statement 1\nx = 5;         // Statement 2\ny = 6;         // Statement 3\nz = x + y;     // Statement 4\n\n// s. 28: Noktalı virgülle ayrılmışsa tek satırda birden fazla deyim yazılabilir\nlet a, b, c;\na = 5; b = 6; c = a + b;\ndocument.getElementById("demo1").innerHTML = c;',
          outputText: 'z = 11 | #demo1 içine yazılan c değeri = 11.',
          note: 'Cümleleri noktalı virgülle bitirmek zorunlu değildir, ancak şiddetle tavsiye edilir (s. 28).'
        },
        {
          type: 'text',
          title: 'Boşluklar, Satır Uzunluğu ve Kod Blokları',
          page: 's. 29-30',
          html: '<ul>' +
            '<li><strong>Boşluk (s. 29):</strong> JavaScript birden fazla boşluğu yok sayar. <code>let person = "Hege";</code> ile <code>let person="Hege";</code> eşdeğerdir. Operatörlerin (<code>= + - * /</code>) etrafına boşluk koymak iyi bir uygulamadır.</li>' +
            '<li><strong>Satır Uzunluğu ve Satır Sonları (s. 29):</strong> Okunabilirlik için genellikle <strong>80 karakterden uzun</strong> satırlardan kaçınılır. Bir ifade tek satıra sığmıyorsa bölmek için en iyi yer <strong>operatörden sonrasıdır</strong> (örn. <code>=</code> sonrası).</li>' +
            '<li><strong>Kod Blokları (s. 30):</strong> İfadeler süslü parantezler <code>{ ... }</code> içinde gruplandırılır. Amaç, birlikte yürütülecek ifadeleri tanımlamaktır (örn. fonksiyon gövdeleri).</li>' +
            '</ul>'
        },
        {
          type: 'table',
          title: 'JavaScript Anahtar Kelimeleri (s. 30 Tablosu)',
          page: 's. 30',
          headers: ['Anahtar Kelime', 'Tanım'],
          rows: [
            ['var', 'Bir değişken tanımlar.'],
            ['let', 'Blok değişkeni tanımlar.'],
            ['const', 'Blok sabiti tanımlar.'],
            ['if', 'Bir koşul sağlandığında yürütülecek ifade bloğunu işaretler.'],
            ['switch', 'Farklı durumlarda yürütülecek bir dizi ifadeyi işaretler.'],
            ['for', 'Bir döngü içinde yürütülecek ifade bloğunu işaretler.'],
            ['function', 'Bir fonksiyon tanımlar.'],
            ['return', 'Bir fonksiyondan çıkar.'],
            ['try', 'Bir dizi ifadeye hata işleme özelliği ekler.']
          ]
        },
        {
          type: 'text',
          title: 'JavaScript Yorumları (// ve /* */)',
          page: 's. 31-32',
          html: '<p>Yorumlar kodu açıklamak, daha okunabilir hale getirmek ve <strong>alternatif kodları test ederken çalıştırmayı engellemek</strong> için kullanılır.</p>' +
            '<ul>' +
            '<li><strong>Tek satırlık yorum (<code>//</code>):</strong> <code>//</code> ile satır sonu arasındaki metin yürütülmez. En yaygın yorum türüdür.</li>' +
            '<li><strong>Çok satırlı / blok yorum (<code>/* ... */</code>):</strong> <code>/*</code> ile <code>*/</code> arasındaki her şey yok sayılır. Genellikle resmi dokümantasyonda kullanılır.</li>' +
            '</ul>'
        },
        {
          type: 'code',
          title: 'Yorum Örnekleri ve Çalıştırmayı Engelleme (s. 31–32)',
          page: 's. 31-32',
          lang: 'js',
          code: '// Tek satırlık yorum (satır üstünde)\ndocument.getElementById("myH").innerHTML = "My First Page";\n\nlet x = 5;      // Satır sonu yorumu\nlet y = x + 2;  // y değerini x + 2 yapar\n\n/*\n  Çok satırlı yorum bloğu\n  Birden fazla satırı açıklamak veya\n  çalıştırılmasını engellemek için kullanılır.\n*/\n\n// Satırın çalışmasını engelleme (test için):\n//document.getElementById("myH").innerHTML = "My First Page";',
          outputText: '#myH → "My First Page", x = 5, y = 7. Başında // olan son satır yorum sayıldığı için çalıştırılmaz.'
        },
        {
          type: 'examNote',
          title: 'Sınav Notu / Dikkat',
          page: 's. 29-30',
          level: 'tip',
          items: [
            'JavaScript anahtar kelimeleri <strong>ayrılmış kelimelerdir</strong>; değişken adı olarak kullanılamazlar (s. 30).',
            'Uzun bir JavaScript ifadesi satır sonundan bölünecekse <strong>operatörden (ör. <code>=</code>) sonra</strong> bölünmelidir (s. 29).'
          ]
        }
      ]
    }
  ];

  window.registerTopics('js', topics);
})();
