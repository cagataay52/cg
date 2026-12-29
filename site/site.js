{
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const oku = (k, y) => { try { return JSON.parse(localStorage.getItem("skoragi-site-" + k)) ?? y; } catch (e) { return y; } };
const yaz = (k, v) => { try { localStorage.setItem("skoragi-site-" + k, JSON.stringify(v)); } catch (e) {} };

/* ---------- takımlar: TFF adında geçen parça, görünen ad, kısaltma, iki renk ---------- */
const TAKIM = [["galatasaray","Galatasaray","GS","#a90432","#fdb912"],["fenerbahce","Fenerbahçe","FB","#0b2a6f","#ffe100"],["besiktas","Beşiktaş","BJK","#151515","#ffffff"],["trabzonspor","Trabzonspor","TS","#7b1c2e","#5bb8ea"],["basaksehir","Başakşehir","İBFK","#f26522","#1b2a4a"],["samsunspor","Samsunspor","SAM","#e30613","#ffffff"],["goztepe","Göztepe","GÖZ","#f7c600","#d71920"],["eyupspor","Eyüpspor","EYP","#6a2c91","#f6d000"],["kasimpasa","Kasımpaşa","KSP","#0b2f5c","#ffffff"],["konyaspor","Konyaspor","KON","#00843d","#ffffff"],["antalyaspor","Antalyaspor","ANT","#e2001a","#ffffff"],["alanyaspor","Alanyaspor","ALN","#f39200","#00843d"],["gaziantep","Gaziantep FK","GFK","#c8001e","#151515"],["kayserispor","Kayserispor","KAY","#f5c400","#c8102e"],["rizespor","Rizespor","RİZ","#00843d","#0a5bb8"],["kocaelispor","Kocaelispor","KOC","#00843d","#151515"],["genclerbirligi","Gençlerbirliği","GB","#e30613","#151515"],["karagumruk","Fatih Karagümrük","FKG","#d0101b","#151515"],["erzurumspor","Erzurumspor","ERZ","#0a3d91","#ffffff"],["amed","Amedspor","AMD","#0a8f3c","#e30613"],["corum","Çorum FK","ÇOR","#d7141a","#151515"],["bandirma","Bandırmaspor","BAN","#d71920","#0b2a5c"],["batman","Batman Petrolspor","BAT","#d71920","#ffffff"],["bodrum","Bodrum FK","BOD","#00843d","#ffffff"],["boluspor","Boluspor","BOL","#d71920","#ffffff"],["bursaspor","Bursaspor","BUR","#00843d","#ffffff"],["erokspor","Esenler Erokspor","ERO","#f6d000","#00843d"],["igdir","Iğdır FK","IĞD","#00843d","#ffffff"],["istanbulspor","İstanbulspor","İST","#f6d000","#151515"],["keciorengucu","Keçiörengücü","KEÇ","#5b2a86","#ffffff"],["manisa","Manisa FK","MAN","#151515","#ffffff"],["mardin","Mardin 1969","MAR","#c8102e","#f6d000"],["muglaspor","Muğlaspor","MUĞ","#00843d","#ffffff"],["pendikspor","Pendikspor","PEN","#d71920","#ffffff"],["sariyer","Sarıyer","SAR","#0b2a5c","#ffffff"],["sivasspor","Sivasspor","SİV","#d71920","#ffffff"],["umraniyespor","Ümraniyespor","ÜMR","#d71920","#ffffff"],["van spor","Vanspor","VAN","#d71920","#151515"],["vanspor","Vanspor","VAN","#d71920","#151515"],["ankaragucu","Ankaragücü","ANK","#f6d000","#0b2a6f"],["eskisehirspor","Eskişehirspor","ES","#e30613","#151515"],["sakaryaspor","Sakaryaspor","SAK","#00843d","#151515"],["hatayspor","Hatayspor","HAT","#7b1c2e","#ffffff"],["adana demirspor","Adana Demirspor","ADS","#0b2a6f","#5bb8ea"]];
const kat = (x) => String(x ?? "").toLocaleLowerCase("tr-TR").replace(/[çğıöşüâîû]/g, (m) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" }[m])).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const onb = new Map();
function takim(ham) {
 if (onb.has(ham)) return onb.get(ham);
 const k = kat(ham), t = TAKIM.find((x) => k.includes(x[0]));
 const ad = t ? t[1] : String(ham).replace(/\s+(A\.\s?Ş\.?|FK|SK|JK)$/i, "").toLocaleLowerCase("tr-TR").replace(/(^|\s)(\S)/g, (m, a, c) => a + c.toLocaleUpperCase("tr-TR"));
 const o = t ? { ad, kisa: t[2], a: t[3], b: t[4], dosya: TAKIM.find((x) => x[1] === ad)[0].replace(/ /g, "-") } : { ad, kisa: ad.slice(0, 3).toLocaleUpperCase("tr-TR"), a: "#555b66", b: "#c9cdd6" };
 onb.set(ham, o); return o;
}
const adla = {}; const bilgi = (ad) => adla[ad] || { ad, a: "#555b66", b: "#c9cdd6" };
// kulübün, üstünde beyaz yazı okunan rengi
const isik = (h) => { const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4), n = parseInt(h.slice(1), 16); return 0.2126 * f(n >> 16) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255); };
const renk = (ad) => { const t = bilgi(ad), u = (h) => { const l = isik(h); return l > 0.012 && l <= 0.2; }; return u(t.a) ? t.a : u(t.b) ? t.b : isik(t.a) > 0.2 ? `color-mix(in srgb, ${t.a} 62%, #000)` : "#4b505b"; };
// logo/<kod>.webp büyük, logo/k/<kod>.webp küçük. Logosu olmayan takıma iki renkli kalkan çizilir
const UZAK = {"batman": "https://upload.wikimedia.org/wikipedia/tr/c/c9/Batman_Petrolspor_2023.png", "igdir": "https://upload.wikimedia.org/wikipedia/tr/5/57/I%C4%9Fd%C4%B1r_FK_logo.png", "manisa": "https://upload.wikimedia.org/wikipedia/tr/d/dd/Manisa_FK.png", "mardin": "https://upload.wikimedia.org/wikipedia/tr/4/47/Mardin_1969_SK.png", "muglaspor": "https://upload.wikimedia.org/wikipedia/tr/c/c8/Mu%C4%9Flaspor.png", "umraniyespor": "https://upload.wikimedia.org/wikipedia/tr/7/75/%C3%9Cmraniyespor_Logosu.png", "hatayspor": "https://upload.wikimedia.org/wikipedia/tr/0/08/Hatayspor.png"}; // dosyası sitede olmayan logolar Wikipedia'dan yüklenir
const kalkan = (t) => `<svg class="lg" viewBox="0 0 24 27" aria-hidden="true"><path d="M2 2h20v13c0 6-5 9-10 11C7 24 2 21 2 15z" fill="${t.a}"/><path d="M12 2h10v13c0 6-5 9-10 11z" fill="${t.b}"/><path d="M2 2h20v13c0 6-5 9-10 11C7 24 2 21 2 15z" fill="none" stroke="#fff" stroke-width="1.3"/></svg>`;
const adres = (t, buyuk) => UZAK[t.dosya] || `logo/${buyuk ? "" : "k/"}${t.dosya}.webp`;
const logo = (ad, buyuk) => { const t = bilgi(ad); return t.dosya ? `<img class="lg" src="${adres(t, buyuk)}" data-ad="${esc(ad)}" alt="" decoding="async">` : kalkan(t); };
document.addEventListener("error", (e) => { const i = e.target; if (i.tagName === "IMG" && i.dataset.ad) i.outerHTML = kalkan(bilgi(i.dataset.ad)); }, true);

