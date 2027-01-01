// Zamanlayıcı: GitHub zamanlanmış işleri saatlerce geciktirdiği için maç saatlerinde skor işlerini yarım saatte bir bu betik başlatır.
// Oynanan ya da 7 saat içinde başlayacak maç yoksa hemen biter; o zaman işler kendi zamanlarıyla çalışır.
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const DK = 60e3, SAAT = 60 * DK;
export const ARA = 30 * DK, ONCE = 7 * SAAT, MAC = 3 * SAAT, SURE = 5.3 * SAAT, HABER = 55 * DK; // bir iş en çok 6 saat sürebilir
const an = (t, s) => { const m = /^(\d\d)\.(\d\d)\.(\d{4})$/.exec(t ?? ""), k = /^(\d\d):(\d\d)$/.exec(s ?? ""); return m && k ? Date.parse(`${m[3]}-${m[2]}-${m[1]}T${s}:00+03:00`) : NaN; };

/** Bütün maçların başlama anı ve o maçın skorunu getiren iş. */
export function maclar(tff, avrupa) {
  const X = [];
  for (const l of Object.values(tff?.ligler ?? {})) for (const m of l.program ?? []) X.push({ an: an(m.tarih, m.saat), is: "tff-veri.yml" });
  for (const l of Object.values(avrupa?.ligler ?? {})) for (const m of l.mac ?? []) X.push({ an: an(m[4], m[5]), is: "avrupa-veri.yml" });
  return X.filter((m) => !isNaN(m.an)).sort((a, b) => a.an - b.an);
}
export const suren = (M, t) => [...new Set(M.filter((m) => t >= m.an && t <= m.an + MAC).map((m) => m.is))];
export const siradaki = (M, t) => M.find((m) => m.an > t)?.an ?? Infinity;
export const gerek = (M, t) => suren(M, t).length > 0 || siradaki(M, t) - t <= ONCE;

/** Sürenin sonuna ya da maçlar bitene dek döner; devam edilmesi gerekiyorsa true verir. */
export async function dongu({ oku, calistir, uyu, simdi = Date.now }) {
  const son = simdi() + SURE; let haber = -Infinity;
  for (;;) {
    const M = oku(), t = simdi();
    if (!gerek(M, t)) return false;
    if (t >= son) return true;
    for (const is of suren(M, t)) await calistir(is);
    if (t - haber >= HABER) { await calistir("haber-veri.yml"); haber = t; }
    const ara = suren(M, t).length ? ARA : Math.min(SAAT, siradaki(M, t) + 5 * DK - t);
    await uyu(Math.max(DK, Math.min(ara, son - t)));
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const json = (a) => JSON.parse(readFileSync(new URL(a, import.meta.url), "utf8"));
  const calistir = async (is) => {
    try {
      const r = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/actions/workflows/${is}/dispatches`, { method: "POST", headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, accept: "application/vnd.github+json" }, body: '{"ref":"main"}', signal: AbortSignal.timeout(20000) });
      console.log(new Date().toISOString(), is, r.ok ? "başlatıldı" : `başlatılamadı: ${r.status}`); return r.ok;
    } catch (e) { console.log(new Date().toISOString(), is, "başlatılamadı:", e.message); return false; } // sonraki turda yeniden denenir
  };
  const M = maclar(json("./tff.json"), json("./avrupa.json")), t = Date.now(), s = siradaki(M, t);
  console.log(`Şu an oynanan: ${suren(M, t).join(", ") || "yok"}. Sıradaki maç: ${isFinite(s) ? new Date(s).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" }) : "yok"}.`);
  if (await dongu({ oku: () => M, calistir, uyu: (ms) => new Promise((r) => setTimeout(r, ms)) })) { if (!(await calistir("saat.yml"))) process.exit(1); } else console.log("Yakında maç yok, bitti.");
}
