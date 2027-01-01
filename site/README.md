# Skor Ağı web sitesi

Takipçilere açık site: https://skoragi.web.app/ (yedek adres: https://cagataay52.github.io/cg/site/)

- `site/` klasöründe bir şey değişip `main` dalına gelince "Site yayını" işi yeni adrese gönderir. Ayarlar `firebase.json`, ilk kurulum `kurulum/firebase.sh` dosyasında.
- Google'ın ücretsiz planında aylık veri sınırı var; aşılırsa yedek adres çalışmaya devam eder.
- `index.html` ana sayfa, `site.css` görünüm (koyu ve açık renkler en üstte), `site.js` veri, çizimler ve etkileşim. Bütün sayfalar aynı `site.js` ve `site.css` dosyasını kullanır.
- `takim/`, `mac/`, `haber/`, `404.html`, `sitemap.xml`, `robots.txt` ve haber formu (`.github/ISSUE_TEMPLATE/haber.yml`) elle yazılmaz, `node site/uret.mjs` üretir. Başlık, menü ve alt bilgi `index.html`'den alınır. `index.html`, `site.css` ya da `site.js` değişince ve yeni sezonda takımlar değişince bu komutu çalıştırıp çıkan dosyaları da kaydedin; `?v=...` sürüm numaralarını da o yazar.
- Maç sayfasının adresi `mac/?id=<TFF maç numarası>`, haberinki `haber/?no=<kayıt numarası>`.
- TRT Haber ve TFF başlıkları `haber.json` içindeki `dis` listesindedir, "Haber verisi" işi yazar. TRT Haber'in kullanım şartları metin ve fotoğraf yayımlamayı yasaklıyor; bu yüzden yalnız siteler için verdiği RSS akışındaki başlık, tarih ve bağlantı kullanılır, haber kendi sitesinde açılır. Futbol dışı haberler `haber-cek.mjs` içindeki `BASKA` ve `FUTBOL` kurallarıyla elenir. TFF içeriği kaynak gösterilerek kullanılabilir ama ticari amaçla kullanılamaz.
- GitHub zamanlanmış işleri saatlerce geciktiriyor. "Zamanlayıcı" işi (`saat.mjs`) maç saatlerinde skor işlerini yarım saatte bir, haber işini saatte bir başlatır; yakında maç yoksa hemen biter.
- Haber yazmak: https://github.com/cagataay52/cg/issues/new?template=haber.yml formunu doldurup gönderin. "Haber verisi" işi haberi `../skor-agi/veri/haber.json` dosyasına yazar, birkaç dakikada sitede çıkar. Düzeltmek için kaydı düzenleyin, kaldırmak için kapatın (Close issue). Yalnız depo sahibinin açtığı kayıtlar yayımlanır. Son 5 günde yazılan kendi haberleriniz listenin başında durur.
- Arama, oyuncularda yalnız gol krallığı listesinde ve transfer listelerinde olanları bulur; tam kadro verisi yok.
- Veri `../skor-agi/veri/tff.json` dosyasından gelir. "TFF verisi" işi bu dosyayı yeniledikçe site de yenilenir.
- Premier Lig, La Liga, Serie A ve Bundesliga `../skor-agi/veri/avrupa.json` dosyasından gelir. "Avrupa verisi" işi öğleden geceye yarım saatte bir football-data.org'un ücretsiz üyeliğinden okur. Anahtar GitHub'daki `FOOTBALL_DATA_KEY` gizli kaydında durur, hiçbir dosyaya yazılmaz. Koşulları gereği alt bilgideki "Football data provided by the Football-Data.org API" satırı kalmalı. Skorlar gecikmeli gelir; stat, hakem ve golü atanlar bu kaynakta yok.
- Yeni sezonda Avrupa liglerine çıkan takımlar için de `TAKIM` listesine satır, `logo/` klasörlerine logo gerekir; eksik takım varsa `uret.mjs` adını söyleyip durur. Avrupa kupası ve küme düşme sıraları `site.js` içindeki `LIG` listesinde.
- Transferler `../skor-agi/veri/transfer.json` dosyasından gelir. "Transfer verisi" işi günde üç kez Vikipedi'den okur (CC BY-SA 4.0, bölümün altında kaynak yazar). Listesi Vikipedi'de boş olan takımlar doldurulunca kendiliğinden görünür. 1. Lig için böyle bir sayfa olmadığından bölüm orada gizlidir. Ara transfer tarihleri `site.js` içindeki `DONEM` satırında; her sezon değiştirin.
- Hesaplar: Instagram `skoragi`, TikTok `skor.agi`, X `skor_agi`. Adresler `index.html` içindeki "Bizi takip et" bölümünde; hesap adı değişirse orada (X için ayrıca `twitter:site` satırında) değiştirin.
- Yeni bir takım lige çıkarsa `site.js` içindeki `TAKIM` listesine adını, kısaltmasını ve iki rengini ekleyin, logosunu `logo/` (480 px) ve `logo/k/` (96 px) klasörlerine aynı adla koyun. Logo bulunamazsa takım renginde kalkan çizilir.
- Logolar editördeki `LOGO_URL` listesinden (Wikipedia) alındı ve küçültüldü. Kulüplerin tescilli markalarıdır.
- Skor Ağı logosu `ikon/logo.svg` (işaret ve yazı) ve `ikon/isaret.svg` (yalnız işaret), rengi `#ff6200`. Sayfanın içindeki kopyası `index.html` başındaki `isaret` ve `yazi` çizimleridir.
- `paylasim.png` bağlantı WhatsApp ya da X'te paylaşılınca çıkan görseldir.

## Yılbaşı teması

İlk açılışta kendiliğinden açık gelir, isteyen kapatır (`localStorage: skoragi-site-yilbasi`). 10 Ocak 2027 gece yarısından sonra tema da düğmeleri de kendiliğinden kaybolur. Tarihi değiştirmek için `index.html` başındaki betikte `Date.UTC(2027,0,10,21)` satırını düzelt, sonra `node site/uret.mjs` çalıştır. Renkler ve süsler `site.css` sonunda, kar ve havai fişek `site.js` içinde "yılbaşı teması" başlığında.
