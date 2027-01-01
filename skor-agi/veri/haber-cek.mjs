// Sitedeki haberleri yazar -> skor-agi/veri/haber.json
// haberler: depo sahibinin "Haber yaz" formuyla açtığı kayıtlar. dis: TRT Haber ve TFF başlıkları.
// Dış haberlerden yalnız başlık, tarih ve bağlantı alınır; metin ve fotoğraf alınmaz (TRT Haber kullanım şartları 1.2).
// Kayıt kapatılınca ya da silinince haber siteden kalkar. Başkalarının açtığı kayıtlar okunmaz.
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const YER = new URL("./haber.json", import.meta.url), ENCOK = 60;
const duz = (s) => String(s ?? "").replace(/\r/g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/(\*\*|__)(?=\S)([\s\S]*?\S)\1/g, "$2").replace(/^#{1,6}\s+/gm, "").replace(/[ \t]+$/gm, "").trim();

export function oku(kayit) {
  const P = String(kayit.body ?? "").replace(/\r/g, "").split(/^### (Takım|Haber türü|Haber metni|Kaynak)[ \t]*$/m), A = {};
  for (let i = 1; i < P.length; i += 2) A[P[i]] ??= P[i + 1].trim() === "_No response_" ? "" : duz(P[i + 1]);
  const baslik = duz(kayit.title); if (!baslik || !A["Haber metni"]) return null;
  return { no: kayit.number, baslik, tur: A["Haber türü"] || "Haber", takim: !A["Takım"] || A["Takım"] === "Genel haber" ? "" : A["Takım"], metin: A["Haber metni"], kaynak: A["Kaynak"] || "", tarih: kayit.created_at };
}
export const sec = (kayitlar, sahip) => kayitlar.filter((k) => !k.pull_request && k.state === "open" && k.user?.login === sahip).map(oku).filter(Boolean).sort((a, b) => b.tarih.localeCompare(a.tarih)).slice(0, ENCOK);

// ---- TRT Haber ve TFF
const TRT = "https://www.trthaber.com/spor_articles.rss", TFF = "https://www.tff.org", DISCOK = 60, GUN = 864e5;
const AD = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ccedil: "ç", Ccedil: "Ç", ouml: "ö", Ouml: "Ö", uuml: "ü", Uuml: "Ü", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", ndash: "–", mdash: "—", hellip: "…", acirc: "â", icirc: "î", ucirc: "û" };
const yazi = (h) => String(h ?? "").replace(/<!\[CDATA\[|\]\]>/g, "").replace(/<[^>]+>/g, " ").replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (m, d, x, a) => (d ? String.fromCodePoint(+d) : x ? String.fromCodePoint(parseInt(x, 16)) : AD[a] ?? m)).replace(/\s+/g, " ").trim();
// TRT akışı takım adları arasındaki çizgiyi düşürüyor: "Bayer LeverkusenBeşiktaş maçı", "Shakhtar Donetsk  Fenerbahçe maçı"
const cizgi = (a) => a.replace(/(\p{Ll}{3})(?=\p{Lu}\p{Ll}{3})/gu, "$1-").replace(/(\p{L}) {2,}(?=\p{Lu})/gu, "$1 - ");
const BASKA = /basketbol|voleybol|hentbol|güreş|okçu|formula|\bf1\b|grand prix|\bnba\b|euroleague|tenis|atletizm|yüzme|\bboks|judo|tekvando|karate|halter|cimnastik|bisiklet|motosiklet|ralli|satranç|kayak|eskrim|e-?spor\b|olimpi(?!yakos)|madalya|futsal/i;
const FUTBOL = /futbol|süper lig|1\. lig|şampiyonlar lig|avrupa lig|konferans lig|uluslar .{0,4}lig|türkiye kupası|\btff\b|\buefa\b|\bfifa\b|\bpfdk\b|\bmhk\b|derbi|euro 20|dünya kupası|galatasaray|fenerbahçe|beşiktaş|trabzonspor/i;

export function trtOku(xml) {
  const al = (x, e) => new RegExp(`<${e}>([\\s\\S]*?)</${e}>`).exec(x)?.[1] ?? "";
  return [...String(xml).matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, x]) => {
    const ham = al(x, "title").replace(/<!\[CDATA\[|\]\]>/g, "").trim(), baslik = yazi(cizgi(ham)), adres = yazi(al(x, "link")), an = Date.parse(al(x, "pubDate")), hepsi = baslik + " " + yazi(al(x, "description"));
    return baslik && /^https:\/\/www\.trthaber\.com\/haber\//.test(adres) && !isNaN(an) && FUTBOL.test(hepsi) && !BASKA.test(hepsi) ? { baslik, adres, kaynak: "TRT Haber", tarih: new Date(an).toISOString() } : null;
  }).filter(Boolean);
}
export function tffOku(html) { // ana sayfadaki haber kutuları; taziye, kutlama ve dergi duyuruları alınmaz
  return String(html).split('<div class="n-item haberListesi">').slice(1).map((x) => {
    const no = /ftxtID=(\d+)/.exec(x)?.[1], sayfa = /pageID=(\d+)/.exec(x)?.[1], asil = yazi(/n-title">([\s\S]*?)<\/div>/.exec(x)?.[1]), ozet = yazi(/n-content">([\s\S]*?)<\/div>/.exec(x)?.[1]);
    if (!no || !sayfa || !asil || /tamsaha|taziye|başsağlığı|acımız|anıyoruz|kutlu olsun/i.test(asil)) return null;
    const genel = /^(kamuoyuna duyuru|basın açıklaması|duyuru)$/i.test(asil) && ozet; // başlık bir şey söylemiyorsa ilk cümle yazılır
    return { baslik: genel ? (ozet.length > 110 ? ozet.slice(0, 110).replace(/\s+\S*$/, "") + "…" : ozet) : asil, asil, adres: `${TFF}/default.aspx?pageID=${sayfa}&ftxtID=${no}`, kaynak: "TFF" };
  }).filter(Boolean);
}
export function tffTarih(html, asil) { // haberin kendi sayfasında başlıktan hemen sonra yazar
  const y = yazi(String(html).replace(/<(script|style|title)[\s\S]*?<\/\1>/gi, " ")), son = [...y.matchAll(/(\d{1,2})\.(\d{2})\.(20\d\d)/g)].find((m) => y.slice(0, m.index).trimEnd().endsWith(asil));
  return son ? new Date(`${son[3]}-${son[2]}-${son[1].padStart(2, "0")}T12:00:00+03:00`).toISOString() : null;
}
async function getir(adres, kod) {
  for (let i = 0; ; i++) try {
    const r = await fetch(adres, { headers: { "user-agent": "Mozilla/5.0 (compatible; veri-okuyucu/1.0)", "accept-language": "tr-TR,tr;q=0.9" }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error("yanıt " + r.status); return new TextDecoder(kod).decode(await r.arrayBuffer());
  } catch (e) { if (i >= 2) throw e; await new Promise((x) => setTimeout(x, 4000)); }
}
/** Kaynaklardan biri açılmazsa onun eski başlıkları kalır. */
export async function disAl(eski, al = getir, simdi = Date.now()) {
  const E = (k) => eski.filter((x) => x.kaynak === k); let trt = E("TRT Haber"), tff = E("TFF");
  try { const Y = trtOku(await al(TRT, "utf-8")); if (Y.length) trt = Y; else console.log("TRT Haber: futbol haberi bulunamadı, eskiler kaldı."); } catch (e) { console.log("TRT Haber okunamadı:", e.message); }
  try {
    const Y = tffOku(await al(TFF + "/", "windows-1254")), bilinen = new Map(tff.map((x) => [x.adres, x])); if (!Y.length) console.log("TFF: haber bulunamadı, eskiler kaldı.");
    for (const { asil, ...h } of Y) { let tarih = bilinen.get(h.adres)?.tarih; if (!tarih) try { tarih = tffTarih(await al(h.adres, "windows-1254"), asil); } catch (e) { console.log("TFF haberi açılamadı:", h.adres); } bilinen.set(h.adres, { ...h, tarih: tarih || new Date(simdi).toISOString() }); }
    tff = [...bilinen.values()];
  } catch (e) { console.log("TFF okunamadı:", e.message); }
  return [...trt, ...tff].map((h) => (Date.parse(h.tarih) > simdi ? { ...h, tarih: new Date(simdi).toISOString() } : h)).filter((h) => simdi - Date.parse(h.tarih) < 45 * GUN).sort((a, b) => b.tarih.localeCompare(a.tarih) || (/\d+$/.exec(b.adres)?.[0] ?? 0) - (/\d+$/.exec(a.adres)?.[0] ?? 0)).slice(0, DISCOK);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const depo = process.env.GITHUB_REPOSITORY, sahip = process.env.GITHUB_REPOSITORY_OWNER;
  const r = await fetch(`https://api.github.com/repos/${depo}/issues?state=open&creator=${sahip}&per_page=100`, { headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, accept: "application/vnd.github+json" } });
  if (!r.ok) throw new Error("GitHub yanıtı " + r.status);
  const haberler = sec(await r.json(), sahip), eski = JSON.parse(readFileSync(YER, "utf8")), dis = await disAl(eski.dis ?? []);
  console.log(`Kendi haberleri ${haberler.length}, TRT Haber ${dis.filter((h) => h.kaynak !== "TFF").length}, TFF ${dis.filter((h) => h.kaynak === "TFF").length}.`);
  if (JSON.stringify([eski.haberler, eski.dis ?? []]) === JSON.stringify([haberler, dis])) console.log("Değişiklik yok.");
  else { writeFileSync(YER, JSON.stringify({ guncel: new Date().toISOString(), haberler, dis }, null, 1) + "\n"); console.log("Yazıldı."); }
}
