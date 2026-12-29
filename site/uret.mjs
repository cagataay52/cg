// Takım, maç ve haber sayfalarını index.html'deki ortak başlık ve alt bilgiden üretir: node site/uret.mjs
// index.html, site.css, site.js ya da takım listesi değişince çalıştırıp çıkan dosyaları da kaydedin.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";

const S = new URL("./", import.meta.url), D = new URL("../", S), ADRES = "https://skoragi.web.app/";
const al = (y, k = S) => readFileSync(new URL(y, k), "utf8"), koy = (y, m, k = S) => { mkdirSync(new URL("./", new URL(y, k)), { recursive: true }); writeFileSync(new URL(y, k), m); };
const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
const tek = (m, a, b) => { if (m.split(a).length !== 2) throw new Error("index.html içinde bir kez beklenen parça bulunamadı: " + a); return m.replace(a, () => b); };

// ---- dosya sürümleri: betik ya da görünüm değişince telefon eskisini kullanmasın
const js = al("site.js"), css = al("site.css"), iz = (m) => createHash("sha256").update(m).digest("hex").slice(0, 8);
let ana = al("index.html").replace(/site\.css(\?v=\w+)?"/, `site.css?v=${iz(css)}"`).replace(/site\.js(\?v=\w+)?"/, `site.js?v=${iz(js)}"`);
koy("index.html", ana);

// ---- takımlar: ad ve adres kuralı site.js'ten, bu sezonun takımları TFF ve football-data.org verisinden
const K = new Function("document", "esc", js.slice(js.indexOf("/* ---------- takımlar"), js.indexOf("/* ---------- veri")) + ";return { takim, slug };")({ addEventListener() {} }, esc);
const lig = JSON.parse(al("skor-agi/veri/tff.json", D)).ligler, T = [];
for (const k of ["superlig", "birlig"]) for (const t of lig[k].tablo) { const x = K.takim(t.t); if (!x.dosya) throw new Error(`"${t.t}" site.js içindeki TAKIM listesinde yok`); T.push({ ad: x.ad, slug: K.slug(x.ad), lig: lig[k].ad, tr: true }); }
for (const l of Object.values(JSON.parse(al("skor-agi/veri/avrupa.json", D)).ligler)) for (const t of l.takim) { const x = K.takim(t); if (!x.dosya) throw new Error(`"${t}" site.js içindeki TAKIM listesinde yok`); T.push({ ad: x.ad, slug: K.slug(x.ad), lig: l.ad }); }
const ayni = T.find((t, i) => T.findIndex((x) => x.slug === t.slug) !== i); if (ayni) throw new Error("Aynı adrese düşen iki takım: " + ayni.slug);
const EKI = { "Süper Lig": "'deki", "1. Lig": "'deki", "Premier Lig": "'deki", "La Liga": "'daki", "Serie A": "'daki", Bundesliga: "'daki" };

function sayfa({ yol, tur, kok, baslik, aciklama, govde, ek = "", dizin = true }) {
  let m = ana;
  m = m.replace(/<title>.*?<\/title>/, () => `<title>${esc(baslik)}</title>`).replace(/<meta name="claude:search".*\n/, "");
  for (const [ad, d] of [["name=\"description\"", aciklama], ["property=\"og:title\"", baslik], ["property=\"og:description\"", aciklama], ["property=\"og:url\"", ADRES + yol]]) m = m.replace(new RegExp(`(<meta ${ad} content=")[^"]*`), (_, a) => a + esc(d));
  m = tek(m, `<link rel="canonical" href="${ADRES}">`, `<link rel="canonical" href="${ADRES}${yol}">${dizin ? "" : `\n<meta name="robots" content="noindex">`}`);
  m = tek(m, '<body id="ust">', `<body id="ust" data-sayfa="${tur}"${ek}>`);
  m = m.replace(/<main>[\s\S]*<\/main>/, () => `<main>\n<p id="hata" role="alert" hidden>Veriler yüklenemedi. İnternet bağlantını kontrol et. <button class="b" id="yeniden" type="button">Yeniden dene</button></p>\n${govde}\n</main>`);
  // adresler: önce sayfa içi bağlantılar ana sayfaya çevrilir, sonra göreli dosyaların önüne kök yazılır
  const [bas, son] = [m.slice(0, m.indexOf("<main>")), m.slice(m.indexOf("</main>"))], cevir = (x) => x.replace(/<a ([^>]*)href="#ust"/g, `<a $1href="${kok}"`).replace(/aria-label="Skor Ağı, sayfanın başı"/g, 'aria-label="Skor Ağı ana sayfa"').replace(/<a ([^>]*)href="(#[^"]+)"/g, `<a $1href="${kok}$2"`).replace(/(href|src)="(?!https?:|#|\/|\.\.\/)([^"]+)"/g, `$1="${kok}$2"`);
  koy(yol + (yol.endsWith("/") ? "index.html" : ""), cevir(bas) + m.slice(m.indexOf("<main>"), m.indexOf("</main>")) + cevir(son));
}

const YON = `<div class="seg" id="tr-yon" role="group" aria-label="Gelenler ya da gidenler"><button data-v="gelen"></button><button data-v="giden"></button></div>`;
rmSync(new URL("takim/", S), { recursive: true, force: true });
for (const t of T) sayfa({
  yol: `takim/${t.slug}/`, tur: "takim", kok: "../../", ek: ` data-takim="${esc(t.ad)}"`,
  baslik: `${t.ad} fikstürü, sonuçları ve ${t.tr ? "transferleri" : "puan durumu"} | Skor Ağı`, aciklama: `${t.ad} takımının ${t.lig}${EKI[t.lig]} sırası, fikstürü, maç sonuçları${t.tr ? ", golcüleri ve transferleri" : " ve golcüleri"}.`,
  govde: `<section id="th"><div class="w"><div id="th-logo"></div><div><h1>${esc(t.ad)}</h1><p id="t-alt"></p><div id="t-form"></div><button class="b" id="t-sec" type="button">Takımım olarak seç</button></div></div></section>
<div id="t-ic">
<div class="w"><div id="t-ra"></div></div>
<div class="w bl iki">
 <section id="maclar">
  <div class="bas"><h2>Maçları</h2><div class="seg" id="t-yon" role="group" aria-label="Sonuçlar ya da kalan maçlar"><button data-v="son">Sonuçlar</button><button data-v="kal">Kalan maçlar</button></div></div>
  <ul class="fk" id="t-fik"></ul>
 </section>
 <div class="yn">
  <section id="t-sn"></section>
  <section><h2>İç saha, deplasman</h2><ul class="en bir" id="t-id"></ul></section>
  <section id="t-gol" hidden><h2>Golcüleri</h2><ol id="gol"></ol><p class="alt">Gol krallığında ilk 25'e giren oyuncular.</p></section>
 </div>
</div>
<section id="haberler" class="bl" hidden><div class="w"><div class="bas"><h2>Haberleri</h2></div><div id="hb-liste"></div></div></section>
<section id="t-sira" class="yr bl"><div class="w">
 <div class="bas" style="margin-bottom:10px"><h2 id="t-sira-b">Sıralaması</h2></div>
 <p class="alt" style="margin-bottom:14px">Her haftanın sonundaki sırası.</p>
 <div id="grafik"><svg id="cizim" role="img" aria-labelledby="t-sira-b"></svg><div id="ipucu" hidden></div></div>
</div></section>
<section id="transfer" class="bl" hidden><div class="w">
 <div class="bas"><h2>Transferleri</h2></div>
 ${YON}
 <div id="tr-liste"></div>
 <p class="alt" id="tr-k"></p>
</div></section>
</div>`,
});
sayfa({ yol: "takim/", tur: "takimlar", kok: "../", baslik: "Takımlar | Skor Ağı", aciklama: "Süper Lig, 1. Lig, Premier Lig, La Liga, Serie A ve Bundesliga takımlarının fikstürü, sonuçları ve golcüleri.", govde: `<div class="w bl"><h1 class="sb">Takımlar</h1><div class="tka">${[["superlig", "Süper Lig"], ["birlig", "1. Lig"], ["premier", "Premier Lig"], ["laliga", "La Liga"], ["seriea", "Serie A"], ["bundesliga", "Bundesliga"]].map(([k, a]) => `<a class="b" href="#${k}">${a}</a>`).join("")}</div><div id="t-hepsi"></div></div>` });
sayfa({ yol: "mac/", tur: "mac", kok: "../", dizin: false, baslik: "Maç | Skor Ağı", aciklama: "İki takımın formu, gol ortalaması, iç saha ve deplasman gücü yan yana.", govde: `<h1 class="gz">Maç</h1>\n<div id="sahne"></div><div id="olay"></div>\n<div id="m-ic"></div>` });
sayfa({ yol: "haber/", tur: "haber", kok: "../", baslik: "Haberler | Skor Ağı", aciklama: "Skor Ağı'nın futbol haberleri.", govde: `<div class="w bl"><h1 class="sb">Haberler</h1><div id="hb-ic"></div></div>` });
sayfa({ yol: "404.html", tur: "yok", kok: "/", dizin: false, baslik: "Sayfa bulunamadı | Skor Ağı", aciklama: "Aradığın sayfa yok.", govde: `<div class="w bl"><h1 class="sb">Sayfa bulunamadı</h1><p class="alt" style="margin-bottom:22px">Adres yanlış yazılmış ya da sayfa kaldırılmış olabilir.</p><div class="dg"><a class="b d" href="/">Ana sayfa</a><a class="b" href="/takim/">Takımlar</a></div></div>` });

koy("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", "takim/", ...T.map((t) => `takim/${t.slug}/`), "haber/"].map((y) => `<url><loc>${ADRES}${y}</loc></url>`).join("\n")}\n</urlset>\n`);
koy("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${ADRES}sitemap.xml\n`);

