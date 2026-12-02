# Deney defteri

Her deney aynı şablonla yazılır: **Soru → Hipotez → Ne yapıldı → Nasıl test edildi → Sonuç → Karar.** Ekran görüntüleri `deneyler/<deney-klasörü>/` içine konur.

---

## D-001 — Çirkin İskelet V0.1

- **Tarih:** 2026-12-01
- **Dal:** `gelistirme/iskelet-v0.1`
- **Dosya:** `motor/sonsuz-evrenler-v0.1.html`
- **Yapan:** İhtiyar Kurt · **İnceleyecek:** Luna (teknik), Emmi (kullanıcı deneyimi)

**Soru:** İki yönde sonsuz, her seviyede farklı ama geri dönüldüğünde aynı kalan bir ölçek yolculuğu, tek bir HTML dosyasında telefonda ve bilgisayarda akıcı çalışabilir mi?

**Hipotez:** Logaritmik bir konum değişkeni, döngüsel bir ölçek atlası ve (kök tohum, evren numarası) ikilisinden üretilen bir tohum sistemi bunun için yeterli.

**Ne yapıldı:**
- 14 mikroskobik + 15 kozmik durak, yolculuk başına yaklaşık 48 onluk (10 kat) yakınlaşma.
- Atom altında 3 onluk "bilinmeyen" köprü; yeni evren bu bölgenin içinden doğuyor.
- Her evrenin renk tonu, galaksi tipi, gezegen tipi ve insanın adı tohumdan geliyor.
- Fare tekerleği, iki parmak sıkıştırma, tek parmak sürükleme, klavye, otomatik yolculuk (3 hız).

**İhtiyar Kurt'un otomatik testleri (headless Chrome):**
- Bütün duraklarda ekran görüntüsü alındı, sayfada hata yok.
- Evren 5'in özellikleri, uzağa gidip geri dönüldükten sonra birebir aynı çıktı (tohum çalışıyor).
- Komşu evrenlerin kodları birbirinden farklı (ör. Evren 0: 4229EE, Evren 1: FFD1E6).
- Evren derinliği +1000 ve −500'e atlandığında motor sorunsuz çalıştı.
- Fare tekerleği, sürükleme ve otomatik yolculuk çalışıyor.
- Test bilgisayarında yaklaşık 60 kare/saniye. **Gerçek telefonda henüz denenmedi.**

**Emmi'nin değerlendirmesi için sorular:**
1. Telefonda iki parmakla sıkıştırma ve tek parmakla sürükleme doğal geliyor mu?
2. Bir evrenden diğerine elle gitmek çok mu uzun? (Açık soru A-002)
3. Hangi geçişte "kayboldum, neredeyim?" hissi oluştu?
4. Yer tutucu şekiller, hangi dünyada olduğunu anlamaya yetiyor mu?
5. Köprüde (bilinmeyen bölge) ne hissettin?

**Luna'nın teknik incelemesi için başlıklar:**
1. `konumBilgisi` ve `donguNesneleri` fonksiyonlarındaki ölçek matematiği.
2. Tohum sistemi: `karistir`, `rastgeleUretec`, `evrenTohumu`.
3. `gorunurNesneler` içindeki solma mantığı.
4. Çok büyük konum değerlerinde sayı hassasiyeti.

**Sonuç:** İncelemeden sonra yazılacak.
**Karar:** İncelemeden sonra yazılacak.

---

## D-002 — Deney 03A: Katmanlı hücre (Aşama 3, katmanlı görseller kolu)

- **Tarih:** 2026-12-01
- **Dal:** `gelistirme/deney-03a-katmanli-hucre` (iskelet dalının üzerine)
- **Dosya:** `deneyler/03a-katmanli-hucre/index.html` (iskeletin kopyası; `motor/` değişmedi)
- **Görsel:** G-001 (Luna) · **Yapan:** İhtiyar Kurt · **İnceleyecek:** Luna (teknik), Emmi (deneyim)
- **Not:** Yol haritasında Aşama 2'den önce yapıldı. Sıra değişikliği Emmi'nin onayıyla bir K kaydına yazılmalı.

**Soru:** Tek bir yapay zekâ görseli, "Hücre" durağında motora takıldığında (1) iskeletin içinde düzgün çalışır mı, (2) yakınlaşırken ne zaman bulanıklaşır, (3) telefonda akıcı kalır mı?

