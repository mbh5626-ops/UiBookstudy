/* Ui Books: format sections and readers.
   One script powers: the four section landing pages (novels, comics, one-shots, short stories),
   read.html (one-shots and short stories) and comic.html (comics, scroll or page by page).
   It reads published works straight from Supabase, so new publications appear at once. */
(function () {
"use strict";
var D = document, R = D.documentElement, B = D.body;
var SB = "https://cqamtbmrlkkerwpnypdh.supabase.co", KEY = "sb_publishable_KGq6gw1-ItPA-VBDXgKoNA_cv2LWxil";
var SRC = (D.currentScript && D.currentScript.src) || location.href, ROOT = new URL("./", SRC).href;
var PAGE = B.getAttribute("data-page") || "section", UK = window.UiKinds;
var SLUG = { novel: "novels", comic: "comics", oneshot: "one-shots", short: "short-stories" };
function api(p) { return fetch(SB + "/rest/v1/" + p, { headers: { apikey: KEY, Accept: "application/json" } }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function qs(k) { try { return new URLSearchParams(location.search).get(k); } catch (e) { return null; } }
function readerUrl(id, kind) { return kind === "comic" ? ROOT + "comic.html?b=" + id : (kind === "oneshot" || kind === "short") ? ROOT + "read.html?b=" + id : ROOT + "?book=" + id; }
function words(t) { return String(t || "").split(/\s+/).filter(Boolean).length; }
function mins(t) { return Math.max(1, Math.ceil(words(t) / 200)); }
var CSS = ":root{--ink:#f4ead2;--mu:#a9a1c8;--ln:rgba(190,160,255,.22);--gold:#e0b45a;--gl:rgba(12,7,32,.62)}:root[data-theme=light]{--ink:#30233f;--mu:#665c74;--ln:rgba(93,62,122,.24);--gold:#94600d;--gl:rgba(255,250,239,.92)}"
+ "*{box-sizing:border-box}body{margin:0;min-height:100vh;font:19px/1.6 'Crimson Pro',Georgia,serif;color:var(--ink);background:#04020d}:root[data-theme=light] body{background:#f4efe6}"
+ "body::before{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 15% 0%,var(--k-soft,rgba(125,85,215,.2)),transparent 55%),radial-gradient(ellipse at 95% 100%,var(--k-soft,rgba(217,84,110,.14)),transparent 50%)}"
+ "a{color:inherit}.sx-w{max-width:1180px;margin:0 auto;padding:0 18px}.hd{display:flex;align-items:center;gap:14px;flex-wrap:wrap;max-width:1180px;margin:0 auto;padding:14px 18px}.hd .brand{font:700 20px Cinzel,serif;letter-spacing:.12em;text-decoration:none;color:var(--gold)}"
+ ".sx-tabs{display:flex;gap:24px;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.sx-tabs::-webkit-scrollbar{display:none}.sx-tab{flex:none;display:inline-block;padding:6px 2px;border:0;border-bottom:3px solid transparent;border-radius:0;text-decoration:none;font:700 20px 'Crimson Pro',Georgia,serif;color:var(--mu);background:none}.sx-tab svg{display:none}.sx-tab:hover{color:var(--ink)}.sx-tab.on{color:var(--ink);border-bottom-color:var(--k-a);background:none}"
+ ".sx-hero{margin:6px auto 24px;max-width:1144px;padding:38px 32px 34px}.sx-hero .kicon{width:56px;height:56px;border-radius:16px}.sx-hero .kicon svg{width:30px;height:30px}.sx-hero h1{margin:14px 0 6px;font:700 clamp(34px,6vw,64px)/1.05 Cinzel,serif;letter-spacing:.03em}.sx-hero p{margin:0;max-width:34em;font-size:20px;opacity:.9}.sx-hero .st{margin-top:16px;display:flex;gap:10px;flex-wrap:wrap}.sx-pill{padding:5px 14px;border-radius:99px;border:1px solid var(--k-a);color:var(--k-a);background:var(--k-soft);font:700 12px Cinzel,serif;letter-spacing:.06em}"
+ "[data-kind=novel].sx-hero{border:1px solid rgba(224,180,90,.35)}[data-kind=comic].sx-hero{clip-path:polygon(0 0,100% 0,100% 86%,97% 100%,0 93%);padding-bottom:48px}[data-kind=comic].sx-hero h1{font-style:italic;text-transform:uppercase;transform:skewX(-7deg);text-shadow:4px 4px 0 var(--k-1)}[data-kind=oneshot].sx-hero{text-align:center;border-radius:28px}[data-kind=oneshot].sx-hero p{margin:0 auto}[data-kind=oneshot].sx-hero .st{justify-content:center}[data-kind=short].sx-hero{border-radius:6px;border-left:6px solid var(--k-a)}[data-kind=short].sx-hero h1{font-weight:500;letter-spacing:.01em}"
+ ".sx-bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:0 0 14px}.sx-bar input,.sx-bar select{background:var(--gl);color:var(--ink);border:1px solid var(--ln);border-radius:12px;padding:10px 14px;font:17px Georgia,serif;outline:0}.sx-bar input{flex:1;min-width:200px}.sx-bar input:focus,.sx-bar select:focus{border-color:var(--k-a)}"
+ ".sx-chips{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 20px}.sx-chip{cursor:pointer;padding:6px 14px;border-radius:99px;border:1px solid var(--ln);background:var(--gl);color:var(--ink);font:600 15px Georgia,serif}.sx-chip.on{background:var(--k-a);border-color:var(--k-a);color:#150a05}"
+ ".sx-grid{display:grid;gap:18px;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));padding-bottom:30px}.sx-card{display:block;text-decoration:none;color:var(--ink);border-radius:16px;overflow:hidden;background:var(--gl);border:1px solid var(--ln);transition:transform .25s,box-shadow .25s,border-color .25s}.sx-card:hover{transform:translateY(-4px);border-color:var(--k-a);box-shadow:0 14px 30px rgba(0,0,0,.35)}"
+ ".sx-cover{position:relative;aspect-ratio:2/3;background-size:cover;background-position:center;background-color:var(--k-2);display:grid;place-items:center;font:700 44px Cinzel,serif;color:var(--k-a)}.sx-cover::after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.35),transparent 45%)}.sx-cover.ph{background-image:linear-gradient(150deg,var(--k-1),var(--k-2))}"
+ ".sx-meta{padding:12px 14px 14px}.sx-meta h3{margin:0 0 2px;font:700 17px/1.25 Cinzel,serif}.sx-meta .by{color:var(--mu);font-size:16px}.sx-meta .ln{margin-top:6px;font-size:14px;color:var(--mu)}.sx-meta .ln b{color:var(--k-a)}"
+ "[data-kind=comic] .sx-grid{grid-template-columns:repeat(auto-fill,minmax(210px,1fr))}[data-kind=comic] .sx-card{border:2px solid var(--k-a);border-radius:6px;box-shadow:6px 6px 0 var(--k-1)}[data-kind=comic] .sx-card:hover{transform:translate(-4px,-4px);box-shadow:10px 10px 0 var(--k-1)}[data-kind=comic] .sx-cover{aspect-ratio:3/4}[data-kind=comic] .sx-tag{position:absolute;z-index:2;left:-6px;top:12px;background:var(--k-a);color:#190508;padding:3px 14px 3px 16px;font:900 12px Cinzel,serif;letter-spacing:.08em;transform:skewX(-10deg)}[data-kind=comic] .sx-meta h3{text-transform:uppercase;font-style:italic}"
+ "[data-kind=oneshot] .sx-grid{grid-template-columns:repeat(auto-fill,minmax(230px,1fr))}[data-kind=oneshot] .sx-card{border-radius:22px;text-align:center}[data-kind=oneshot] .sx-cover{aspect-ratio:3/4}[data-kind=oneshot] .sx-tag{position:absolute;z-index:2;right:-34px;top:20px;transform:rotate(38deg);width:130px;text-align:center;background:var(--k-a);color:#1d0a10;font:900 11px Cinzel,serif;letter-spacing:.1em;padding:3px 0}[data-kind=oneshot] .sx-cover{overflow:hidden}"
+ "[data-kind=short] .sx-grid{grid-template-columns:1fr;max-width:880px;margin:0 auto}[data-kind=short] .sx-card{display:grid;grid-template-columns:96px 1fr;border-radius:4px;border-left:4px solid var(--k-a)}[data-kind=short] .sx-cover{aspect-ratio:auto;min-height:130px;font-size:30px}[data-kind=short] .sx-meta .ex{margin:6px 0 0;font-size:17px;color:var(--ink);opacity:.85;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}"
+ ".sx-empty{text-align:center;padding:50px 20px;border:1px dashed var(--k-a);border-radius:16px;color:var(--mu)}.sx-empty a{color:var(--k-a)}.sx-foot{max-width:1144px;margin:10px auto 30px;padding:0 18px;color:var(--mu);text-align:center}"
/* readers */
+ ".rd-top{position:fixed;left:0;right:0;top:0;height:4px;z-index:70;background:rgba(255,255,255,.08)}.rd-top i{display:block;height:100%;width:0;background:var(--k-a);transition:width .12s}"
+ ".rd-w{max-width:760px;margin:0 auto;padding:0 18px 40px}.rd-ban{padding:22px 24px;margin:6px 0 24px}.rd-ban h1{margin:10px 0 2px;font:700 clamp(28px,5vw,44px)/1.15 Cinzel,serif}.rd-ban .by{opacity:.9}.rd-meta{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}"
+ ".rd-tools{display:flex;gap:8px;align-items:center;margin:0 0 18px}.rd-btn{cursor:pointer;padding:8px 14px;border-radius:10px;border:1px solid var(--ln);background:var(--gl);color:var(--ink);font:700 13px Cinzel,serif;letter-spacing:.05em;text-decoration:none;display:inline-block}.rd-btn:hover,.rd-btn.on{border-color:var(--k-a);color:var(--k-a)}.rd-btn:disabled{opacity:.4;cursor:default}"
+ ".rd-text{font-size:var(--fs,21px);line-height:1.85}.rd-text p{margin:0 0 1.1em}.rd-text p:first-child::first-letter{float:left;font:700 3.2em/.85 Cinzel,serif;padding:.08em .1em 0 0;color:var(--k-a)}[data-kind=short] .rd-text{font-family:Georgia,serif}"
+ ".rd-end{margin:34px 0;padding:26px;text-align:center;border:1px solid var(--k-a);border-radius:18px;background:var(--k-soft)}.rd-end h2{margin:0 0 6px;font:700 24px Cinzel,serif;color:var(--k-a)}.rd-end .rd-btn{margin:6px 4px}"
+ ".cm-strip{display:flex;flex-direction:column;align-items:center;background:#000}.cm-strip img{display:block;width:100%;max-width:900px;height:auto}.cm-one{display:flex;justify-content:center;background:#000;min-height:60vh;touch-action:pan-y}.cm-one img{max-width:100%;max-height:calc(100vh - 150px);width:auto;height:auto}"
+ ".cm-bar{position:sticky;bottom:0;z-index:60;display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap;padding:10px;background:var(--gl);border-top:1px solid var(--ln);backdrop-filter:none}.cm-bar select{background:var(--gl);color:var(--ink);border:1px solid var(--ln);border-radius:8px;padding:7px;font:15px Georgia,serif;max-width:46vw}.cm-pg{color:var(--mu);min-width:70px;text-align:center;font:700 13px Cinzel,serif}";
var st = D.createElement("style"); st.textContent = CSS; D.head.appendChild(st);
function K(k) { return UK ? UK.get(k) : { key: k, label: k, plural: k, part: "Part", parts: "Parts", tagline: "" }; }
function ico(k, s) { return UK ? UK.icon(k, s) : ""; }
function tabs(cur) { return "<nav class=\"sx-tabs\" aria-label=\"Formats\">" + (UK ? UK.order : ["novel", "comic", "oneshot", "short"]).map(function (k) { return "<a class=\"sx-tab" + (k === cur ? " on" : "") + "\" data-kind=\"" + k + "\" href=\"" + ROOT + SLUG[k] + ".html\">" + K(k).plural + "</a>"; }).join("") + "</nav>"; }
function head(cur) { var h = D.querySelector("header.hd"); if (!h) { h = D.createElement("header"); h.className = "hd"; B.insertBefore(h, B.firstChild); } [].slice.call(h.children).forEach(function (c) { if (!/\bui-(tg|ib)\b/.test(c.className)) c.remove(); }); h.insertAdjacentHTML("afterbegin", "<a class=\"brand\" href=\"" + ROOT + "\">UI BOOKS</a>" + tabs(cur) + "<a class=\"sx-tab\" href=\"" + ROOT + "#library\" style=\"--k-a:var(--gold)\">Library</a>"); }
function foot() { if (!D.querySelector("footer")) { var f = D.createElement("footer"); f.className = "sx-foot"; f.innerHTML = "<a href=\"" + ROOT + "studio.html\">Author studio</a> \u00b7 <a href=\"" + ROOT + "privacy.html\">Privacy</a> \u00b7 <a href=\"" + ROOT + "terms.html\">Terms</a>"; B.appendChild(f); } }
/* ============ section landing pages ============ */
function initSection() {
  var kind = B.getAttribute("data-kind") || "novel", k = K(kind), root = D.getElementById("sx");
  D.title = k.plural + " \u00b7 Ui Books"; head(kind);
  root.innerHTML = "<section class=\"sx-hero kb\" data-kind=\"" + kind + "\"><span class=\"kicon\" data-kind=\"" + kind + "\">" + ico(kind, 30) + "</span><h1>" + esc(k.plural) + "</h1><p>" + esc(k.tagline) + "</p><div class=\"st\" id=\"sxst\"></div></section>"
    + "<div class=\"sx-w\"><div class=\"sx-bar\"><input id=\"sxq\" type=\"search\" placeholder=\"Search " + esc(k.plural.toLowerCase()) + " or authors\u2026\" aria-label=\"Search\"><select id=\"sxs\" aria-label=\"Sort\"><option value=\"new\">Newest first</option><option value=\"pop\">Most popular</option><option value=\"top\">Top rated</option></select></div><div class=\"sx-chips\" id=\"sxc\"></div><div class=\"sx-grid\" id=\"sxg\"><p class=\"sub\">Loading\u2026</p></div></div>";
  root.setAttribute("data-kind", kind);
  var all = [], cnt = {}, stat = {}, txt = {}, genre = "All";
  function card(b) {
    var n = cnt[b.id] || 0, s = stat[b.id], rating = s && s.ratings_count ? " \u00b7 <b>\u2605 " + Number(s.average).toFixed(1) + "</b>" : "", tag = "", line = "";
    if (kind === "comic") { tag = "<span class=\"sx-tag\">" + (n ? n + (n === 1 ? " EPISODE" : " EPISODES") : "NEW") + "</span>"; line = esc(b.genre) + rating; }
    else if (kind === "oneshot") { tag = "<span class=\"sx-tag\">COMPLETE</span>"; line = esc(b.genre) + " \u00b7 " + (txt[b.id] ? mins(txt[b.id]) + " min read" : "one sitting") + rating; }
    else if (kind === "short") { line = esc(b.genre) + " \u00b7 " + (txt[b.id] ? mins(txt[b.id]) + " min read" : "short read") + rating; }
    else { line = esc(b.genre) + " \u00b7 " + n + (n === 1 ? " chapter" : " chapters") + rating; }
    var cover = b.cover_url ? " style=\"background-image:url('" + esc(b.cover_url) + "')\"" : "";
    var ex = kind === "short" && b.description ? "<p class=\"ex\">" + esc(b.description) + "</p>" : "";
    return "<a class=\"sx-card\" href=\"" + readerUrl(b.id, kind) + "\"><div class=\"sx-cover" + (b.cover_url ? "" : " ph") + "\"" + cover + ">" + tag + (b.cover_url ? "" : esc((b.title || "?").charAt(0).toUpperCase())) + "</div><div class=\"sx-meta\"><h3>" + esc(b.title) + "</h3><div class=\"by\">" + esc(b.author) + "</div><div class=\"ln\">" + line + "</div>" + ex + "</div></a>";
  }
  function paint() {
    var q = (D.getElementById("sxq").value || "").toLowerCase().trim(), sort = D.getElementById("sxs").value;
    var list = all.filter(function (b) { return (genre === "All" || b.genre === genre) && (!q || (b.title + " " + b.author).toLowerCase().indexOf(q) > -1); });
    list.sort(function (a, b) { if (sort === "pop") { return ((stat[b.id] || {}).ratings_count || 0) - ((stat[a.id] || {}).ratings_count || 0) || (a.created_at < b.created_at ? 1 : -1); } if (sort === "top") { return ((stat[b.id] || {}).average || 0) - ((stat[a.id] || {}).average || 0) || (a.created_at < b.created_at ? 1 : -1); } return a.created_at < b.created_at ? 1 : -1; });
    D.getElementById("sxg").innerHTML = list.length ? list.map(card).join("") : "<div class=\"sx-empty\" style=\"grid-column:1/-1\">" + (all.length ? "Nothing matches your search." : "No " + esc(k.plural.toLowerCase()) + " have been published yet.<br>Are you an author? <a href=\"" + ROOT + "studio.html\">Open the author studio</a> and publish the first one.") + "</div>";
  }
  function chips() {
    var gs = ["All"]; all.forEach(function (b) { if (b.genre && gs.indexOf(b.genre) < 0) gs.push(b.genre); });
    var c = D.getElementById("sxc"); c.innerHTML = gs.length > 2 ? gs.map(function (g) { return "<button type=\"button\" class=\"sx-chip" + (g === genre ? " on" : "") + "\" data-g=\"" + esc(g) + "\">" + esc(g) + "</button>"; }).join("") : "";
    [].forEach.call(c.querySelectorAll("button"), function (b) { b.onclick = function () { genre = b.getAttribute("data-g"); chips(); paint(); }; });
  }
  api("books?select=id,title,author,genre,description,cover_url,kind,created_at&kind=eq." + kind + "&status=eq.published&order=created_at.desc&limit=300").then(function (books) {
    all = books || [];
    D.getElementById("sxst").innerHTML = "<span class=\"sx-pill\">" + all.length + (all.length === 1 ? " WORK" : " WORKS") + "</span>";
    chips(); paint(); if (!all.length) return;
    var inl = "in.(" + all.map(function (b) { return encodeURIComponent(b.id); }).join(",") + ")";
    return Promise.all([
      api("book_chapters?select=book_id&status=eq.published&limit=3000&book_id=" + inl).catch(function () { return []; }),
      api("book_stats?select=*&book_id=" + inl).catch(function () { return []; }),
      kind === "oneshot" || kind === "short" ? api("book_chapters?select=book_id,content&status=eq.published&limit=100&book_id=" + inl).catch(function () { return []; }) : Promise.resolve([])
    ]).then(function (r) { r[0].forEach(function (c) { cnt[c.book_id] = (cnt[c.book_id] || 0) + 1; }); r[1].forEach(function (s) { stat[s.book_id] = s; }); r[2].forEach(function (c) { txt[c.book_id] = c.content; }); paint(); });
  }).catch(function () { D.getElementById("sxg").innerHTML = "<div class=\"sx-empty\" style=\"grid-column:1/-1\">Couldn\u2019t load the library right now. Please try again in a moment.</div>"; });
  D.getElementById("sxq").addEventListener("input", paint); D.getElementById("sxs").addEventListener("change", paint);
  foot();
}
/* ============ one-shots and short stories ============ */
function lookup(id) { return api("books?select=id,title,author,genre,description,cover_url,kind,created_at&id=eq." + encodeURIComponent(id) + "&status=eq.published&limit=1").then(function (r) { return r[0] || null; }); }
function initRead() {
  var id = qs("b"), root = D.getElementById("sx"); head("oneshot");
  function fail(m) { root.innerHTML = "<div class=\"rd-w\"><div class=\"sx-empty\">" + m + " <a href=\"" + ROOT + "\">Back to the library</a></div></div>"; }
  if (!id) { fail("No story was chosen."); return; }
  lookup(id).then(function (b) {
    if (!b) { fail("This story isn\u2019t published, or the link is wrong."); return; }
    if (b.kind === "novel" || b.kind === "comic") { location.replace(readerUrl(b.id, b.kind)); return; }
    var kind = b.kind, k = K(kind); D.title = b.title + " \u00b7 Ui Books"; head(kind); B.setAttribute("data-kind", kind);
    return api("book_chapters?select=id,chapter_number,title,content&book_id=eq." + encodeURIComponent(id) + "&status=eq.published&order=chapter_number.asc&limit=1").then(function (rows) {
      var p = rows[0]; if (!p) { fail("This story has no published text yet."); return; }
      var paras = String(p.content || "").split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean); if (paras.length < 2) paras = String(p.content || "").split(/\n/).map(function (s) { return s.trim(); }).filter(Boolean);
      var m = mins(p.content), done = kind === "oneshot" ? "<span class=\"sx-pill\">\u2713 COMPLETE STORY</span>" : "";
      root.setAttribute("data-kind", kind);
      root.innerHTML = "<div class=\"rd-top\"><i id=\"rdp\"></i></div><div class=\"rd-w\"><div class=\"rd-ban kb\" data-kind=\"" + kind + "\"><span class=\"kbadge\" data-kind=\"" + kind + "\">" + ico(kind, 15) + esc(k.label.toUpperCase()) + "</span><h1>" + esc(b.title) + "</h1><div class=\"by\">by " + esc(b.author) + " \u00b7 " + esc(b.genre) + "</div><div class=\"rd-meta\">" + done + "<span class=\"sx-pill\">" + m + " MIN READ</span>" + (kind === "oneshot" ? "<span class=\"sx-pill\">NO CHAPTERS</span>" : "") + "</div></div>"
        + "<div class=\"rd-tools\"><button class=\"rd-btn\" id=\"fsm\" aria-label=\"Smaller text\">A\u2212</button><button class=\"rd-btn\" id=\"fsp\" aria-label=\"Larger text\">A+</button></div><article class=\"rd-text\" id=\"rdt\">" + paras.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join("") + "</article>"
        + "<div class=\"rd-end\"><h2>" + (kind === "oneshot" ? "The end \u2014 a complete story" : "The end") + "</h2><p>" + (kind === "oneshot" ? "This story stands on its own. There is no next chapter." : "Thank you for reading.") + "</p><a class=\"rd-btn\" href=\"" + ROOT + "?book=" + encodeURIComponent(b.id) + "#book\">RATE &amp; DISCUSS</a><a class=\"rd-btn\" href=\"" + ROOT + SLUG[kind] + ".html\">MORE " + esc(k.plural.toUpperCase()) + "</a></div></div>";
      var fs = 21; try { fs = +localStorage.getItem("ui-fs") || 21; } catch (e) {}
      function setFs(n) { fs = Math.max(16, Math.min(32, n)); R.style.setProperty("--fs", fs + "px"); try { localStorage.setItem("ui-fs", fs); } catch (e) {} }
      setFs(fs); D.getElementById("fsm").onclick = function () { setFs(fs - 2); }; D.getElementById("fsp").onclick = function () { setFs(fs + 2); };
      function prog() { var t = D.getElementById("rdt"), r = t.getBoundingClientRect(), h = r.height - innerHeight * 0.6, y = Math.min(Math.max(-r.top, 0), Math.max(h, 1)); D.getElementById("rdp").style.width = (h > 0 ? Math.round(y / h * 100) : 100) + "%"; }
      addEventListener("scroll", prog, { passive: true }); addEventListener("resize", prog); prog();
    });
  }).catch(function () { fail("Couldn\u2019t load this story right now."); });
  foot();
}
/* ============ comics ============ */
function initComic() {
  var id = qs("b"), root = D.getElementById("sx"); head("comic"); B.setAttribute("data-kind", "comic");
  function fail(m) { root.innerHTML = "<div class=\"rd-w\"><div class=\"sx-empty\">" + m + " <a href=\"" + ROOT + "comics.html\">Back to comics</a></div></div>"; }
  if (!id) { fail("No comic was chosen."); return; }
  var mode = "scroll"; try { mode = localStorage.getItem("ui-comic-mode") || "scroll"; } catch (e) {}
  lookup(id).then(function (b) {
    if (!b) { fail("This comic isn\u2019t published, or the link is wrong."); return; }
    if (b.kind !== "comic") { location.replace(readerUrl(b.id, b.kind)); return; }
    D.title = b.title + " \u00b7 Ui Books";
    return api("book_chapters?select=id,chapter_number,title&book_id=eq." + encodeURIComponent(id) + "&status=eq.published&order=chapter_number.asc&limit=500").then(function (eps) {
      if (!eps.length) { fail("No episodes have been published yet."); return; }
      var want = +qs("e") || eps[0].chapter_number, idx = 0; eps.forEach(function (e, i) { if (e.chapter_number === want) idx = i; });
      var pages = [], pi = 0;
      function load() {
        var ep = eps[idx]; history.replaceState(null, "", "?b=" + encodeURIComponent(id) + "&e=" + ep.chapter_number);
        root.innerHTML = "<div class=\"rd-top\"><i id=\"rdp\"></i></div><div class=\"rd-w\" style=\"max-width:900px\"><div class=\"rd-ban kb\" data-kind=\"comic\"><span class=\"kbadge\" data-kind=\"comic\">" + ico("comic", 15) + "COMIC</span><h1>" + esc(b.title) + "</h1><div class=\"by\">Episode " + ep.chapter_number + (ep.title ? " \u00b7 " + esc(ep.title) : "") + " \u00b7 by " + esc(b.author) + "</div></div><p class=\"sub\">Loading pages\u2026</p></div>";
        api("chapter_pages?select=page_number,image_path,width,height,alt&chapter_id=eq." + encodeURIComponent(ep.id) + "&order=page_number.asc&limit=250").then(function (rows) { pages = rows || []; pi = 0; draw(); }).catch(function () { pages = []; draw(); });
      }
      function url(p) { return SB + "/storage/v1/object/public/comic-pages/" + String(p.image_path).split("/").map(encodeURIComponent).join("/"); }
      function img(p, n, eager) { return "<img src=\"" + url(p) + "\" alt=\"" + esc(p.alt || ("Page " + p.page_number)) + "\"" + (p.width && p.height ? " width=\"" + p.width + "\" height=\"" + p.height + "\"" : "") + (eager ? "" : " loading=\"lazy\"") + " decoding=\"async\">"; }
      function draw() {
        var ep = eps[idx], prev = idx > 0, next = idx < eps.length - 1;
        var sel = "<select id=\"cme\" aria-label=\"Episode\">" + eps.map(function (e, i) { return "<option value=\"" + i + "\"" + (i === idx ? " selected" : "") + ">Episode " + e.chapter_number + (e.title ? " \u00b7 " + esc(e.title) : "") + "</option>"; }).join("") + "</select>";
        var body = !pages.length ? "<div class=\"sx-empty\">This episode has no pages yet.</div>" : mode === "pages" ? "<div class=\"cm-one\" id=\"cmo\">" + img(pages[pi], pi, true) + "</div>" : "<div class=\"cm-strip\">" + pages.map(function (p, i) { return img(p, i, i < 2); }).join("") + "</div>";
        var end = (mode === "scroll" || !pages.length) ? "<div class=\"rd-end\"><h2>End of episode " + ep.chapter_number + "</h2><p>" + (next ? "The story continues." : "More episodes are on the way.") + "</p>" + (next ? "<button class=\"rd-btn\" id=\"cmn2\">NEXT EPISODE \u203a</button>" : "") + "<a class=\"rd-btn\" href=\"" + ROOT + "?book=" + encodeURIComponent(b.id) + "#book\">RATE &amp; DISCUSS</a></div>" : "";
        root.innerHTML = "<div class=\"rd-top\"><i id=\"rdp\"></i></div><div class=\"rd-w\" style=\"max-width:900px\"><div class=\"rd-ban kb\" data-kind=\"comic\"><span class=\"kbadge\" data-kind=\"comic\">" + ico("comic", 15) + "COMIC</span><h1>" + esc(b.title) + "</h1><div class=\"by\">Episode " + ep.chapter_number + (ep.title ? " \u00b7 " + esc(ep.title) : "") + " \u00b7 by " + esc(b.author) + "</div></div></div>" + body + "<div class=\"rd-w\" style=\"max-width:900px\">" + end + "</div>"
          + "<div class=\"cm-bar\"><button class=\"rd-btn\" id=\"cmp\"" + (prev ? "" : " disabled") + ">\u2039 EPISODE</button>" + sel + "<button class=\"rd-btn\" id=\"cmx\"" + (next ? "" : " disabled") + ">EPISODE \u203a</button><button class=\"rd-btn on\" id=\"cmm\">" + (mode === "pages" ? "PAGE BY PAGE" : "SCROLL") + "</button>" + (mode === "pages" && pages.length ? "<button class=\"rd-btn\" id=\"cmb\"" + (pi ? "" : " disabled") + ">\u2039</button><span class=\"cm-pg\">" + (pi + 1) + " / " + pages.length + "</span><button class=\"rd-btn\" id=\"cmf\"" + (pi < pages.length - 1 || next ? "" : " disabled") + ">\u203a</button>" : "") + "</div>";
        function go(i) { idx = i; load(); scrollTo(0, 0); }
        D.getElementById("cmp").onclick = function () { go(idx - 1); }; D.getElementById("cmx").onclick = function () { go(idx + 1); };
        D.getElementById("cme").onchange = function () { go(+this.value); };
        D.getElementById("cmm").onclick = function () { mode = mode === "scroll" ? "pages" : "scroll"; try { localStorage.setItem("ui-comic-mode", mode); } catch (e) {} pi = 0; draw(); scrollTo(0, 0); };
        var n2 = D.getElementById("cmn2"); if (n2) n2.onclick = function () { go(idx + 1); };
        if (mode === "pages" && pages.length) {
          var bk = D.getElementById("cmb"), fw = D.getElementById("cmf");
          function step(d) { var t = pi + d; if (t < 0) return; if (t >= pages.length) { if (next) go(idx + 1); return; } pi = t; draw(); var pre = new Image(); if (pages[pi + 1]) pre.src = url(pages[pi + 1]); }
          if (bk) bk.onclick = function () { step(-1); }; if (fw) fw.onclick = function () { step(1); };
          var o = D.getElementById("cmo"); o.onclick = function (e) { var r = o.getBoundingClientRect(); step(e.clientX < r.left + r.width / 2 ? -1 : 1); };
          var sx = 0; o.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true }); o.addEventListener("touchend", function (e) { var d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) step(d < 0 ? 1 : -1); }, { passive: true });
          D.getElementById("rdp").style.width = Math.round((pi + 1) / pages.length * 100) + "%";
        } else { var f = function () { var h = D.documentElement.scrollHeight - innerHeight; var bar = D.getElementById("rdp"); if (bar) bar.style.width = (h > 0 ? Math.round(scrollY / h * 100) : 0) + "%"; }; addEventListener("scroll", f, { passive: true }); f(); }
      }
      if (!D.__cmKeys) { D.__cmKeys = 1; D.addEventListener("keydown", function (e) { if (mode !== "pages") return; if (e.key === "ArrowRight") { var f2 = D.getElementById("cmf"); f2 && !f2.disabled && f2.click(); } if (e.key === "ArrowLeft") { var b2 = D.getElementById("cmb"); b2 && !b2.disabled && b2.click(); } }); }
      load();
    });
  }).catch(function () { fail("Couldn\u2019t load this comic right now."); });
  foot();
}
function go() { if (PAGE === "read") initRead(); else if (PAGE === "comic") initComic(); else initSection(); }
if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", go); else go();
})();
