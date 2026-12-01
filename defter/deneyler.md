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