**Hipotez:** Görsel, hücre ekranı doldurduğunda keskin görünür. Hücre ile mitokondri arasındaki yaklaşık 20 katlık yakınlaşmanın ikinci yarısında bulanıklaşır. Tek görselle performans sorunu çıkmaz.

**Ne yapıldı:**
- Görsel dosyanın içine gömüldü (internet ve yan dosya gerekmez, K-004).
- Yakınlaşma, görseldeki boş alanın merkezine iniyor (iskeletin mitokondrisi oraya oturuyor).
- Küçültülmüş kopyalar (mipmap) ve ekrana sadece görünen parçanın çizimi.
- Her evrende görselin renk tonu evrenin tonuna göre döndürülüyor (tohum sistemi korunuyor, K-003).
- "Görsel: açık / kapalı" düğmesi, "Hücreye git" düğmesi ve ekranda ölçüm satırı (kare/sn ve görsel büyütme oranı).

**İhtiyar Kurt'un otomatik testleri (headless Chrome, telefon boyutu 412×915):** ekran görüntüleri `deneyler/03a-katmanli-hucre/ilk-test-pano.png`
- Sayfada hata yok. Evren 1'de renk döndürme çalışıyor; hazırlık yaklaşık 26 ms.
- Büyütme oranı (1 görsel pikseli = kaç ekran pikseli): hücre ekranı doldurunca **1,6×** (keskin), 10⁻⁵·² m'de **5×** (yumuşak / suluboya gibi), 10⁻⁵·⁷ m'de **16×**, mitokondri ekranı doldururken **26×** (buzlu cam).
- Bulanıklık en çok merkezdeki boş alanda görünüyor. Burası düz bir yüzey olduğu için bulanıklık yoğun bölgelere göre daha az rahatsız ediyor.
- Test bilgisayarında yaklaşık 60 kare/sn. **Gerçek telefonda henüz denenmedi.**

**İhtiyar Kurt'un ilk yorumu:** Tek görsel yaklaşık 3–5 kata kadar dayanıyor, sonrasında bir şey gerekiyor. Bilimsel olarak da merkezdeki alan fazla boş (B-106). İkisini birden çözecek aday: boş alana kodla üretilen, titreşen moleküller (hibrit yöntem).

**Emmi'nin değerlendirmesi için sorular:**
1. Telefonda kaç kare/sn görüyorsun? Hücre görünürken takılma oluyor mu?
2. Hangi büyütme oranında "bulanık, rahatsız edici" dedin? (Ekrandaki ölçüm satırına bak.)
3. Görsel açık ve kapalı karşılaştırması: Hücreye girme hissi değişti mi?
4. Başka bir evrene geçince renkleri değişen hücre sana nasıl geldi?

**Sonuç:** Emmi'nin telefon testinden sonra yazılacak.
**Karar:** Emmi'nin telefon testinden sonra yazılacak.

---

## D-003 — Deney 03B: Hibrit hücre (görsel + yaşayan katman)

- **Tarih:** 2026-12-01 · **Dal:** `gelistirme/deney-03b-hibrit-hucre` · **Dosya:** `deneyler/03b-hibrit-hucre/index.html`
- **Dayanak:** D-002'nin sonucu (tek görsel 3–5× büyütmeye kadar dayanıyor) ve Luna ile Emmi'nin hibrit yöntem onayı.

**Soru:** Görselin üzerine kodla üretilen, ölçeğe bağlı ve titreşen yapılar eklenince bulanıklık kaybolur ve hücre "yaşıyor" gibi görünür mü?

**Ne yapıldı:**
- Görsel bulanıklaşmaya başladıkça (≈2,5× büyütmeden sonra) merkezdeki boşluğa sakin bir sitoplazma peçesi iniyor.
- Gerçek ölçekte (µm) tanımlı üç katman, ekranda yeterince büyüdükçe beliriyor: veziküller (50–200 nm), ribozomlar (~25 nm), proteinler (3–10 nm). Ayrıca mikrotübüller (~25 nm kalınlık).
- Konumlar tohumdan geliyor: Aynı yere dönünce aynı moleküller orada. Renkler Luna'nın görselinden ölçüldü ve başka evrenlerde görselle birlikte dönüyor.
- Brown hareketi (temsili): Küçük yapılar daha hızlı titriyor. Atalet yok (B-105). Hareket hızı gerçek değil, gözle izlenebilsin diye yavaşlatıldı.
- Mod düğmesi: Hibrit → Sadece görsel → Çirkin.

