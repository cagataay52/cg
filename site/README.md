# Skor Ağı web sitesi

Takipçilere açık site: https://skoragi.web.app/ (yedek adres: https://cagataay52.github.io/cg/site/)

- `site/` klasöründe bir şey değişip `main` dalına gelince "Site yayını" işi yeni adrese gönderir. Ayarlar `firebase.json`, ilk kurulum `kurulum/firebase.sh` dosyasında.
- Google'ın ücretsiz planında aylık veri sınırı var; aşılırsa yedek adres çalışmaya devam eder.
- `index.html` sayfa ve görünüm, `site.js` veri, çizimler ve etkileşim. Kurulum ya da derleme gerekmez.
- `site.js` değişince `index.html` sonundaki `site.js?v=...` kısmını da değiştirin; yoksa telefon bir süre eski dosyayı kullanabilir. `firebase.json` ayrıca sayfanın ve betiğin her açılışta yenisinin sorulmasını sağlar.
- Veri `../skor-agi/veri/tff.json` dosyasından gelir. "TFF verisi" işi bu dosyayı yeniledikçe site de yenilenir.
- Transferler `../skor-agi/veri/transfer.json` dosyasından gelir. "Transfer verisi" işi günde üç kez Vikipedi'den okur (CC BY-SA 4.0, bölümün altında kaynak yazar). Listesi Vikipedi'de boş olan takımlar doldurulunca kendiliğinden görünür. 1. Lig için böyle bir sayfa olmadığından bölüm orada gizlidir. Ara transfer tarihleri `site.js` içindeki `DONEM` satırında; her sezon değiştirin.
- Hesaplar: Instagram `skoragi`, TikTok `skor.agi`, X `skor_agi`. Adresler `index.html` içindeki "Bizi takip et" bölümünde; hesap adı değişirse orada (X için ayrıca `twitter:site` satırında) değiştirin.
- Yeni bir takım lige çıkarsa `site.js` içindeki `TAKIM` listesine adını, kısaltmasını ve iki rengini ekleyin, logosunu `logo/` (480 px) ve `logo/k/` (96 px) klasörlerine aynı adla koyun. Logo bulunamazsa takım renginde kalkan çizilir.
- Logolar editördeki `LOGO_URL` listesinden (Wikipedia) alındı ve küçültüldü. Kulüplerin tescilli markalarıdır.
- Skor Ağı logosu `ikon/logo.svg` (işaret ve yazı) ve `ikon/isaret.svg` (yalnız işaret), rengi `#ff6200`. Sayfanın içindeki kopyası `index.html` başındaki `isaret` ve `yazi` çizimleridir.
- `paylasim.png` bağlantı WhatsApp ya da X'te paylaşılınca çıkan görseldir.
