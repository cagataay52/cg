{
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const oku = (k, y) => { try { return JSON.parse(localStorage.getItem("skoragi-site-" + k)) ?? y; } catch (e) { return y; } };
const yaz = (k, v) => { try { localStorage.setItem("skoragi-site-" + k, JSON.stringify(v)); } catch (e) {} };
const azHareket = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- takımlar: TFF adında geçen parça, görünen ad, kısaltma, iki renk ---------- */
const TAKIM = [["galatasaray","Galatasaray","GS","#a90432","#fdb912"],["fenerbahce","Fenerbahçe","FB","#0b2a6f","#ffe100"],["besiktas","Beşiktaş","BJK","#151515","#ffffff"],["trabzonspor","Trabzonspor","TS","#7b1c2e","#5bb8ea"],["basaksehir","Başakşehir","İBFK","#f26522","#1b2a4a"],["samsunspor","Samsunspor","SAM","#e30613","#ffffff"],["goztepe","Göztepe","GÖZ","#f7c600","#d71920"],["eyupspor","Eyüpspor","EYP","#6a2c91","#f6d000"],["kasimpasa","Kasımpaşa","KSP","#0b2f5c","#ffffff"],["konyaspor","Konyaspor","KON","#00843d","#ffffff"],["antalyaspor","Antalyaspor","ANT","#e2001a","#ffffff"],["alanyaspor","Alanyaspor","ALN","#f39200","#00843d"],["gaziantep","Gaziantep FK","GFK","#c8001e","#151515"],["kayserispor","Kayserispor","KAY","#f5c400","#c8102e"],["rizespor","Rizespor","RİZ","#00843d","#0a5bb8"],["kocaelispor","Kocaelispor","KOC","#00843d","#151515"],["genclerbirligi","Gençlerbirliği","GB","#e30613","#151515"],["karagumruk","Fatih Karagümrük","FKG","#d0101b","#151515"],["erzurumspor","Erzurumspor","ERZ","#0a3d91","#ffffff"],["amed","Amedspor","AMD","#0a8f3c","#e30613"],["corum","Çorum FK","ÇOR","#d7141a","#151515"],["bandirma","Bandırmaspor","BAN","#d71920","#0b2a5c"],["batman","Batman Petrolspor","BAT","#d71920","#ffffff"],["bodrum","Bodrum FK","BOD","#00843d","#ffffff"],["boluspor","Boluspor","BOL","#d71920","#ffffff"],["bursaspor","Bursaspor","BUR","#00843d","#ffffff"],["erokspor","Esenler Erokspor","ERO","#f6d000","#00843d"],["igdir","Iğdır FK","IĞD","#00843d","#ffffff"],["istanbulspor","İstanbulspor","İST","#f6d000","#151515"],["keciorengucu","Keçiörengücü","KEÇ","#5b2a86","#ffffff"],["manisa","Manisa FK","MAN","#151515","#ffffff"],["mardin","Mardin 1969","MAR","#c8102e","#f6d000"],["muglaspor","Muğlaspor","MUĞ","#00843d","#ffffff"],["pendikspor","Pendikspor","PEN","#d71920","#ffffff"],["sariyer","Sarıyer","SAR","#0b2a5c","#ffffff"],["sivasspor","Sivasspor","SİV","#d71920","#ffffff"],["umraniyespor","Ümraniyespor","ÜMR","#d71920","#ffffff"],["van spor","Vanspor","VAN","#d71920","#151515"],["vanspor","Vanspor","VAN","#d71920","#151515"],["ankaragucu","Ankaragücü","ANK","#f6d000","#0b2a6f"],["eskisehirspor","Eskişehirspor","ES","#e30613","#151515"],["sakaryaspor","Sakaryaspor","SAK","#00843d","#151515"],["hatayspor","Hatayspor","HAT","#7b1c2e","#ffffff"],["adana demirspor","Adana Demirspor","ADS","#0b2a6f","#5bb8ea"]];
const kat = (x) => String(x ?? "").toLocaleLowerCase("tr-TR").replace(/[çğıöşüâîû]/g, (m) => ({ ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" }[m])).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const onb = new Map();
function takim(ham) {
 if (onb.has(ham)) return onb.get(ham);
 const k = kat(ham), t = TAKIM.find((x) => k.includes(x[0]));
 const ad = t ? t[1] : String(ham).replace(/\s+(A\.\s?Ş\.?|FK|SK|JK)$/i, "").toLocaleLowerCase("tr-TR").replace(/(^|\s)(\S)/g, (m, a, c) => a + c.toLocaleUpperCase("tr-TR"));
 const o = t ? { ad, kisa: t[2], a: t[3], b: t[4] } : { ad, kisa: ad.slice(0, 3).toLocaleUpperCase("tr-TR"), a: "#555b66", b: "#c9cdd6" };
 onb.set(ham, o); return o;
}
const adla = {}; const bilgi = (ad) => adla[ad] || { ad, a: "#555b66", b: "#c9cdd6" };
const arma = (ad) => { const t = bilgi(ad); return `<svg class="arma" viewBox="0 0 24 27" aria-hidden="true"><path d="M2 2h20v13c0 6-5 9-10 11C7 24 2 21 2 15z" fill="${t.a}"/><path d="M12 2h10v13c0 6-5 9-10 11z" fill="${t.b}"/><path d="M2 2h20v13c0 6-5 9-10 11C7 24 2 21 2 15z" fill="none" stroke="#7d828c" stroke-width="1.3"/></svg>`; };

/* ---------- veri ---------- */
const LIG = { superlig: { ad: "Süper Lig", hat: [[4, "Avrupa kupaları hattı"], [15, "Küme düşme hattı"]] }, birlig: { ad: "1. Lig", hat: [[2, "Doğrudan Süper Lig hattı"], [7, "Play-off hattı"], [16, "Küme düşme hattı"]] } };
let V = null, L = null, lig = oku("lig", "superlig"), tur = "genel", hafta = 1, secili = "", TAH = { ...oku("tahmin", {}), ...(window.claude?.hot?.data?.t || {}) };
if (!LIG[lig]) lig = "superlig";
window.claude?.hot?.snapshot?.(() => ({ t: TAH }));
async function veriAl() {
 // editörün yarım saatte bir yenilenen dosyası: Pages kopyası ile depodaki kopyadan hangisi yeniyse o kullanılır
 const u = ["../skor-agi/veri/tff.json", "https://raw.githubusercontent.com/cagataay52/cg/main/skor-agi/veri/tff.json"];
 const s = await Promise.all(u.map((x) => fetch(x, { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).catch(() => null)));
 return s.filter((j) => j?.ligler?.superlig?.tablo?.length).sort((a, b) => String(b.guncel).localeCompare(String(a.guncel)))[0] || null;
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
function ozetCiz() {
 const [a, b] = L.tablo, f = a.p - b.p;
 $("#manset").textContent = f ? `${a.ad} lider, ${b.ad} ${f} puan geride` : `${a.ad} ve ${b.ad} aynı puanda`;
 const kral = L.gol[0]; $("#giris").textContent = `${L.ad} ${L.son}. hafta sonunda zirvede ${a.p} puan var.` + (kral ? ` Gol krallığında ${kral.ad} ${kral.gol} golle önde.` : "");
 const S = L.H[L.bu - 1] || [], oyn = S.some((m) => m.es != null);
 $("#serit-b").textContent = `${L.ad} ${L.bu}. hafta ${oyn ? "sonuçları" : "programı"}`;
 $("#serit").innerHTML = S.map((m) => `<li>${[[m.ev, m.es, m.ds], [m.dep, m.ds, m.es]].map(([t, x, y]) => `<div class="${x != null && x > y ? "k" : ""}">${arma(t)}<span>${esc(t)}</span><b>${x ?? ""}</b></div>`).join("")}<small>${m.gun ? esc(gunAd(m.gun).split(" ").slice(0, 2).join(" ")) + " " + esc(m.saat) : "Tarih açıklanmadı"}</small></li>`).join("");
 $("#serit").scrollLeft = 0;
}
function tabloCiz() {
 const sec = { ic: (M) => M.filter((m) => m.ic), dis: (M) => M.filter((m) => !m.ic), son: (M) => M.slice(-5) }[tur];
 const T = sec ? sirala(L.tablo.map((t) => topla(t.ad, sec(L.M[t.ad] || [])))) : L.tablo, hat = sec ? [] : LIG[lig].hat, sen = oku("takim", "");
 $("#puan-a").textContent = { genel: `${L.ad}, ${L.son}. hafta sonunda.`, ic: "Yalnızca kendi sahasındaki maçlar.", dis: "Yalnızca deplasman maçları.", son: "Her takımın son 5 maçı." }[tur];
 $("#tablo").innerHTML = T.map((t, i) => { const M = L.M[t.ad] || [], h = hat.find((x) => x[0] === i + 1 && i + 1 < T.length);
  return `<tr class="${i ? "" : "lid"}${t.ad === sen ? " sen" : ""}"><td class="name"><button class="tk" data-t="${esc(t.ad)}"><i>${i + 1}</i>${arma(t.ad)}<span>${esc(t.ad)}</span></button></td><td>${t.o}</td><td>${t.g}</td><td>${t.b}</td><td>${t.m}</td><td>${arti(t.av)}</td><td class="p">${t.p}</td><td style="white-space:nowrap">${t.a}-${t.y}</td><td>${form((sec && tur !== "son" ? sec(M) : M).slice(-5))}</td></tr>` + (h ? `<tr class="hat"><td colspan="9"><span>${h[1]}</span></td></tr>` : ""); }).join("");
 for (const b of $("#tur").children) b.setAttribute("aria-pressed", b.dataset.v === tur);
}
function macCiz() {
 const S = L.H[hafta - 1] || [], G = [...new Set(S.map((m) => m.gun))].sort((a, b) => (a || 9e15) - (b || 9e15)), oyn = S.some((m) => m.es != null);
 $("#mac-b").textContent = `${hafta}. hafta maçları`; $("#h-sec").value = hafta; $("#h-geri").disabled = hafta <= 1; $("#h-ileri").disabled = hafta >= L.H.length;
 const golcu = (m, i) => `<ul>${m.gol[i].map((g) => `<li>${esc(g.ad)} ${esc(g.dk)}'${g.tip === "P" ? " (penaltı)" : g.tip === "K" ? " (k.k.)" : ""}</li>`).join("")}${m.kk[i].map((g) => `<li class="kk">${esc(g.ad)} ${esc(g.dk)}'</li>`).join("")}</ul>`;
 $("#mac").innerHTML = G.map((g) => `${g ? `<h3 class="gun">${esc(gunAd(g))}</h3>` : oyn ? "" : `<h3 class="gun">Gün ve saat henüz açıklanmadı</h3>`}<ul class="ml">${S.filter((m) => m.gun === g).map((m) => { const o = m.es != null, d = o && (m.gol[0].length || m.gol[1].length || m.kk[0].length || m.kk[1].length);
  return `<li><div class="mc"><div class="${o && m.es < m.ds ? "y" : ""}">${esc(m.ev)}${arma(m.ev)}</div><strong class="${o ? "" : "s"}">${o ? `${m.es}-${m.ds}` : esc(m.saat || "–")}</strong><div class="${o && m.ds < m.es ? "y" : ""}">${arma(m.dep)}${esc(m.dep)}</div></div>${d ? `<div class="gl">${golcu(m, 0)}<span></span>${golcu(m, 1)}</div>` : ""}${m.stad ? `<p class="st">${esc(m.stad)}${m.saat && o ? ", " + esc(m.saat) : ""}</p>` : ""}</li>`; }).join("")}</ul>`).join("");
}
let G = null;
function grafikCiz() {
 const svg = $("#cizim"), W = svg.clientWidth, H = svg.clientHeight; if (!L || !W) return;
 const N = L.son, P = L.tablo.map((t) => { const y = Array(N + 1).fill(0); for (const m of L.M[t.ad] || []) if (m.n <= N) y[m.n] += m.a > m.y ? 3 : m.a === m.y ? 1 : 0; for (let i = 1; i <= N; i++) y[i] += y[i - 1]; return { ad: t.ad, y }; });
 const dar = W < 620, sol = 30, sag = dar ? 118 : 170, mx = Math.max(10, ...P.map((p) => p.y[N])), x = (i) => sol + (i / N) * (W - sol - sag), y = (v) => H - 34 - (v / mx) * (H - 52);
 const yol = (p) => p.y.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join("");
 const one = P.find((p) => p.ad === secili) || P[0], et = P.filter((p, i) => i < 4 || p === one).map((p) => ({ p, y: y(p.y[N]) })).sort((a, b) => a.y - b.y);
 for (let i = 1; i < et.length; i++) if (et[i].y - et[i - 1].y < 20) et[i].y = et[i - 1].y + 20;
 const tas = et.length ? et[et.length - 1].y - (H - 38) : 0; if (tas > 0) for (let i = et.length - 1; i >= 0; i--) { const u = i === et.length - 1 ? H - 38 : et[i + 1].y - 20; if (et[i].y > u) et[i].y = u; }
 const adim = Math.ceil(N / (dar ? 5 : 9)); let s = "";
 for (let v = 0; v <= mx; v += 10) s += `<path d="M${sol} ${y(v)}H${W - sag}" stroke="#2c2f38"/><text x="${sol - 8}" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
 for (let i = adim; i <= N; i += adim) s += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${i}${dar ? "" : ". hafta"}</text>`;
 s += P.filter((p) => p !== one).map((p) => `<path d="${yol(p)}" fill="none" stroke="${P.indexOf(p) < 4 ? "#a8aeba" : "#474c58"}" stroke-width="${P.indexOf(p) < 4 ? 2 : 1.5}" stroke-linejoin="round"/>`).join("");
 s += `<path d="${yol(one)}" fill="none" stroke="#ff7300" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x(N)}" cy="${y(one.y[N])}" r="6" fill="#ff7300" stroke="#0c0d10" stroke-width="2"/>`;
 s += et.map((q) => `<text class="${q.p === one ? "x" : "e"}" x="${W - sag + 14}" y="${q.y + 5}">${q.p.y[N]} ${esc(dar && q.p.ad.length > 11 ? bilgi(q.p.ad).kisa : q.p.ad)}</text>`).join("");
 svg.innerHTML = s + `<g id="im"></g>`; G = { x, y, N, one, bir: P[0], W, sag };
 const sr = L.tablo.findIndex((t) => t.ad === one.ad), f = L.tablo[0].p - L.tablo[sr].p;
 $("#yaris-b").textContent = sr ? (f ? `${one.ad} zirvenin ${f} puan gerisinde` : `${one.ad} liderle aynı puanda`) : `${one.ad} ${L.tablo[0].p} puanla zirvede`;
}
function ipucu(e) {
 if (!G) return; const r = $("#cizim").getBoundingClientRect(), i = Math.max(1, Math.min(G.N, Math.round(((e.clientX - r.left - G.x(0)) / (G.x(G.N) - G.x(0))) * G.N))), q = $("#ipucu"), d = [G.one, ...(G.one === G.bir ? [] : [G.bir])];
 $("#im").innerHTML = `<path d="M${G.x(i)} ${G.y(0)}V14" stroke="#f3f4f6" stroke-opacity=".5"/>` + d.map((p, j) => `<circle cx="${G.x(i)}" cy="${G.y(p.y[i])}" r="5" fill="${j ? "#a8aeba" : "#ff7300"}" stroke="#0c0d10" stroke-width="2"/>`).join("");
 q.innerHTML = `<b>${i}. hafta sonunda</b>${d.map((p) => `${esc(p.ad)}: ${p.y[i]} puan`).join("<br>")}`; q.hidden = false;
 q.style.left = Math.max(0, Math.min(G.W - q.offsetWidth, G.x(i) + (i > G.N / 2 ? -q.offsetWidth - 14 : 14))) + "px";
}
function golCiz() {
 const [k, ...D] = L.gol.slice(0, 10); $("#golcu").hidden = !k; if (!k) return;
 $("#kral").innerHTML = `<b>${k.gol}</b><h3>${esc(k.ad)}</h3><p>${esc(k.takim)}, ${L.ad} gol krallığında lider</p>`;
 $("#gol").innerHTML = D.map((g) => `<li><span class="ad"><b>${esc(g.ad)}</b><small>${esc(g.takim)}</small></span><span class="cb"><i style="width:${(g.gol / k.gol) * 82}%"></i><b>${g.gol}</b></span></li>`).join("");
}
const sonraki = () => L.H.find((h, i) => i >= L.bu - 1 && h.some((m) => m.es == null)) || [];
function hesapKur() {
 const S = sonraki().filter((m) => m.es == null); $("#hesap").hidden = !S.length; document.querySelector('nav a[href="#hesap"]').hidden = !S.length; if (!S.length) return;
 $("#hesap-a").textContent = `${S[0].n}. haftanın skorlarını sen yaz, tablo yeniden dizilsin. Yazdıkların bu cihazda saklanır.`;
 $("#tahmin").innerHTML = S.map((m) => { const t = TAH[m.id] || ["", ""], k = (i, ad) => `<input id="t${m.id}-${i}" data-m="${m.id}" data-i="${i}" inputmode="numeric" maxlength="2" autocomplete="off" value="${esc(t[i])}" aria-label="${esc(ad)} golü">`;
  return `<div class="ty"><label for="t${m.id}-0">${esc(m.ev)}${arma(m.ev)}</label>${k(0, m.ev)}${k(1, m.dep)}<label for="t${m.id}-1">${arma(m.dep)}${esc(m.dep)}</label></div>`; }).join("");
 hesapla();
}
const yazili = () => sonraki().filter((m) => m.es == null && TAH[m.id]?.[0] && TAH[m.id]?.[1]).map((m) => ({ ...m, es: +TAH[m.id][0], ds: +TAH[m.id][1] }));
function hesapla() {
 const Y = yazili(), T = L.tablo.map((t, i) => ({ ...t, once: i })), al = (ad) => T.find((t) => t.ad === ad);
 for (const m of Y) for (const [ad, a, y] of [[m.ev, m.es, m.ds], [m.dep, m.ds, m.es]]) { const t = al(ad); if (!t) continue; t.a += a; t.y += y; t.av += a - y; t.p += a > y ? 3 : a === y ? 1 : 0; }
 // skor yazılmadıysa TFF sırası aynen kalır; eşitlikte de önce TFF sırasına güvenilir
 if (Y.length) T.sort((x, y) => y.p - x.p || y.av - x.av || y.a - x.a || x.once - y.once);
 $("#htablo").innerHTML = T.map((t, i) => { const f = t.once - i; return `<li class="${f > 0 ? "up" : ""}"><i>${i + 1}</i><small>${f > 0 ? "▲ " + f : f < 0 ? "▼ " + -f : ""}</small><span>${arma(t.ad)}${esc(t.ad)}</span><b>${t.p}</b></li>`; }).join("");
 const en = T.map((t, i) => ({ t, i, f: t.once - i })).sort((a, b) => b.f - a.f)[0], f = T[0].p - T[1].p;
 $("#hsonuc").textContent = !Y.length ? "İlk skoru yaz, sıralama değişsin" : en.f > 0 ? `${en.t.ad} ${en.t.once + 1}. sıradan ${en.i + 1}. sıraya çıkıyor` : f ? `Sıra değişmiyor, ${T[0].ad} ${f} puan önde` : `${T[0].ad} ve ${T[1].ad} aynı puanda`;
 $("#t-kopya").disabled = $("#t-sil").disabled = !Y.length;
}
function kartCiz() {
 const S = (L.H[L.son - 1] || []).filter((m) => m.es != null), m = [...S].sort((a, b) => b.es + b.ds - a.es - a.ds)[0], k = L.gol[0], alt = `${esc(L.ad)}, ${L.son}. hafta`;
 $("#kartlar").innerHTML = (m ? `<div class="kt"><div><h3>Maç sonucu</h3><div class="sk">${arma(m.ev)}<b>${m.es}-${m.ds}</b>${arma(m.dep)}</div><p class="nm">${esc(m.ev)} ${esc(m.dep)}</p><em>${alt}</em></div></div>` : "") +
  `<div class="kt"><div><h3>Puan durumu</h3><div class="sr">${L.tablo.slice(0, 6).map((t) => `<p>${arma(t.ad)}${esc(t.ad)}<b>${t.p}</b></p>`).join("")}</div><em>${alt}</em></div></div>` +
  (k ? `<div class="kt"><div><h3>Gol krallığı</h3><div class="by">${k.gol}</div><p class="nm">${esc(k.ad)}</p><em>${esc(k.takim)}</em></div></div>` : "");
}
function takimAc(ad) {
 const i = L.tablo.findIndex((t) => t.ad === ad), t = L.tablo[i], M = L.M[ad] || [], ic = topla(ad, M.filter((m) => m.ic)), dis = topla(ad, M.filter((m) => !m.ic)), sn = L.H.flat().filter((m) => m.es == null && (m.ev === ad || m.dep === ad)).slice(0, 4), sen = oku("takim", "") === ad;
 $("#tkm").innerHTML = `<header>${arma(ad)}<h3 id="tkm-ad">${esc(ad)}</h3><button class="b" data-kapat type="button">Kapat</button></header>
 <div class="ra">${[[i + 1 + ".", "sıra"], [t.p, "puan"], [t.a, "attığı gol"], [t.y, "yediği gol"]].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join("")}</div>
 <div><h4>Hafta hafta sonuçlar</h4>${form(M)}</div>
 <div><h4>İç saha ve deplasman</h4><ul>${[["İç saha", ic], ["Deplasman", dis]].map(([a, o]) => `<li>${a}: ${o.p} puan<small>${o.g} galibiyet, ${o.b} beraberlik, ${o.m} mağlubiyet</small></li>`).join("")}</ul></div>
 ${sn.length ? `<div><h4>Sıradaki maçlar</h4><ul>${sn.map((m) => { const e = m.ev === ad, r = e ? m.dep : m.ev; return `<li>${arma(r)}${esc(r)}<small>${m.n}. hafta, ${e ? "iç saha" : "deplasman"}</small></li>`; }).join("")}</ul></div>` : ""}
 <button class="b ${sen ? "" : "d"}" data-sen="${esc(ad)}" type="button">${sen ? "Takımım olmaktan çıkar" : "Takımım olarak seç"}</button>`;
 const p = $("#pencere"); if (!p.open) p.showModal();
}
function ligCiz() {
 L = hazirla(V.ligler[lig]?.tablo?.length ? V.ligler[lig] : V.ligler.superlig); hafta = L.bu;
 const sen = oku("takim", ""); secili = L.tablo.some((t) => t.ad === sen) ? sen : L.tablo[0].ad;
 for (const b of $("#lig").children) b.setAttribute("aria-pressed", b.dataset.v === lig);
 $("#h-sec").innerHTML = L.H.map((h, i) => `<option value="${i + 1}">${i + 1}. hafta</option>`).join("");
 $("#y-sec").innerHTML = L.tablo.map((t) => `<option>${esc(t.ad)}</option>`).join(""); $("#y-sec").value = secili;
 ozetCiz(); tabloCiz(); macCiz(); grafikCiz(); golCiz(); hesapKur(); kartCiz();
}
async function basla() {
 $("#hata").hidden = true; V = await veriAl(); if (!V) { $("#hata").hidden = false; return; }
 const d = new Date(V.guncel); if (!isNaN(d)) $("#zaman").textContent = `Son veri: ${d.toLocaleString("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" })}.`;
 ligCiz();
}

/* ---------- olaylar ---------- */
$("#yeniden").addEventListener("click", basla);
$("#lig").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || !V || b.dataset.v === lig) return; lig = b.dataset.v; yaz("lig", lig); ligCiz(); });
$("#tur").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && L) { tur = b.dataset.v; tabloCiz(); } });
$("#tablo").addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (b) takimAc(b.dataset.t); });
$("#pencere").addEventListener("click", (e) => {
 const s = e.target.closest("[data-sen]"); if (e.target.id === "pencere" || e.target.closest("[data-kapat]")) $("#pencere").close();
 if (s) { const ad = s.dataset.sen, v = oku("takim", "") === ad ? "" : ad; yaz("takim", v); $("#pencere").close(); secili = v || L.tablo[0].ad; $("#y-sec").value = secili; tabloCiz(); grafikCiz(); }
});
const haftaGit = (n) => { if (!L) return; hafta = Math.max(1, Math.min(L.H.length, n)); macCiz(); };
$("#h-geri").addEventListener("click", () => haftaGit(hafta - 1)); $("#h-ileri").addEventListener("click", () => haftaGit(hafta + 1));
$("#h-sec").addEventListener("change", (e) => haftaGit(+e.target.value));
$("#y-sec").addEventListener("change", (e) => { secili = e.target.value; grafikCiz(); });
$("#cizim").addEventListener("pointermove", ipucu); $("#cizim").addEventListener("pointerdown", ipucu);
$("#cizim").addEventListener("pointerleave", () => { $("#ipucu").hidden = true; const g = $("#im"); if (g) g.innerHTML = ""; });
$("#tahmin").addEventListener("input", (e) => { const i = e.target; if (!i.dataset.m) return; i.value = i.value.replace(/\D/g, ""); (TAH[i.dataset.m] ||= ["", ""])[+i.dataset.i] = i.value; yaz("tahmin", TAH); hesapla(); });
$("#t-sil").addEventListener("click", () => { for (const m of sonraki()) delete TAH[m.id]; yaz("tahmin", TAH); hesapKur(); });
$("#t-kopya").addEventListener("click", async (e) => {
 const b = e.currentTarget, Y = yazili(), m = `${L.ad} ${Y[0].n}. hafta tahminim:\n${Y.map((x) => `${x.ev} ${x.es}-${x.ds} ${x.dep}`).join("\n")}\n${$("#hsonuc").textContent}\n@skoragi`;
 try { await navigator.clipboard.writeText(m); b.textContent = "Kopyalandı"; } catch (er) { b.textContent = "Kopyalanamadı"; } setTimeout(() => (b.textContent = "Tahminimi kopyala"), 2000);
});

