/* Fişlik Writing Task 1 (Academic). Görevler, kurgusal veriler, örnek cevaplar ve açıklamalar Fişlik için
   yazılmış özgün metinlerdir. Lisans: DATA_LICENSE.md (CC BY-SA 4.0)
   chart: line | bar (x, series, unit, yMax) · pie (pies) · table (head, rows) · process (steps, cycle) */
window.FISLIK_TASK1 = {

intro: "Academic Writing Task 1'de bir grafik, tablo, harita ya da süreç şeması verilir ve 20 dakikada en az 150 kelimeyle betimlemen istenir. Görüş bildirmezsin; verideki en önemli özellikleri seçip karşılaştırırsın. Task 1, Writing puanının üçte birini oluşturur (Task 2 iki kat ağırlıklıdır).",

criteria: [
  ["Task Achievement", "Görevi yerine getirme", "En önemli kısım net bir genel özettir (overview): verideki 2 ana eğilimi ya da farkı sayı vermeden söyle. Önemli özellikleri seç, her sayıyı tek tek listeleme; verdiğin sayılar doğru olsun."],
  ["Coherence and Cohesion", "Tutarlılık ve bağlantı", "Bilgiyi mantıklı gruplara ayır (ör. artanlar / azalanlar ya da yıl yıl). Her gövde paragrafı bir grubu anlatsın."],
  ["Lexical Resource", "Kelime bilgisi", "Aynı fiili tekrarlama: rise, climb, increase; fall, decline, drop. Zarfla şiddeti belirt: sharply, steadily, slightly."],
  ["Grammatical Range and Accuracy", "Dilbilgisi", "Geçmiş verilerde geçmiş zaman, süreçlerde edilgen yapı (is collected, are sorted) kullan. Karşılaştırma yapıları: twice as high as, the highest proportion."],
],

structure: [
  ["Giriş (1–2 cümle)", "Görevi kendi kelimelerinle yeniden yaz: ne gösteriliyor, nerede, hangi zaman aralığında. Görev cümlesini kopyalama."],
  ["Genel özet (2 cümle)", "'Overall, ...' ile başla. En belirgin iki özelliği söyle (en büyük, en hızlı değişen, genel eğilim). Burada sayı verme."],
  ["Gövde 1", "Verinin bir grubunu ayrıntılarıyla anlat; karşılaştırarak, önemli sayılarla."],
  ["Gövde 2", "Diğer grubu anlat. Süreçte: aşamaları sırayla, bağlaçlarla."],
],

mistakes: [
  "Genel özet yazmamak: band 5'in üstüne çıkmayı zorlaştıran en yaygın hata.",
  "Her sayıyı tek tek yazmak: önemli olanları seç ve karşılaştır.",
  "Görüş ya da sebep eklemek ('This is probably because...'): grafikte olmayan bilgi yazma.",
  "Görev cümlesini aynen kopyalamak: kopyalanan kelimeler sayılmaz.",
  "150 kelimenin altında kalmak ya da Task 1'e 20 dakikadan fazla zaman ayırmak.",
],

language: [
  { group: "Artış", items: [["rise / increase / grow", "artmak"], ["climb", "tırmanmak, adım adım artmak"], ["soar / rocket", "fırlamak (çok hızlı artış)"], ["a sharp rise in", "...'de keskin bir artış"]] },
  { group: "Azalış", items: [["fall / decrease / decline", "düşmek, azalmak"], ["drop", "düşmek"], ["plummet", "çakılmak (çok hızlı düşüş)"], ["a gradual decline in", "...'de yavaş bir düşüş"]] },
  { group: "Sabit ve dalgalı", items: [["remain stable / steady", "sabit kalmak"], ["level off", "düzleşmek, sabitlenmek"], ["fluctuate", "dalgalanmak"], ["peak at / reach a peak of", "zirveye ulaşmak"], ["hit a low of", "en düşük seviyeye inmek"]] },
  { group: "Şiddet zarfları", items: [["dramatically / sharply", "çarpıcı biçimde, keskin"], ["significantly / considerably", "önemli ölçüde"], ["steadily / gradually", "istikrarlı biçimde, yavaş yavaş"], ["slightly / marginally", "hafifçe"]] },
  { group: "Karşılaştırma", items: [["twice as high as", "iki katı"], ["three times as much as", "üç katı kadar"], ["the highest / lowest proportion of", "en yüksek / en düşük oran"], ["whereas / while / by contrast", "oysa, buna karşılık"], ["compared with", "...ile karşılaştırıldığında"]] },
  { group: "Yaklaşık ve oran", items: [["approximately / roughly / around", "yaklaşık"], ["just over / just under", "biraz üstünde / biraz altında"], ["a quarter / a third / half", "dörtte bir / üçte bir / yarı"], ["the majority / a small minority", "çoğunluk / küçük bir azınlık"]] },
  { group: "Süreç", items: [["First / To begin with", "ilk olarak"], ["Next / Then / After that", "sonra"], ["Once ... , ...", "... olunca"], ["Finally", "son olarak"], ["is collected / are sorted (passive)", "toplanır / ayrıştırılır (edilgen)"]] },
  { group: "Harita", items: [["was replaced by", "yerini ... aldı"], ["was demolished", "yıkıldı"], ["was converted into", "...'e dönüştürüldü"], ["was extended", "genişletildi"], ["to the north of / opposite / next to", "kuzeyinde / karşısında / yanında"]] },
],

models: [
{
  id: "m-line", kind: "Line graph",
  prompt: "The graph below shows the percentage of households with internet access in three countries between 2000 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  chart: { type: "line", unit: "%", yMax: 100, x: ["2000", "2004", "2008", "2012", "2016", "2020"],
    series: [{ name: "Country A", values: [40, 55, 68, 80, 88, 92] }, { name: "Country B", values: [10, 18, 30, 50, 70, 85] }, { name: "Country C", values: [25, 30, 33, 35, 38, 60] }] },
  paras: [
    ["The line graph illustrates the proportion of households with access to the internet in three countries over a twenty-year period from 2000 to 2020.", "Giriş: 'percentage of households' → 'proportion of households', 'between 2000 and 2020' → 'over a twenty-year period'. Görev kopyalanmamış."],
    ["Overall, internet access rose in all three countries, although the pace of growth differed considerably. Country A had the highest rate throughout the period, while Country B experienced the most dramatic increase. By 2020, Country B had almost caught up with Country A.", "Genel özet: sayı yok, iki ana özellik var (en yüksek A, en hızlı artış B). Task Achievement için en önemli paragraf."],
    ["In 2000, 40% of households in Country A were connected, compared with a quarter in Country C and just 10% in Country B. Over the following twelve years, the figure for Country A climbed steadily to 80%, before levelling off at just over 90% by 2020.", "Gövde 1: Başlangıç değerleri karşılaştırılıyor ('compared with', 'a quarter'), sonra A'nın gidişatı 'climbed steadily', 'levelling off' ile anlatılıyor."],
    ["Country B, by contrast, saw rapid and sustained growth. Its rate rose from 10% to 30% in the first eight years and then accelerated, reaching half of all households in 2012 and 85% by the end of the period, only seven percentage points below Country A. Country C followed a different pattern: access increased only slightly, from 25% to 38%, between 2000 and 2016, but then jumped to 60% in the final four years.", "Gövde 2: B ve C, A ile karşılaştırılarak anlatılıyor. 'percentage points' doğru kullanılmış; C'nin farklı örüntüsü ('only slightly' sonra 'jumped') vurgulanmış."],
  ],
},
{
  id: "m-bar", kind: "Bar chart",
  prompt: "The chart below shows the average number of hours per week that young people (16–24) and older adults (65+) spend on four leisure activities. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  chart: { type: "bar", unit: "hours per week", yMax: 25, x: ["Watching TV", "Social media", "Exercise", "Reading"],
    series: [{ name: "Aged 16–24", values: [9, 14, 5, 2] }, { name: "Aged 65+", values: [20, 3, 4, 7] }] },
  paras: [
    ["The bar chart compares the average number of hours that people aged 16 to 24 and adults over 65 spend each week on four leisure activities.", "Giriş: görev yeniden ifade edilmiş ('young people (16–24)' → 'people aged 16 to 24')."],
    ["Overall, the two age groups have very different leisure habits. Young people spend most of their free time on social media, whereas watching television is by far the most popular activity among older adults. The gap between the two groups is widest for these two activities.", "Genel özet: iki grubun en belirgin farkı sayısız söylenmiş."],
    ["Adults over 65 watch television for about 20 hours a week, more than twice as long as young people, who spend 9 hours doing so. Older people also read more than three times as much as the younger group, at 7 hours compared with just 2.", "Gövde 1: Yaşlıların önde olduğu etkinlikler gruplanmış; 'more than twice as long as', 'three times as much as' karşılaştırmaları."],
    ["In contrast, social media dominates the leisure time of young people, who spend 14 hours a week on it, almost five times the figure for older adults. The only activity on which both groups spend a similar amount of time is exercise, with young people doing 5 hours and older adults slightly less, at 4 hours.", "Gövde 2: Gençlerin önde olduğu ve benzer oldukları etkinlikler. 'dominates', 'the figure for' gibi kalıplar tekrarı önlüyor."],
  ],
},
{
  id: "m-pie", kind: "Pie charts",
  prompt: "The pie charts below show how a city council divided its budget between five areas of spending in 2010 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  chart: { type: "pie", pies: [
    { label: "2010", slices: [["Education", 30], ["Transport", 25], ["Health", 20], ["Housing", 15], ["Other", 10]] },
    { label: "2020", slices: [["Education", 27], ["Transport", 18], ["Health", 30], ["Housing", 12], ["Other", 13]] }] },
  paras: [
    ["The pie charts show how a city council allocated its budget across five areas of spending in 2010 and 2020.", "Giriş: 'divided' → 'allocated', 'between' → 'across'."],
    ["Overall, education and health received the largest shares in both years, but the most notable change was a shift in spending from transport to health, which replaced education as the largest area of expenditure. Housing and other services remained the smallest categories in both years.", "Genel özet: sabit kalan (en büyük iki kalem) ve değişen (ulaşımdan sağlığa kayma) birlikte verilmiş."],
    ["In 2010, education received the biggest share of the budget at 30%, followed by transport at a quarter and health at a fifth. Housing accounted for 15%, while other services made up the remaining 10%. In other words, education and transport together took more than half of the total budget.", "Gövde 1: Birinci yıl büyükten küçüğe; 'a quarter', 'a fifth', 'accounted for', 'made up' ile çeşitlilik."],
    ["By 2020, the share for health had risen by ten percentage points to 30%, while education fell slightly to 27%. The most significant decline was in transport, whose share dropped from 25% to 18%, and housing also decreased a little, to 12%. In contrast, the proportion spent on other services increased from 10% to 13%. As a result, health and education together accounted for more than half of all spending by the end of the decade.", "Gövde 2: İkinci yıl, değişimler üzerinden anlatılıyor; geçmiş zaman ve 'had risen' (past perfect) doğru kullanılmış."],
  ],
},
{
  id: "m-table", kind: "Table",
  prompt: "The table below gives information about the number of visitors to four museums in 2015, 2019 and 2023. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  chart: { type: "table", caption: "Visitors (thousands)", head: ["Museum", "2015", "2019", "2023"],
    rows: [["Science Museum", 320, 410, 520], ["Art Museum", 280, 300, 250], ["History Museum", 150, 180, 175], ["Natural History Museum", 400, 390, 460]] },
  paras: [
    ["The table provides data on the number of people who visited four museums in 2015, 2019 and 2023. Figures are given in thousands.", "Giriş: kısa ve yeniden ifade edilmiş."],
    ["Overall, the Science Museum and the Natural History Museum attracted the most visitors, and the Science Museum saw by far the strongest growth. The Art Museum, by contrast, was the only one to become less popular over the period.", "Genel özet: en kalabalık iki müze, en hızlı büyüyen ve tek düşen müze. Sayı yok."],
    ["Visitor numbers at the Science Museum rose steadily from 320,000 in 2015 to 410,000 in 2019 and then to 520,000 in 2023, making it the most visited museum by the end of the period. This represents an increase of 200,000, or just over 60%, in eight years. The Natural History Museum was the most popular in 2015 with 400,000 visitors; its figure dipped slightly to 390,000 four years later before recovering to 460,000.", "Gövde 1: Büyük iki müze birlikte. Tablodaki 'thousands' birimi doğru çevrilmiş (320 → 320,000)."],
    ["The two remaining museums were considerably smaller. Attendance at the History Museum grew from 150,000 to 180,000 between 2015 and 2019 and then remained almost unchanged at 175,000. The Art Museum, which welcomed 280,000 people in 2015 and 300,000 in 2019, recorded a clear decline in the final year, falling to 250,000. As a result, it ended the period with fewer visitors than it had attracted in 2015.", "Gövde 2: Küçük iki müze birlikte; 'remained almost unchanged', 'recorded a clear decline' gibi kalıplar."],
  ],
},
{
  id: "m-process", kind: "Process diagram",
  prompt: "The diagram below shows how used paper is recycled. Summarise the information by selecting and reporting the main features.",
  chart: { type: "process", cycle: false, steps: ["Used paper is collected from homes and offices", "Taken by lorry to a recycling plant", "Sorted by type and quality", "Mixed with water and chemicals to make pulp", "Pulp cleaned: ink, glue and plastic removed", "Pressed and dried on heated rollers", "Rolled onto large reels", "Cut and delivered to manufacturers"] },
  paras: [
    ["The diagram illustrates the process by which used paper is recycled and turned into new paper.", "Giriş: 'how used paper is recycled' → 'the process by which...'."],
    ["Overall, there are eight stages in the process, beginning with the collection of waste paper and ending with the delivery of new paper to manufacturers. Most of the stages take place at a recycling plant.", "Genel özet: süreçte aşama sayısı, başlangıç ve bitiş, nerede gerçekleştiği. Süreç şemalarında genel özet böyle yazılır."],
    ["First, used paper is collected from homes and offices and transported by lorry to a recycling plant. There, it is sorted according to its type and quality. The sorted paper is then mixed with water and chemicals so that it breaks down into a pulp.", "Gövde 1: İlk dört aşama; edilgen yapı (is collected, is sorted, is mixed) ve sıralama bağlaçları (First, then)."],
    ["Next, the pulp is cleaned so that ink, glue and small pieces of plastic are removed. After that, it is pressed to squeeze out the water and passed over heated rollers, which dry it into thin sheets. The paper is then rolled onto large reels. Finally, these reels are cut to the required sizes and delivered to manufacturers, who use the recycled paper to make new products.", "Gövde 2: Son dört aşama; 'Next, After that, Finally' ile akış. 'which dry it into thin sheets' yan cümlesi GRA'ya katkı sağlar."],
  ],
},
],

