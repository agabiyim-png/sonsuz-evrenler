# Sonsuz Evrenler

An infinite journey through nested universes. Science, philosophy and interactive art.

> Ya her evren başka bir dünyanın en küçük parçası, her küçük parça ise başlı başına bir evrense?

**Sonsuz Evrenler**, iç içe geçmiş evrenler düşüncesini insanlara yaşatmayı amaçlayan interaktif bir eser. Kullanıcı bir insandan başlayıp hücreye, moleküllere, atom altı dünyaya ve oradan yeni bir evrene yakınlaşır. Galaksilerden, yıldızlardan ve bir gezegenden geçip başka bir insana ulaşır. Yolculuğun iki yönde de sonu yoktur.

**Eserin ilkesi:** Bilimin bildiği yerlerde bilimsel gerçekliğe sadık kalmak, henüz cevaplayamadığı yerlerde felsefi düşünceye alan açmak.

**Ekip:** Emmi (fikir, görsel değerlendirme, kullanıcı deneyimi) · Luna (araştırma, görsel üretim, teknik inceleme) · İhtiyar Kurt / Claude (motor, bilimsel notlar).

## Hemen dene

`motor/sonsuz-evrenler-v0.1.html` dosyasını indirip tarayıcıda açman yeterli. İnternet bağlantısı gerekmez.

- **Bilgisayar:** Fare tekerleği ile yakınlaş / uzaklaş. Klavyede ↑ ↓ ve Boşluk (otomatik yolculuk).
- **Telefon:** İki parmakla sıkıştır ya da tek parmakla yukarı / aşağı sürükle.
- **Farklı bir sonsuzluk:** Alttaki kutuya başka bir sayı yazıp "Tohumu değiştir"e bas.

## Depo düzeni

| Klasör | İçerik |
| --- | --- |
| `motor/` | Sonsuz zoom motoru ve teknik notları |
| `olcek-atlasi/` | Yolculuktaki her durağın gerçek boyutu ve kaynağı |
| `defter/kararlar.md` | Kesinleşen kararlar ve gerekçeleri |
| `defter/yol-haritasi.md` | Ortak yol haritası |
| `defter/bilim.md` | Bilimsel iddialar ve doğrulama durumları |
| `defter/kaynaklar.md` | Görsel ve verilerin kaynakları ve lisansları |
| `defter/deneyler.md` | Deneylerin hipotezleri ve sonuçları |
| `deneyler/` | Bağımsız deneylerin kodları |
| `gorseller/` | Ham ve işlenmiş görseller |

## Çalışma düzeni

`main` dalına doğrudan yazılmaz. Her iş ayrı bir geliştirme dalında yapılır (`gelistirme/...`), bir Pull Request ile incelemeye açılır, Luna teknik incelemeyi, Emmi kullanıcı deneyimi değerlendirmesini yapar ve ancak ondan sonra `main` dalına alınır.
