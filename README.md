# FitPlan – Egzersiz Planlama Uygulaması

React Native, Expo ve Expo Router kullanılarak JavaScript ile geliştirilmiş örnek egzersiz planlama uygulaması.

## Çalıştırma

```bash
npm install
npx expo start --web
```

## Özellikler

- En az üç ekran: ana sayfa, egzersiz detayı ve hakkında
- Expo Router Stack navigasyonu
- `useLocalSearchParams()` ile detay ekranına parametre aktarımı
- `useState` ile ana ekranda egzersiz verisi yönetimi
- Yeni egzersiz ekleme ve egzersiz silme
- `FlatList` ve `renderItem` ile listeleme
- Metin arama ve kategori filtreleme
- `components/` klasöründe yeniden kullanılabilir iki bileşen
- Boş liste mesajı, koşullu render ve aktif filtre stilleri

Veriler uygulama belleğinde tutulur. Uygulama kapatıldığında eklenen kayıtlar kalıcı olarak saklanmaz; ödev gereksiniminde kalıcı depolama zorunlu değildir.
# FitPlan
