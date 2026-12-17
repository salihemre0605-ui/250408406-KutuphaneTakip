# Kütüphane Öğrenci Takip Sistemi

**Ders:** BGP 201 Mobil Programlama – 2026-2027 Güz
**Öğrenci:** Ad Soyad – Öğrenci No

## Uygulamanın Amacı

Kütüphane görevlisinin kitapları, öğrencileri ve ödünç verilen kitapları telefondan takip edebilmesini sağlayan React Native uygulaması.

## Özellikler

- [x] Kitap listesi ve kitap detayı
- [x] Öğrenci listesi
- [x] Kütüphane özet ekranı
- [x] Stack + Tab navigasyon, ortak tema dosyası
- [x] Kitap ve öğrenci ekleme formları (doğrulamalı)
- [x] ISBN ile Open Library'den kitap bilgisi getirme
- [x] Listelerde arama ve filtreleme (kitaplarda stok filtresi, öğrencilerde bölüme göre gruplu SectionList)
- [x] Firebase Authentication ile kayıt / giriş / çıkış
- [x] Firestore'da kitap ve öğrenci ekleme, listeleme, adet güncelleme ve silme
- [ ] Ödünç verme / iade

## Kullanılan Kütüphaneler ve API'ler

- React Native (Expo) + TypeScript
- React Navigation (native-stack, bottom-tabs)
- @expo/vector-icons
- Firebase JS SDK (Authentication + Cloud Firestore), @react-native-async-storage/async-storage
- [Open Library Books API](https://openlibrary.org/dev/docs/api/books) ve Covers API (anahtar gerektirmez)

## Kurulum ve Çalıştırma

1. Bağımlılıkları kurun:

   ```bash
   npm install
   ```

2. Firebase ayarları: `.env.example` dosyasını `.env` adıyla kopyalayın ve Firebase konsolundaki web uygulaması bilgileriyle doldurun. `.env` dosyası depoya yüklenmez.
3. Firebase konsolunda **Authentication → E-posta/Şifre** girişini açın, **Firestore Database** oluşturun ve `docs/firestore.rules` dosyasındaki kuralları yapıştırın.
4. Uygulamayı başlatın:

   ```bash
   npx expo start
   ```

   Telefondaki **Expo Go** uygulamasıyla QR kodu okutun.

### Veritabanı yapısı

```
users/{uid}/books/{kitapId}       -> isbn, title, author, totalCopies, availableCopies, createdAt
users/{uid}/students/{ogrenciId}  -> firstName, lastName, studentNo, department, email, createdAt
```

Her görevli yalnızca kendi verisini görür (Firestore kuralları ile).

## Ekran Görüntüleri

_14. haftada eklenecek (en az 5 ekran)._

## Yapay Zekâ Kullanım Beyanı

_Proje geliştirilirken hangi yapay zekâ araçlarının hangi amaçla kullanıldığı buraya yazılacaktır._
