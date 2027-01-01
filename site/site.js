{
const $ = (s) => document.querySelector(s);
const SAYFA = document.body.dataset.sayfa || "ana", KOK = new URL(".", document.currentScript.src).href, EK = ""; // sayfalar: ana, takim, takimlar, mac, haber
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const oku = (k, y) => { try { return JSON.parse(localStorage.getItem("skoragi-site-" + k)) ?? y; } catch (e) { return y; } };
const yaz = (k, v) => { try { localStorage.setItem("skoragi-site-" + k, JSON.stringify(v)); } catch (e) {} };

/* ---------- takımlar: TFF adında geçen parça, görünen ad, kısaltma, iki renk ---------- */
const TAKIM = [["galatasaray","Galatasaray","GS","#a90432","#fdb912"],["fenerbahce","Fenerbahçe","FB","#0b2a6f","#ffe100"],["besiktas","Beşiktaş","BJK","#151515","#ffffff"],["trabzonspor","Trabzonspor","TS","#7b1c2e","#5bb8ea"],["basaksehir","Başakşehir","İBFK","#f26522","#1b2a4a"],["samsunspor","Samsunspor","SAM","#e30613","#ffffff"],["goztepe","Göztepe","GÖZ","#f7c600","#d71920"],["eyupspor","Eyüpspor","EYP","#6a2c91","#f6d000"],["kasimpasa","Kasımpaşa","KSP","#0b2f5c","#ffffff"],["konyaspor","Konyaspor","KON","#00843d","#ffffff"],["antalyaspor","Antalyaspor","ANT","#e2001a","#ffffff"],["alanyaspor","Alanyaspor","ALN","#f39200","#00843d"],["gaziantep","Gaziantep FK","GFK","#c8001e","#151515"],["kayserispor","Kayserispor","KAY","#f5c400","#c8102e"],["rizespor","Rizespor","RİZ","#00843d","#0a5bb8"],["kocaelispor","Kocaelispor","KOC","#00843d","#151515"],["genclerbirligi","Gençlerbirliği","GB","#e30613","#151515"],["karagumruk","Fatih Karagümrük","FKG","#d0101b","#151515"],["erzurumspor","Erzurumspor","ERZ","#0a3d91","#ffffff"],["amed","Amedspor","AMD","#0a8f3c","#e30613"],["corum","Çorum FK","ÇOR","#d7141a","#151515"],["bandirma","Bandırmaspor","BAN","#d71920","#0b2a5c"],["batman","Batman Petrolspor","BAT","#d71920","#ffffff"],["bodrum","Bodrum FK","BOD","#00843d","#ffffff"],["boluspor","Boluspor","BOL","#d71920","#ffffff"],["bursaspor","Bursaspor","BUR","#00843d","#ffffff"],["erokspor","Esenler Erokspor","ERO","#f6d000","#00843d"],["igdir","Iğdır FK","IĞD","#00843d","#ffffff"],["istanbulspor","İstanbulspor","İST","#f6d000","#151515"],["keciorengucu","Keçiörengücü","KEÇ","#5b2a86","#ffffff"],["manisa","Manisa FK","MAN","#151515","#ffffff"],["mardin","Mardin 1969","MAR","#c8102e","#f6d000"],["muglaspor","Muğlaspor","MUĞ","#00843d","#ffffff"],["pendikspor","Pendikspor","PEN","#d71920","#ffffff"],["sariyer","Sarıyer","SAR","#0b2a5c","#ffffff"],["sivasspor","Sivasspor","SİV","#d71920","#ffffff"],["umraniyespor","Ümraniyespor","ÜMR","#d71920","#ffffff"],["van spor","Vanspor","VAN","#d71920","#151515"],["vanspor","Vanspor","VAN","#d71920","#151515"],["ankaragucu","Ankaragücü","ANK","#f6d000","#0b2a6f"],["eskisehirspor","Eskişehirspor","ES","#e30613","#151515"],["sakaryaspor","Sakaryaspor","SAK","#00843d","#151515"],["hatayspor","Hatayspor","HAT","#7b1c2e","#ffffff"],["adana demirspor","Adana Demirspor","ADS","#0b2a6f","#5bb8ea"],
 ["arsenal","Arsenal","ARS","#ef0107","#ffffff"],
 ["manchester city","Manchester City","MCI","#6cabdd","#1c2c5b"],
 ["manchester united","Manchester United","MUN","#da291c","#fbe122"],
 ["brighton","Brighton","BHA","#0057b8","#ffffff"],
 ["leeds","Leeds United","LEE","#1d428a","#ffcd00"],
 ["liverpool","Liverpool","LIV","#c8102e","#ffffff"],
 ["aston villa","Aston Villa","AVL","#670e36","#95bfe5"],
 ["brentford","Brentford","BRE","#d20000","#ffffff"],
 ["chelsea","Chelsea","CHE","#034694","#ffffff"],
 ["newcastle","Newcastle","NEW","#2b2829","#ffffff"],
 ["hull city","Hull City","HUL","#f18a01","#241f20"],
 ["tottenham","Tottenham","TOT","#132257","#ffffff"],
 ["bournemouth","Bournemouth","BOU","#b50e12","#111111"],
 ["everton","Everton","EVE","#003399","#ffffff"],
 ["nottingham","Nottingham Forest","NFO","#dd0000","#ffffff"],
 ["sunderland","Sunderland","SUN","#d8101f","#ffffff"],
 ["coventry","Coventry City","COV","#5bb4e5","#12305e"],
 ["fulham","Fulham","FUL","#111111","#cc0000"],
 ["crystal palace","Crystal Palace","CRY","#1b458f","#c4122e"],
 ["ipswich","Ipswich Town","IPS","#0044a9","#ffffff"],
 ["espanyol","Espanyol","ESP","#007fc8","#ffffff"],
 ["barcelona","Barcelona","BAR","#a50044","#004d98"],
 ["real madrid","Real Madrid","RMA","#ffffff","#1c3f8b"],
 ["atletico de madrid","Atletico Madrid","ATM","#cb3524","#272e61"],
 ["real betis","Real Betis","BET","#00854a","#ffffff"],
 ["sevilla","Sevilla","SEV","#d4021d","#ffffff"],
 ["athletic club","Athletic Bilbao","ATH","#d50f18","#ffffff"],
 ["villarreal","Villarreal","VIL","#ffe667","#005187"],
 ["real sociedad","Real Sociedad","RSO","#0067b1","#ffffff"],
 ["alaves","Alaves","ALA","#0a4ba0","#ffffff"],
 ["rayo vallecano","Rayo Vallecano","RAY","#e53027","#ffffff"],
 ["santander","Racing Santander","RAC","#00764b","#ffffff"],
 ["la coruna","Deportivo","DEP","#0a6abf","#ffffff"],
 ["osasuna","Osasuna","OSA","#c8102e","#0a346f"],
 ["valencia","Valencia","VAL","#ffffff","#d5341b"],
 ["getafe","Getafe","GET","#004fa3","#ffffff"],
 ["celta de vigo","Celta Vigo","CEL","#8ac3ee","#2f6da8"],
 ["levante","Levante","LEV","#b4053f","#005ca5"],
 ["elche","Elche","ELC","#05642c","#ffffff"],
 ["malaga","Malaga","MLG","#0a5bab","#ffffff"],
 ["lazio","Lazio","LAZ","#87d8f7","#15366f"],
 ["internazionale","Inter","INT","#0b3fa8","#111111"],
 ["ac milan","Milan","MIL","#c5101c","#111111"],
 ["as roma","Roma","ROM","#8e1f2f","#f0bc42"],
 ["como 1907","Como","COM","#1a4fa0","#ffffff"],
 ["juventus","Juventus","JUV","#1c1c1c","#ffffff"],
 ["frosinone","Frosinone","FRO","#ffd800","#004292"],
 ["bologna","Bologna","BOL","#a21c26","#1a2f48"],
 ["atalanta","Atalanta","ATA","#1e71b8","#111111"],
 ["napoli","Napoli","NAP","#12a0d7","#003c82"],
 ["torino","Torino","TOR","#8a1e03","#ffffff"],
 ["monza","Monza","MON","#d0021b","#ffffff"],
 ["cagliari","Cagliari","CAG","#a5122a","#002350"],
 ["genoa","Genoa","GEN","#ad1919","#002037"],
 ["sassuolo","Sassuolo","SAS","#007a43","#111111"],
 ["lecce","Lecce","LEC","#d40f1c","#ffed00"],
 ["fiorentina","Fiorentina","FIO","#50278f","#ffffff"],
 ["udinese","Udinese","UDI","#2a2a2a","#ffffff"],
 ["venezia","Venezia","VEN","#f15a22","#12492f"],
 ["parma","Parma","PAR","#ffd200","#1b4094"],
 ["leverkusen","Leverkusen","B04","#e32221","#111111"],
 ["freiburg","Freiburg","SCF","#c4001f","#ffffff"],
 ["borussia dortmund","Dortmund","BVB","#fde100","#1b1b1b"],
 ["bayern munchen","Bayern Münih","FCB","#dc052d","#0066b2"],
 ["rb leipzig","RB Leipzig","RBL","#0c2a5b","#dd0741"],
 ["augsburg","Augsburg","FCA","#ba3733","#46714d"],
 ["elversberg","Elversberg","ELV","#1d3c7c","#ffffff"],
 ["eintracht frankfurt","Frankfurt","SGE","#d3010c","#111111"],
 ["hoffenheim","Hoffenheim","TSG","#1961b5","#ffffff"],
 ["werder bremen","Werder Bremen","SVW","#1d7a4f","#ffffff"],
 ["fc koln","Köln","KOE","#d8101c","#ffffff"],
 ["mainz","Mainz","M05","#c3141e","#ffffff"],
 ["vfb stuttgart","Stuttgart","VFB","#d8181f","#ffffff"],
 ["hamburger sv","Hamburg","HSV","#0a3f86","#ffffff"],
 ["paderborn","Paderborn","SCP","#005ca8","#111111"],
 ["schalke","Schalke 04","S04","#004d9d","#ffffff"],
 ["union berlin","Union Berlin","FCU","#c8080e","#ffed00"],
 ["monchengladbach","Mönchengladbach","BMG","#1f7a3a","#ffffff"]];
const kat = (x) => String(x ?? "").toLocaleLowerCase("tr-TR").replace(/[çğıöşüâîû]/g, (m) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" }[m])).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const slug = (ad) => kat(ad).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const takimYol = (ad) => `${KOK}takim/${bilgi(ad).dosya ? slug(ad) + "/" : ""}${EK}`, macYol = (id) => `${KOK}mac/${EK}?id=${+id}`, haberYol = (no) => `${KOK}haber/${EK}?no=${+no}`;
const onb = new Map();
function takim(ham) {
 if (onb.has(ham)) return onb.get(ham);
 const k = kat(ham), t = TAKIM.find((x) => kat(x[1]) === k) || TAKIM.find((x) => k.includes(x[0]));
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
const adres = (t, buyuk) => UZAK[t.dosya] || `${KOK}logo/${buyuk ? "" : "k/"}${t.dosya}.webp`;
const logo = (ad, buyuk) => { const t = bilgi(ad); return t.dosya ? `<img class="lg" src="${adres(t, buyuk)}" data-ad="${esc(ad)}" alt="" decoding="async"${buyuk === 0 ? ' loading="lazy"' : ""}>` : kalkan(t); };
document.addEventListener("error", (e) => { const i = e.target; if (i.tagName === "IMG" && i.dataset.ad) i.outerHTML = kalkan(bilgi(i.dataset.ad)); }, true);

/* ---------- veri ---------- */
const LIG = { superlig: { ad: "Süper Lig", yer: [[4, "A", "Avrupa kupaları"], [15, ""], [99, "D", "Küme düşme"]] }, birlig: { ad: "1. Lig", yer: [[2, "A", "Süper Lig'e yükselme"], [7, "P", "Play-off"], [16, ""], [99, "D", "Küme düşme"]] },
 // Avrupa ligleri: skor-agi/veri/avrupa.json. Kupa kazananlar ve ek kontenjan Avrupa sıralarını değiştirebilir
 premier: { ad: "Premier Lig", av: 1, yer: [[4, "A", "Şampiyonlar Ligi"], [5, "P", "Avrupa Ligi"], [17, ""], [99, "D", "Küme düşme"]] },
 laliga: { ad: "La Liga", av: 1, yer: [[4, "A", "Şampiyonlar Ligi"], [6, "P", "Avrupa Ligi, Konferans Ligi"], [17, ""], [99, "D", "Küme düşme"]] },
 seriea: { ad: "Serie A", av: 1, yer: [[4, "A", "Şampiyonlar Ligi"], [6, "P", "Avrupa Ligi, Konferans Ligi"], [17, ""], [99, "D", "Küme düşme"]] },
 bundesliga: { ad: "Bundesliga", av: 1, yer: [[4, "A", "Şampiyonlar Ligi"], [6, "P", "Avrupa Ligi, Konferans Ligi"], [15, ""], [16, "K", "Küme düşme play-off'u"], [99, "D", "Küme düşme"]] } };
let V = null, L = null, HB = null, lig = new URLSearchParams(location.search).get("lig") || oku("lig", "superlig"), tur = "genel", hafta = 1, secili = "", mac = 0, TAH = { ...oku("tahmin", {}), ...(window.claude?.hot?.data?.t || {}) };
if (!LIG[lig]) lig = "superlig";
window.claude?.hot?.snapshot?.(() => ({ t: TAH }));
// editörün yarım saatte bir yenilenen dosyaları: Pages kopyası ile depodaki kopyadan hangisi yeniyse o kullanılır
const VERI = [(/(^|\.)(github\.io|localhost)$/.test(location.hostname) ? KOK + ".." : "https://cagataay52.github.io/cg") + "/skor-agi/veri/", "https://raw.githubusercontent.com/cagataay52/cg/main/skor-agi/veri/"];
const YENILE = performance.getEntriesByType?.("navigation")[0]?.type === "reload";
const YOLDA = {}; const dosyaAl = (ad, uygun) => (YOLDA[ad] ||= dosyaCek(ad, uygun).finally(() => delete YOLDA[ad]));
async function dosyaCek(ad, uygun) { // sayfalar arasında gezerken aynı dosya beş dakika içinde yeniden istenmez; sayfa yenilenirse istenir
 const a = "skoragi-veri-" + ad; try { const o = JSON.parse(sessionStorage.getItem(a)); if (!YENILE && o && Date.now() - o.t < 3e5 && uygun(o.j)) return o.j; } catch (e) {}
 const s = await Promise.all(VERI.map((k) => fetch(k + ad, { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).catch(() => null)));
 const j = s.filter((x) => x && uygun(x)).sort((x, y) => String(y.guncel).localeCompare(String(x.guncel)))[0] || null;
 if (j) try { sessionStorage.setItem(a, JSON.stringify({ t: Date.now(), j })); } catch (e) {}
 return j;
}
const sirayla = (a, b) => (a.gun || 9e15) - (b.gun || 9e15) || a.saat.localeCompare(b.saat) || a.n - b.n;
function ac(l) { // avrupa.json kısa yazılır: [no, hafta, ev, dep, gün, saat, ev golü, dep golü]; TFF dosyasının biçimine açılır
 const H = Array.from({ length: l.hafta }, () => []), maclar = {}; for (const [id, n, e, d, tarih, saat, es, ds] of l.mac) { H[n - 1].push({ id, ev: l.takim[e], dep: l.takim[d], es, ds }); maclar[id] = { tarih, saat }; }
 return { ...l, haftalar: H, maclar, tablo: l.tablo.map((t) => ({ ...t, t: l.takim[t.t] })), gol: l.gol.map((g) => ({ ad: g.ad, takim: l.takim[g.t], gol: g.gol })) };
}
function hazirla(j) { // ham lig -> sitenin kullandığı biçim
 const ad = (x) => { const t = takim(x); adla[t.ad] = t; return t.ad; }, prog = new Map((j.program || []).map((m) => [m.id, m]));
 const H = (j.haftalar || []).map((h, i) => h.map((m) => {
  const d = j.maclar?.[m.id] || {}, p = prog.get(m.id) || {}, g = String(d.tarih || p.tarih || "").match(/^(\d+)\.(\d+)\.(\d+)$/), saat = d.saat || p.saat || "";
  return { id: m.id, n: i + 1, ev: ad(m.ev), dep: ad(m.dep), es: m.es ?? d.es ?? p.es ?? null, ds: m.ds ?? d.ds ?? p.ds ?? null, gun: g ? Date.UTC(+g[3], g[2] - 1, +g[1]) : 0, saat, stad: d.stad || "", hakem: d.hakem || "", gol: d.gol || [[], []], kk: d.kirmizi || [[], []] };
 }).sort(sirayla));
 const O = H.flat().filter((m) => m.es != null && m.ds != null); if (O.every((m) => m.gun)) O.sort(sirayla); // öne alınan maçlar yerine otursun
 const M = {}; for (const m of O) { (M[m.ev] ||= []).push({ id: m.id, a: m.es, y: m.ds, ic: 1, r: m.dep, n: m.n }); (M[m.dep] ||= []).push({ id: m.id, a: m.ds, y: m.es, ic: 0, r: m.ev, n: m.n }); }
 return { ad: j.ad, H, O, M, son: j.sonOynanan || j.buHafta || 1, bu: j.buHafta || 1, gol: (j.gol || []).map((g) => ({ ad: g.ad, takim: ad(g.takim), gol: +g.gol || 0 })), tablo: j.tablo.map((t) => ({ ad: ad(t.t), o: t.o, g: t.g, b: t.b, m: t.m, a: t.a, y: t.y, av: t.av, p: t.p })) };
}
const harf = (m) => (m.a > m.y ? "G" : m.a < m.y ? "M" : "B"), arti = (n) => (n > 0 ? "+" + n : n < 0 ? "−" + -n : "0");
const topla = (ad, M) => { const o = { ad, o: M.length, g: 0, b: 0, m: 0, a: 0, y: 0 }; for (const x of M) { o[{ G: "g", B: "b", M: "m" }[harf(x)]]++; o.a += x.a; o.y += x.y; } o.av = o.a - o.y; o.p = o.g * 3 + o.b; return o; };
const sirala = (T) => T.sort((x, y) => y.p - x.p || y.av - x.av || y.a - x.a || x.ad.localeCompare(y.ad, "tr"));
const form = (M) => `<span class="fm">${M.map((m) => `<b class="${harf(m)}" title="${m.n}. hafta: ${esc(m.r)} ${m.ic ? "(iç saha)" : "(deplasman)"} ${m.a}-${m.y}">${harf(m)}</b>`).join("")}</span>`;
const gunAd = (t) => new Date(t).toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });

/* ---------- bölümler ---------- */
const golcu = (m, i) => `<ul>${m.gol[i].map((g) => `<li>${esc(g.ad)} <b>${esc(g.dk)}'</b>${g.tip === "P" ? " penaltı" : g.tip === "K" ? " kendi kalesine" : ""}</li>`).join("")}${m.kk[i].map((g) => `<li class="kk">${esc(g.ad)} <b>${esc(g.dk)}'</b></li>`).join("")}</ul>`;
const gunKisa = (t) => new Date(t).toLocaleDateString("tr-TR", { day: "numeric", month: "long", timeZone: "UTC" });
const gunKalan = (t) => Math.round((t - Date.parse(new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Istanbul" }))) / 864e5);
const kalan = (t) => { const g = gunKalan(t); return g < 0 ? "" : g === 0 ? "Bugün" : g === 1 ? "Yarın" : `${g} gün kaldı`; };
const siraYaz = (ad) => { const i = L.tablo.findIndex((t) => t.ad === ad); return i < 0 ? "" : `${i + 1}. sırada, ${L.tablo[i].p} puan`; };
function sahneYaz(m, link) {
 const o = m.es != null, S = $("#sahne"), yan = (ad, s) => `<div class="tm ${s}">${logo(ad, 1)}<h3><a href="${esc(takimYol(ad))}">${esc(ad)}</a></h3><p>${siraYaz(ad)}</p></div>`;
 S.style.setProperty("--a", renk(m.ev)); S.style.setProperty("--b", renk(m.dep));
 S.innerHTML = `${yan(m.ev, "ev")}<div class="sr${o ? "" : " u"}"><p>${m.gun ? esc(gunAd(m.gun)) : o ? "" : "Tarih henüz açıklanmadı"}</p><b>${o ? `${m.es}<i>-</i>${m.ds}` : esc(m.saat || "VS")}</b><p>${esc(o && m.saat ? m.saat : "")}${m.stad ? `<br>${esc(m.stad)}` : ""}</p></div>${yan(m.dep, "dep")}`;
 const d = m.gol[0].length + m.gol[1].length + m.kk[0].length + m.kk[1].length, f = (ad) => `<div>Son 5 maç<br>${form((L.M[ad] || []).slice(-5))}</div>`;
 const ne = [m.gun ? gunAd(m.gun) : o ? "" : "Tarih henüz açıklanmadı", o && m.saat, m.stad].filter(Boolean).join(", ");
 const ik = d ? golcu(m, 0) + golcu(m, 1) : o || !link ? "" : f(m.ev) + f(m.dep);
 $("#olay").classList.toggle("bos", !ik && !link); $("#olay").innerHTML = `<p class="ne">${esc(ne)}</p>${ik}${link ? `<a class="mg" href="${esc(macYol(m.id))}">${o ? "Maç sayfası" : "İki takımı karşılaştır"}<span aria-hidden="true">›</span></a>` : ""}`;
}
function sahneCiz() {
 const m = L.H[hafta - 1]?.find((x) => x.id === mac); if (!m) return; sahneYaz(m, true);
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
  return `<tr class="${t.ad === sen ? "sen" : ""}"><td class="name"><a class="tk" href="${esc(takimYol(t.ad))}"><i class="no ${y ? y[1] : ""}">${i + 1}</i>${logo(t.ad)}<span>${esc(t.ad)}</span></a></td><td class="a">${t.o}</td><td class="a">${t.g}</td><td class="a">${t.b}</td><td class="a">${t.m}</td><td>${arti(t.av)}</td><td class="p">${t.p}</td><td class="g">${t.a}-${t.y}</td><td class="f">${form((sec && tur !== "son" ? sec(M) : M).slice(-5))}</td></tr>`; }).join("");
 $("#tb").className = tur;
 $("#anah").innerHTML = Y.filter((y) => y[1]).map((y) => `<span><i class="no ${y[1]}"></i>${y[2]}</span>`).join("") + "<span>Takıma basınca kendi sayfası açılır.</span>";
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
 $("#tr-k").innerHTML = trKaynak(TR.ligler[lig]) + (E.length ? ` Listesi henüz boş takımlar: ${esc(E.join(", "))}.` : "");
 transferCiz();
}
const trSatir = (x, g) => { const t = x.kulup ? takim(x.kulup) : null, d = t?.dosya, kul = d && !/U-?\d\d/.test(x.kulup) ? t.ad : x.kulup; if (d) adla[t.ad] = t;
 return `<li>${d ? logo(t.ad) : OK_IKON(g)}<p>${esc(x.ad)}<small>${esc([kul, x.not].filter(Boolean).join(", "))}</small></p>${x.bedel ? `<b class="${/\d/.test(x.bedel) ? "pr" : ""}">${esc(x.bedel)}</b>` : "<b></b>"}</li>`; };
const trListe = (T, k, ad) => { const X = T[k] || [], n = trHep[k] ? X.length : 8; return `<div><h4>${ad}<i>${X.length}</i></h4>${X.length ? `<ul>${X.slice(0, n).map((x) => trSatir(x, k === "gelen")).join("")}</ul>` : `<p class="bs">Kayıt yok.</p>`}${X.length > n ? `<button class="b" type="button" data-hep="${k}">${X.length - n} transfer daha</button>` : ""}</div>`; };
function trYaz(T) {
 const Y = $("#tr-yon").children, X = $("#tr-liste"); X.className = "trl " + trYon; X.innerHTML = trListe(T, "gelen", "Gelenler") + trListe(T, "giden", "Gidenler");
 Y[0].textContent = `Gelenler (${(T.gelen || []).length})`; Y[1].textContent = `Gidenler (${(T.giden || []).length})`;
 for (const b of Y) b.setAttribute("aria-pressed", b.dataset.v === trYon);
}
const trKaynak = (l) => `Kaynak: <a href="${esc(/^https:\/\/tr\.wikipedia\.org\//.test(l.kaynak) ? l.kaynak : "https://tr.wikipedia.org/")}" target="_blank" rel="noopener">Vikipedi</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.tr" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Gönüllüler yazar; geç ya da eksik olabilir.`;
function trOlay(ciz) {
 $("#tr-yon").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { trYon = b.dataset.v; ciz(); } });
 $("#tr-liste").addEventListener("click", (e) => { const b = e.target.closest("[data-hep]"); if (b) { trHep[b.dataset.hep] = 1; ciz(); } });
}
function transferCiz() {
 $("#tr-ad").textContent = trTakim; trYaz(L.tr[trTakim]);
 for (const b of $("#tr-sec").children) { const s = b.dataset.t === trTakim; b.setAttribute("aria-pressed", s); if (s) $("#tr-sec").scrollTo({ left: b.offsetLeft - ($("#tr-sec").clientWidth - b.offsetWidth) / 2 }); }
}
function grafikCiz() {
 const svg = $("#cizim"), W = svg.clientWidth, H = svg.clientHeight; if (!L || !W) return;
 const N = L.son, P = L.tablo.map((t) => { const y = Array(N + 1).fill(0); for (const m of L.M[t.ad] || []) y[Math.min(m.n, N)] += m.a > m.y ? 3 : m.a === m.y ? 1 : 0; for (let i = 1; i <= N; i++) y[i] += y[i - 1]; return { ad: t.ad, y }; });
 const dar = W < 620, sol = 30, sag = dar ? 86 : 230, mx = Math.max(10, ...P.map((p) => p.y[N])), x = (i) => sol + (i / N) * (W - sol - sag), y = (v) => H - 34 - (v / mx) * (H - 52);
 const yol = (p) => p.y.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("");
 const one = P.find((p) => p.ad === secili) || P[0], et = P.filter((p, i) => i < 4 || p === one).map((p) => ({ p, y: y(p.y[N]) })).sort((a, b) => a.y - b.y);
 for (let i = 1; i < et.length; i++) if (et[i].y - et[i - 1].y < 32) et[i].y = et[i - 1].y + 32;
 const tas = et.length ? et[et.length - 1].y - (H - 38) : 0; if (tas > 0) for (let i = et.length - 1; i >= 0; i--) { const u = i === et.length - 1 ? H - 38 : et[i + 1].y - 32; if (et[i].y > u) et[i].y = u; }
 const adim = Math.ceil(N / (dar ? 5 : 9)); let s = "";
 for (let v = 0; v <= mx; v += 10) s += `<path d="M${sol} ${y(v)}H${W - sag}" style="stroke:var(--ln)"/><text x="${sol - 8}" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
 for (let i = adim; i <= N; i += adim) s += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${i}${W < 900 ? "" : ". hafta"}</text>`;
 s += P.filter((p) => p !== one).map((p) => `<path d="${yol(p)}" fill="none" style="stroke:${P.indexOf(p) < 4 ? "var(--ga)" : "var(--gb)"}" stroke-width="${P.indexOf(p) < 4 ? 2 : 1.5}" stroke-linejoin="round"/>`).join("");
 s += `<path d="${yol(one)}" fill="none" stroke="#ff6200" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x(N)}" cy="${y(one.y[N])}" r="6" fill="#ff6200" stroke-width="2" style="stroke:var(--p)"/>`;
s += et.map((q) => { const t = bilgi(q.p.ad), X = W - sag + 14; return `${t.dosya ? `<image href="${adres(t)}" x="${X}" y="${q.y - 14}" width="28" height="28"/>` : ""}<text class="${q.p === one ? "x" : "e"}" x="${X + 38}" y="${q.y + 8}">${q.p.y[N]}${dar ? "" : " " + esc(q.p.ad.toLocaleUpperCase("tr-TR"))}</text>`; }).join("");
 svg.innerHTML = s + `<g id="im"></g>`; G = { x, y, N, one, bir: P[0], W, sag };
 for (const b of $("#sec").children) { const s = b.dataset.t === one.ad; b.setAttribute("aria-pressed", s); if (s) $("#sec").scrollTo({ left: b.offsetLeft - ($("#sec").clientWidth - b.offsetWidth) / 2 }); }
 const sr = L.tablo.findIndex((t) => t.ad === one.ad), f = L.tablo[0].p - L.tablo[sr].p;
 $("#yaris-b").textContent = sr ? (f ? `${one.ad} zirvenin ${f} puan gerisinde` : `${one.ad} liderle aynı puanda`) : `${one.ad} ${L.tablo[0].p} puanla zirvede`;
}
function ipucu(e) {
 if (!G) return; const r = $("#cizim").getBoundingClientRect(), i = Math.max(1, Math.min(G.N, Math.round(((e.clientX - r.left - G.x(0)) / (G.x(G.N) - G.x(0))) * G.N))), q = $("#ipucu"), d = [G.one, ...(G.one === G.bir ? [] : [G.bir])];
 $("#im").innerHTML = `<path d="M${G.x(i)} ${G.y(0)}V14" stroke-opacity=".5" style="stroke:var(--ink)"/>` + d.map((p, j) => `<circle cx="${G.x(i)}" cy="${G.y(p.y[i])}" r="5" stroke-width="2" style="fill:${j ? "var(--ga)" : "#ff6200"};stroke:var(--p)"/>`).join("");
 q.innerHTML = `<b>${i}. hafta sonunda</b>${d.map((p) => `${esc(p.ad)}: ${p.y[i]} puan`).join("<br>")}`; q.hidden = false;
 q.style.left = Math.max(0, Math.min(G.W - q.offsetWidth, G.x(i) + (i > G.N / 2 ? -q.offsetWidth - 14 : 14))) + "px";
}
function golCiz() {
 const [k, ...D] = L.gol.slice(0, 12); $("#golcu").hidden = $('nav a[href="#golcu"]').hidden = !k; if (!k) return;
 $("#kral").style.setProperty("--a", renk(k.takim)); $("#kral").innerHTML = `${logo(k.takim, 1)}<b>${k.gol}</b><h3>${esc(k.ad)}</h3><p><a href="${esc(takimYol(k.takim))}">${esc(k.takim)}</a></p>`;
 $("#gol").innerHTML = D.map((g) => `<li><a href="${esc(takimYol(g.takim))}" title="${esc(g.takim)}">${logo(g.takim)}</a><p>${esc(g.ad)}<i style="width:${(g.gol / k.gol) * 100}%"></i></p><b>${g.gol}</b></li>`).join("");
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
/* ---------- sezonun enleri ---------- */
const adBag = (ad) => `<a href="${esc(takimYol(ad))}">${logo(ad)}<span>${esc(ad)}</span></a>`;
function enlerCiz() {
 const O = L.O, T = L.tablo; $("#enler").hidden = !O.length; if (!O.length) return;
 const seri = (ad, uy, son) => { let e = 0, s = 0; for (const m of L.M[ad] || []) { s = uy(m) ? s + 1 : 0; e = Math.max(e, s); } return son ? s : e; };
 const en = (ad, ek, f, az) => { const D = T.map((t) => [t.ad, f(t)]), u = Math[az ? "min" : "max"](...D.map((d) => d[1])); return { ad, ek, u, K: D.filter((d) => d[1] === u).map((d) => d[0]) }; };
 const S = [
  en("En çok gol atan", "gol", (t) => t.a), en("En az gol yiyen", "gol", (t) => t.y, 1),
  en("En uzun galibiyet serisi", "maç", (t) => seri(t.ad, (m) => m.a > m.y)), en("Süren yenilmezlik serisi", "maç", (t) => seri(t.ad, (m) => m.a >= m.y, 1)),
  en("Gol yemeden en çok maç bitiren", "maç", (t) => (L.M[t.ad] || []).filter((m) => !m.y).length), en("En çok berabere kalan", "maç", (t) => t.b),
  en("İç sahada en çok puan", "puan", (t) => topla(t.ad, (L.M[t.ad] || []).filter((m) => m.ic)).p), en("Deplasmanda en çok puan", "puan", (t) => topla(t.ad, (L.M[t.ad] || []).filter((m) => !m.ic)).p),
 ].filter((x) => x.u > 0 || x.ad.startsWith("En az"));
 const fark = [...O].sort((a, b) => Math.abs(b.es - b.ds) - Math.abs(a.es - a.ds) || b.es + b.ds - a.es - a.ds || b.n - a.n)[0], top = (m) => m.es + m.ds, enTop = Math.max(...O.map(top)), gollu = O.filter((m) => m !== fark && top(m) === enTop).pop(); // ikisi aynı maçsa tek kart
 $("#en-mac").innerHTML = (gollu ? [["En farklı skor", fark], ["En gollü maç", gollu]] : [["En farklı ve en gollü maç", fark]]).map(([ad, m]) => `<a href="${esc(macYol(m.id))}" style="--a:${renk(m.ev)};--b:${renk(m.dep)}"><h3>${ad}</h3><div>${logo(m.ev, 1)}<b>${m.es}-${m.ds}</b>${logo(m.dep, 1)}</div><p>${esc(m.ev)} - ${esc(m.dep)}, ${m.n}. hafta</p></a>`).join("");
 $("#en-liste").innerHTML = S.map((x) => `<li><b>${x.u}<small>${x.ek}</small></b><div><h3>${x.ad}</h3><p>${x.K.slice(0, 3).map(adBag).join("")}${x.K.length > 3 ? `<span>ve ${x.K.length - 3} takım daha</span>` : ""}</p></div></li>`).join("");
}

/* ---------- haberler: skor-agi/veri/haber.json ----------
   Kendi haberleri sitede açılır; TRT Haber ve TFF başlıkları (adres alanı olanlar) kendi sitelerinde açılır. */
function haberKur(h) { if (!h) return null; const yeni = (x) => Date.now() - Date.parse(x.tarih) < 5 * 864e5, K = h.haberler, X = [...K, ...(h.dis || []).filter((x) => /^https:\/\/www\.(trthaber\.com|tff\.org)\//.test(x.adres))].sort((a, b) => Date.parse(b.tarih) - Date.parse(a.tarih)); return { ...h, haberler: [...X.filter((x) => !x.adres && yeni(x)), ...X.filter((x) => x.adres || !yeni(x))] }; } // son 5 günün kendi haberleri başta
const haberGit = (h) => (h.adres ? `href="${esc(h.adres)}" target="_blank" rel="noopener"` : `href="${esc(haberYol(h.no))}"`);
let ADLAR = null; // başlıkta adı geçen ilk takım
function baslikTakim(b) {
 ADLAR ||= [...new Map(TAKIM.map((t) => [t[1], kat(t[1]).replace(/\b(fk|sk|fc|1969)\b/g, "").trim()]))].filter((x) => x[1].length > 3).map(([ad, k]) => [ad, new RegExp(`(^|[^a-z0-9])${k.replace(/[^a-z0-9 ]/g, ".").replace(/ +/g, " +")}${k.length < 7 ? "(?![a-z0-9])" : ""}`)]);
 const k = kat(b); let ilk = 1e9, ad = ""; for (const [a, r] of ADLAR) { const m = r.exec(k); if (m && m.index < ilk) { ilk = m.index; ad = a; } } return ad;
}
const haberGun = (h) => { const d = new Date(h.tarih); return isNaN(d) ? "" : d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", timeZone: "Europe/Istanbul" }); };
const haberTakim = (h) => { const a = h.takim || (h.adres ? baslikTakim(h.baslik) : ""); if (!a) return ""; const t = takim(a); if (t.dosya) adla[t.ad] = t; return t.dosya ? t.ad : ""; };
const haberKapak = (h) => { const a = haberTakim(h); return a ? `<span class="hk" style="--a:${renk(a)}">${logo(a, 1)}</span>` : h.adres ? `<span class="hk ky" aria-hidden="true">${esc(h.kaynak)}</span>` : `<span class="hk gn"><svg aria-hidden="true"><use href="#isaret"/></svg></span>`; };
const haberSatir = (h) => `<li><a ${haberGit(h)}>${haberKapak(h)}<div><h3>${esc(h.baslik)}</h3><p>${esc([h.adres ? h.kaynak : h.tur, haberGun(h)].filter(Boolean).join(", "))}${h.adres ? `${OK_DIS}<span class="gz">, yeni sekmede açılır</span>` : ""}</p></div></a></li>`;
const OK_DIS = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 5h11v11M19 5L6 18"/></svg>`, haberNot = (X) => (X.some((h) => h.adres) ? `<p class="alt hn">TRT Haber ve TFF başlıklarına basınca haber kendi sitesinde açılır.</p>` : "");
const haberListe = (X) => `<ul class="hl">${X.map(haberSatir).join("")}</ul>`;
function haberAna() { let n = 0; const X = (HB?.haberler || []).filter((h) => h.kaynak !== "TFF" || !h.adres || n++ < 2); // ana sayfada en çok 2 TFF duyurusu
 $("#haberler").hidden = $("nav .hbr").hidden = !X.length; if (X.length) $("#hb-liste").innerHTML = haberListe(X.slice(0, 6)) + haberNot(X.slice(0, 6)); }
function haberSayfa() {
 const X = HB?.haberler || [], no = +new URLSearchParams(location.search).get("no"), h = X.find((x) => x.no && x.no === no), Y = X.filter((x) => x !== h);
 if (!h) { $("#hb-ic").innerHTML = `${no ? `<p class="alt" style="margin-bottom:22px">Bu haber kaldırılmış ya da adresi yanlış.</p>` : ""}${X.length ? `<div>${haberListe(X)}${haberNot(X)}</div>` : `<p class="alt">Henüz haber yok. Güncel paylaşımlar için <a href="https://www.instagram.com/skoragi/" target="_blank" rel="noopener">Instagram'da @skoragi</a>.</p>`}`; return; }
 const a = haberTakim(h); document.title = `${h.baslik} | Skor Ağı`; $("h1").textContent = h.baslik;
 $("#hb-ic").innerHTML = `<article>${haberKapak(h)}<p class="alt">${esc([h.tur, haberGun(h)].filter(Boolean).join(", "))}</p>${String(h.metin).split(/\n\s*\n/).map((p) => `<p>${esc(p.trim()).replace(/\n/g, "<br>")}</p>`).join("")}${h.kaynak ? `<p class="alt">Kaynak: ${esc(h.kaynak)}</p>` : ""}<div class="dg"><button class="b d" type="button" data-paylas>Haberi paylaş</button>${a ? `<a class="b" href="${esc(takimYol(a))}">${esc(a)} sayfası</a>` : ""}</div></article>${Y.length ? `<aside><h2>Diğer haberler</h2>${haberListe(Y.slice(0, 5))}</aside>` : ""}`;
}

/* ---------- paylaşma ---------- */
document.addEventListener("click", async (e) => {
 const b = e.target.closest("[data-paylas]"); if (!b) return; const eski = b.textContent, url = $("link[rel=canonical]").href.split("?")[0] + location.search;
 if (matchMedia("(pointer:coarse)").matches && navigator.share) { try { await navigator.share({ title: document.title, url }); } catch (er) { /* vazgeçildi */ } return; }
 try { await navigator.clipboard.writeText(url); b.textContent = "Bağlantı kopyalandı"; } catch (er) { b.textContent = "Kopyalanamadı"; } setTimeout(() => (b.textContent = eski), 2000);
});

/* ---------- takım sayfası ---------- */
const LG = {}; const ligAl = (k) => (LG[k] ||= V?.ligler?.[k]?.tablo?.length ? hazirla(V.ligler[k]) : null);
const macSatir = (m, ad) => { const ic = m.ev === ad, r = ic ? m.dep : m.ev, o = m.es != null, h = o ? harf({ a: ic ? m.es : m.ds, y: ic ? m.ds : m.es }) : "";
 return `<li><a href="${esc(macYol(m.id))}"><i>${m.n}</i>${logo(r)}<p>${esc(r)}<small>${[ic ? "iç saha" : "deplasman", m.gun ? gunKisa(m.gun) : ""].filter(Boolean).join(", ")}</small></p>${o ? `<b>${m.es}-${m.ds}</b><span class="fm"><b class="${h}">${h}</b></span>` : `<b class="s">${esc(m.saat || "")}</b>`}</a></li>`; };
let tkAd = "", tkYon = "son", SR = null;
function takimSayfa() {
 tkAd = document.body.dataset.takim; adla[tkAd] = takim(tkAd); lig = Object.keys(LIG).find((k) => ligAl(k)?.tablo.some((t) => t.ad === tkAd)); L = lig && ligAl(lig);
 $("#th").style.setProperty("--a", renk(tkAd)); $("#th-logo").innerHTML = logo(tkAd, 1);
 if (!L) { $("#t-alt").textContent = V.avrupa ? "Bu sezon sitedeki liglerde yok." : "Veriler şu an alınamıyor, biraz sonra yeniden dene."; $("#t-ic").hidden = true; return; }
 const i = L.tablo.findIndex((t) => t.ad === tkAd), t = L.tablo[i], M = L.M[tkAd] || [], bu = (m) => m.ev === tkAd || m.dep === tkAd, OY = L.O.filter(bu), KL = L.H.flat().filter((m) => m.es == null && bu(m)).sort(sirayla), sn = KL.find((m) => m.gun || m.n >= L.bu) || KL[0];
 const ic = topla(tkAd, M.filter((m) => m.ic)), dis = topla(tkAd, M.filter((m) => !m.ic)), G = L.gol.filter((g) => g.takim === tkAd);
 $("#t-alt").textContent = `${L.ad}, ${i + 1}. sırada, ${t.p} puan`; $("#t-form").innerHTML = form(M.slice(-5));
 $("#t-ra").innerHTML = [[t.g, "galibiyet"], [t.b, "beraberlik"], [t.m, "mağlubiyet"], [t.a, "attığı gol"], [t.y, "yediği gol"], [arti(t.av), "averaj"]].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join("");
 $("#t-sn").innerHTML = sn ? `<h2>Sıradaki maç</h2><a class="sn" href="${esc(macYol(sn.id))}" style="--a:${renk(sn.ev)};--b:${renk(sn.dep)}">${logo(sn.ev, 1)}<div><b>${sn.gun ? esc(kalan(sn.gun) || gunKisa(sn.gun)) : `${sn.n}. hafta`}</b><p>${esc(sn.ev)} - ${esc(sn.dep)}</p><p>${sn.gun ? esc([gunAd(sn.gun), sn.saat].filter(Boolean).join(", ")) : "Tarih henüz açıklanmadı"}</p></div>${logo(sn.dep, 1)}</a>` : "";
 $("#t-id").innerHTML = [["İç saha", ic], ["Deplasman", dis]].map(([a, o]) => `<li><b>${o.p}<small>puan</small></b><div><h3>${a}</h3><p>${o.g} galibiyet, ${o.b} beraberlik, ${o.m} mağlubiyet</p></div></li>`).join("");
 $("#t-gol").hidden = !G.length; $("#gol").innerHTML = G.map((g) => `<li><p>${esc(g.ad)}<i style="width:${(g.gol / G[0].gol) * 100}%"></i></p><b>${g.gol}</b></li>`).join("");
 const fikstur = () => { const X = tkYon === "son" ? [...OY].reverse() : KL; $("#t-fik").innerHTML = X.map((m) => macSatir(m, tkAd)).join("") || `<li class="bs">Maç yok.</li>`; for (const b of $("#t-yon").children) b.setAttribute("aria-pressed", b.dataset.v === tkYon); };
 if (!M.length) tkYon = "kal"; fikstur(); $("#t-yon").onclick = (e) => { const b = e.target.closest("button"); if (b) { tkYon = b.dataset.v; fikstur(); } };
 const sec = () => { const s = oku("takim", "") === tkAd, b = $("#t-sec"); b.textContent = s ? "Takımım olmaktan çıkar" : "Takımım olarak seç"; b.setAttribute("aria-pressed", s); }; sec();
 $("#t-sec").onclick = () => { yaz("takim", oku("takim", "") === tkAd ? "" : tkAd); sec(); };
 // hafta hafta sıra: her haftanın sonunda tablo yeniden kurulur, son nokta TFF'nin sırasıdır
 const P = L.tablo.map((x) => ({ ad: x.ad, p: 0, av: 0, a: 0 })), y = []; for (let n = 1; n <= L.son; n++) { for (const x of P) for (const m of L.M[x.ad] || []) if (Math.min(m.n, L.son) === n) { x.p += m.a > m.y ? 3 : m.a === m.y ? 1 : 0; x.av += m.a - m.y; x.a += m.a; } y.push(sirala([...P]).findIndex((x) => x.ad === tkAd) + 1); }
 if (y.length) y[y.length - 1] = i + 1; SR = { y, n: L.tablo.length }; $("#t-sira").hidden = y.length < 2; siraCiz(); new ResizeObserver(siraCiz).observe($("#cizim"));
}
function siraCiz() {
 const svg = $("#cizim"), W = svg.clientWidth, H = svg.clientHeight; if (!SR || !W) return; const { y: Y, n } = SR, N = Y.length, sol = 34, sag = 62, x = (i) => sol + (i / (N - 1)) * (W - sol - sag), y = (s) => 16 + ((s - 1) / (n - 1)) * (H - 58), en = Math.min(...Y);
 let s = [1, 5, 10, 15, n].filter((v, i, a) => v <= n && (v === n || n - v > 2) && a.indexOf(v) === i).map((v) => `<path d="M${sol} ${y(v)}H${W - sag}" style="stroke:var(--ln)"/><text x="${sol - 10}" y="${y(v) + 5}" text-anchor="end">${v}</text>`).join("");
 const ad = Math.ceil(N / (W < 620 ? 5 : 9)); for (let i = ad; i <= N; i += ad) s += `<text x="${x(i - 1)}" y="${H - 8}" text-anchor="middle">${i}${W < 900 ? "" : ". hafta"}</text>`;
 s += `<path d="${Y.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("")}" fill="none" stroke="#ff6200" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x(N - 1)}" cy="${y(Y[N - 1])}" r="6" fill="#ff6200" stroke-width="2" style="stroke:var(--p)"/><text class="x" x="${x(N - 1) + 14}" y="${y(Y[N - 1]) + 9}">${Y[N - 1]}.</text>`;
 svg.innerHTML = s + `<g id="im"></g>`; $("#t-sira-b").textContent = Y[N - 1] === en ? (en === 1 ? "Zirvede" : `Sezonun en iyi sırasında: ${en}.`) : `En iyi sırası ${en}., şimdi ${Y[N - 1]}.`;
 SR.ip = (e) => { const r = svg.getBoundingClientRect(), i = Math.max(0, Math.min(N - 1, Math.round(((e.clientX - r.left - sol) / (W - sol - sag)) * (N - 1)))), q = $("#ipucu"), m = (L.M[tkAd] || []).find((z) => z.n === i + 1);
  $("#im").innerHTML = `<path d="M${x(i)} ${y(n)}V10" stroke-opacity=".5" style="stroke:var(--ink)"/><circle cx="${x(i)}" cy="${y(Y[i])}" r="5" fill="#ff6200" stroke-width="2" style="stroke:var(--p)"/>`;
  q.innerHTML = `<b>${i + 1}. hafta sonunda ${Y[i]}. sırada</b>${m ? `${esc(m.r)}: ${m.ic ? `${m.a}-${m.y}` : `${m.y}-${m.a}`}` : "Maç yapmadı"}`; q.hidden = false; q.style.left = Math.max(0, Math.min(W - q.offsetWidth, x(i) + (i > N / 2 ? -q.offsetWidth - 14 : 14))) + "px"; };
}
function takimEk() { // transferler ve takımın haberleri sonradan gelir
 if (!L) return; const T = Object.entries(TR?.ligler?.[lig]?.takimlar || {}).find(([k]) => takim(k).ad === tkAd)?.[1], X = (HB?.haberler || []).filter((h) => haberTakim(h) === tkAd);
 $("#transfer").hidden = !T; if (T) { trYaz(T); $("#tr-k").innerHTML = trKaynak(TR.ligler[lig]); if (!takimEk.o) { takimEk.o = 1; trOlay(() => trYaz(T)); } }
 $("#haberler").hidden = !X.length; if (X.length) $("#hb-liste").innerHTML = haberListe(X.slice(0, 4)) + haberNot(X.slice(0, 4));
}
function takimlarSayfa() { $("#t-hepsi").innerHTML = Object.keys(LIG).map((k) => { const l = ligAl(k); return l ? `<h2 id="${k}">${esc(l.ad)}</h2><ul class="tkl">${l.tablo.map((t, i) => `<li><a href="${esc(takimYol(t.ad))}">${logo(t.ad, 0)}<span>${esc(t.ad)}<small>${i + 1}. sırada, ${t.p} puan</small></span></a></li>`).join("")}</ul>` : ""; }).join(""); }

/* ---------- maç sayfası ---------- */
function macSayfa() {
 const id = +new URLSearchParams(location.search).get("id"); let m = null; for (const k of Object.keys(LIG)) { m = ligAl(k)?.H.flat().find((x) => x.id === id); if (m) { lig = k; L = ligAl(k); break; } }
 if (!m) { $("#m-ic").innerHTML = `<div class="w bl"><h2>Maç bulunamadı</h2><p class="alt" style="margin:14px 0 22px">Adres yanlış olabilir ya da maç başka bir sezona ait.</p><a class="b d" href="${KOK}${EK}">Bütün maçlar</a></div>`; $("#sahne").hidden = $("#olay").hidden = true; return; }
 const o = m.es != null, ad = o ? `${m.ev} ${m.es}-${m.ds} ${m.dep}` : `${m.ev} - ${m.dep}`; document.title = `${ad} | Skor Ağı`; $("h1").textContent = ad; sahneYaz(m, false);
 const B = [["Lig", `${L.ad}, ${m.n}. hafta`], ["Tarih", m.gun ? gunAd(m.gun) + (o || !kalan(m.gun) ? "" : ` (${kalan(m.gun)})`) : o ? "" : "Henüz açıklanmadı"], ["Saat", m.saat], ["Stat", m.stad], ["Hakem", m.hakem]].filter((x) => x[1]);
 const v = (a) => { const t = L.tablo.find((x) => x.ad === a), M = L.M[a] || []; return { t, M, ic: topla(a, M.filter((x) => x.ic)), dis: topla(a, M.filter((x) => !x.ic)), o: t.o || 1 }; }, E = v(m.ev), D = v(m.dep), k1 = (n) => n.toLocaleString("tr-TR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
 const K = [["Puan", E.t.p, D.t.p], ["Galibiyet", E.t.g, D.t.g], ["Maç başına attığı gol", E.t.a / E.o, D.t.a / D.o, 0, k1], ["Maç başına yediği gol", E.t.y / E.o, D.t.y / D.o, 1, k1], ["Gol yemediği maç", E.M.filter((x) => !x.y).length, D.M.filter((x) => !x.y).length], ["Son 5 maçta puan", topla("", E.M.slice(-5)).p, topla("", D.M.slice(-5)).p], ["İç sahada aldığı puan / deplasmanda aldığı puan", E.ic.p, D.dis.p]];
 const cubuk = ([a, x, y, az, f = String]) => { const u = Math.max(x, y) || 1, i = x === y ? 0 : (x > y) !== !!az ? 1 : 2; return `<li><h3>${esc(a)}</h3><div><b class="${i === 1 ? "i" : ""}">${f(x)}</b><span class="c1"><i class="${i === 1 ? "i" : ""}" style="width:${(x / u) * 100}%"></i></span><span class="c2"><i class="${i === 2 ? "i" : ""}" style="width:${(y / u) * 100}%"></i></span><b class="${i === 2 ? "i" : ""}">${f(y)}</b></div></li>`; };
 const diger = L.H.flat().find((x) => x.id !== m.id && [x.ev, x.dep].includes(m.ev) && [x.ev, x.dep].includes(m.dep)), son5 = (a) => { const X = L.O.filter((x) => x.id !== m.id && (x.ev === a || x.dep === a)).slice(-5).reverse(); return `<div><h3>${adBag(a)}</h3><ul class="fk">${X.map((x) => macSatir(x, a)).join("") || `<li class="bs">Henüz maç yok.</li>`}</ul></div>`; };
 $("#m-ic").innerHTML = `<div class="w bl iki"><section><h2>${o ? "Sezonu karşılaştır" : "Maç önü"}</h2><div class="kb">${adBag(m.ev)}${adBag(m.dep)}</div><ul class="kr">${K.map(cubuk).join("")}</ul></section>
 <section><h2>Maç bilgisi</h2><dl class="bg">${B.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>${diger ? `<h3 class="ar">${diger.n < m.n ? "Sezonun ilk maçı" : "Sezonun ikinci maçı"}</h3><ul class="fk"><li><a href="${esc(macYol(diger.id))}"><i>${diger.n}</i>${logo(diger.ev)}<p>${esc(diger.ev)} - ${esc(diger.dep)}<small>${diger.n}. hafta${diger.gun ? ", " + gunKisa(diger.gun) : ""}</small></p>${diger.es != null ? `<b>${diger.es}-${diger.ds}</b>` : ""}</a></li></ul>` : ""}<div class="dg"><button class="b d" type="button" data-paylas>Maçı paylaş</button></div></section></div>
 <section class="yr bl"><div class="w"><h2>Son 5 maçları</h2><div class="s5">${son5(m.ev)}${son5(m.dep)}</div></div></section>`;
}

/* ---------- açık ve koyu görünüm ---------- */
const acikMi = () => document.documentElement.dataset.tema === "acik";
function temaYaz() { const a = acikMi(); $("meta[name=theme-color]").content = document.documentElement.classList.contains("yb") ? (a ? "#e6f0eb" : "#07150f") : a ? "#f2f3f5" : "#0b0c0f"; for (const b of document.querySelectorAll("[data-tema-d]")) { const y = a ? "Koyu görünüm" : "Açık görünüm"; b.setAttribute("aria-label", y); b.title = y; const s = b.querySelector("span"); if (s) s.textContent = y; } }
document.addEventListener("click", (e) => { if (!e.target.closest("[data-tema-d]")) return; if (acikMi()) delete document.documentElement.dataset.tema; else document.documentElement.dataset.tema = "acik"; yaz("tema", acikMi() ? "acik" : "koyu"); temaYaz(); });
temaYaz();

/* ---------- yılbaşı teması ----------
   html.yv (tema günleri) ve html.yb (tema açık) sınıflarını index.html'nin başındaki betik koyar; bitiş tarihi orada. */
if (document.documentElement.classList.contains("yv")) {
 const H = document.documentElement, YENI = Date.UTC(2026, 11, 31, 21), RENK = ["#ff7a1a", "#ffc72e", "#ff4a4a", "#49d17d", "#ffffff", "#5bb8ff"]; // Türkiye'de 1 Ocak 2027 00.00
 const az = matchMedia("(prefers-reduced-motion:reduce)").matches; let tuval, c, G, Y, D, K = [], F = [], sonra = 0, bitis = 0, once = 0, dongu = 0;
 const boyut = () => { G = innerWidth; Y = innerHeight; D = Math.min(devicePixelRatio || 1, 1.5); tuval.width = G * D; tuval.height = Y * D; const n = Math.round(Math.min(90, 22 + G / 18)); while (K.length < n) K.push({ x: Math.random(), y: Math.random() * Y, r: 1 + Math.random() ** 2 * 2.6, f: Math.random() * 6.3 }); K.length = n; };
 const patla = () => { const x = G * (.12 + Math.random() * .76), y = Y * (.12 + Math.random() * .36), r = RENK[Math.floor(Math.random() * RENK.length)], g = Math.min(G, 700) * (.28 + Math.random() * .2); for (let i = 0; i < 44; i++) { const a = i / 44 * 6.283, h = g * (i % 2 ? 1 : .6) * (.9 + Math.random() * .2); F.push({ x, y, vx: Math.cos(a) * h, vy: Math.sin(a) * h, o: 1, r: i % 5 ? r : "#fff" }); } };
 const ciz = (t) => {
  if (!H.classList.contains("yb")) { tuval.remove(); tuval = null; dongu = 0; F = []; return; }
  dongu = requestAnimationFrame(ciz); const d = Math.min(.05, (t - once) / 1000 || 0); once = t; c.setTransform(D, 0, 0, D, 0, 0); c.clearRect(0, 0, G, Y);
  c.fillStyle = acikMi() ? "#8fb0c4" : "#fff"; const s = Math.max(.4, 1 - scrollY / 900); // aşağıda tablo okunurken kar seyrelir
  for (const k of K) { k.y += (14 + k.r * 17) * d; k.f += d * .8; if (k.y > Y + 5) { k.y = -5; k.x = Math.random(); } c.globalAlpha = Math.min(.85, .3 + k.r * .16) * s; c.beginPath(); c.arc(k.x * G + Math.sin(k.f) * (6 + k.r * 5), k.y, k.r, 0, 6.3); c.fill(); }
  if (t < bitis && t > sonra) { patla(); sonra = t + 260 + Math.random() * 380; }
  c.lineWidth = 2.2; c.lineCap = "round"; for (const f of F) { const x = f.x, y = f.y; f.vx *= 1 - 1.5 * d; f.vy = f.vy * (1 - 1.5 * d) + 70 * d; f.x += f.vx * d; f.y += f.vy * d; f.o -= d * .75; if (f.o <= 0) continue; c.globalAlpha = f.o; c.strokeStyle = f.r; c.beginPath(); c.moveTo(x - f.vx * .03, y - f.vy * .03); c.lineTo(f.x, f.y); c.stroke(); } F = F.filter((f) => f.o > 0);
 };
 const kutla = (sn) => { if (dongu) { sonra = 0; bitis = performance.now() + sn * 1000; } };
 const say = () => { const m = $("#yil-m"), k = YENI - Date.now(); if (!m) return; if (k <= 0) { m.textContent = "Mutlu yıllar"; $("#yil-s").textContent = "2027"; return; } const s = Math.ceil(k / 1000), iki = (n) => String(n).padStart(2, "0"); m.textContent = "Yeni yıla"; $("#yil-s").textContent = `${iki(Math.floor(s / 3600))}:${iki(Math.floor(s / 60) % 60)}:${iki(s % 60)}`; setTimeout(() => { say(); if (Date.now() >= YENI) kutla(12); }, (k % 1000) + 15); };
 const uygula = () => { const a = H.classList.contains("yb"), y = a ? "Yılbaşı temasını kaldır" : "Yılbaşı temasını aç"; for (const b of document.querySelectorAll(".yb-d")) { const s = b.querySelector("span"); b.title = y; if (s) s.textContent = a ? "Temayı kaldır" : "Yılbaşı teması"; else b.setAttribute("aria-label", y); } if (a && !az && !tuval) { tuval = document.createElement("canvas"); tuval.id = "kar"; tuval.setAttribute("aria-hidden", "true"); document.body.append(tuval); c = tuval.getContext("2d"); boyut(); dongu = requestAnimationFrame(ciz); } temaYaz(); };
 document.addEventListener("click", (e) => { const b = e.target.closest("[data-yb-d]"); if (!b) return; const a = H.classList.toggle("yb"); yaz("yilbasi", a ? "acik" : "kapali"); uygula(); if (!b.classList.contains("yb-d")) $("header .yb-d").focus({ preventScroll: true }); });
 addEventListener("resize", () => tuval && boyut()); uygula(); say();
 if (SAYFA === "ana" && Date.now() >= YENI && !H.classList.contains("ic")) setTimeout(() => kutla(4), 1500); // yeni yılda siteye her gelişte kısa kutlama
}

/* ---------- arama ---------- */
const ARA = document.createElement("dialog"); ARA.id = "ara"; ARA.setAttribute("aria-label", "Sitede ara");
ARA.innerHTML = `<form method="dialog"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/></svg><input id="ara-y" type="search" placeholder="Takım, oyuncu ya da maç" aria-label="Takım, oyuncu ya da maç ara" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search"><button class="b kp" type="button" data-kapat aria-label="Kapat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></form><div id="ara-s" aria-live="polite"></div>`;
document.body.append(ARA);
let OYN = null; const oyuncular = () => { // gol krallığı ve transfer listelerindeki oyuncular
 const im = !!TR + Object.keys(V.ligler).join(); if (OYN?.im === im) return OYN; const M = new Map(), ekle = (ad, takimi, not) => { const k = kat(ad), o = M.get(k); if (o) { if (!o.not.includes(not)) o.not += ", " + not; } else M.set(k, { ad, k, takim: takimi, not }); };
 for (const l of Object.keys(LIG)) for (const g of ligAl(l)?.gol || []) ekle(g.ad, g.takim, `${g.gol} gol`);
 for (const l of Object.values(TR?.ligler || {})) for (const [t, o] of Object.entries(l.takimlar || {})) { const a = takim(t).ad; for (const x of o.gelen) if (x.bedel !== "Kiradan döndü") ekle(x.ad, a, x.kulup ? `${x.kulup} takımından geldi` : "geldi"); for (const x of o.giden) if (x.bedel !== "Kiradan döndü") ekle(x.ad, a, x.kulup ? `${x.kulup} takımına gitti` : "ayrıldı"); }
 OYN = [...M.values()]; OYN.im = im; return OYN; };
function araCiz() {
 const S = $("#ara-s"); if (!V) { S.innerHTML = `<p class="alt">Veriler yükleniyor…</p>`; return; }
 const s = kat($("#ara-y").value).trim(), T = Object.keys(LIG).flatMap((k) => (ligAl(k)?.tablo || []).map((t, i) => ({ ad: t.ad, k: kat(t.ad), kisa: kat(bilgi(t.ad).kisa), not: `${LIG[k].ad}, ${i + 1}. sırada`, lig: k })));
 if (!s) { S.innerHTML = Object.keys(LIG).filter(ligAl).map((k) => `<h3>${LIG[k].ad}</h3><div class="arl">${T.filter((t) => t.lig === k).map((t) => `<a href="${esc(takimYol(t.ad))}" title="${esc(t.ad)}" aria-label="${esc(t.ad)}">${logo(t.ad, 0)}</a>`).join("")}</div>`).join("") + `<button class="b" data-tema-d type="button">${$("header [data-tema-d] svg").outerHTML}<span></span></button>`; temaYaz(); return; }
 const P = s.split(/[\s-]+/).filter(Boolean), uyar = (k) => P.every((p) => k.split(/\s+/).some((w) => w.startsWith(p))) ? 0 : k.includes(s) ? 1 : 9, sec = (X, n) => X.map((x) => [uyar(x.k), x]).filter((x) => x[0] < 9).sort((a, b) => a[0] - b[0]).slice(0, n).map((x) => x[1]);
 const A = T.filter((t) => t.kisa === s), tk = [...A, ...sec(T, 6).filter((t) => !A.includes(t))], tek = (p) => T.filter((t) => t.kisa === p || (p.length > 1 && t.k.split(" ").some((w) => w.startsWith(p)))).map((t) => t.ad);
 let mc = []; if (P.length > 1) { const X = P.map(tek).filter((x) => x.length); for (const k of Object.keys(LIG)) for (const m of ligAl(k)?.H.flat() || []) if (X.length > 1 && X.some((a, i) => a.includes(m.ev) && X.some((b, j) => i !== j && b.includes(m.dep)))) mc.push(m); }
 if (!mc.length && tk.length === 1) { const l = ligAl(tk[0].lig), bu = (m) => m.ev === tk[0].ad || m.dep === tk[0].ad; mc = [l.O.filter(bu).pop(), l.H.flat().filter((m) => m.es == null && bu(m)).sort(sirayla).find((m) => m.gun || m.n >= l.bu)].filter(Boolean); }
 const oy = sec(oyuncular(), 8), hb = (HB?.haberler || []).filter((h) => uyar(kat(h.baslik)) < 9).slice(0, 4), sat = (y, g, a, n, b = "", d = 0) => `<li><a href="${esc(y)}"${d ? ' target="_blank" rel="noopener"' : ""}>${g}<p>${esc(a)}<small>${esc(n)}</small></p>${b}</a></li>`, grup = (a, X) => (X.length ? `<h3>${a}</h3><ul>${X.join("")}</ul>` : "");
 S.innerHTML = grup("Takımlar", tk.map((t) => sat(takimYol(t.ad), logo(t.ad), t.ad, t.not))) + grup("Maçlar", mc.slice(0, 6).map((m) => sat(macYol(m.id), logo(m.ev) + logo(m.dep), `${m.ev} - ${m.dep}`, [`${m.n}. hafta`, m.gun ? gunKisa(m.gun) : ""].filter(Boolean).join(", "), m.es != null ? `<b>${m.es}-${m.ds}</b>` : ""))) +
  grup("Oyuncular", oy.map((x) => sat(takimYol(x.takim), logo(x.takim), x.ad, `${x.takim}, ${x.not}`))) + grup("Haberler", hb.map((h) => sat(h.adres || haberYol(h.no), haberKapak(h), h.baslik, [h.adres && h.kaynak, haberGun(h)].filter(Boolean).join(", "), "", h.adres))) || `<p class="alt">"${esc($("#ara-y").value.trim())}" için sonuç yok. Oyunculardan yalnız gol krallığında ve transfer listesinde olanlar aranır.</p>`;
}
$("#ara-ac").addEventListener("click", () => { ARA.showModal(); araCiz(); $("#ara-y").focus(); $("#ara-y").select(); });
$("#ara-y").addEventListener("input", araCiz);
ARA.addEventListener("click", (e) => { if (e.target === ARA || e.target.closest("[data-kapat]")) ARA.close(); });
ARA.querySelector("form").addEventListener("submit", (e) => { e.preventDefault(); if ($("#ara-y").value.trim()) $("#ara-s a")?.click(); });
ARA.addEventListener("keydown", (e) => { if (e.key === "Escape") { e.preventDefault(); ARA.close(); return; } const y = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!y) return; const X = [$("#ara-y"), ...ARA.querySelectorAll("#ara-s a")], i = X.indexOf(document.activeElement) + y; if (X[i]) { e.preventDefault(); X[i].focus(); } });

function ligCiz() {
 if (!ligAl(lig)) lig = "superlig"; L = ligAl(lig); hafta = L.bu; zamanYaz();
 const sen = oku("takim", ""); secili = L.tablo.some((t) => t.ad === sen) ? sen : L.tablo[0].ad;
 for (const b of $("#lig").children) { const s = b.dataset.v === lig; b.setAttribute("aria-pressed", s); if (s) $("#lig").scrollTo({ left: b.offsetLeft - ($("#lig").clientWidth - b.offsetWidth) / 2 }); }
 $("#h-sec").innerHTML = L.H.map((h, i) => `<option value="${i + 1}">${i + 1}. hafta</option>`).join("");
 $("#sec").innerHTML = L.tablo.map((t) => `<button type="button" data-t="${esc(t.ad)}" title="${esc(t.ad)}" aria-label="${esc(t.ad)}">${logo(t.ad)}</button>`).join("");
 macCiz(); tabloCiz(); grafikCiz(); golCiz(); enlerCiz(); transferKur(); hesapKur(); kartCiz();
}
const bekle = (ms) => new Promise((r) => setTimeout(r, ms)), ACILDI = performance.now();
async function acilisKapat() { // logo en az 0,9 saniye görünür; ilk maçın logoları için en çok 1,2 saniye daha beklenir
 const a = $("#acilis"); if (!a || a.dataset.son) return; a.dataset.son = 1; if (document.documentElement.classList.contains("ic")) return a.remove(); // site içinde gezerken çıkmaz
 await Promise.race([Promise.all([...document.querySelectorAll("#sahne img, #th img")].map((i) => i.decode().catch(() => {}))), bekle(1200)]);
 await bekle(Math.max(0, 900 - (performance.now() - ACILDI))); a.classList.add("git"); setTimeout(() => a.remove(), 500);
}
const CIZ = { ana: ligCiz, takim: takimSayfa, takimlar: takimlarSayfa, mac: macSayfa, haber: () => {}, yok: () => {} }, EKCIZ = { ana: () => { transferKur(); haberAna(); }, takim: takimEk, haber: haberSayfa };
function zamanYaz() { const d = new Date(LIG[lig].av ? V.avrupa : V.guncel); $("#zaman").textContent = isNaN(d) ? "" : `Son veri: ${d.toLocaleString("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" })}.`; }
let AV = null; // Avrupa ligleri: gelince V'ye eklenir. Ekrandaki sayfa Türkiye ligindense beklenmez
async function avrupaAl() {
 const a = await dosyaAl("avrupa.json", (x) => x.ligler && Object.keys(x.ligler).length); if (SAYFA === "ana") for (const b of $("#lig").children) if (LIG[b.dataset.v].av) b.hidden = !a?.ligler[b.dataset.v];
 if (a) { for (const [k, l] of Object.entries(a.ligler)) if (LIG[k] && l.takim?.length) V.ligler[k] = ac(l); V.avrupa = a.guncel; if (ARA.open) araCiz(); }
}
const avrupaGerek = () => (SAYFA === "ana" ? LIG[lig].av : SAYFA === "takim" ? !Object.keys(LIG).some((k) => ligAl(k)?.tablo.some((t) => t.ad === document.body.dataset.takim)) : SAYFA === "mac" ? !Object.keys(LIG).some((k) => ligAl(k)?.H.flat().some((m) => m.id === +new URLSearchParams(location.search).get("id"))) : SAYFA === "takimlar");
async function basla() {
 $("#hata").hidden = true; const ek = Promise.all([dosyaAl("transfer.json", (x) => x.ligler), dosyaAl("haber.json", (x) => Array.isArray(x.haberler))]);
 const tff = dosyaAl("tff.json", (x) => x.ligler?.superlig?.tablo?.length); AV = tff.then((t) => { if (t) { V = { ...t, ligler: { ...t.ligler } }; return avrupaAl(); } });
 dosyaAl("avrupa.json", (x) => x.ligler); // ikisi aynı anda istensin
 if (!(await tff)) { $("#hata").hidden = false; acilisKapat(); return; }
 if (avrupaGerek()) await AV;
 CIZ[SAYFA](); if (ARA.open) araCiz(); if (["takim", "mac"].includes(SAYFA) && L) { yaz("lig", lig); zamanYaz(); } const b = location.hash.length > 1 && document.getElementById(location.hash.slice(1)), git = () => b && !b.hidden && b.scrollIntoView({ behavior: "instant" });
 const son = ek.then(([t, h]) => { TR = t; HB = haberKur(h); EKCIZ[SAYFA]?.(); if (SAYFA !== "ana") { $("nav .trn").hidden = !TR?.ligler?.[lig]; $("nav .hbr").hidden = !HB?.haberler?.length; } if (Math.abs(scrollY - yer) < 40) git(); });
 git(); let yer = scrollY; await Promise.race([son, bekle(800)]); acilisKapat();
}

/* ---------- olaylar ---------- */
$("#yeniden").addEventListener("click", basla);
if (SAYFA === "ana") {
$("#lig").addEventListener("click", async (e) => { const b = e.target.closest("button"); if (!b || !V || b.dataset.v === lig) return; const v = b.dataset.v; if (!ligAl(v)) await AV; if (!ligAl(v)) return; lig = v; yaz("lig", lig); ligCiz(); });
$("#tur").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && L) { tur = b.dataset.v; tabloCiz(); } });
const haftaGit = (n) => { if (!L) return; hafta = Math.max(1, Math.min(L.H.length, n)); macCiz(); };
$("#h-geri").addEventListener("click", () => haftaGit(hafta - 1)); $("#h-ileri").addEventListener("click", () => haftaGit(hafta + 1));
$("#h-sec").addEventListener("change", (e) => haftaGit(+e.target.value));
$("#sec").addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (b) { secili = b.dataset.t; grafikCiz(); } });
$("#tr-sec").addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (b) { trTakim = b.dataset.t; trHep = {}; transferCiz(); } });
trOlay(transferCiz);
$("#kutu").addEventListener("click", (e) => { const b = e.target.closest("[data-id]"); if (!b) return; mac = +b.dataset.id; sahneCiz(); if ($("#sahne").getBoundingClientRect().bottom < 200) $("#sahne").scrollIntoView({ block: "center" }); });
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
}
/* grafikler: dokunmada parmak kalkınca kutu ekranda kalır, başka yere basınca kapanır */
if ($("#cizim")) {
 const ip = (e) => (SAYFA === "ana" ? ipucu(e) : SR?.ip?.(e)), sil = () => { $("#ipucu").hidden = true; const g = $("#im"); if (g) g.innerHTML = ""; };
 $("#cizim").addEventListener("pointermove", ip); $("#cizim").addEventListener("pointerdown", ip); $("#cizim").addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") sil(); });
 document.addEventListener("pointerdown", (e) => { if (!e.target.closest("#cizim")) sil(); });
}
basla();
}