**Otomatik test (headless, yazılımla çizim, 412×915):** Hata yok. 84–3.500 canlı yapı, 40–58 kare/sn. Gerçek telefonda GPU olduğu için daha iyi olabilir, ama ölçülmedi. Ekran görüntüleri: `deneyler/03b-hibrit-hucre/ilk-test-pano.png`

**Bilinen eksikler:** Sitoplazma hâlâ bilimin söylediğinden seyrek (B-106). Mitokondri hâlâ çirkin yer tutucu (Görsel 2 bekleniyor). Boyutlar bilim defterinde doğrulanmadı.

**Sonuç / Karar:** Emmi'nin telefon testinden sonra.

---

## D-004 — Mikro Dünya V1: dokudan protonun içine

- **Tarih:** 2026-12-01 · **Dal:** `gelistirme/mikro-dunya-v1` · **Dosya:** `deneyler/04-mikro-dunya/index.html` (3,7 MB, internetsiz)
- **Görseller:** G-001…G-005, S-001…S-003 (Luna) · **Kod:** İhtiyar Kurt
- **Üretim:** `python3 araclar/mikro_isle.py` → `python3 araclar/deney_04_kur.py deneyler/04-mikro-dunya/index.html` (modül: `araclar/mikro_modul.js`)

**Soru:** Bütün mikro yolculuk (doku → hücre → mitokondri → ribozom → protein → atom → çekirdek → proton → kuarklar) görsel ile kodun birleşimiyle kesintisiz, canlı ve telefonda akıcı olabilir mi?

**Ne yapıldı:**
- 6 ana görsel, kendi "hedef" noktaları ekranın merkezine gelecek şekilde motora bağlandı. Hücre, dokudaki bir hücrenin üzerine yumuşakça bindiriliyor. Protein, ribozomdan çıkan zincirin ucunda doğuyor.
- 54 parça görseli, gerçek boyutlarında (nm) ve tohumdan gelen konumlarda yüzüyor ve titreşiyor: veziküller, polizomlar, ribozomlar, ATP sentaz, mtDNA halkaları, proteinler. Bunlara ek olarak kodla çizilen metabolitler, iyonlar, su molekülleri (O + 2 H, ~104,5°) ve mikrotübüller var.
- Ortamın rengi derinliğe göre değişiyor: sitoplazma → matriks → moleküler karanlık. Görsel bulanıklaşmaya başlayınca peçe iniyor.
- Atom ve altı tamamen kodla çiziliyor: her karede yeniden örneklenen elektron olasılık bulutu (B-102), atomun içindeki boşluk, karbon-12 çekirdeği, üç değerlik kuarkı + gluon alanı + kuark–antikuark çiftleri, kaynayan gluon denizi.
- Ölçek atlası: Doku −3,3 → −4,3 (50 µm görüş alanı).
- "🔬 Mikro yolculuk": dokudan bilinmeyen bölgeye yaklaşık 30 saniyelik otomatik yolculuk. Mod: Canlı / Sadece görseller / Çirkin.

**Otomatik test (headless, grafik kartı yok, 412×915):** Hata yok. Çoğu durakta 55–60 kare/sn. Mitokondri–ribozom arasında (10⁻⁶·⁴–10⁻⁷·⁸ m) 25–45 kare/sn. Ölçüm, darboğazın JavaScript değil yazılımla piksel çizimi olduğunu gösteriyor; gerçek telefonda grafik kartı bu işi yapacak. **Telefonda ölçülmedi.**

**Bilinen eksikler ve bilimsel notlar:**
- Kuark renkleri "renk yükü" kuralının temsilidir; kuarkların gerçek rengi yoktur. Çekirdekteki nükleon dizilimi temsilidir.
- Hareket hızları gözle izlenebilsin diye çok yavaşlatıldı.
- Başka bir evrene ilk girişte, her görselin renk döndürülmüş kopyası hazırlanırken kısa bir takılma olabilir.
- Parça görselleri yarım çözünürlükte; ekranın %15'inden büyüdüklerinde sönüyorlar.

**Sonuç / Karar:** Emmi'nin telefon testinden ve üçümüzün değerlendirmesinden sonra.

