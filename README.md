# E-Ticaret Lab (React Native + Expo)

DummyJSON API üzerinden ürün verilerini çeken, ürün detaylarını ve indirimli fiyatları gösteren, Context API ile ortak sepet yönetimi sağlayan üç ekranlı mobil e-ticaret uygulamasıdır.

## Kullanılan Teknolojiler

- React Native & Expo (SDK 58)
- Expo Router (dosya tabanlı ve dinamik yönlendirme)
- React Context API (`useContext`, `useState`, `useEffect`)
- DummyJSON Products REST API

## Özellikler

- **Ürün Listesi (`app/index.js`):** API'den 20 ürünü listeler, görsel, ad, fiyat ve puan (`rating`) gösterir. Arama kutusu ile `products/search?q=` üzerinden canlı arama yapar. Sepet butonunda toplam ürün adedi görünür.
- **Ürün Detayı (`app/urun/[id].js`):** Dinamik rota parametresiyle seçilen ürünün detaylarını API'den çeker. `discountPercentage` değerine göre indirimli fiyatı hesaplar ve ürünü sepete ekler.
- **Sepet (`app/sepet.js`):** Ortak sepet verisi üzerinde adet artırma, azaltma (en az 1), ürün silme ve toplam tutar hesaplama işlemlerini yapar.

## Kurulum ve Çalıştırma

```bash
npm install
npx expo start --go --clear
```
