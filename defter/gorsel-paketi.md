# Görsel paketi — Mikro Dünya V1

Hücreden atoma kadar olan yolculuk için gereken bütün görseller. Luna paket halinde üretir, İhtiyar Kurt tek seferde motora bağlar.

**İş bölümü:** Görsel, sanatsal zenginliği ve dokuyu verir. Kod; hareketi, sonsuz ayrıntıyı, ölçeğe göre beliren yapıları ve bilimin "görüntü yok" dediği her şeyi üretir.

## Ortak kurallar (bütün görseller)

- **Boyut:** 1254×1254 kare. Aracın verdiği boyut bu, sorun değil.
- **Arka plan:** Saf siyah. Siyah alanı ben şeffaf yapıyorum.
- **Üslup:** G-001 ve G-002 ile aynı dünya: mor, turuncu ve pembe yapılar, soluk turkuaz sıvı alanlar, yumuşak ve dengeli ışık.
- **Yasak:** Yazı, etiket, filigran, çerçeve, vinyet ve alan derinliği bulanıklığı.
- **Yakınlaşma merkezi:** Görselin merkezine yakın, sakin bir alan. Tam merkezde olmasa da olur; ben ölçüp hizalıyorum.

## Hazır görseller (yeniden üretilmeyecek)

| No | Dosya | Durak | Durum |
| --- | --- | --- | --- |
| G-001 | `hucre-01-luna.png` | Hücre (~20 µm) | Bağlandı (Deney 03A/03B) |
| G-002 | `mitokondri-01-luna.png` | Mitokondri (~1 µm) | Bağlandı (Mikro Dünya V1) |

**Durum (2026-12-01):** Paket A, B ve C teslim edildi ve hepsi Mikro Dünya V1'e bağlandı (D-004). Yeniden üretim gerekmedi; küçük uyumsuzluklar kodla çözüldü.

## Paket A — Ana duraklar

### G-003 · `ribozom-01.png` · Ribozom (~25 nm)
- **İçerik:** Mitokondri matriksindeki bir ribozom: büyük ve küçük alt birim, aralarından geçen mRNA ipliği, çıkış tünelinden uzanan yeni protein zinciri. Yüzeyi yumrulu, yoğun ve moleküler.
- **Kompozisyon:** Tek ribozom, genişliğin yaklaşık %85'ini kaplıyor.
- **Yakınlaşma merkezi:** Yeni protein zincirinin ucunda, genişliğin yaklaşık **%20'si** kadar sakin bir alan. Bir sonraki durak olan protein buraya oturuyor. Bu bilimsel olarak da doğru: Protein ribozomdan doğar.

### G-004 · `protein-01.png` · Protein (~5 nm)
- **İçerik:** Katlanmış tek bir protein, atomların ayrı küreler olarak seçilebildiği dolgu (space-filling) görünümünde. Her atom genişliğin yaklaşık %2'si. Bir ucundan zincir kuyruğu çıkabilir.
- **Kompozisyon:** Yuvarlağımsı, genişliğin yaklaşık %80'i.
- **Yakınlaşma merkezi:** Genişliğin yaklaşık **%6'sı** kadar sakin, düz bir yüzey. Atomu kod çiziyor, çünkü atom ölçeğinde gerçek bir "görüntü" yok (B-101).

## Paket B — Hareketli parçalar (parça sayfaları)

Kurallar: Siyah zemin. Parçalar birbirine değmesin, aralıklı dursun ve her biri bütün olsun (kenardan kesilmesin). Gölge olmasın. Izgara düzeni gerekmez, parçaları kod otomatik ayırıyor. Hareket, dönme ve titreşim koddan geliyor.

### S-001 · `parcalar-hucre.png` · Hücre ölçeği (50–200 nm)
- **12–16 parça:** Farklı boylarda kargolu veziküller (zarlı küreler), protein kompleksi kümeleri, polizomlar (ribozom zincirleri), küçük lipid damlaları.
- **Kullanım:** Hücrenin sitoplazmasında yüzen yapılar (şu an düz daireler).

### S-002 · `parcalar-matriks.png` · Mitokondri içi (10–30 nm)
- **12–16 parça:** Ribozomlar, ATP sentaz (mantar biçimli), enzim kompleksleri, matriks granülleri, küçük mtDNA halkaları.
- **Kullanım:** Mitokondri matriksinde yüzen ve kristaların üzerinde titreşen yapılar.

### S-003 · `parcalar-molekul.png` · Molekül ölçeği (2–10 nm)
- **16–20 parça:** Farklı biçim ve renklerde tekil proteinler (küresel, uzun, çok parçalı), dolgu görünümünde.
- **Kullanım:** Ribozom ve protein duraklarının çevresindeki molekül kalabalığı (B-106).

## Paket C — İsteğe bağlı

### G-005 · `doku-01.png` · Doku (~0,5 mm)
- **İçerik:** Birbirine yaslanmış çok sayıda hücreden oluşan doku kesiti.
- **Yakınlaşma merkezi:** Genişliğin yaklaşık **%6'sı** kadar sakin hücreler arası alan. Hücreyi (G-001) motor buraya yerleştiriyor.

## Görsel gerekmeyenler (kod üretecek)

- Sıvı zemin, peçe ve solmalar; Brown hareketi; mikrotübül ve aktin lifleri.
- Su molekülleri ve iyonlar (çok sayıda ve basit).
- Atom (elektron olasılık bulutu, B-102), atomun içi, çekirdek, proton, kuarklar ve gluonlar, bilinmeyen bölge (köprü).
- Başka evrenlerde renk döndürme.

## Teslim

Luna dosyaları yukarıdaki adlarla tek pakette gönderir ve her biri için üretim aracını ve tarihini yazar. İstem metni varsa eklenir; yoksa `defter/kaynaklar.md` dosyasına "kayıtlı değil" yazılır. İhtiyar Kurt hepsini `deneyler/04-mikro-dunya/` altında **Mikro Dünya V1** olarak tek seferde bağlar.
