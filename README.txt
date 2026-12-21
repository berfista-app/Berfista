BERFISTA v4 - Çevrimdışı kullanım ve yerel yedekleme

Bu paket mevcut BERFISTA GitHub Pages deposundaki dosyaların üzerine yazılmak üzere hazırlanmıştır.

Yüklenecek dosyalar (hepsi):
- index.html
- app.js
- styles.css
- sw.js
- manifest.webmanifest
- icon-v3.svg
- icon-180-v3.png
- icon-512-v3.png
- berfista-pattern.svg

ÖNEMLİ VERİ GÜVENLİĞİ:
- IndexedDB veritabanı adı berfista-db / records olarak korunmuştur; mevcut cihaz kayıtları silinmez.
- Profil > Yedek oluştur ile fotoğraflar dahil tüm kayıtları JSON dosyasına aktarabilirsiniz. Dosyayı iPhone Dosyalar uygulamasında güvenli bir yerde saklayın.
- Profil > Yedeği geri yükle ile JSON yedeği geri alınabilir. Geri yükleme mevcut cihaz kayıtlarının yerine geçer. Önce güncel yedek alın.
- Yedek dosyası sunucuya gönderilmez; internet olmadan oluşturulur ve geri yüklenir.

ÇEVRİMDIŞI KULLANIM:
- Bu web uygulamasının ilk kurulumu ve yeni sürümü indirmesi için internet gerekir.
- Bir kez yüklenip açıldıktan ve service worker dosyaları önbelleğe aldıktan sonra ana ekrana eklenen BERFISTA çevrimdışı kullanılabilir.
- Çevrimdışı çalışmayı doğrulamak için uygulamayı bir kez açıp birkaç saniye bekleyin, ardından Uçak Modu'nda yeniden açıp deneyin.
- Google Fonts dış kaynağı kaldırıldı; yazı tipleri cihazın yerel yazı tiplerini kullanır.
- Bu PWA yine de yerel/Swift ile yazılmış bir iOS uygulaması değildir; iPhone ana ekranında bağımsız pencere olarak açılır.