/* ---------- açılış çizimi: kalenin arkasından, ağa giren top ---------- */
// futbol topu: ikosahedronun 12 köşesi siyah beşgen, kenar ortaları dikiş
const F = (1 + Math.sqrt(5)) / 2, bir = (v) => { const n = Math.hypot(...v); return v.map((c) => c / n); };
const KO = []; for (const a of [-1, 1]) for (const b of [-F, F]) KO.push([0, a, b], [a, b, 0], [b, 0, a]);
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), ara = (a, b, t) => a.map((c, i) => c + (b[i] - c) * t);
const KOM = KO.map((v) => KO.filter((u) => u !== v && uz(u, v) < 2.1));
const dondur = ([x, y, z], a, b) => { const x1 = x * Math.cos(a) + z * Math.sin(a), z1 = -x * Math.sin(a) + z * Math.cos(a); return [x1, y * Math.cos(b) - z1 * Math.sin(b), y * Math.sin(b) + z1 * Math.cos(b)]; };
function top_(cx, cy, r, a, b) {
 const pr = (v) => { const p = dondur(bir(v), a, b); return [cx + p[0] * r, cy + p[1] * r, p[2]]; }, yay = (p, q) => Array.from({ length: 5 }, (_, i) => pr(ara(p, q, i / 5)));
 const d = (P) => P.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(""); let besgen = "", dikis = "";
 KO.forEach((v, i) => {
  const c = bir(v), n = KOM[i], u = bir(ara(n[0], v, 0).map((x, k) => x - c[k] * (n[0][0] * c[0] + n[0][1] * c[1] + n[0][2] * c[2]))), w = [c[1] * u[2] - c[2] * u[1], c[2] * u[0] - c[0] * u[2], c[0] * u[1] - c[1] * u[0]];
  const aci = (q) => Math.atan2(q[0] * w[0] + q[1] * w[1] + q[2] * w[2], q[0] * u[0] + q[1] * u[1] + q[2] * u[2]);
  const K = [...n].sort((p, q) => aci(p) - aci(q)).map((q) => ara(v, q, 1 / 3)), P = K.flatMap((p, k) => yay(p, K[(k + 1) % 5]));
  if (P.every((p) => p[2] > -0.05)) besgen += d(P) + "Z"; else if (P.some((p) => p[2] > 0)) besgen += d(P.map((p) => { if (p[2] > 0) return p; const h = Math.hypot(p[0] - cx, p[1] - cy) || 1; return [cx + ((p[0] - cx) / h) * r, cy + ((p[1] - cy) / h) * r]; })) + "Z";
  for (const q of n) if (KO.indexOf(q) > i) { const S = [...yay(ara(v, q, 1 / 3), ara(v, q, 2 / 3)), pr(ara(v, q, 2 / 3))]; if (S.every((p) => p[2] > 0)) dikis += d(S); }
 });
 return [besgen, dikis];
}
const sahne = $("#sahne"); let O = null, kare = 0;
function sahneKur() {
 const W = sahne.clientWidth, H = sahne.clientHeight; if (!W || !H) return;
 const dar = innerWidth <= 820, px = dar ? W * 0.09 : W * 0.52, z = H * 0.8, kw = Math.max(9, H * 0.024), bw = W - px;
 O = { W, H, px, z, cx: px + bw * (dar ? 0.54 : 0.5), cy: H * (dar ? 0.45 : 0.46), r: Math.min(bw * 0.23, H * 0.25), ad: dar ? 40 : 52 };
 const direk = (x, h) => `<path d="M${x} ${H * 0.62}V${H * h}" stroke="#c94f00" stroke-width="5"/><rect x="${x - 34}" y="${H * h - 26}" width="68" height="30" rx="3" fill="#c94f00"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${x - 23 + (i % 3) * 23}" cy="${H * h - 18 + (i > 2 ? 14 : 0)}" r="5" fill="#fff0c9"/>`).join("");
 sahne.innerHTML = `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><defs>
 <linearGradient id="gk" x2="0" y2="1"><stop stop-color="#ff7300"/><stop offset="1" stop-color="#ff9130"/></linearGradient>
 <radialGradient id="tp" cx=".36" cy=".3" r=".8"><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#c9b9ad"/></radialGradient>
 <linearGradient id="dr" x2="1"><stop stop-color="#fff"/><stop offset=".6" stop-color="#fff"/><stop offset="1" stop-color="#d9b79e"/></linearGradient>
 <clipPath id="kl"><rect x="${px}" width="${bw}" height="${H}"/></clipPath></defs>
 <rect width="${W}" height="${H}" fill="url(#gk)"/>
 ${direk(px + bw * 0.16, 0.2)}${direk(px + bw * 0.86, 0.14)}
 <path d="M0 ${H * 0.72}Q${W * 0.3} ${H * 0.66} ${px} ${H * 0.6}Q${px + bw * 0.5} ${H * 0.52} ${W} ${H * 0.58}V${H}H0z" fill="#ef6300"/>
 <path d="M0 ${H * 0.77}Q${W * 0.3} ${H * 0.73} ${px} ${H * 0.68}Q${px + bw * 0.5} ${H * 0.62} ${W} ${H * 0.67}V${H}H0z" fill="#dc5600"/>
 <rect y="${z}" width="${W}" height="${H - z}" fill="#b84400"/><rect y="${z + (H - z) * 0.45}" width="${W}" height="${(H - z) * 0.55}" fill="#a83c00"/>
 <path d="M${px + bw * 0.22} ${z + 5}H${px + bw * 0.86}L${W + 30} ${z + (H - z) * 0.42}M${px + bw * 0.22} ${z + 5}L${px - 60} ${z + (H - z) * 0.42}" fill="none" stroke="#ffd9bd" stroke-width="3"/>
 <g clip-path="url(#kl)"><path id="ag2" fill="none" stroke="#7a2b00" stroke-opacity=".5" stroke-width="${dar ? 5 : 6}" transform="translate(4 5)"/>
 <g id="tg"><circle id="t0" fill="url(#tp)"/><path id="t1" fill="#15161a"/><path id="t2" fill="none" stroke="#5c5550" stroke-width="2"/><path id="t3" fill="#3a1500" fill-opacity=".28"/></g>
 <path id="ag3" fill="none" stroke="#4a1c00" stroke-opacity=".45" stroke-width="${dar ? 5 : 6}" transform="translate(2.5 3.5)"/><path id="ag" fill="none" stroke="#fff" stroke-width="${dar ? 3.4 : 4.2}" stroke-linejoin="round"/></g>
 <rect x="${px - kw / 2}" width="${kw}" height="${z + (H - z) * 0.42}" fill="url(#dr)"/><ellipse cx="${px + 14}" cy="${z + (H - z) * 0.42}" rx="${kw * 2.4}" ry="5" fill="#6d2500" fill-opacity=".45"/></svg>`;
 agCiz(1, 1, 0);
}
function agCiz(boy, k, don) { // boy: topun yakınlığı, k: ağın gerilmesi
 const { W, H, px, z, cx, cy, r, ad } = O, R = r * 1.55, by = cy + (1 - boy) * H * 0.2, bx = cx - (1 - boy) * (W - px) * 0.18, taban = z + (H - z) * 0.42; let d = "", u = "";
 const it = (x, y) => { const dx = x - cx, dy = y - cy, q = Math.exp(-(dx * dx + dy * dy) / (R * R)) * Math.min(1, Math.max(0, (taban - y) / (H * 0.25))); return [x + dx * q * 0.62 * k, y + dy * q * 0.62 * k + q * 5 * k]; };
 for (const yon of [1, -1]) for (let c = -H; c < W - px + H; c += ad) {
  let once = false, s = "", iz = "";
  for (let t = -20; t <= taban; t += 13) { const x = px + (yon > 0 ? c + t : c + H - t), y = Math.min(t, taban); if (x < px - 16 || x > W + 40) { once = false; continue; } const p = it(x, y), n = (once ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); s += n; if (Math.hypot(p[0] - bx, p[1] - by) < r * boy) iz += (iz && once ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); once = true; }
  d += s; u += iz;
 }
 $("#ag").setAttribute("d", d); $("#ag2").setAttribute("d", d); $("#ag3").setAttribute("d", u);
 const rr = r * boy, [b, s] = top_(bx, by, rr, 0.5 + don, 0.35 + don * 0.6), T0 = $("#t0"); T0.setAttribute("cx", bx); T0.setAttribute("cy", by); T0.setAttribute("r", rr); $("#t1").setAttribute("d", b); $("#t2").setAttribute("d", s);
 $("#t3").setAttribute("d", `M${bx + rr * 0.72} ${by - rr * 0.69}A${rr} ${rr} 0 1 1 ${bx - rr * 0.69} ${by + rr * 0.72}A${rr * 1.25} ${rr * 1.25} 0 0 0 ${bx + rr * 0.72} ${by - rr * 0.69}z`);
}
function sut() {
 cancelAnimationFrame(kare); if (!O) return; if (azHareket.matches) { agCiz(1, 1, 0); return; }
 let t0 = 0; const adim = (n) => { t0 ||= n; const t = (n - t0) / 1000, u = Math.min(1, t / 0.45), boy = 0.14 + 0.86 * u ** 2, s = t - 0.4, k = s < 0 ? 0 : 1 - Math.exp(-3.4 * s) * Math.cos(11 * s); agCiz(boy, k, -3.2 * Math.exp(-2.6 * t)); if (t < 2.1) kare = requestAnimationFrame(adim); else agCiz(1, 1, 0); };
 kare = requestAnimationFrame(adim);
}
$("#sut").addEventListener("click", sut);
let gen = "";
const boyut = new ResizeObserver(() => { const y = sahne.clientWidth + "x" + sahne.clientHeight; if (y !== gen) { const ilk = !gen; gen = y; cancelAnimationFrame(kare); sahneKur(); if (ilk) sut(); } });
boyut.observe(sahne);
let gw = 0; const grafikG = new ResizeObserver(() => { const w = $("#cizim").clientWidth; if (w !== gw) { gw = w; grafikCiz(); } }); grafikG.observe($("#cizim"));
basla();
}
