/* Pekiştirme Testi (Quiz) ve Bilgi Kartları (Flashcards)
   CSS: s. 1–131 (28 quiz + 28 flashcard)
   JS:  SADECE s. 1–45 (22 quiz + 22 flashcard) */
(function () {
  'use strict';

  var cssQuiz = [
    {
      id: 'cq-1', pageBadge: 'CSS • s. 2', page: 2,
      question: 'Slaytlara göre aşağıdakilerden hangilerinin birleşmesi sonucu DHTML oluşur?',
      options: ['HTML + PHP + SQL', 'HTML + CSS + JavaScript', 'CSS + XML + Python', 'HTML + CSS + SQL'],
      correctIndex: 1,
      explanation: 's. 2: HTML + CSS + JavaScript dillerinin birleşmesi sonucu DHTML (Dinamik HTML) oluşur.'
    },
    {
      id: 'cq-2', pageBadge: 'CSS • s. 4', page: 4,
      question: 'Bir CSS kuralında birden fazla "özellik: değer" çiftini ayırmak için hangi sembol kullanılır?',
      options: ['İki nokta (:)', 'Virgül (,)', 'Noktalı virgül (;)', 'Nokta (.)'],
      correctIndex: 2,
      explanation: 's. 4: Özellik ile değer arası ":", birden fazla tanımlama arası ";" ile ayrılır.'
    },
    {
      id: 'cq-3', pageBadge: 'CSS • s. 5-6', page: 5,
      question: 'P.soru { color: Red; } biçiminde tanımlanan seçici hangi etiketlerde çalışır?',
      options: ['Sayfadaki tüm etiketlerde', 'Sadece <P class="soru"> etiketlerinde', 'Sadece <P id="soru"> etiketlerinde', 'class="soru" verilen tüm H2 ve A etiketlerinde'],
      correctIndex: 1,
      explanation: 's. 5-6: P.soru bağımlı bir sınıftır ve yalnızca <P> etiketi içinde class="soru" ile kullanılabilir.'
    },
    {
      id: 'cq-4', pageBadge: 'CSS • s. 7', page: 7,
      question: 'HTML\'deki id="mavi" öğesini hedefleyen doğru CSS seçicisi hangisidir?',
      options: ['.mavi', '#mavi', '*mavi', 'id.mavi'],
      correctIndex: 1,
      explanation: 's. 7 ve s. 14: ID seçicileri diyez (#) işaretiyle başlar.'
    },
    {
      id: 'cq-5', pageBadge: 'CSS • s. 8', page: 8,
      question: 'H1 EM { color: blue; } kuralı neyi mavi yapar?',
      options: ['Tüm H1 ve tüm EM etiketlerini', 'Yalnızca H1 dışındaki EM etiketlerini', 'Yalnızca H1 içindeki EM etiketlerini', 'Tüm sayfayı'],
      correctIndex: 2,
      explanation: 's. 8: Boşlukla ayrılan H1 EM seçicisi yalnızca <H1> içindeki <EM> öğelerini seçer.'
    },
    {
      id: 'cq-6', pageBadge: 'CSS • s. 9', page: 9,
      question: 'Sayfadaki tüm HTML öğelerini seçen evrensel seçici hangisidir?',
      options: ['#', '.', '*', 'all'],
      correctIndex: 2,
      explanation: 's. 9 ve s. 14: * evrensel seçicisi sayfadaki tüm öğeleri seçer.'
    },
    {
      id: 'cq-7', pageBadge: 'CSS • s. 16', page: 16,
      question: 'Aşağıdaki CSS yerleştirme yöntemlerinden hangisinde seçici adı kullanılmaz?',
      options: ['Yerel (Inline) CSS', 'Genel (Internal) CSS', 'Harici (External) CSS', '@import yöntemi'],
      correctIndex: 0,
      explanation: 's. 16: Inline CSS doğrudan HTML etiketinin style="" özniteliğine yazılır ve seçici adı kullanılmaz.'
    },
    {
      id: 'cq-8', pageBadge: 'CSS • s. 18', page: 18,
      question: '@import operatörü ile ilgili hangi ifade doğrudur?',
      options: ['Bir HTML etiketidir ve <body> içine yazılır', 'Bir HTML etiketi değildir; sadece <STYLE></STYLE> bloğu içinde kullanılır', 'Inline style="" içinde kullanılır', 'Yalnızca <link> etiketinin href özelliğinde yazılır'],
      correctIndex: 1,
      explanation: 's. 18: @import bir HTML etiketi değildir ve yalnızca <STYLE></STYLE> bloğu içinde kullanılabilir.'
    },
    {
      id: 'cq-9', pageBadge: 'CSS • s. 20', page: 20,
      question: 'Bir HTML öğesinde hem harici CSS, hem dahili CSS hem de satır içi (inline) CSS tanımlanmışsa hangisi uygulanır?',
      options: ['Tarayıcı varsayılanı', 'İlk okunan harici CSS', 'Satır içi (Inline) CSS', 'Alfabetik ilk özellik'],
      correctIndex: 2,
      explanation: 's. 20 öncelik sırası: 1. Inline stil, 2. Harici/Dahili (son okunan), 3. Tarayıcı varsayılanı.'
    },
    {
      id: 'cq-10', pageBadge: 'CSS • s. 27', page: 27,
      question: 'Metni sağdan sola çevirmek için direction: rtl; ile birlikte hangi özellik kullanılır?',
      options: ['text-align-last: rtl', 'unicode-bidi: bidi-override', 'vertical-align: sub', 'white-space: nowrap'],
      correctIndex: 1,
      explanation: 's. 27: direction: rtl; unicode-bidi: bidi-override; birlikte kullanılarak karakter yönü ters çevrilir.'
    },
    {
      id: 'cq-11', pageBadge: 'CSS • s. 31-32', page: 31,
      question: 'Metnin üzerini yatay çizgiyle çizmek için hangi değer kullanılır?',
      options: ['overline', 'underline', 'line-through', 'strike-line'],
      correctIndex: 2,
      explanation: 's. 31: overline = üstü çizgili, line-through = üzeri çizgili, underline = altı çizgili.'
    },
    {
      id: 'cq-12', pageBadge: 'CSS • s. 39', page: 39,
      question: 'Paragrafın ilk satırının girintisini (satırbaşını) ayarlayan özellik hangisidir?',
      options: ['letter-spacing', 'word-spacing', 'line-height', 'text-indent'],
      correctIndex: 3,
      explanation: 's. 39: text-indent satırbaşı boşluğunu ayarlar ve negatif değer de alabilir.'
    },
    {
      id: 'cq-13', pageBadge: 'CSS • s. 43', page: 43,
      question: 'Sözcüklerin yalnızca ilk harflerini büyük yapan text-transform değeri hangisidir?',
      options: ['uppercase', 'lowercase', 'capitalize', 'small-caps'],
      correctIndex: 2,
      explanation: 's. 43: capitalize her sözcüğün ilk harfini büyük yapar (small-caps ise font-variant değeridir).'
    },
    {
      id: 'cq-14', pageBadge: 'CSS • s. 50', page: 50,
      question: 'font-weight özelliğinde normal ve bold değerlerine karşılık gelen sayılar hangileridir?',
      options: ['100 ve 500', '300 ve 600', '400 ve 700', '500 ve 900'],
      correctIndex: 2,
      explanation: 's. 50: font-weight: 400 = normal, font-weight: 700 = bold.'
    },
    {
      id: 'cq-15', pageBadge: 'CSS • s. 51', page: 51,
      question: 'font kısaltma özelliğinde doğru yazım sırası hangisidir?',
      options: ['family, size, weight, style, variant', 'style, variant, weight, size/line-height, family', 'weight, style, family, size, line-height', 'size, family, weight, variant, style'],
      correctIndex: 1,
      explanation: 's. 51: font: (font-style) (font-variant) (font-weight) (font-size)/(line-height) (font-family);'
    },
    {
      id: 'cq-16', pageBadge: 'CSS • s. 54-55', page: 55,
      question: 'Bir kutunun arka planı şeffaf olsun ama içindeki metin net (opak) kalsın istiyorsanız hangisini kullanmalısınız?',
      options: ['opacity: 0.3;', 'rgba(0, 128, 0, 0.3)', 'background-attachment: fixed;', 'visibility: hidden;'],
      correctIndex: 1,
      explanation: 's. 54-55: opacity tüm öğeyi ve metni saydamlaştırır; rgba() sadece arka plan rengini saydamlaştırır.'
    },
    {
      id: 'cq-17', pageBadge: 'CSS • s. 57-63', page: 63,
      question: 'Arka plan resminin yalnızca dikey eksende tekrarlanmasını sağlayan değer hangisidir?',
      options: ['repeat', 'repeat-x', 'repeat-y', 'no-repeat'],
      correctIndex: 2,
      explanation: 's. 57 ve s. 63: repeat-y yalnızca düşey/dikey eksende tekrarlar.'
    },
    {
      id: 'cq-18', pageBadge: 'CSS • s. 61-63', page: 61,
      question: 'Sayfa kaydırıldığında arka plan resminin sabit kalmasını sağlayan bildirim hangisidir?',
      options: ['background-attachment: fixed;', 'background-attachment: scroll;', 'background-repeat: no-repeat;', 'background-position: fixed;'],
      correctIndex: 0,
      explanation: 's. 61-63: background-attachment: fixed arka plan resmini sabit tutar.'
    },
    {
      id: 'cq-19', pageBadge: 'CSS • s. 74', page: 74,
      question: 'Bir <h1> öğesinde sol: 10px, sağ: 15px, üst: 20px, alt: 25px margin için doğru kısaltma hangisidir?',
      options: ['margin: 10px 15px 20px 25px;', 'margin: 20px 15px 25px 10px;', 'margin: 20px 10px 25px 15px;', 'margin: 15px 20px 10px 25px;'],
      correctIndex: 1,
      explanation: 's. 74: Saat yönü sırası ÜST (20px) → SAĞ (15px) → ALT (25px) → SOL (10px).'
    },
    {
      id: 'cq-20', pageBadge: 'CSS • s. 76-77', page: 77,
      question: 'width: 300px; padding: 25px; olan bir kutunun toplam genişliğinin 300px kalmasını sağlayan özellik hangisidir?',
      options: ['margin: auto;', 'overflow: hidden;', 'box-sizing: border-box;', 'position: relative;'],
      correctIndex: 2,
      explanation: 's. 77: box-sizing: border-box dolgu miktarı ne olursa olsun toplam genişliği tanımlanan değerde tutar.'
    },
    {
      id: 'cq-21', pageBadge: 'CSS • s. 80', page: 80,
      question: 'list-style-position: inside kullanıldığında ne olur?',
      options: ['Liste işareti gizlenir', 'Sol mesafe artarak madde işareti içerik kutusunun içine alınır', 'Liste yatay hale gelir', 'Rakamlar roma rakamına döner'],
      correctIndex: 1,
      explanation: 's. 80: inside değeri işareti içerik bloğunun içine alır; outside dışarıda bırakır.'
    },
    {
      id: 'cq-22', pageBadge: 'CSS • s. 88', page: 88,
      question: 'h1 { top: 100px } ve p { top: 200px } tanımlıysa position: relative olduğunda paragraf nereden itibaren 200px aşağıda olur?',
      options: ['Ekranın en üstünden', 'Sayfa başından 100px aşağıdan', 'Kendinden önceki başlıktan (yaklaşık sayfa başından 300px aşağıda)', 'Tarayıcı penceresinin altından'],
      correctIndex: 2,
      explanation: 's. 88: absolute sayfaya göre 200px aşağıda olur; relative kendinden önceki nesneye göre (başlıktan +200px ≈ 300px).'
    },
    {
      id: 'cq-23', pageBadge: 'CSS • s. 94, 97', page: 97,
      question: 'visibility: hidden ile display: none arasındaki temel fark nedir?',
      options: ['visibility: hidden elemanı sayfadan tamamen siler', 'display: none elemanın yerini boş bırakır', 'visibility: hidden elemanın yerini korur; display: none yer kaplamaz', 'İkisi de tamamen aynı davranır'],
      correctIndex: 2,
      explanation: 's. 94 ve s. 97: visibility: hidden görünmez yapar ama yerini korur; display: none hiç yer kaplamaz.'
    },
    {
      id: 'cq-24', pageBadge: 'CSS • s. 102', page: 102,
      question: '<div><section><p>Metin</p></section></div> yapısında div > p seçicisi <p> öğesini seçer mi?',
      options: ['Evet, tüm iç <p> öğelerini seçer', 'Hayır, <p> doğrudan çocuk değil torun olduğu için seçmez', 'Evet, ama sadece ilk satırını seçer', 'Sadece <section> gizliyse seçer'],
      correctIndex: 1,
      explanation: 's. 102: > çocuk kombinatörü sadece doğrudan çocukları seçer; <section> içindeki <p> için div p gerekir.'
    },
    {
      id: 'cq-25', pageBadge: 'CSS • s. 103-104', page: 104,
      question: 'Bir <div> öğesinden sonra gelen ve aynı üst öğeye sahip TÜM kardeş <p> öğelerini seçen kombinatör hangisidir?',
      options: ['div p', 'div > p', 'div + p', 'div ~ p'],
      correctIndex: 3,
      explanation: 's. 104: ~ sonraki tüm kardeşleri seçer (+ yalnızca hemen sonraki tek kardeşi seçer).'
    },
    {
      id: 'cq-26', pageBadge: 'CSS • s. 113-114', page: 114,
      question: 'p:first-child i { color: blue; } kuralı hangi <i> etiketlerini mavi yapar?',
      options: ['Tüm <p> öğelerindeki yalnızca ilk <i> öğesini', 'Üst öğesinin ilk çocuğu olan <p> öğelerindeki TÜM <i> öğelerini', 'Sayfadaki en son <i> öğesini', 'Sadece <i> dışındaki <p> öğelerini'],
      correctIndex: 1,
      explanation: 's. 114: p:first-child i ilk çocuk olan <p> içindeki tüm <i> etiketlerini; p i:first-child ise tüm <p> içindeki ilk <i> etiketini seçer.'
    },
    {
      id: 'cq-27', pageBadge: 'CSS • s. 118', page: 118,
      question: 'Odaktaki bir <input> öğesinin arka plan rengini kırmızı yapmak için hangi seçici kullanılır?',
      options: ['input:hover', 'input:active', 'input:focus', 'input::focus'],
      correctIndex: 2,
      explanation: 's. 118: Odaklanmış form elemanı tek iki noktalı :focus sözde sınıfıyla seçilir.'
    },
    {
      id: 'cq-28', pageBadge: 'CSS • s. 125-128, 131', page: 131,
      question: '::before ve ::after sözde öğeleriyle bir öğeden önce/sonra içerik veya resim eklemek için hangi CSS özelliği zorunludur?',
      options: ['value', 'src', 'content', 'insert'],
      correctIndex: 2,
      explanation: 's. 125-126 ve s. 131: ::before ve ::after içine content özelliği yazılmalıdır (örn. content: url(\'smiley.gif\');).'
    }
  ];

  var cssCards = [
    { id: 'cc-1', pageBadge: 'CSS • s. 2', page: 2, front: 'DHTML hangi üç dilin birleşimidir?', back: 'HTML + CSS + JavaScript.' },
    { id: 'cc-2', pageBadge: 'CSS • s. 4', page: 4, front: 'CSS söz dizimi (syntax) şablonu nedir?', back: 'Seçici { özellik1: değer1; özellik2: değer2; }' },
    { id: 'cc-3', pageBadge: 'CSS • s. 5-6', page: 5, front: 'Bağımlı sınıf (P.soru) ile bağımsız sınıf (.baslik) farkı?', back: 'P.soru yalnızca <P> etiketinde çalışır; .baslik tüm HTML etiketlerinde kullanılabilir.' },
    { id: 'cc-4', pageBadge: 'CSS • s. 7', page: 7, front: 'ID seçicisi hangi işaretle başlar?', back: 'Diyez (#) — örn. #mavi { background: blue; color: white; }.' },
    { id: 'cc-5', pageBadge: 'CSS • s. 8', page: 8, front: 'H1, H2, H3 ile H1 EM arasındaki fark?', back: 'Virgül (,) gruplama yapar (hepsini seçer); boşluk (H1 EM) sadece H1 içindeki EM\'i seçer.' },
    { id: 'cc-6', pageBadge: 'CSS • s. 9', page: 9, front: 'Evrensel seçici (*) ne yapar?', back: 'Sayfadaki tüm HTML öğelerini seçer.' },
    { id: 'cc-7', pageBadge: 'CSS • s. 16-18', page: 16, front: 'HTML içine CSS eklemenin 3 yolu nedir?', back: '1. Inline (style="..."), 2. Internal (<style> <head> içinde), 3. External (<link> veya @import).' },
    { id: 'cc-8', pageBadge: 'CSS • s. 18', page: 18, front: '@import nerede kullanılır?', back: 'HTML etiketi değildir; yalnızca <STYLE></STYLE> bloğu içinde kullanılır.' },
    { id: 'cc-9', pageBadge: 'CSS • s. 20', page: 20, front: 'CSS öncelik (cascading) sırası (en yüksekten en düşüğe)?', back: '1. Satır içi (Inline), 2. Harici ve Dahili (son okunan baskın), 3. Tarayıcı varsayılanı.' },
    { id: 'cc-10', pageBadge: 'CSS • s. 25-26', page: 26, front: 'text-align-last ne işe yarar?', back: 'Bir metin bloğunun yalnızca son satırının yatay hizalamasını belirler.' },
    { id: 'cc-11', pageBadge: 'CSS • s. 27', page: 27, front: 'Metin yönünü sağdan sola ters çevirmek için hangi iki özellik birlikte kullanılır?', back: 'direction: rtl; ve unicode-bidi: bidi-override;' },
    { id: 'cc-12', pageBadge: 'CSS • s. 31-34', page: 31, front: 'text-decoration kısaltma örneği ve çizgi türleri?', back: 'Türler: overline, line-through, underline, none. Stiller: solid, double, dotted, dashed, wavy. Örn: underline red double 5px;' },
    { id: 'cc-13', pageBadge: 'CSS • s. 36', page: 36, front: 'color özelliği hangi 4 formatta değer alabilir?', back: 'Renk adı (crimson), hex (#8b008b), ondalık rgb(139,0,139), yüzdeli rgb(54%,0%,54%).' },
    { id: 'cc-14', pageBadge: 'CSS • s. 37-40', page: 38, front: 'line-height, letter-spacing, word-spacing, text-indent farkları?', back: 'Satır aralığı | Harf aralığı | Kelime aralığı | İlk satır girintisi.' },
    { id: 'cc-15', pageBadge: 'CSS • s. 40', page: 40, front: 'white-space: nowrap ne yapar?', back: 'Metnin alt satıra kaymasını engeller, tek satırda tutar.' },
    { id: 'cc-16', pageBadge: 'CSS • s. 43-44', page: 44, front: 'text-shadow: 2px 2px 5px red; değerleri sırayla nedir?', back: 'Yatay gölge (2px), dikey gölge (2px), bulanıklık/blur (5px), renk (red).' },
    { id: 'cc-17', pageBadge: 'CSS • s. 46', page: 46, front: 'font-family içinde neden birden fazla font yazılır?', back: 'İlk font sistemde bulunamazsa sırasıyla yedek (fallback) yazı tipleri kullanılsın diye.' },
    { id: 'cc-18', pageBadge: 'CSS • s. 50-51', page: 51, front: 'font kısaltma sırası nedir?', back: 'font: style variant weight size/line-height family; (400=normal, 700=bold).' },
    { id: 'cc-19', pageBadge: 'CSS • s. 54-55', page: 55, front: 'opacity vs rgba() farkı?', back: 'opacity tüm öğeyi ve içindeki metni saydamlaştırır; rgba() sadece rengi saydamlaştırır.' },
    { id: 'cc-20', pageBadge: 'CSS • s. 64', page: 64, front: 'background kısaltma sırası nedir?', back: 'color, image, repeat, attachment, position.' },
    { id: 'cc-21', pageBadge: 'CSS • s. 65-71', page: 67, front: 'border-color ve margin 1–4 değer kuralı?', back: '1: hepsi | 2: üst-alt, sağ-sol | 3: üst, sağ-sol, alt | 4: üst, sağ, alt, sol (saat yönü).' },
    { id: 'cc-22', pageBadge: 'CSS • s. 76-77', page: 76, front: 'CSS Kutu Modelinin içten dışa 4 katmanı?', back: 'Content (içerik) → Padding (şeffaf iç boşluk) → Border (kenarlık) → Margin (şeffaf dış boşluk).' },
    { id: 'cc-23', pageBadge: 'CSS • s. 78-80', page: 78, front: 'list-style özellikleri hangi etiketlere atanır?', back: 'Sadece ol, ul ve li etiketlerine.' },
    { id: 'cc-24', pageBadge: 'CSS • s. 88-90', page: 88, front: 'position: static, relative, absolute, fixed, sticky özeti?', back: 'relative: önceki nesneye/normal yerine göre | absolute: sayfaya veya relative üst öğeye göre | fixed: ekrana (viewport) göre sabit | sticky: kaydırma pozisyonuna göre yapışan.' },
    { id: 'cc-25', pageBadge: 'CSS • s. 96', page: 96, front: 'overflow özelliğinin 4 değeri nedir?', back: 'visible, scroll, auto, hidden.' },
    { id: 'cc-26', pageBadge: 'CSS • s. 100-104', page: 100, front: '4 CSS kombinatörü ve anlamları?', back: 'Boşluk: tüm alt soy | >: doğrudan çocuk | +: hemen sonraki kardeş | ~: sonraki tüm kardeşler.' },
    { id: 'cc-27', pageBadge: 'CSS • s. 110-114', page: 111, front: 'Çapa sözde sınıfları ve tek/çift iki nokta farkı?', back: ':link, :visited, :hover, :active. Sözde sınıflar tek (:) ile durum seçer; sözde öğeler çift (::) ile bölüm seçer.' },
    { id: 'cc-28', pageBadge: 'CSS • s. 121-128', page: 127, front: 'Slaytlarda geçen 6 sözde öğe hangileridir?', back: '::first-line, ::first-letter, ::before, ::after, ::marker, ::selection.' }
  ];

  var jsQuiz = [
    {
      id: 'jq-1', pageBadge: 'JS • s. 3', page: 3,
      question: 'id="demo" olan bir HTML öğesinin içeriğini değiştiren doğru kod hangisidir?',
      options: ['document.getElementById("demo").innerHTML = "Merhaba";', 'document.getElement("demo").value = "Merhaba";', 'window.getById("demo").text = "Merhaba";', 'document.getElementByID("demo").innerHTML = "Merhaba";'],
      correctIndex: 0,
      explanation: 's. 3: JavaScript büyük/küçük harf duyarlıdır; doğru yazım document.getElementById() ve innerHTML şeklindedir.'
    },
    {
      id: 'jq-2', pageBadge: 'JS • s. 4', page: 4,
      question: 's. 4\'teki ampul örneğinde <img> etiketinin hangi özniteliği değiştirilir?',
      options: ['href', 'alt', 'src', 'class'],
      correctIndex: 2,
      explanation: 's. 4: document.getElementById(\'myImage\').src=\'pic_bulbon.gif\' ile src özniteliği değiştirilir.'
    },
    {
      id: 'jq-3', pageBadge: 'JS • s. 5', page: 5,
      question: 'JavaScript ile bir HTML öğesinin yazı boyutunu 35px yapmak için hangi yazım doğrudur?',
      options: ['.style.font-size = "35px"', '.style.fontSize = "35px"', '.css.fontSize = 35', '.font.size = "35px"'],
      correctIndex: 1,
      explanation: 's. 5: document.getElementById(\'demo\').style.fontSize=\'35px\''
    },
    {
      id: 'jq-4', pageBadge: 'JS • s. 6', page: 6,
      question: 'Bir HTML öğesini gizlemek için JavaScript\'te hangi ifade kullanılır?',
      options: ['.style.display = "none";', '.style.hide = true;', '.innerHTML = false;', '.style.remove = "all";'],
      correctIndex: 0,
      explanation: 's. 6: Gizlemek için style.display = "none", tekrar göstermek için style.display = "block" kullanılır.'
    },
    {
      id: 'jq-5', pageBadge: 'JS • s. 9', page: 9,
      question: 'JavaScript <script> etiketleri bir HTML belgesinin hangi bölümüne yerleştirilebilir?',
      options: ['Sadece <head> içine', 'Sadece <body> içine', '<head> veya <body> bölümüne ya da her ikisine birden', 'Sadece <footer> içine'],
      correctIndex: 2,
      explanation: 's. 9: Script\'ler <head>, <body> veya her ikisine birden istediğiniz kadar yerleştirilebilir.'
    },
    {
      id: 'jq-6', pageBadge: 'JS • s. 11-12', page: 11,
      question: 'Harici bir JavaScript dosyasını HTML sayfasına bağlamanın doğru yolu hangisidir?',
      options: ['<script href="myScript.js">', '<script src="myScript.js"></script>', '<link rel="js" href="myScript.js">', '<js src="myScript.js"></js>'],
      correctIndex: 1,
      explanation: 's. 11: Harici .js dosyası <script> etiketinin src özniteliğiyle eklenir.'
    },
    {
      id: 'jq-7', pageBadge: 'JS • s. 12', page: 12,
      question: 'Aşağıdakilerden hangisi harici JavaScript kullanmanın avantajlarından biri DEĞİLDİR?',
      options: ['HTML ve kodu birbirinden ayırır', 'HTML ve JS okumayı ve bakımını kolaylaştırır', 'Önbelleğe alınmış dosyalar sayfa yükleme hızını artırabilir', 'Sunucusuz veritabanı oluşturmayı sağlar'],
      correctIndex: 3,
      explanation: 's. 12\'de belirtilen 3 avantaj: ayırma, okuma/bakım kolaylığı ve önbellek ile hız artışıdır.'
    },
    {
      id: 'jq-8', pageBadge: 'JS • s. 14-15', page: 14,
      question: 'Bir öğenin içine "<h2>Hello World</h2>" yazıldığında HTML etiketinin başlık olarak işlenmesini sağlayan özellik hangisidir?',
      options: ['innerText', 'innerHTML', 'console.log', 'window.print'],
      correctIndex: 1,
      explanation: 's. 14-15: innerHTML HTML etiketlerini yorumlar; innerText yalnızca düz metin olarak yazar.'
    },
    {
      id: 'jq-9', pageBadge: 'JS • s. 16', page: 16,
      question: 'HTML belgesi yüklendikten sonra document.write() çağrılırsa ne olur?',
      options: ['Sayfanın altına eklenir', 'Hiçbir şey olmaz', 'Mevcut tüm HTML\'i siler', 'Otomatik konsola yazdırır'],
      correctIndex: 2,
      explanation: 's. 16: HTML belgesi yüklendikten sonra document.write() kullanmak mevcut tüm HTML\'i siler!'
    },
    {
      id: 'jq-10', pageBadge: 'JS • s. 18', page: 18,
      question: 'JavaScript\'te hata ayıklama amacıyla tarayıcı konsoluna veri yazdırmak ve sayfayı yazdırmak için hangi yöntemler kullanılır?',
      options: ['console.log() ve window.print()', 'window.debug() ve document.print()', 'alert() ve document.write()', 'print() ve log()'],
      correctIndex: 0,
      explanation: 's. 18: console.log() konsola yazar; window.print() geçerli pencereyi yazdıran tek istisnadır.'
    },
    {
      id: 'jq-11', pageBadge: 'JS • s. 20', page: 20,
      question: 'JavaScript sözdiziminde sabit değerlere (ör. 10.50, "John Doe") ne ad verilir?',
      options: ['Fonksiyonlar', 'Literaller', 'Anahtar kelimeler', 'Bloklar'],
      correctIndex: 1,
      explanation: 's. 20: JavaScript iki tür değer tanımlar: Literaller (fixed values) ve Değişkenler (variable values).'
    },
    {
      id: 'jq-12', pageBadge: 'JS • s. 21', page: 21,
      question: 'JavaScript\'te LET x = 5; yazımı neden çalışmaz?',
      options: ['Sayılar tırnak içine alınmalıdır', 'Anahtar kelimeler büyük/küçük harf duyarlıdır; LET, let olarak yorumlanmaz', 'Noktalı virgül yasaktır', 'Tek harfli değişken kullanılamaz'],
      correctIndex: 1,
      explanation: 's. 21: JavaScript anahtar kelimeleri büyük/küçük harf duyarlıdır.'
    },
    {
      id: 'jq-13', pageBadge: 'JS • s. 22, 34', page: 22,
      question: 'Aşağıdaki değişken adlarından hangisi GEÇERSİZDİR?',
      options: ['_lastName', '$price', 'first-name', 'car2'],
      correctIndex: 2,
      explanation: 's. 22, 25 ve 34: Tire (-) çıkarma operatörü için ayrılmıştır, değişken adında kullanılamaz.'
    },
    {
      id: 'jq-14', pageBadge: 'JS • s. 25', page: 25,
      question: 'JavaScript programcıları çok kelimeli değişken adlarında genellikle hangi biçimi tercih eder?',
      options: ['Hyphens (first-name)', 'Lower Camel Case (firstName)', 'Upper Camel Case (FirstName)', 'Tamamı büyük harf (FIRSTNAME)'],
      correctIndex: 1,
      explanation: 's. 25: "JavaScript programmers tend to use lower camel case."'
    },
    {
      id: 'jq-15', pageBadge: 'JS • s. 29', page: 29,
      question: 'Uzun bir JavaScript ifadesi tek satıra sığmıyorsa bölmek için en iyi yer neresidir?',
      options: ['Tırnak işaretinin ortası', 'Değişken adının ortası', 'Operatörden sonrası (ör. = sonrası)', 'Noktalı virgülden öncesi'],
      correctIndex: 2,
      explanation: 's. 29: Satır sonundan bölmek için en iyi yer bir operatörden sonrasıdır.'
    },
    {
      id: 'jq-16', pageBadge: 'JS • s. 31-32', page: 32,
      question: 'JavaScript\'te çok satırlı yorum bloğu nasıl başlatılır ve bitirilir?',
      options: ['<!-- ve -->', '// ve //', '/* ve */', '# ve #'],
      correctIndex: 2,
      explanation: 's. 32: Çok satırlı yorumlar /* ile başlar ve */ ile biter.'
    },
    {
      id: 'jq-17', pageBadge: 'JS • s. 35', page: 35,
      question: 'let carName; ifadesi çalıştırıldığında carName değişkeninin değeri nedir?',
      options: ['null', '0', '""', 'undefined'],
      correctIndex: 3,
      explanation: 's. 35: Tanımlamadan sonra değer atanmayan değişken teknik olarak boştur (undefined).'
    },
    {
      id: 'jq-18', pageBadge: 'JS • s. 38', page: 38,
      question: 'let a = "5" + 2 + 3; ve let b = 2 + 3 + "5"; ifadelerinin sonuçları sırasıyla nedir?',
      options: ['10 ve 10', '"523" ve "55"', '"55" ve "523"', '"523" ve 10'],
      correctIndex: 1,
      explanation: 's. 38: Soldan sağa değerlendirilir! İlkinde baştan string olduğu için "523", ikincisinde önce 2+3=5 sonra "5" ile birleşerek "55" olur.'
    },
    {
      id: 'jq-19', pageBadge: 'JS • s. 40', page: 40,
      question: 'var x = 10; { var x = 2; } ve let y = 10; { let y = 2; } blokları bittikten sonra x ve y kaçtır?',
      options: ['x = 10, y = 10', 'x = 2, y = 2', 'x = 2, y = 10', 'x = 10, y = 2'],
      correctIndex: 2,
      explanation: 's. 40: var blok kapsamına sahip olmadığı için dıştaki x\'i 2 yapar; let blok kapsamlı olduğundan dıştaki y 10 kalır.'
    },
    {
      id: 'jq-20', pageBadge: 'JS • s. 41', page: 41,
      question: 'Aşağıdaki const kullanımlarından hangisi DOĞRUDUR?',
      options: ['const PI; PI = 3.14;', 'const PI = 3.14; PI = 3.1415;', 'const PI = 3.14;', 'const PI = 3.14; const PI = 3;'],
      correctIndex: 2,
      explanation: 's. 41: const değişkenlere tanımlandıkları anda değer atanmalıdır ve yeniden tanımlanamaz / yeniden atanamaz.'
    },
    {
      id: 'jq-21', pageBadge: 'JS • s. 43-44', page: 43,
      question: 'const cars = ["Saab", "Volvo", "BMW"]; sonrasında hangi işlem HATA verir?',
      options: ['cars[0] = "Toyota";', 'cars.push("Audi");', 'cars = ["Toyota", "Volvo", "Audi"];', 'Hiçbiri hata vermez'],
      correctIndex: 2,
      explanation: 's. 43: const sabit referans tanımlar; eleman değiştirilebilir/eklenebilir ama dizi yeniden atanamaz!'
    },
    {
      id: 'jq-22', pageBadge: 'JS • s. 45', page: 45,
      question: 's. 45\'e göre JavaScript\'in kaç temel veri türü vardır ve "A unique and primitive identifier" hangisidir?',
      options: ['6 veri türü — Object', '8 veri türü — Symbol', '7 veri türü — Bigint', '8 veri türü — Undefined'],
      correctIndex: 1,
      explanation: 's. 45: JavaScript\'in 8 veri türü vardır (String, Number, Bigint, Boolean, Object, Undefined, Null, Symbol); Symbol benzersiz ve ilkel tanımlayıcıdır.'
    }
  ];

  var jsCards = [
    { id: 'jc-1', pageBadge: 'JS • s. 2', page: 2, front: 'JavaScript neler yapabilir?', back: 'Web\'in programlama dilidir; verileri hesaplayabilir, işleyebilir, doğrulayabilir; HTML ve CSS\'i güncelleyip değiştirebilir.' },
    { id: 'jc-2', pageBadge: 'JS • s. 3-6', page: 3, front: 'JS ile içerik, öznitelik, stil ve görünürlük değiştirme?', back: '.innerHTML = ... | .src = ... | .style.fontSize = "35px" | .style.display = "none" / "block".' },
    { id: 'jc-3', pageBadge: 'JS • s. 7-8', page: 8, front: 'JavaScript fonksiyonu nedir?', back: 'Çağrıldığında (ör. bir butona tıklama olayı gerçekleştiğinde) çalıştırılabilen kod bloğudur.' },
    { id: 'jc-4', pageBadge: 'JS • s. 9-10', page: 9, front: '<script> etiketi nereye yerleştirilir?', back: '<head>, <body> veya her ikisine birden istenildiği kadar yerleştirilebilir.' },
    { id: 'jc-5', pageBadge: 'JS • s. 11-12', page: 12, front: 'Harici JavaScript\'in 3 avantajı?', back: '1. HTML ve kodu ayırır. 2. Okuma ve bakımı kolaylaştırır. 3. Önbellek ile sayfa yükleme hızını artırabilir.' },
    { id: 'jc-6', pageBadge: 'JS • s. 13-15', page: 14, front: 'innerHTML vs innerText farkı?', back: 'innerHTML HTML etiketlerini yorumlayarak yazar; innerText yalnızca düz metin olarak yazar.' },
    { id: 'jc-7', pageBadge: 'JS • s. 16', page: 16, front: 'document.write() neden tehlikelidir?', back: 'HTML belgesi yüklendikten sonra çağrılırsa mevcut tüm HTML\'i siler! Yalnızca test amaçlıdır.' },
    { id: 'jc-8', pageBadge: 'JS • s. 17', page: 17, front: 'window.alert() yerine alert() yazılabilir mi?', back: 'Evet. window global kapsam nesnesidir; belirtilmesi isteğe bağlıdır.' },
    { id: 'jc-9', pageBadge: 'JS • s. 18', page: 18, front: 'console.log() ve window.print() ne işe yarar?', back: 'console.log() hata ayıklama için konsola yazar; window.print() geçerli pencereyi yazdıran tek istisnadır.' },
    { id: 'jc-10', pageBadge: 'JS • s. 20', page: 20, front: 'JavaScript sözdizimi hangi 2 değer türünü tanımlar?', back: 'Literaller (sabit değerler: 10.50, "John Doe") ve Değişkenler (variable values).' },
    { id: 'jc-11', pageBadge: 'JS • s. 21', page: 21, front: 'JS anahtar kelimeleri büyük/küçük harf duyarlı mıdır?', back: 'Evet! LET veya Let, let olarak yorumlanmaz.' },
    { id: 'jc-12', pageBadge: 'JS • s. 22, 34', page: 22, front: 'Tanımlayıcı (değişken adı) kuralları nelerdir?', back: 'Harf, _ veya $ ile başlamalı; rakam içerebilir ama rakamla başlayamaz; ayrılmış kelime olamaz; büyük/küçük harf duyarlıdır.' },
    { id: 'jc-13', pageBadge: 'JS • s. 25', page: 25, front: 'Değişken adında tire (-) neden yasaktır?', back: 'Çıkarma operatörü için ayrılmıştır. JS\'te lower camel case (firstName) tercih edilir.' },
    { id: 'jc-14', pageBadge: 'JS • s. 27-28', page: 28, front: 'Aynı satırda birden fazla JS deyimi nasıl yazılır?', back: 'Noktalı virgülle (;) ayrılarak: a = 5; b = 6; c = a + b;' },
    { id: 'jc-15', pageBadge: 'JS • s. 29', page: 29, front: 'Önerilen maks satır uzunluğu ve satır bölme noktası?', back: '80 karakterden kaçınılır; bölme için en iyi yer bir operatörden (= gibi) sonrasıdır.' },
    { id: 'jc-16', pageBadge: 'JS • s. 31-32', page: 32, front: 'Tek ve çok satırlı JS yorum sözdizimi?', back: 'Tek satır: // yorum | Çok satırlı: /* yorum bloğu */. Testte satır çalıştırmayı engellemek için de kullanılır.' },
    { id: 'jc-17', pageBadge: 'JS • s. 33, 36', page: 33, front: 'Değişken tanımlamanın 4 yolu?', back: 'Modern: let, const. Eski (önerilmez): var, otomatik (anahtar kelimesiz).' },
    { id: 'jc-18', pageBadge: 'JS • s. 38', page: 38, front: '"5" + 2 + 3 ile 2 + 3 + "5" sonuçları?', back: '"523" ve "55" (soldan sağa değerlendirme).' },
    { id: 'jc-19', pageBadge: 'JS • s. 39-40', page: 39, front: 'let ve var arasındaki kapsam/yeniden tanımlama farkı?', back: 'let blok kapsamlıdır ve aynı kapsamda yeniden tanımlanamaz; var genel kapsamlıdır, blok dışına sızar ve yeniden tanımlanabilir.' },
    { id: 'jc-20', pageBadge: 'JS • s. 41-42', page: 42, front: 'const ne zaman kullanılır?', back: 'Değerinin/referansının değişmeyeceği durumlarda: Yeni Dizi, Nesne, Fonksiyon ve Düzenli İfade (RegExp).' },
    { id: 'jc-21', pageBadge: 'JS • s. 43-44', page: 43, front: 'const bir dizi veya nesne içinde değişiklik yapılabilir mi?', back: 'Evet! const sabit referans tanımlar; eleman/özellik değiştirilip eklenebilir ama yeniden atama (=) hata verir.' },
    { id: 'jc-22', pageBadge: 'JS • s. 45', page: 45, front: 'JavaScript\'in 8 veri türü (s. 45)?', back: 'String, Number, Bigint, Boolean, Object, Undefined, Null, Symbol.' }
  ];

  window.registerPractice('css', cssQuiz, cssCards);
  window.registerPractice('js', jsQuiz, jsCards);
})();