/* ---------- veri ---------- */
const LIG = { superlig: { ad: "Süper Lig", yer: [[4, "A", "Avrupa kupaları"], [15, ""], [99, "D", "Küme düşme"]] }, birlig: { ad: "1. Lig", yer: [[2, "A", "Süper Lig'e yükselme"], [7, "P", "Play-off"], [16, ""], [99, "D", "Küme düşme"]] } };
let V = null, L = null, lig = oku("lig", "superlig"), tur = "genel", hafta = 1, secili = "", mac = 0, TAH = { ...oku("tahmin", {}), ...(window.claude?.hot?.data?.t || {}) };
if (!LIG[lig]) lig = "superlig";
window.claude?.hot?.snapshot?.(() => ({ t: TAH }));
// editörün yarım saatte bir yenilenen dosyaları: Pages kopyası ile depodaki kopyadan hangisi yeniyse o kullanılır
const VERI = [(/(^|\.)(github\.io|localhost)$/.test(location.hostname) ? ".." : "https://cagataay52.github.io/cg") + "/skor-agi/veri/", "https://raw.githubusercontent.com/cagataay52/cg/main/skor-agi/veri/"];
async function dosyaAl(ad, uygun) {
 const s = await Promise.all(VERI.map((k) => fetch(k + ad, { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).catch(() => null)));
 return s.filter((x) => x && uygun(x)).sort((a, b) => String(b.guncel).localeCompare(String(a.guncel)))[0] || null;
}
function hazirla(j) { // ham lig -> sitenin kullandığı biçim
 const ad = (x) => { const t = takim(x); adla[t.ad] = t; return t.ad; }, prog = new Map((j.program || []).map((m) => [m.id, m]));
 const H = (j.haftalar || []).map((h, i) => h.map((m) => {
  const d = j.maclar?.[m.id] || {}, p = prog.get(m.id) || {}, g = String(d.tarih || p.tarih || "").match(/^(\d+)\.(\d+)\.(\d+)$/), saat = d.saat || p.saat || "";
  return { id: m.id, n: i + 1, ev: ad(m.ev), dep: ad(m.dep), es: m.es ?? d.es ?? p.es ?? null, ds: m.ds ?? d.ds ?? p.ds ?? null, gun: g ? Date.UTC(+g[3], g[2] - 1, +g[1]) : 0, saat, stad: d.stad || "", gol: d.gol || [[], []], kk: d.kirmizi || [[], []] };
 }).sort((a, b) => a.gun - b.gun || a.saat.localeCompare(b.saat)));
 const M = {}; for (const m of H.flat()) if (m.es != null && m.ds != null) { (M[m.ev] ||= []).push({ a: m.es, y: m.ds, ic: 1, r: m.dep, n: m.n }); (M[m.dep] ||= []).push({ a: m.ds, y: m.es, ic: 0, r: m.ev, n: m.n }); }
 return { ad: j.ad, H, M, son: j.sonOynanan || j.buHafta || 1, bu: j.buHafta || 1, gol: (j.gol || []).map((g) => ({ ad: g.ad, takim: ad(g.takim), gol: +g.gol || 0 })), tablo: j.tablo.map((t) => ({ ad: ad(t.t), o: t.o, g: t.g, b: t.b, m: t.m, a: t.a, y: t.y, av: t.av, p: t.p })) };
}
const harf = (m) => (m.a > m.y ? "G" : m.a < m.y ? "M" : "B"), arti = (n) => (n > 0 ? "+" + n : n < 0 ? "−" + -n : "0");
const topla = (ad, M) => { const o = { ad, o: M.length, g: 0, b: 0, m: 0, a: 0, y: 0 }; for (const x of M) { o[{ G: "g", B: "b", M: "m" }[harf(x)]]++; o.a += x.a; o.y += x.y; } o.av = o.a - o.y; o.p = o.g * 3 + o.b; return o; };
const sirala = (T) => T.sort((x, y) => y.p - x.p || y.av - x.av || y.a - x.a || x.ad.localeCompare(y.ad, "tr"));
const form = (M) => `<span class="fm">${M.map((m) => `<b class="${harf(m)}" title="${m.n}. hafta: ${esc(m.r)} ${m.ic ? "(iç saha)" : "(deplasman)"} ${m.a}-${m.y}">${harf(m)}</b>`).join("")}</span>`;
const gunAd = (t) => new Date(t).toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

/* ---------- bölümler ---------- */
const golcu = (m, i) => `<ul>${m.gol[i].map((g) => `<li>${esc(g.ad)} <b>${esc(g.dk)}'</b>${g.tip === "P" ? " penaltı" : g.tip === "K" ? " kendi kalesine" : ""}</li>`).join("")}${m.kk[i].map((g) => `<li class="kk">${esc(g.ad)} <b>${esc(g.dk)}'</b></li>`).join("")}</ul>`;
const gunKisa = (t) => new Date(t).toLocaleDateString("tr-TR", { day: "numeric", month: "long", timeZone: "UTC" });
function sahneCiz() {
 const m = L.H[hafta - 1]?.find((x) => x.id === mac); if (!m) return; const o = m.es != null;
 const yer = (ad) => { const i = L.tablo.findIndex((t) => t.ad === ad); return i < 0 ? "" : `${i + 1}. sırada, ${L.tablo[i].p} puan`; };
 const yan = (ad, s) => `<div class="tm ${s}">${logo(ad, 1)}<h3>${esc(ad)}</h3><p>${yer(ad)}</p></div>`, S = $("#sahne");
 S.style.setProperty("--a", renk(m.ev)); S.style.setProperty("--b", renk(m.dep));
 S.innerHTML = `${yan(m.ev, "ev")}<div class="sr${o ? "" : " u"}"><p>${m.gun ? esc(gunAd(m.gun)) : o ? "" : "Tarih henüz açıklanmadı"}</p><b>${o ? `${m.es}<i>-</i>${m.ds}` : esc(m.saat || "VS")}</b><p>${esc(o && m.saat ? m.saat : "")}${m.stad ? `<br>${esc(m.stad)}` : ""}</p></div>${yan(m.dep, "dep")}`;
 const d = m.gol[0].length + m.gol[1].length + m.kk[0].length + m.kk[1].length; const f = (ad) => `<div>Son 5 maç<br>${form((L.M[ad] || []).slice(-5))}</div>`; const ne = [m.gun ? gunAd(m.gun) : o ? "" : "Tarih henüz açıklanmadı", o && m.saat, m.stad].filter(Boolean).join(", ");
 $("#olay").hidden = !d && o && !ne; $("#olay").classList.toggle("bos", !d && o); $("#olay").innerHTML = `<p class="ne">${esc(ne)}</p>` + (d ? golcu(m, 0) + golcu(m, 1) : o ? "" : f(m.ev) + f(m.dep));
 for (const b of $("#kutu").children) b.setAttribute("aria-pressed", +b.dataset.id === mac);
}
function macCiz() {
 const S = L.H[hafta - 1] || [], oyn = S.some((m) => m.es != null), sen = oku("takim", ""), one = [sen, ...L.tablo.map((t) => t.ad)];
 mac = [...S].sort((x, y) => Math.min(one.indexOf(x.ev) >>> 0, one.indexOf(x.dep) >>> 0) - Math.min(one.indexOf(y.ev) >>> 0, one.indexOf(y.dep) >>> 0))[0]?.id;
 $("#mac-b").textContent = `${hafta}. hafta ${oyn ? "sonuçları" : "maçları"}`; $("#h-sec").value = hafta; $("#h-geri").disabled = hafta <= 1; $("#h-ileri").disabled = hafta >= L.H.length;
 const K = $("#kutu"); K.style.setProperty("--n", S.length || 1); K.style.setProperty("--m", S.length % 3 ? 2 : 3);
 K.innerHTML = S.map((m) => `<button type="button" data-id="${+m.id}" aria-label="${esc(m.ev)} ${m.es != null ? `${m.es}-${m.ds}` : "-"} ${esc(m.dep)}">${logo(m.ev)}<b>${m.es != null ? `${m.es}-${m.ds}` : "–"}</b>${logo(m.dep)}<small>${m.gun ? esc(gunKisa(m.gun)) + (m.es == null && m.saat ? " " + esc(m.saat) : "") : ""}</small></button>`).join("");
 sahneCiz();
}
function tabloCiz() {
 const sec = { ic: (M) => M.filter((m) => m.ic), dis: (M) => M.filter((m) => !m.ic), son: (M) => M.slice(-5) }[tur];
 const T = sec ? sirala(L.tablo.map((t) => topla(t.ad, sec(L.M[t.ad] || [])))) : L.tablo, Y = sec ? [] : LIG[lig].yer, sen = oku("takim", "");
 $("#tablo").innerHTML = T.map((t, i) => { const M = L.M[t.ad] || [], y = Y.find((x) => i < x[0]);
  return `<tr class="${t.ad === sen ? "sen" : ""}"><td class="name"><button class="tk" data-t="${esc(t.ad)}"><i class="no ${y ? y[1] : ""}">${i + 1}</i>${logo(t.ad)}<span>${esc(t.ad)}</span></button></td><td class="a">${t.o}</td><td class="a">${t.g}</td><td class="a">${t.b}</td><td class="a">${t.m}</td><td>${arti(t.av)}</td><td class="p">${t.p}</td><td class="g">${t.a}-${t.y}</td><td class="f">${form((sec && tur !== "son" ? sec(M) : M).slice(-5))}</td></tr>`; }).join("");
 $("#tb").className = tur;
 $("#anah").innerHTML = Y.filter((y) => y[1]).map((y) => `<span><i class="no ${y[1]}"></i>${y[2]}</span>`).join("") + "<span>Takıma basınca sezon karnesi açılır.</span>";
 for (const b of $("#tur").children) b.setAttribute("aria-pressed", b.dataset.v === tur);
}
let G = null;
/* transferler: skor-agi/veri/transfer.json (kaynak Vikipedi). O ligin verisi yoksa bölüm gizli kalır */
let TR = null, trTakim = "", trYon = "gelen", trHep = {};
const DONEM = { ac: Date.UTC(2027, 0, 1), kapa: Date.UTC(2027, 1, 5) }; // TFF: 2026-2027 ikinci transfer ve tescil dönemi
const OK_IKON = (g) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${g ? "M3 12h12M10 7l5 5-5 5M20 4v16" : "M9 12h12M16 7l5 5-5 5M4 4v16"}"/></svg>`;
function transferKur() {
 const T = TR?.ligler?.[lig]?.takimlar, B = {}; for (const [k, v] of Object.entries(T || {})) { const t = takim(k); if (L.tablo.some((x) => x.ad === t.ad)) B[t.ad] = v; }
 const var_ = Object.keys(B).length > 0; L.tr = B; $("#transfer").hidden = !var_; $("nav .trn").hidden = !var_; if (!var_) return;
 const sen = oku("takim", ""), E = L.tablo.map((t) => t.ad).filter((a) => !B[a]), S = L.tablo.map((t) => t.ad).filter((a) => B[a]); trTakim = B[sen] ? sen : S[0]; trHep = {};
 $("#tr-sec").innerHTML = S.map((a) => `<button type="button" data-t="${esc(a)}" aria-label="${esc(a)}" title="${esc(a)}">${logo(a)}</button>`).join("");
 const g = Date.now() + 108e5, k = (t) => gunKisa(t);
 $("#tr-a").textContent = g < DONEM.ac ? `Ara transfer dönemi ${k(DONEM.ac)} - ${k(DONEM.kapa)} arasında.` : g < DONEM.kapa + 864e5 ? `Ara transfer dönemi açık, son gün ${k(DONEM.kapa)}.` : "Transfer dönemi kapandı.";
 const u = /^https:\/\/tr\.wikipedia\.org\//.test(TR.ligler[lig].kaynak) ? TR.ligler[lig].kaynak : "https://tr.wikipedia.org/";
 $("#tr-k").innerHTML = `Kaynak: <a href="${esc(u)}" target="_blank" rel="noopener">Vikipedi</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.tr" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Gönüllüler yazar; geç ya da eksik olabilir.${E.length ? ` Listesi henüz boş takımlar: ${esc(E.join(", "))}.` : ""}`;
 transferCiz();
}
function transferCiz() {
 const T = L.tr[trTakim]; $("#tr-ad").textContent = trTakim; const Y = $("#tr-yon").children;
 const satir = (x, g) => { const t = x.kulup ? takim(x.kulup) : null, d = t?.dosya; if (d) adla[t.ad] = t;
  return `<li>${d ? logo(t.ad) : OK_IKON(g)}<p>${esc(x.ad)}<small>${esc([d && !/U-?\d\d/.test(x.kulup) ? t.ad : x.kulup, x.not].filter(Boolean).join(", "))}</small></p>${x.bedel ? `<b class="${/\d/.test(x.bedel) ? "pr" : ""}">${esc(x.bedel)}</b>` : "<b></b>"}</li>`; };
 const liste = (k, ad) => { const X = T[k] || [], n = trHep[k] ? X.length : 8; return `<div><h4>${ad}<i>${X.length}</i></h4>${X.length ? `<ul>${X.slice(0, n).map((x) => satir(x, k === "gelen")).join("")}</ul>` : `<p class="bs">Kayıt yok.</p>`}${X.length > n ? `<button class="b" type="button" data-hep="${k}">${X.length - n} transfer daha</button>` : ""}</div>`; };
 $("#tr-liste").className = trYon; $("#tr-liste").innerHTML = liste("gelen", "Gelenler") + liste("giden", "Gidenler");
 Y[0].textContent = `Gelenler (${(T.gelen || []).length})`; Y[1].textContent = `Gidenler (${(T.giden || []).length})`;
 for (const b of Y) b.setAttribute("aria-pressed", b.dataset.v === trYon);
 for (const b of $("#tr-sec").children) { const s = b.dataset.t === trTakim; b.setAttribute("aria-pressed", s); if (s) $("#tr-sec").scrollTo({ left: b.offsetLeft - ($("#tr-sec").clientWidth - b.offsetWidth) / 2 }); }
}
function grafikCiz() {
 const svg = $("#cizim"), W = svg.clientWidth, H = svg.clientHeight; if (!L || !W) return;
 const N = L.son, P = L.tablo.map((t) => { const y = Array(N + 1).fill(0); for (const m of L.M[t.ad] || []) if (m.n <= N) y[m.n] += m.a > m.y ? 3 : m.a === m.y ? 1 : 0; for (let i = 1; i <= N; i++) y[i] += y[i - 1]; return { ad: t.ad, y }; });
 const dar = W < 620, sol = 30, sag = dar ? 86 : 230, mx = Math.max(10, ...P.map((p) => p.y[N])), x = (i) => sol + (i / N) * (W - sol - sag), y = (v) => H - 34 - (v / mx) * (H - 52);
 const yol = (p) => p.y.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("");
 const one = P.find((p) => p.ad === secili) || P[0], et = P.filter((p, i) => i < 4 || p === one).map((p) => ({ p, y: y(p.y[N]) })).sort((a, b) => a.y - b.y);
 for (let i = 1; i < et.length; i++) if (et[i].y - et[i - 1].y < 32) et[i].y = et[i - 1].y + 32;
 const tas = et.length ? et[et.length - 1].y - (H - 38) : 0; if (tas > 0) for (let i = et.length - 1; i >= 0; i--) { const u = i === et.length - 1 ? H - 38 : et[i + 1].y - 32; if (et[i].y > u) et[i].y = u; }
 const adim = Math.ceil(N / (dar ? 5 : 9)); let s = "";
 for (let v = 0; v <= mx; v += 10) s += `<path d="M${sol} ${y(v)}H${W - sag}" stroke="#2a2e37"/><text x="${sol - 8}" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
 for (let i = adim; i <= N; i += adim) s += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${i}${W < 900 ? "" : ". hafta"}</text>`;
 s += P.filter((p) => p !== one).map((p) => `<path d="${yol(p)}" fill="none" stroke="${P.indexOf(p) < 4 ? "#a5abb7" : "#434956"}" stroke-width="${P.indexOf(p) < 4 ? 2 : 1.5}" stroke-linejoin="round"/>`).join("");
 s += `<path d="${yol(one)}" fill="none" stroke="#ff6200" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x(N)}" cy="${y(one.y[N])}" r="6" fill="#ff6200" stroke="#15171c" stroke-width="2"/>`;
s += et.map((q) => { const t = bilgi(q.p.ad), X = W - sag + 14; return `${t.dosya ? `<image href="${adres(t)}" x="${X}" y="${q.y - 14}" width="28" height="28"/>` : ""}<text class="${q.p === one ? "x" : "e"}" x="${X + 38}" y="${q.y + 8}">${q.p.y[N]}${dar ? "" : " " + esc(q.p.ad.toLocaleUpperCase("tr-TR"))}</text>`; }).join("");
 svg.innerHTML = s + `<g id="im"></g>`; G = { x, y, N, one, bir: P[0], W, sag };
 for (const b of $("#sec").children) { const s = b.dataset.t === one.ad; b.setAttribute("aria-pressed", s); if (s) $("#sec").scrollTo({ left: b.offsetLeft - ($("#sec").clientWidth - b.offsetWidth) / 2 }); }
 const sr = L.tablo.findIndex((t) => t.ad === one.ad), f = L.tablo[0].p - L.tablo[sr].p;
 $("#yaris-b").textContent = sr ? (f ? `${one.ad} zirvenin ${f} puan gerisinde` : `${one.ad} liderle aynı puanda`) : `${one.ad} ${L.tablo[0].p} puanla zirvede`;
}
function ipucu(e) {
 if (!G) return; const r = $("#cizim").getBoundingClientRect(), i = Math.max(1, Math.min(G.N, Math.round(((e.clientX - r.left - G.x(0)) / (G.x(G.N) - G.x(0))) * G.N))), q = $("#ipucu"), d = [G.one, ...(G.one === G.bir ? [] : [G.bir])];
 $("#im").innerHTML = `<path d="M${G.x(i)} ${G.y(0)}V14" stroke="#f3f4f6" stroke-opacity=".5"/>` + d.map((p, j) => `<circle cx="${G.x(i)}" cy="${G.y(p.y[i])}" r="5" fill="${j ? "#a8aeba" : "#ff6200"}" stroke="#15171c" stroke-width="2"/>`).join("");
 q.innerHTML = `<b>${i}. hafta sonunda</b>${d.map((p) => `${esc(p.ad)}: ${p.y[i]} puan`).join("<br>")}`; q.hidden = false;
 q.style.left = Math.max(0, Math.min(G.W - q.offsetWidth, G.x(i) + (i > G.N / 2 ? -q.offsetWidth - 14 : 14))) + "px";
}
function golCiz() {
 const [k, ...D] = L.gol.slice(0, 12); $("#golcu").hidden = !k; if (!k) return;
 $("#kral").style.setProperty("--a", renk(k.takim)); $("#kral").innerHTML = `${logo(k.takim, 1)}<b>${k.gol}</b><h3>${esc(k.ad)}</h3><p>${esc(k.takim)}</p>`;
 $("#gol").innerHTML = D.map((g) => `<li>${logo(g.takim)}<p>${esc(g.ad)}<i style="width:${(g.gol / k.gol) * 100}%"></i></p><b>${g.gol}</b></li>`).join("");
}
const sonraki = () => L.H.find((h, i) => i >= L.bu - 1 && h.some((m) => m.es == null)) || [];
function hesapKur() {
 const S = sonraki().filter((m) => m.es == null); $("#hesap").hidden = !S.length; document.querySelector('nav a[href="#hesap"]').hidden = !S.length; if (!S.length) return;
 $("#hesap-a").textContent = `${S[0].n}. haftanın skorlarını sen yaz, tablo yeniden dizilsin. Yazdıkların bu cihazda saklanır.`;
 $("#tahmin").innerHTML = S.map((m) => { const t = TAH[m.id] || ["", ""], k = (i, ad) => `<input id="t${m.id}-${i}" data-m="${m.id}" data-i="${i}" inputmode="numeric" maxlength="2" autocomplete="off" value="${esc(t[i])}" aria-label="${esc(ad)} golü">`;
  return `<div class="ty"><label for="t${m.id}-0">${esc(m.ev)}${logo(m.ev)}</label>${k(0, m.ev)}${k(1, m.dep)}<label for="t${m.id}-1">${logo(m.dep)}${esc(m.dep)}</label></div>`; }).join("");
 hesapla();
}
const yazili = () => sonraki().filter((m) => m.es == null && TAH[m.id]?.[0] && TAH[m.id]?.[1]).map((m) => ({ ...m, es: +TAH[m.id][0], ds: +TAH[m.id][1] }));
function hesapla() {
 const Y = yazili(), T = L.tablo.map((t, i) => ({ ...t, once: i })), al = (ad) => T.find((t) => t.ad === ad);
 for (const m of Y) for (const [ad, a, y] of [[m.ev, m.es, m.ds], [m.dep, m.ds, m.es]]) { const t = al(ad); if (!t) continue; t.a += a; t.y += y; t.av += a - y; t.p += a > y ? 3 : a === y ? 1 : 0; }
 // skor yazılmadıysa TFF sırası aynen kalır; eşitlikte de önce TFF sırasına güvenilir
 if (Y.length) T.sort((x, y) => y.p - x.p || y.av - x.av || y.a - x.a || x.once - y.once);
 $("#htablo").innerHTML = T.map((t, i) => { const f = t.once - i; return `<li class="${f > 0 ? "up" : ""}"><i>${i + 1}</i><small>${f > 0 ? "▲ " + f : f < 0 ? "▼ " + -f : ""}</small><span>${logo(t.ad)}${esc(t.ad)}</span><b>${t.p}</b></li>`; }).join("");
 const en = T.map((t, i) => ({ t, i, f: t.once - i })).sort((a, b) => b.f - a.f)[0], f = T[0].p - T[1].p;
 $("#hsonuc").textContent = !Y.length ? "İlk skoru yaz, sıralama değişsin" : en.f > 0 ? `${en.t.ad} ${en.t.once + 1}. sıradan ${en.i + 1}. sıraya çıkıyor` : f ? `Sıra değişmiyor, ${T[0].ad} ${f} puan önde` : `${T[0].ad} ve ${T[1].ad} aynı puanda`;
 $("#t-kopya").disabled = $("#t-sil").disabled = !Y.length;
}
function kartCiz() {
 const S = (L.H[L.son - 1] || []).filter((m) => m.es != null), m = [...S].sort((a, b) => b.es + b.ds - a.es - a.ds)[0], k = L.gol[0];
 $("#kartlar").innerHTML = (m ? `<div class="kt"><div><h3>Maç sonucu</h3><div class="sk" style="--a:${renk(m.ev)};--b:${renk(m.dep)}">${logo(m.ev, 1)}<b>${m.es}-${m.ds}</b>${logo(m.dep, 1)}</div><p class="nm">${esc(m.ev)}<br>${esc(m.dep)}</p></div></div>` : "") +
  `<div class="kt"><div><h3>Puan durumu</h3><div class="sl">${L.tablo.slice(0, 6).map((t) => `<p>${logo(t.ad)}${esc(t.ad)}<b>${t.p}</b></p>`).join("")}</div></div></div>` +
  (k ? `<div class="kt"><div><h3>Gol krallığı</h3><div class="by"><b>${k.gol}</b>${logo(k.takim, 1)}</div><p class="nm o">${esc(k.ad)}</p></div></div>` : "");
}
function takimAc(ad) {
 const i = L.tablo.findIndex((t) => t.ad === ad), t = L.tablo[i], M = L.M[ad] || [], ic = topla(ad, M.filter((m) => m.ic)), dis = topla(ad, M.filter((m) => !m.ic)), sn = L.H.flat().filter((m) => m.es == null && (m.ev === ad || m.dep === ad)).slice(0, 4), sen = oku("takim", "") === ad;
 $("#tkm").innerHTML = `<div class="tb" style="--a:${renk(ad)}">${logo(ad, 1)}<h3 id="tkm-ad">${esc(ad)}</h3><button class="b kp" data-kapat type="button" aria-label="Kapat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="ti">
 <div class="ra">${[[i + 1 + ".", "sıra"], [t.p, "puan"], [t.a, "attığı gol"], [t.y, "yediği gol"]].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join("")}</div>
 <div><h4>Hafta hafta sonuçlar</h4>${form(M)}</div>
 <div><h4>İç saha ve deplasman</h4><ul>${[["İç saha", ic], ["Deplasman", dis]].map(([a, o]) => `<li class="cs">${a}: ${o.p} puan<small>${o.g} galibiyet, ${o.b} beraberlik, ${o.m} mağlubiyet</small></li>`).join("")}</ul></div>
 ${sn.length ? `<div><h4>Sıradaki maçlar</h4><ul>${sn.map((m) => { const e = m.ev === ad, r = e ? m.dep : m.ev; return `<li>${logo(r)}${esc(r)}<small>${m.n}. hafta, ${e ? "iç saha" : "deplasman"}</small></li>`; }).join("")}</ul></div>` : ""}
 <button class="b ${sen ? "" : "d"}" data-sen="${esc(ad)}" type="button">${sen ? "Takımım olmaktan çıkar" : "Takımım olarak seç"}</button></div>`;
 const p = $("#pencere"); if (!p.open) p.showModal(); p.scrollTop = 0;
}
function ligCiz() {
 L = hazirla(V.ligler[lig]?.tablo?.length ? V.ligler[lig] : V.ligler.superlig); hafta = L.bu;
 const sen = oku("takim", ""); secili = L.tablo.some((t) => t.ad === sen) ? sen : L.tablo[0].ad;
 for (const b of $("#lig").children) b.setAttribute("aria-pressed", b.dataset.v === lig);
 $("#h-sec").innerHTML = L.H.map((h, i) => `<option value="${i + 1}">${i + 1}. hafta</option>`).join("");
 $("#sec").innerHTML = L.tablo.map((t) => `<button type="button" data-t="${esc(t.ad)}" title="${esc(t.ad)}" aria-label="${esc(t.ad)}">${logo(t.ad)}</button>`).join("");
 macCiz(); tabloCiz(); grafikCiz(); golCiz(); transferKur(); hesapKur(); kartCiz();
}
const bekle = (ms) => new Promise((r) => setTimeout(r, ms)), ACILDI = performance.now();
async function acilisKapat() { // logo en az 0,9 saniye görünür; ilk maçın logoları için en çok 1,2 saniye daha beklenir
 const a = $("#acilis"); if (!a || a.dataset.son) return; a.dataset.son = 1;
 await Promise.race([Promise.all([...$("#sahne").querySelectorAll("img")].map((i) => i.decode().catch(() => {}))), bekle(1200)]);
 await bekle(Math.max(0, 900 - (performance.now() - ACILDI))); a.classList.add("git"); setTimeout(() => a.remove(), 500);
}
async function basla() {
 $("#hata").hidden = true; V = await dosyaAl("tff.json", (x) => x.ligler?.superlig?.tablo?.length); if (!V) { $("#hata").hidden = false; acilisKapat(); return; }
 const d = new Date(V.guncel); if (!isNaN(d)) $("#zaman").textContent = `Son veri: ${d.toLocaleString("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" })}.`;
 ligCiz(); acilisKapat();
 TR = await dosyaAl("transfer.json", (x) => x.ligler); transferKur();
}

/* ---------- olaylar ---------- */
$("#yeniden").addEventListener("click", basla);
$("#lig").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || !V || b.dataset.v === lig) return; lig = b.dataset.v; yaz("lig", lig); ligCiz(); });
$("#tur").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && L) { tur = b.dataset.v; tabloCiz(); } });
$("#tablo").addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (b) takimAc(b.dataset.t); });
$("#pencere").addEventListener("click", (e) => {
 const s = e.target.closest("[data-sen]"); if (e.target.id === "pencere" || e.target.closest("[data-kapat]")) $("#pencere").close();
 if (s) { const ad = s.dataset.sen, v = oku("takim", "") === ad ? "" : ad; yaz("takim", v); $("#pencere").close(); secili = v || L.tablo[0].ad; tabloCiz(); grafikCiz(); }
});
const haftaGit = (n) => { if (!L) return; hafta = Math.max(1, Math.min(L.H.length, n)); macCiz(); };
$("#h-geri").addEventListener("click", () => haftaGit(hafta - 1)); $("#h-ileri").addEventListener("click", () => haftaGit(hafta + 1));
$("#h-sec").addEventListener("change", (e) => haftaGit(+e.target.value));
$("#sec").addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (b) { secili = b.dataset.t; grafikCiz(); } });
$("#tr-sec").addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (b) { trTakim = b.dataset.t; trHep = {}; transferCiz(); } });
$("#tr-yon").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { trYon = b.dataset.v; transferCiz(); } });
$("#tr-liste").addEventListener("click", (e) => { const b = e.target.closest("[data-hep]"); if (b) { trHep[b.dataset.hep] = 1; transferCiz(); } });
$("#kutu").addEventListener("click", (e) => { const b = e.target.closest("[data-id]"); if (!b) return; mac = +b.dataset.id; sahneCiz(); if ($("#sahne").getBoundingClientRect().bottom < 200) $("#sahne").scrollIntoView({ block: "center" }); });
$("#cizim").addEventListener("pointermove", ipucu); $("#cizim").addEventListener("pointerdown", ipucu);
const ipucuSil = () => { $("#ipucu").hidden = true; const g = $("#im"); if (g) g.innerHTML = ""; };
$("#cizim").addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") ipucuSil(); }); /* dokunmada parmak kalkınca kutu ekranda kalır */
document.addEventListener("pointerdown", (e) => { if (!e.target.closest("#cizim")) ipucuSil(); });
const TEL = matchMedia("(pointer:coarse)").matches, PAYLAS = TEL && !!navigator.share; if (PAYLAS) $("#t-kopya").textContent = "Tahminimi paylaş";
$("#tahmin").addEventListener("input", (e) => { const i = e.target; if (!i.dataset.m) return; i.value = i.value.replace(/\D/g, ""); (TAH[i.dataset.m] ||= ["", ""])[+i.dataset.i] = i.value; yaz("tahmin", TAH); hesapla();
 if (TEL && i.value.length === 1 && String(e.inputType).startsWith("insert")) { const K = [...$("#tahmin").querySelectorAll("input")], s = K[K.indexOf(i) + 1]; if (s && !s.value) s.focus(); } });
