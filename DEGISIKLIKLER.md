# ZYGSOFT — Sadeleştirme (müşteri/CRM kaldırıldı)

## Kaldırılanlar
- Müşteri girişi, kayıt, şifre sıfırlama, e-posta doğrulama sayfaları ve API'leri
- Müşteri paneli (`/dashboard`), ödeme, deneme (trial), abonelik, destek talebi
- Belge araçları (`/document-tools`, `/api/tools`) ve Dijital Ürünler sayfaları
- Ana sayfadaki panel vitrini, ürün vitrini, Instagram akışı ve ara geçiş bantları
- Blog beğeni ve yorum arayüzü (giriş gerektirdiği için)
- Admin: Kullanıcılar, Ödemeler, Mağaza Ürünleri, Destek Talepleri sayfaları
- Müşteriye yönelik e-posta şablonları (ödeme, doğrulama, şifre, destek)

## Kalanlar
- Genel site: Ana sayfa, Hizmetler, Projeler, Hakkımızda, Blog/Haberler, İletişim
- Admin paneli (`/admin`): Gösterge paneli, Analytics, Blog, Haberler, Projeler, İletişim Talepleri, API Bağlantıları
- Giriş yalnızca `admin` rolü için (`/admin/login`); oturum 12 saat
- Eski müşteri adresleri ana sayfaya 308 ile yönlendirilir (middleware)

## Düzeltilen güvenlik açığı
- `GET /api/apis` giriş yapmadan çağrılabiliyordu; artık yalnızca admin.

## Uygulama
1. Eski `src` klasörünü silin, bu paketteki `src`, `messages`, `next.config.ts`, `package.json`, `start_all.sh` dosyalarını üzerine kopyalayın.
2. `scripts/gift-subscription.js` ve `start_udf_service.sh` dosyalarını silin (artık kullanılmıyor).
3. Admin hesabı yoksa: `npm run seed:admin`
4. `npm run build` ile derleyin.

## Notlar
- Veritabanı şeması (`prisma/schema.prisma`) bilerek değiştirilmedi; müşteri tabloları duruyor, yeni migration gerekmez. İsterseniz sonra temizlenir.
- `python-api` ve `tools` klasörlerine dokunulmadı (siteyle bağları kalktı).
- Paketi `npm run build` ile derleyemedim (bu ortamda paket kurulumu yok). Kodun sözdizimi ve import yolları denetlendi; ilk derlemede çıkan hatayı bana iletin.
