# FitPlan

FitPlan, React Native ve Expo kullanılarak geliştirdiğim basit bir egzersiz planlama uygulamasıdır. Uygulamada egzersizleri listeleyebilir, yeni egzersizler ekleyebilir, mevcut kayıtları silebilir ve egzersizler hakkında detaylı bilgilere ulaşabilirsiniz.

# Nasıl Çalıştırılır?

Projeyi bilgisayarınıza indirdikten sonra terminalden aşağıdaki komutları çalıştırabilirsiniz:

```bash
npm install
npx expo start --web
```

Uygulamada Neler Var?

Ana sayfa, egzersiz detay ve hakkında olmak üzere üç farklı ekran.

Ekranlar arasında geçiş yapmak için Expo Router.

Egzersiz ekleme ve silme.

Egzersizleri listeleme.

İsim üzerinden arama yapma ve kategorilere göre filtreleme.

Egzersiz detaylarını ayrı bir ekranda görüntüleme.

Farklı ekranlarda kullanılabilen iki ortak bileşen.

Arama sonucunda kayıt bulunmadığında boş liste mesajı gösterme.

# Veri Saklama

Eklenen egzersizler uygulama açık olduğu sürece bellekte tutulur. Uygulama kapatıldığında yeni eklenen kayıtlar silinir. Bu projede veritabanı veya kalıcı veri saklama sistemi kullanılmamıştır.
# FitPlan