$("#tahmin").addEventListener("focusin", (e) => { if (e.target.dataset.m) e.target.select(); });
$("#t-sil").addEventListener("click", () => { for (const m of sonraki()) delete TAH[m.id]; yaz("tahmin", TAH); hesapKur(); });
$("#t-kopya").addEventListener("click", async (e) => {
 const b = e.currentTarget, Y = yazili(), m = `${L.ad} ${Y[0].n}. hafta tahminim:\n${Y.map((x) => `${x.ev} ${x.es}-${x.ds} ${x.dep}`).join("\n")}\n${$("#hsonuc").textContent}\nSkor Ağı: https://skoragi.web.app/`;
 if (PAYLAS) { try { await navigator.share({ text: m }); } catch (er) { /* vazgeçildi */ } return; }
 try { await navigator.clipboard.writeText(m); b.textContent = "Kopyalandı"; } catch (er) { b.textContent = "Kopyalanamadı"; } setTimeout(() => (b.textContent = "Tahminimi kopyala"), 2000);
});

let gw = 0; const grafikG = new ResizeObserver(() => { const w = $("#cizim").clientWidth; if (w !== gw) { gw = w; grafikCiz(); } }); grafikG.observe($("#cizim"));
/* telefondaki alt menüde bulunulan bölüm işaretlenir */
{
 const A = new Map([["maclar", "ust"], ["puan", "puan"], ["golcu", "golcu"], ["transfer", "transfer"], ["yaris", "yaris"], ["hesap", "hesap"]].map(([b, l]) => [b, $(`nav a[href="#${l}"]`)]));
 const isaretle = (id) => { for (const [b, a] of A) b === id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); };
 const goz = new IntersectionObserver((E) => { for (const e of E) if (e.isIntersecting) isaretle(e.target.id); }, { rootMargin: "-40% 0px -59% 0px" });
 for (const b of [...A.keys(), "sayfa"]) goz.observe($("#" + b)); isaretle("maclar");
}
basla();
}