---

## D-005 — Kapı + Makro Dünya V1

- **Tarih:** 2026-12-01 · **Dal:** `gelistirme/makro-dunya-v1` · **Dosya:** `deneyler/05-kapi-makro/index.html` (7,8 MB, internetsiz)
- **Görseller:** G-006…G-013, S-004, S-005 (Luna) · **Kod:** İhtiyar Kurt · **Kararlar:** K-008…K-012
- **Üretim:** `python3 araclar/makro_isle.py` → `python3 araclar/deney_05_kur.py deneyler/05-kapi-makro/index.html` (modüller: `araclar/mikro_modul.js`, `araclar/makro_modul.js`)

**Soru:** Atomun içinden bilinmeyen bölgeye, oradan yeni bir evrene ve onun galaksi koluna kadar olan yolculuk kesintisiz ve anlamlı hissettirilebilir mi? Bilim ile hayal ekranda açıkça ayrılabilir mi?

**Ne yapıldı:**
- **Kapı:**
  - *Susma:* Kuark alanı yavaşlar ve renksizleşir. Ölçek göstergesi "10⁻¹⁸ m'den küçük · ölçümler burada bitiyor", ardından "Ölçek: ?" olur. Eşik cümlesi belirip kaybolur. Ses incelip susar.
  - *Örgü:* İç içe "oktavlar" halinde iplikler yavaşça uzayarak bir ağ örer. Yakınlaştıkça dışarı akar, içten yenileri doğar. Hafif, ince bir parıltı sesi duyulur.
  - *Açılış:* Düğümler ışır, merkezde doğan ışığın içinden yeni evren büyür. Ses yeni evrenin tonunda yeniden doğar.
  - Otomatik yolculuk köprüde yarı hızda ilerler.
- **Makro:**
  - Evren baloncuğu, kozmik ağ, süperküme, galaksi ve galaksi kolu görselleri hedef noktalarına hizalı ve bir öncekinin üzerine yumuşakça biniyor. Çok büyütülüp bulanıklaşan görsel söner.
  - Galaksi grubu tamamen kodla: tohumdan gelen konumlarda Luna'nın galaksi parçaları.
  - Galaksi kolunda parıldayan yıldızlar (üç oktav) ve bulutsu parçaları.
- **Evrenlerin farklılaşması (tohumla, ek karmaşıklık olmadan):**
  - Görsel değişkeni seçimi (2 evren, 3 ağ).
  - Görselin döndürülmesi ve aynalanması.
  - Renk tonu.
  - Galaksi, yıldız ve parça kalabalığı (%45–100).
  - Sesin tonu.
  - Evren 0 her zaman sabittir ve döndürülmez.
- **Dürüstlük dili (K-011):**
  - "Bizim evrenimiz · bilimsel bilgiden esinlenen sanatsal temsil". Evren 0'ın dışarıdan görünüşü için ayrıca "dışarıdan bakış hayal edilmiştir" eklenir.
  - "Bilinmeyen · ölçülemeyen bölge".
  - "Hayal edilmiş evren · Evren n · kod". Bu bölgede ölçek amber renkte.
- "🌌 Kapı yolculuğu": 10⁻¹²·⁵ m'den başlar, Evren 0'dan Evren 1'e geçer ve galaksi kolunda kendiliğinden durur (yaklaşık 50 saniye). "🔈 Ses" düğmesi sesi açar.

**Otomatik test (headless, grafik kartı yok, 412×915):** Hata yok. Kapı yolculuğu boyunca 48–60 kare/sn; galaksi kolunda 39–45 kare/sn. **Telefonda ölçülmedi. Ses kulakla dinlenmedi** (test ortamında hoparlör yok; sadece hatasız çalıştığı doğrulandı).

**Görsel sorunları ve kodla çözümleri:**
- Sarmal galaksideki hedef işareti → galaksinin kendi kolundan yamayla silindi. Yakınlaşma noktası yamadaki doğal yıldız oluşum bölgesi.
- Galaksi tipleri: Sadece sarmal görsel var. Motordaki 4 galaksi tipi V1'de "sarmal"a sabitlendi, yani her evrende sarmal galaksi görünür. Farklılık döndürme, aynalama ve renkten geliyor.
- Tekrarlanan kozmik görseller → evrenler arası değişken olarak kullanıldı.
- Evren B'nin çevresindeki yıldızlar → daire maskesiyle kesildi.