prompts: [
  { id: "t1-01", kind: "Line graph", prompt: "The graph below shows the average monthly temperature in two cities over one year. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    chart: { type: "line", unit: "°C", yMax: 35, yMin: -5, x: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      series: [{ name: "City X", values: [-2, 0, 5, 11, 17, 22, 25, 24, 18, 11, 4, 0] }, { name: "City Y", values: [24, 25, 24, 22, 19, 16, 15, 16, 18, 20, 22, 23] }] } },
  { id: "t1-02", kind: "Bar chart", prompt: "The chart below shows the percentage of students who used different types of transport to travel to a university in 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    chart: { type: "bar", unit: "% of students", yMax: 50, x: ["Car", "Bus", "Bicycle", "Walking"],
      series: [{ name: "2005", values: [45, 30, 10, 15] }, { name: "2025", values: [20, 35, 25, 20] }] } },
  { id: "t1-03", kind: "Pie chart", prompt: "The pie chart below shows how energy is used in a typical household in one country. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    chart: { type: "pie", pies: [{ label: "Household energy use", slices: [["Heating", 42], ["Appliances", 20], ["Water heating", 18], ["Cooking", 8], ["Lighting", 7], ["Other", 5]] }] } },
  { id: "t1-04", kind: "Table", prompt: "The table below shows the percentage of people aged 25–34 with a university degree in five regions in 1995 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    chart: { type: "table", caption: "% of people aged 25–34 with a degree", head: ["Region", "1995", "2025"],
      rows: [["North", 18, 41], ["South", 25, 39], ["East", 12, 22], ["West", 30, 52], ["Central", 21, 23]] } },
  { id: "t1-05", kind: "Process diagram", prompt: "The diagram below shows the life cycle of a frog. Summarise the information by selecting and reporting the main features.",
    chart: { type: "process", cycle: true, steps: ["Adult frog lays eggs (frogspawn) in water", "Eggs hatch into tadpoles", "Tadpoles grow back legs", "Front legs develop; tail begins to shrink", "Young frog (froglet) leaves the water", "Froglet grows into an adult frog"] } },
  { id: "t1-06", kind: "Line graph", prompt: "The graph below shows sales of printed books, e-books and audiobooks in one country between 2012 and 2024. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
    chart: { type: "line", unit: "million copies", yMax: 200, x: ["2012", "2015", "2018", "2021", "2024"],
      series: [{ name: "Printed books", values: [180, 160, 150, 155, 150] }, { name: "E-books", values: [30, 60, 75, 70, 65] }, { name: "Audiobooks", values: [5, 10, 25, 55, 90] }] } },
],
};