// ---- haber yazma formu: GitHub'daki takım listesi de aynı yerden
koy(".github/ISSUE_TEMPLATE/haber.yml", `name: Haber yaz
description: Yazdığın haber birkaç dakika içinde sitede çıkar. Kaldırmak için bu kaydı kapat (Close issue).
body:
  - type: dropdown
    id: takim
    attributes:
      label: Takım
      description: Haberin yanında bu takımın logosu çıkar, haber takımın sayfasında da görünür.
      options:
        - Genel haber
${[true, undefined].flatMap((tr) => T.filter((t) => t.tr === tr).map((t) => t.ad).sort((a, b) => a.localeCompare(b, "tr"))).map((a) => `        - ${a}`).join("\n")}
      default: 0
    validations:
      required: true
  - type: dropdown
    id: tur
    attributes:
      label: Haber türü
      options:
        - Haber
        - Transfer
        - Sakatlık
        - Kadro
        - Açıklama
      default: 0
    validations:
      required: true
  - type: textarea
    id: metin
    attributes:
      label: Haber metni
      description: Düz yazı yaz. Paragraf ayırmak için araya boş satır koy.
    validations:
      required: true
  - type: input
    id: kaynak
    attributes:
      label: Kaynak
      description: Haberi kimden aldın? Örneğin kulübün açıklaması ya da gazetecinin adı. Boş bırakabilirsin.
`, D);
console.log(`${T.length} takım sayfası, takım listesi, maç, haber ve 404 sayfası üretildi.`);