**Eksikler ve açık noktalar:**
1. **Telefon testi** (Mikro V1 ile birlikte hâlâ bekliyor).
2. **Ses kulakla değerlendirilmeli:** Sesin seviyesi, tonu ve sessizliğin uzunluğu.
3. **Galaksi tipleri:** Çubuklu sarmal, eliptik ve düzensiz galaksi görselleri yok (aşağıda istek listesi).
4. **Evren 0 için gerçek görseller:** Şu an Evren 0 da Luna'nın sanatsal görsellerini kullanıyor. Gerçek gökyüzü görselleri (ESA/Webb, çoğu CC BY) ileride eklenebilir.
5. **Bilim defteri:** Kozmik ölçekler dahil bütün sayılar hâlâ "Doğrulanmadı" (K-007).
6. **Dosya boyutu 7,8 MB:** Telefonda açılış süresine bakılmalı. Gerekirse görseller ayrı dosyalara alınabilir ya da sıkıştırma artırılabilir.
7. **Galaksi kolundan sonrası:** Yıldız mahallesi, gezegen ve insan hâlâ çirkin yer tutucu (Makro V2).

**Sonuç / Karar:** Emmi'nin telefon ve ses testinden sonra.

### D-005 güncellemesi (V1.1, 2026-12-01 akşam)

- **Eşik cümlesi kaldırıldı (K-013).** Bilgi panelindeki ölçek göstergesi ve bölge etiketi duruyor.
- **Dört galaksi tipi (K-014, G-015…G-017):**
  - *Çubuklu sarmal:* Evren 0'da her zaman bu tip; yakınlaşma bir kolun üzerinde.
  - *Düzensiz:* Yakınlaşma pembe bir yıldız oluşum bölgesine; sonraki durak "Yıldız oluşum bölgesi".
  - *Eliptik:* Kol görseli yerine kodla yaşlı, sıcak renkli yıldızlardan bir "Yıldız denizi"; bulutsu yok, çünkü eliptik galaksilerde gaz ve toz çok azdır. Bu son bilgi bilim defterinde henüz doğrulanmadı.
  - Yıldız renkleri hayal evrenlerinde görselle birlikte döndürülüyor.
