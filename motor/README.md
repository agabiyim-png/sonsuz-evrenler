# Sonsuz zoom motoru

## Sürümler

| Sürüm | Dosya | Tarih | Özet |
| --- | --- | --- | --- |
| V0.1 | `sonsuz-evrenler-v0.1.html` | 2026-12-01 | Çirkin iskelet: yer tutucu şekillerle iki yönlü açık sonsuzluk, tohum sistemi |

## V0.1 nasıl çalışıyor?

**1. Konum = onluk sayısı.** Motorun tek bir konum değişkeni var: `P`. `P` bir artınca her şey 10 kat büyür, yani 10 kat yakınlaşmış oluruz. Fare tekerleği, parmak hareketleri ve otomatik yolculuk sadece `P`'yi değiştirir. Logaritmik ölçek budur: Sonsuz büyüklükteki bir yolculuk, sonsuz uzunlukta bir sayı doğrusuna dönüşür.

**2. Döngü.** Bir evrenin insanından bir sonraki evrenin insanına kadar olan yol yaklaşık 48 onluk:

```
İnsan (10^0,2 m) → ... → kuantum sisi (10^-18 m)    18,2 onluk  (Evren n)
köprü: bilinmeyen                                        3 onluk  (gerçek ölçek yok)
yeni evren (10^26,9 m) → ... → bahçe → İnsan            26,7 onluk (Evren n+1)
```

`P` değeri `C ≈ 47,94`'e bölününce hangi döngüde olduğumuz, kalan da döngünün neresinde olduğumuz çıkar (`konumBilgisi`). Döngüler sonsuza kadar tekrar eder ama her döngü **başka bir evrene** aittir: içeri gittikçe evren numarası artar, dışarı gittikçe eksiye düşer.

**3. Tohum sistemi.** `evrenTohumu(n) = karistir(kökTohum, n)`. Bu sayı bir rastgele sayı üretecini başlatır ve evrenin renk tonu, galaksi tipi, gezegen tipi, insanın adı gibi özelliklerini üretir. Aynı sayı her zaman aynı diziyi verdiği için geri dönülen evren hep aynıdır. Kök tohum değişirse bütün sonsuzluk değişir (`?tohum=42`).

**4. Çizim.** Her karede ekrana yakın olan nesneler bulunur (`gorunurNesneler`). Her nesne, ekranı tam kapladığı `p` konumuna sahiptir; ekrandaki yarıçapı `köşegen/2 × 10^(P − p)` olur. Nesneler büyükten küçüğe çizilir; bir nesne, içindeki bir sonraki nesne ekranı doldurdukça solar.

**5. Yol hep merkezden gider.** V0.1'de yakınlaşma her zaman ekranın merkezine doğru. Bu yüzden her nesne, bir sonraki dünya merkezde kalacak şekilde çizilir (ör. insanın eli merkezde, galaksinin çekirdeği solda). Dallanma açık bir soru (A-001).

## Bilinen eksikler

- Görseller bilerek çirkin: renkli daireler ve noktalar.
- Ses yok, sinematik geçiş yok.
- Gerçek telefonda henüz denenmedi.
- Yüzlerce döngü sonra (çok büyük `P`) sayı hassasiyeti azalabilir; V0.1 testinde ±1000 evren sorunsuzdu.

## İnceleme ve test için

Tarayıcı konsolunda `SE` nesnesi var:

```js
SE.konumaGit(SE.donguUzunlugu * 5)   // 5. evrenin insanına atla
SE.evrenOzellik(5)                   // 5. evrenin özellikleri
SE.evrenKodu(-2)                     // dış evrenin kodu
```
