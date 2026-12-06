/* Brother Lumen, the lantern-keeper: a small medieval helper for Ui Books.
   Scripted lines are free and work offline. Free-form questions go to the "npc" function on Supabase.
   If that function is not set up yet, the keeper simply answers in character that he cannot hear the question. */
(function () {
"use strict";
var D = document, R = D.documentElement;
if (window.__uiNpcLoaded) return; window.__uiNpcLoaded = 1;
try { if (sessionStorage.getItem("ui-npc-off") === "1") return; } catch (e) {}
var SRC = (D.currentScript && D.currentScript.src) || location.href;
var ROOT = new URL("./", SRC).href;
var API = "https://cqamtbmrlkkerwpnypdh.supabase.co/functions/v1/npc";
var KEY = "sb_publishable_KGq6gw1-ItPA-VBDXgKoNA_cv2LWxil";
var DAILY_MAX = 12, hist = [], busy = false, typer = 0, current = null, sel = null;
var CSS = ".npc{position:fixed;right:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:58;font-family:'Crimson Pro',Georgia,serif}@media(max-width:860px){.npc{bottom:calc(88px + env(safe-area-inset-bottom))}}"
+ ".npc-av{display:block;width:70px;height:82px;border:0;background:none;padding:0;cursor:pointer;filter:drop-shadow(0 6px 10px rgba(0,0,0,.4));-webkit-tap-highlight-color:transparent;transition:transform .25s}.npc-av:hover{transform:translateY(-3px)}.npc-av svg{width:100%;height:100%;overflow:visible}"
+ ".npc-gl{animation:npcGl 3s ease-in-out infinite alternate}@keyframes npcGl{from{opacity:.5}to{opacity:1}}.npc-sw{transform-box:fill-box;transform-origin:50% 0;animation:npcSw 4.5s ease-in-out infinite alternate}@keyframes npcSw{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}"
+ ".npc-bx{position:absolute;right:0;bottom:90px;width:min(88vw,330px);box-sizing:border-box;background:linear-gradient(#f5e8c8,#e5cf9f);color:#3b2a14;border:3px double #7a5a2a;border-radius:10px;padding:13px 14px 11px;box-shadow:0 14px 40px rgba(0,0,0,.5);animation:npcIn .35s ease both}.npc-bx[hidden]{display:none}@keyframes npcIn{from{opacity:0;transform:translateY(10px) scale(.96)}}"
+ ".npc-hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font:700 12px/1 Cinzel,Georgia,serif;letter-spacing:.12em;color:#7a4a12;text-transform:uppercase}.npc-x{cursor:pointer;background:none;border:0;color:#7a4a12;font:20px/1 Georgia,serif;padding:0 2px}"
+ ".npc-q{font-style:italic;color:#7a5a2a;font-size:15px;margin-bottom:4px}.npc-tx{font-size:18px;line-height:1.45;min-height:50px;white-space:pre-wrap}.npc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}"
+ ".npc-ch{display:grid;gap:5px;margin-top:10px}.npc-ch button{text-align:left;cursor:pointer;background:rgba(122,90,42,.1);border:1px solid rgba(122,90,42,.35);border-radius:6px;padding:7px 10px;color:#3b2a14;font:600 16px Georgia,serif}.npc-ch button::before{content:'\\25B8  ';color:#b5651d}.npc-ch button:hover,.npc-ch button:focus-visible{background:rgba(181,101,29,.2);outline:0}"
+ ".npc-in{display:flex;gap:6px;margin-top:10px}.npc-in[hidden]{display:none}.npc-in input{flex:1;min-width:0;background:rgba(255,250,235,.8);border:1px solid #7a5a2a;border-radius:6px;padding:8px 10px;font:16px Georgia,serif;color:#3b2a14}.npc-in button{cursor:pointer;background:#7a4a12;color:#fff2d0;border:0;border-radius:6px;padding:0 14px;font:700 14px Cinzel,Georgia,serif}"
+ ".npc-ft{margin-top:8px;text-align:right}.npc-ft button{background:none;border:0;cursor:pointer;color:#7a5a2a;font:italic 13px Georgia,serif;text-decoration:underline;padding:0}"
+ ".npc.in-tray{position:static;right:auto;bottom:auto}.in-tray .npc-av{width:50px;height:60px}.in-tray .npc-bx{position:fixed;right:12px;bottom:calc(var(--ui-tb,16px) + 76px);width:min(92vw,330px);z-index:59}[dir=rtl] .in-tray .npc-bx{right:auto;left:12px}"
+ "[dir=rtl] .npc{right:auto;left:14px}[dir=rtl] .npc-bx{right:auto;left:0}[dir=rtl] .npc-ft{text-align:left}[dir=rtl] .npc-ch button{text-align:right}"
+ "@media(prefers-reduced-motion:reduce){.npc *{animation:none!important}}";
var LAMP = '<svg viewBox="0 0 74 86" aria-hidden="true"><defs><radialGradient id="npcG"><stop offset="0" stop-color="#ffd36a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs>'
+ '<circle class="npc-gl" cx="58" cy="52" r="22" fill="url(#npcG)"/><path d="M60 26V84" stroke="#6b4a24" stroke-width="3" stroke-linecap="round"/>'
+ '<g class="npc-sw"><path d="M60 26q0-5 4-5" fill="none" stroke="#2a1a0e" stroke-width="2"/><path d="M55 30h10l-2-4h-6z" fill="#2a1a0e"/><rect x="54" y="30" width="12" height="17" rx="2" fill="#ffcf6a" stroke="#2a1a0e" stroke-width="2"/><path d="M60 30v17M54 38.5h12" stroke="#2a1a0e" stroke-width="1.5"/><path d="M54 47h12l-1 3h-10z" fill="#2a1a0e"/></g>'
+ '<path d="M12 84C10 56 18 36 35 31C52 36 58 56 56 84Z" fill="#4a3590" stroke="#1a1033" stroke-width="2"/><path d="M26 84C24 66 28 52 33 44M44 84C46 68 44 54 40 44" fill="none" stroke="#2f2270" stroke-width="2" stroke-linecap="round"/>'
+ '<path d="M16 46C16 22 26 11 36 11C46 11 56 22 56 46C50 38 43 35 36 35C29 35 22 38 16 46Z" fill="#3a2a7a" stroke="#1a1033" stroke-width="2"/><ellipse cx="36" cy="37" rx="10" ry="9" fill="#1a1033"/>'
+ '<path d="M27 41C29 54 43 54 45 41C41 45 31 45 27 41Z" fill="#ebe3d2"/><circle cx="32" cy="36" r="1.8" fill="#ffd36a"/><circle cx="40" cy="36" r="1.8" fill="#ffd36a"/>'
+ '<path d="M44 55C51 53 57 54 60 59" fill="none" stroke="#1a1033" stroke-width="5" stroke-linecap="round"/><path d="M44 55C51 53 57 54 60 59" fill="none" stroke="#4a3590" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="59" r="3" fill="#e8c9a0" stroke="#1a1033" stroke-width="1.2"/></svg>';
var GREETS = ["Hail, traveller! Care for a tale?", "The lantern is lit. Come, read awhile.", "Lost thy way? Brother Lumen is at thy service."];
var N = {
 greet: { t: "Hail, traveller! I am Brother Lumen, keeper of this lantern-lit library. What brings thee here?", c: [["Show me a good tale", "tale"], ["How doth this place work?", "help"], ["Who tends this library?", "who"], ["Let me ask thee something", "free"], ["Farewell", "bye"]] },
 help: { t: "Ask, and I shall explain.", c: [["Saving a tale", "h1"], ["Reading and listening", "h2"], ["Light and dark", "h3"], ["Changing the tongue", "h4"], ["Back to the hall", "greet"]] },
 h1: { t: "Open any tale and press the heart button marked SAVE. It shall wait for thee among thy Saved Books.", c: [["Another matter", "help"], ["Back to the hall", "greet"]] },
 h2: { t: "Press READ to open a tale, and use A\u2212 and A+ to make the letters smaller or larger. Press LISTEN, and the tale shall be read aloud.", c: [["Another matter", "help"], ["Back to the hall", "greet"]] },
 h3: { t: "Seek the little sun and moon at the top of the page. Tap it, and the whole realm changes between day and night.", c: [["Another matter", "help"], ["Back to the hall", "greet"]] },
 h4: { t: "At the very bottom of every page is a button with a globe. Choose thy tongue there. The menus and pages shall change, but the tales themselves stay in their own words.", c: [["Another matter", "help"], ["Back to the hall", "greet"]] },
 who: { t: "This is Ui Books, a free library of tales, tended by Lantern Light. Every tale here is free to read, and I merely keep the lantern burning.", c: [["Show me a good tale", "tale"], ["Back to the hall", "greet"]] },
 bye: { t: "May thy lantern never dim. Return whenever thou wishest!", end: 1 }
};
var el = {}, root, open = false, mode = "menu", WELCOME = ["Welcome to Ui Books, traveller! The lantern is lit. Come in and read awhile.", "Welcome, welcome! The tales are free and the lantern is warm. Ask me where to begin.", "Hail and welcome to Ui Books! Pull up a chair, friend."];
function esc(s) { var d = D.createElement("div"); d.textContent = s; return d.innerHTML; }
function plain() { return R.lang && R.lang !== "en"; }
function say(text, choices, opt) {
  clearInterval(typer); el.skip = null; el.sr.textContent = text; el.ch.innerHTML = ""; el.q.textContent = (opt && opt.q) || "";
  var i = 0, done = function () { el.tx.textContent = text; clearInterval(typer); (choices || []).forEach(function (c) { var b = D.createElement("button"); b.type = "button"; b.textContent = c[0]; b.onclick = function () { go(c[1], c[2]); }; el.ch.appendChild(b); }); if (opt && opt.after) opt.after(); };
  if (plain() || matchMedia("(prefers-reduced-motion: reduce)").matches || text.length > 260) { done(); return; }
  el.tx.textContent = ""; typer = setInterval(function () { i += 2; el.tx.textContent = text.slice(0, i); if (i >= text.length) done(); }, 22);
  el.skip = done;
}
function setMode(m) { mode = m; el.in.hidden = m !== "free"; if (m === "free") setTimeout(function () { el.inp.focus(); }, 60); }
function tales() {
  var out = [], seen = {};
  [].forEach.call(D.querySelectorAll(".tt strong,.ln h3,.cp b,.more li>a,div.t"), function (e) { var t = (e.textContent || "").trim(); if (t && t.length < 70 && !seen[t]) { seen[t] = 1; out.push({ t: t, el: e }); } });
  return out;
}
function go(id, arg) {
  if (id === "tale") {
    setMode("menu"); var l = tales();
    if (!l.length) { say("The shelves are out of my sight from here. Wander to the Library, and a hundred tales shall greet thee.", [["Take me to the Library", "lib"], ["Back to the hall", "greet"]]); return; }
    current = l[Math.floor(Math.random() * l.length)];
    say("Might I suggest \u201c" + current.t + "\u201d? A fine tale, I hear.", [["Show me it", "show"], ["Another, if thou please", "tale"], ["Back to the hall", "greet"]]); return;
  }
  if (id === "show") { var e = current && current.el && current.el.closest("[data-o],a[href],button"); close(); (e || current.el).click(); return; }
  if (id === "lib") { location.href = ROOT; return; }
  if (id === "free") { setMode("free"); say("Speak, and I shall answer as best I can. Ask of tales, of this place, or of reading.", [["Back to the hall", "greet"]]); return; }
  var n = N[id] || N.greet; if (id !== "free") setMode("menu");
  say(n.t, n.c, n.end ? { after: function () { setTimeout(close, 1700); } } : null);
}
var RULES = [
 [/\b(save|saving|bookmark|favou?rite|favorites)\b/, N.h1.t, null, "s"],
 [/\b(text size|font|bigger|smaller|larger|letters)\b/, "Within a tale, press A\u2212 to make the letters smaller or A+ to make them larger.", null, "s"],
 [/\b(listen|audio|aloud|voice|read to me)\b/, N.h2.t, null, "s"],
 [/\b(dark|light|theme|night mode|day mode|sun|moon)\b/, N.h3.t, null, "s"],
 [/\b(language|languages|translate|translation|arabic|french|spanish|japanese|chinese|german|dutch|portuguese|russian|hindi|korean)\b/, N.h4.t, null, "s"],
 [/\b(sign ?in|log ?in|sign ?up|register|account|password)\b/, "Press SIGN IN at the top of the page and follow the steps. I am afraid I cannot mend a forgotten password myself.", null, "s"],
 [/\b(free|cost|price|pay|paid|money|subscription)\b/, "Every tale in this library is free to read, friend.", null, "s"],
 [/\b(write|writer|author|publish|submit|apply)\b/, "Wouldst thou write for us? Seek \u201cWrite for us\u201d at the foot of the page, and send thine application.", null, "s"],
 [/\b(contact|report|problem|bug|complain)\b/, "The Privacy page, at the foot of every page, tells how to reach the keepers of this place.", null, "s"],
 [/\b(privacy|data|cookies)\b/, "Our Privacy page, at the foot of every page, explains what is kept and why.", null, "s"],
 [/\b(who (are|made|runs|tends|owns|wrote this)|ui books)\b/, N.who.t, null, "g"],
 [/\b(recommend|suggest|tale|tales|story|stories|book|books|read next)\b/, null, "tale", "g"],
 [/\b(thanks|thank you|thx)\b/, "Twas my pleasure, friend. May thy lantern burn bright.", null, "c"],
 [/\b(hello|hi|hey|hail|greetings)\b/, "Hail to thee, friend! How may I serve thee?", null, "c"]
];
function faq(q, gen) {
  var t = " " + q.toLowerCase().replace(/[^a-z0-9\s]/g, " ") + " ", wc = q.trim().split(/\s+/).length;
  for (var i = 0; i < RULES.length; i++) {
    var r = RULES[i]; if (!r[0].test(t)) continue;
    if (r[3] === "g" && !gen) continue;
    if (r[3] === "c" && wc > 3) continue;
    if (r[3] === "s" && wc > 8 && !gen) continue;
    return { t: r[1], act: r[2] };
  }
  return null;
}
function capLeft() {
  try { var d = new Date().toISOString().slice(0, 10), s = JSON.parse(localStorage.getItem("ui-npc-n") || "{}"); if (s.d !== d) s = { d: d, n: 0 }; return DAILY_MAX - s.n; } catch (e) { return DAILY_MAX; }
}
function bump() { try { var d = new Date().toISOString().slice(0, 10), s = JSON.parse(localStorage.getItem("ui-npc-n") || "{}"); if (s.d !== d) s = { d: d, n: 0 }; s.n++; localStorage.setItem("ui-npc-n", JSON.stringify(s)); } catch (e) {} }
function ask(q) {
  q = q.trim().slice(0, 300); if (!q || busy) return;
  var f = faq(q, false);
  if (f) { hist = []; if (f.act === "tale") { go("tale"); return; } el.inp.value = ""; say(f.t, [["Another question", "free"], ["Back to the hall", "greet"]], { q: q }); return; }
  if (capLeft() <= 0) { say("I grow weary, friend, and my voice is spent for today. Return on the morrow, and we shall speak again.", [["Back to the hall", "greet"]], { q: q }); return; }
  busy = true; el.inp.value = ""; el.inp.disabled = true; say("\u2026 the keeper strokes his beard \u2026", null, { q: q });
  hist.push({ role: "user", content: q }); hist = hist.slice(-6); bump();
  var ac = new AbortController(), to = setTimeout(function () { ac.abort(); }, 25000);
  var dbg = "", shown = q;
  fetch(API, { method: "POST", signal: ac.signal, headers: { "content-type": "application/json", apikey: KEY }, body: JSON.stringify({ messages: hist, tales: tales().slice(0, 12).map(function (x) { return x.t; }) }) })
    .then(function (r) { if (!r.ok) { dbg = "status " + r.status; return r.text().then(function (x) { dbg += " " + x.slice(0, 140); throw 0; }); } return r.json(); })
    .then(function (d) { var t = String((d && d.reply) || "").trim(); if (!t) throw 0; hist.push({ role: "assistant", content: t }); say(t, [["Another question", "free"], ["Back to the hall", "greet"]], { q: q }); })
    .catch(function () {
      hist.pop(); if (!dbg) dbg = "network or permission error (CORS)";
      if (/keeper=debug/.test(location.search)) shown = q + "  [debug: " + dbg + "]";
      var g = faq(q, true);
      if (g) { if (g.act === "tale") { go("tale"); return; } say(g.t, [["Another question", "free"], ["Back to the hall", "greet"]], { q: shown }); return; }
      say("Alas, the lantern flickers and I cannot hear thee well just now. Try again in a little while, or ask me one of the matters in my hall.", [["Show me the hall", "greet"]], { q: shown });
    })
    .then(function () { clearTimeout(to); busy = false; el.inp.disabled = false; if (mode === "free") el.inp.focus(); });
}
window.UiNpc = { isOpen: function () { return open; }, greet: function (t) { if (open || !el.hi) return; el.hi.querySelector(".npc-tx").textContent = t || WELCOME[Math.floor(Math.random() * WELCOME.length)]; el.hi.hidden = false; setTimeout(function () { el.hi.hidden = true; }, 8000); } };
function openBox() { open = true; el.bx.hidden = false; el.hi.hidden = true; go("greet"); }
function close() { open = false; el.bx.hidden = true; clearInterval(typer); }
function build() {
  var st = D.createElement("style"); st.textContent = CSS; D.head.appendChild(st);
  root = D.createElement("div"); root.className = "npc";
  root.innerHTML = '<div class="npc-bx npc-hi" hidden style="width:min(80vw,250px);padding:10px 12px"><div class="npc-tx" style="min-height:0;font-size:17px"></div></div>'
   + '<div class="npc-bx" hidden role="dialog" aria-label="Brother Lumen, keeper of the lantern"><div class="npc-hd"><span translate="no" class="notranslate">Brother Lumen \u00b7 Lantern-Keeper</span><button class="npc-x" type="button" aria-label="Close">\u00d7</button></div>'
   + '<div class="npc-q"></div><div class="npc-tx" aria-hidden="true"></div><div class="npc-sr" aria-live="polite"></div><div class="npc-ch"></div>'
   + '<form class="npc-in" hidden><input type="text" maxlength="300" placeholder="Ask the keeper\u2026" aria-label="Your question"><button type="submit">Ask</button></form>'
   + '<div class="npc-ft"><button type="button" class="npc-away">send the keeper away</button></div></div>'
   + '<button class="npc-av" type="button" aria-label="Talk to Brother Lumen, keeper of the lantern">' + LAMP + '</button>';
  D.body.appendChild(root);
  var bx = root.querySelectorAll(".npc-bx");
  el.hi = bx[0]; el.bx = bx[1]; el.tx = bx[1].querySelector(".npc-tx"); el.sr = bx[1].querySelector(".npc-sr"); el.q = bx[1].querySelector(".npc-q"); el.ch = bx[1].querySelector(".npc-ch"); el.in = bx[1].querySelector(".npc-in"); el.inp = el.in.querySelector("input");
  root.querySelector(".npc-av").onclick = function () { open ? close() : openBox(); };
  root.querySelector(".npc-x").onclick = close;
  root.querySelector(".npc-away").onclick = function () { try { sessionStorage.setItem("ui-npc-off", "1"); } catch (e) {} root.remove(); };
  el.in.onsubmit = function (e) { e.preventDefault(); ask(el.inp.value); };
  el.tx.addEventListener("click", function () { if (el.skip) el.skip(); });
  D.addEventListener("keydown", function (e) { if (e.key === "Escape" && open) close(); });
  try { if (!sessionStorage.getItem("ui-npc-hi")) setTimeout(function () { if (open || D.getElementById("ui-tray")) return; el.hi.querySelector(".npc-tx").textContent = GREETS[Math.floor(Math.random() * GREETS.length)]; el.hi.hidden = false; try { sessionStorage.setItem("ui-npc-hi", "1"); } catch (e) {} setTimeout(function () { el.hi.hidden = true; }, 7000); }, 3000); } catch (e) {}
}
if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", build); else build();
})();