- **Düzeltme:** Çizim bütçesini aşan yıldız katmanı artık tümden kaybolmuyor, seyreltiliyor.
- **Bilim defteri:** B-301 (Samanyolu çubuklu sarmal) ve B-302 (Güneş'in konumu) NASA kaynaklarıyla doğrulandı.
- **Otomatik test:** Dört tip için galaksi → kol geçişleri hatasız, 41–60 kare/sn. Ekran görüntüleri: `deneyler/05-kapi-makro/galaksi-tipleri.png`.
- **Dosya boyutu 10 MB.** Bir sonraki aşamada görselleri dosyanın dışına almak gerekecek (Makro V2 önerisinde).

### D-005 güncellemesi (Makro V2-B: Dünya'dan çilek bahçesine, 2026-12-01 gece)

- **Görseller:** G-018…G-022 (Luna). Yalnız Evren 0'da kullanılıyor; hayal evrenlerinde bu duraklar hâlâ yer tutucu.
- **Yolculuk:** Dünya → Anadolu → Vadi (yeni durak) → Dereboğazı → Çilek bahçesi → (İnsan, yer tutucu). "🌍 Dünya'dan bahçeye" düğmesi yaklaşık 15 saniyede iner ve bahçede durur.
- **Eğik perspektif:** Vadi panoramasında gökyüzü ve ufuk kodla gizlendi. Bahçenin eğikliği sorun çıkarmadı, çünkü yeni görsel bir öncekinin bulanıklaşmış hâli üzerine biniyor. Yeniden üretim gerekmedi.
- **Boşluk sorunu ve çözümü:** Tam dolu görsellerde hedef nokta kenara yakınsa, üst durak sönünce kenarın ötesi siyah görünüyordu. Bu duraklarda üst durak artık biraz daha geç söner. Anadolu'nun hedefi kenardaki vadiden ortadaki göle alındı; bu, coğrafi doğruluktan bir ödün ama sonraki durak da göl olduğu için geçiş daha doğal.
- **Canlılık:** Anadolu, vadi ve kasabada yavaşça kayan bulut gölgeleri; bahçede akşam ışığında süzülen ışık tozları.
- **Adlar (Evren 0):** Dünya, Anadolu, Vadi, Dereboğazı, Çilek bahçesi. Evren 0'ın insanında artık uydurma bir ad (Mira) yok, sadece "İnsan" yazıyor.
- **Otomatik test:** Hata yok, 58–60 kare/sn. Ekran görüntüleri: `deneyler/05-kapi-makro/dunyadan-bahceye.png`.
- **Dosya boyutu 13,6 MB.** Yayın biçimi kararı (GitHub Pages ya da küçültme) artık acil.

### D-005 güncellemesi (Makro V2-A: yıldız sistemi, 2026-12-01 gece)

- **Görseller:** G-023…G-030 (Luna, Paket A). Okyanus gezegeni toplu görselden kesildi; P-001 (Avrupa–Afrika Dünya'sı) kullanılmadı.
- **Yıldız mahallesi → Oort bulutu → yıldız sistemi → iç gezegenler → gezegen ve uydusu → gezegen** artık tamamen kodla, aynı metre ölçeğinde tek bir dünya:
  - *Komşu yıldızlar* (±20 ışık yılı, parıldayan).
  - *Oort bulutu:* 2.000–100.000 AB arasında 900 buzlu cisim (temsili sayı).
  - *Yörüngeler* ve *gezegenler:* Evren 0'da gerçek Güneş Sistemi (8 gezegen, gerçek yörünge uzaklıkları ve Kepler oranlarıyla dönüş). Hayal evrenlerinde 4–8 gezegen, tohumla; iç gezegenler Luna'nın görselleri, dış devler kodla, bazılarında halka.
  - *Dönen çerçeve:* Hedef gezegen hep merkezde, yıldız hep solda; diğer gezegenler hedef gezegene göre döner. Bir "yıl" 150 saniye (temsili).
  - *Uydu:* Evren 0'da Ay (gerçek uzaklık 384.400 km), hayal evrenlerinde tohumla.
  - Yıldız ve gezegenler gerçek boyutlarında çok küçük kaldığından en küçük görünür boyutla ve parıltıyla çiziliyor.
  - *Gece yüzü:* Gezegenlerin ve Ay'ın yıldıza bakmayan yarısı karanlık. Evren 0'da Türkiye akşam tarafında; bahçedeki akşam ışığıyla tutarlı.
- **Gezegen durağı her evrende görselli:** Evren 0'da Dünya, hayal evrenlerinde gezegen tipine göre beş görselden biri (renk evrenle birlikte döner).
- **"🌍 Eve dönüş":** Yıldız mahallesinden çilek bahçesine (~40 sn). **"🌌 Kapı yolculuğu"** artık yeni evrenin gezegeninde duruyor.
- **Yayın (K-015):** Görseller gerektiğinde yükleniyor, açılıştan sonra arkadan sırayla iniyor.
- **Otomatik test:** Hata yok, 56–60 kare/sn. Ekran görüntüleri: `deneyler/05-kapi-makro/yildiz-sistemi.png`.
- **Bilinen eksikler:** Yıldız görseli (G-023) yalnız küçük bir disk olarak görünüyor, çünkü yolculuk yıldızın 1 AB yakınından geçiyor. Hayal evrenlerinde gezegen yüzeyinin altı hâlâ yer tutucu (Paket C). Gezegen bilgileri (yörünge uzaklıkları, Ay uzaklığı) bilim defterinde doğrulanmadı.

### D-005 güncellemesi (Döngü kapandı, 2026-12-02)

- **Görseller:** G-032…G-037 (Luna, Paket B ve D, ikinci teslim). Yeni vadi, kasaba ve bahçe tam yukarıdan bakışlı olduğu için eskilerinin yerine kullanıldı; eski görseller depoda duruyor.
- **Tam döngü:** … → Dünya → Anadolu → Vadi → Dereboğazı → Çilek bahçesi → İnsan → El → Deri → Doku → Hücre → … → kapı → yeni evren → … → yeni bir insan → …
- **Ölçek:** Bahçe 1,5 → 0,85 (~7 m; bahçedeki insan ~1,7 m görünsün), El −0,7 → −0,65.
- **Geçişler:** Bahçe kasabanın içinde daha erken beliriyor. Deri sönmüyor, doku derinin içinde açılıyor (önce siyah bir boşluk vardı).
- **K-016:** İnsan, el, deri her evrende doğal renkli; hayal evrenlerinin yeryüzü geçici olarak Evren 0'ın görselleri (aynalı, renkli).
- **"♾️ Sonsuz yolculuk":** Durmadan içeri, 4× hızda (bir evren ≈ 25 sn).
- **Otomatik test:** İki evren boyunca hata yok, 45–60 kare/sn. Ekran görüntüleri: `deneyler/05-kapi-makro/tam-dongu.png`.
- **Yayın:** https://agabiyim-png.github.io/sonsuz-evrenler/ (`gh-pages` dalı).

---

## D-006 — Sinematik mod

- **Tarih:** 2026-12-02 · **Dal:** `gelistirme/sinematik-mod` · **Kod:** `araclar/sinema.js` (derleyen: `araclar/deney_05_kur.py`)
- **Yol haritası (son düzlük):** 1) sinematik mod → 2) Paket C + geçiş iyileştirmeleri → 3) ses ve atmosfer → 4) son testler ve yayın: PWA, bekleyen PR'ların birleştirilmesi, bilimsel doğrulama. Emmi ve Luna onayladı.

**Ne yapıldı:**
- Açılış ekranı: karanlıkta "SONSUZ EVRENLER", altında "DOKUN VE BAŞLA". Dokununca tam ekran açılır (destekleyen tarayıcılarda), ses açılır, ekran kararması engellenir (Wake Lock). Yolculuk uzaydan Dünya'ya doğru, içeri başlar ve hiç durmaz.
- Ekranda yazı, düğme, etiket ve merkez işareti yok. Yalnız görüntü.
- Kısa bir dokunuş alttaki küçük menüyü açar; 3,5 saniye sonra kendiliğinden kaybolur. Menü: ⏸/▶, yön (İçeri/Dışarı), hız (Yavaş 0,5 · Normal 1 · Hızlı 2,5 onluk/sn), ses, tam ekran, ⚙ geliştirici görünümü.
- Sürükleme ve iki parmakla sıkıştırma eskisi gibi elle gezdirir.
- Geliştirici görünümü: menüdeki ⚙ ya da adresin sonuna `?gelistirici=1`.
- Normal hızda bir evren yaklaşık 48 saniye.

**Otomatik test (headless, telefon boyutu):** Açılış → dokunma → yolculuk → menü açılıp kapanıyor → hız değişiyor; hata yok, 42–60 kare/sn. Ekran görüntüleri: `deneyler/05-kapi-makro/sinematik-mod.png`.

**Fark edilen ama sonraki adıma (geçiş iyileştirmeleri) bırakılan:** Uzun ve dar telefon ekranında, tam dolu görsellerin (vadi, kasaba) üst ve alt kenarı bir süre görünüyor; arkada bir önceki görselin bulanık hâli kalıyor.

**Sonuç / Karar:** Emmi'nin ayrıntılı telefon testinden sonra.

### D-006 güncellemesi (H-001…H-005, 2026-12-02)

- **Bahçe → insan:** Bahçelerin yakınlaşma noktası artık insanın açık avucu, yani insan görselinin hedefiyle aynı el. Bahçedeki insan, insan görselindeki insanla aynı boyda görünecek şekilde ölçeklendi (kol açıklığına göre). Kıyafet uyumsuzluğu giderildi (G-039).
- **Hayal evrenlerinin bahçesi:** İki ışıklı bahçeden biri (G-038, G-040), kendi renklerinde ve aynalanmadan.
- **Deri → epidermis → doku:** Yeni "Epidermis" durağı (~200 µm, 10⁻³·⁷ m). Hücreleri ~15 µm görünüyor, dokuya bir hücrenin içinden geçiliyor.
- **Okyanus gezegeni:** Tam çözünürlüklü yeni görsel (G-042).
- **Düzeltme:** Tam dolu görsellerde üst durağın geç sönmesi artık bütün evrenlerde (önce yalnız Evren 0'daydı). Hayal evrenlerinde bahçe ve insan geçişindeki siyah boşluklar bu yüzdendi.
- **Otomatik test:** Üç evrende bahçeden hücreye; hata yok, 46–55 kare/sn. Ekran görüntüleri: `deneyler/05-kapi-makro/bahceden-dokuya.png`.
