/* Ui Books extras, loaded on every page by ui-shared.js:
   1. Sign-up worth it: guest limits, saved profile picture/name shown, "For you" row from favourite genres
   2. Keep the lantern lit: daily reading streak
   3. Cozy sounds: fire or rain, made in the browser (no files)
   Everything here is stored on the reader's own device or read from the signed-in account's saved preferences. */
(function () {
"use strict";
var D = document, R = D.documentElement;
if (window.__uiExtras) return; window.__uiExtras = 1;
var SRC = (D.currentScript && D.currentScript.src) || location.href;
var WELCOME = new URL("welcome.html", SRC).href;
var FREE_CHAPTERS = 1;
var BOT = /bot|crawl|spider|slurp|google|bing|facebookexternalhit|twitter|whatsapp/i.test(navigator.userAgent);
function $(i) { return D.getElementById(i); }
function pad(n) { return (n < 10 ? "0" : "") + n; }
function day(off) { var d = new Date(); d.setDate(d.getDate() - (off || 0)); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
function sess() { try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^sb-.+-auth-token$/.test(k)) { var s = JSON.parse(localStorage.getItem(k)); if (s && s.user) return s; } } } catch (e) {} return null; }
function prefs() { var s = sess(); return (s && s.user.user_metadata && s.user.user_metadata.prefs) || null; }
var CSS = ".ui-ib{position:relative;flex:none;width:38px;height:38px;border-radius:50%;border:1px solid var(--ln,rgba(190,160,255,.3));background:var(--gl,rgba(12,7,32,.6));cursor:pointer;padding:0;display:grid;place-items:center;color:var(--ink,#f4ead2);-webkit-tap-highlight-color:transparent}.ui-ib:hover{border-color:var(--gold,#e0b45a)}.ui-ib svg{width:22px;height:22px;overflow:visible}"
+ ".ui-ib.ui-fx{position:fixed;top:14px;z-index:60}.ui-ib b{position:absolute;right:-5px;bottom:-5px;min-width:17px;height:17px;padding:0 3px;box-sizing:border-box;border-radius:9px;background:#e0b45a;color:#2a1606;font:700 11px/17px Georgia,serif;text-align:center}"
+ ".ui-lg{opacity:calc(.12 + var(--lv,0)*.88)}.ui-ib.lit .ui-fl{animation:uiFl 2.4s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes uiFl{from{transform:scale(.92)}to{transform:scale(1.08)}}"
+ ".ui-ib.on{border-color:var(--gold,#e0b45a);box-shadow:0 0 14px rgba(224,180,90,.5)}"
+ ".ui-pop{position:fixed;z-index:80;width:min(86vw,270px);box-sizing:border-box;padding:14px;border-radius:14px;border:1px solid rgba(190,160,255,.3);background:#120a2e;color:#f4ead2;box-shadow:0 14px 40px rgba(0,0,0,.45);font:16px/1.45 Georgia,serif}:root[data-theme=light] .ui-pop{background:#fffaf0;color:#30233f;border-color:rgba(93,62,122,.25)}.ui-pop[hidden]{display:none}.ui-pop h4{margin:0 0 4px;font:700 16px Georgia,serif;color:var(--gold,#e0b45a)}.ui-pop p{margin:4px 0}"
+ ".ui-dots{display:flex;gap:6px;margin-top:8px}.ui-dots i{width:14px;height:14px;border-radius:50%;border:1px solid rgba(224,180,90,.6)}.ui-dots i.on{background:radial-gradient(#fff3c4,#e0b45a);box-shadow:0 0 8px rgba(224,180,90,.8)}"
+ ".ui-ts{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:90;max-width:88vw;padding:10px 16px;border-radius:99px;background:#120a2e;color:#f4ead2;border:1px solid var(--gold,#e0b45a);font:16px Georgia,serif;box-shadow:0 10px 30px rgba(0,0,0,.4)}.ui-ts[hidden]{display:none}"
+ ".ui-lock{margin:22px 0;padding:22px;border-radius:16px;border:1px solid var(--gold,#e0b45a);background:linear-gradient(180deg,rgba(224,180,90,.12),rgba(224,180,90,.04));text-align:center}.ui-lock h3{margin:0 0 6px;color:var(--gold,#e0b45a)}.ui-lock p{margin:0 0 14px;color:var(--mu,#a9a1c8)}.ui-lock a{display:inline-block;padding:11px 20px;border-radius:99px;background:linear-gradient(90deg,var(--g1,#7d55d7),var(--g2,#d9546e));color:#fff;text-decoration:none;font:700 15px Georgia,serif;letter-spacing:.04em}"
+ ".ui-fy .chs{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.ui-fy button{cursor:pointer;display:inline-flex;gap:8px;align-items:baseline;padding:8px 14px;border-radius:99px;border:1px solid var(--ln,rgba(190,160,255,.3));background:var(--gl,rgba(12,7,32,.5));color:var(--ink,#f4ead2);font:600 16px Georgia,serif}.ui-fy button:hover{border-color:var(--gold,#e0b45a)}.ui-fy small{color:var(--mu,#a9a1c8);font-size:12px;letter-spacing:.08em;text-transform:uppercase}"
+ "@media(max-width:860px){.ui-ib.ui-ln,.ui-ib.ui-sd{position:fixed!important;top:auto!important;bottom:calc(90px + env(safe-area-inset-bottom));z-index:58;right:auto!important;left:12px;background:rgba(12,7,32,.85)}.ui-ib.ui-sd{left:58px}[dir=rtl] .ui-ib.ui-ln{left:auto;right:12px!important}[dir=rtl] .ui-ib.ui-sd{left:auto;right:58px!important}}"
+ ".ui-exg{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));margin-top:12px}.ui-ext{display:flex;gap:12px;align-items:center;padding:14px;border-radius:14px;text-decoration:none;color:var(--ink);min-height:84px}.ui-ext .kicon{flex:none}.ui-ext b{display:block;font:700 15px Cinzel,serif}.ui-ext small{display:block;color:var(--mu);font-size:14px;line-height:1.3}"
+ ".cv{position:relative}.ui-kt{position:absolute!important;left:6px;top:6px;z-index:3;font-size:10px!important;padding:2px 8px!important}"
+ ".ui-sec{display:flex;align-items:center;gap:14px;margin:20px 0 10px;padding:14px 16px;border-radius:14px;text-decoration:none;color:var(--ink)}#lib>.ui-sec:first-child{margin-top:4px}.ui-sec b{display:block;font:700 18px Cinzel,serif}.ui-sec small{display:block;color:var(--mu);font-size:14px}.ui-sec em{margin-inline-start:auto;font:700 12px Cinzel,serif;letter-spacing:.06em;color:var(--k-a,var(--gold));font-style:normal;white-space:nowrap}.ui-sec:hover{filter:brightness(1.12)}"
+ ".ui-rt{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:57;display:flex;align-items:center;gap:10px;padding:8px 14px 8px 10px;border-radius:99px;border:1px solid var(--gold,#e0b45a);background:#120a2e;color:#f4ead2;box-shadow:0 8px 24px rgba(0,0,0,.4);font:700 18px Cinzel,serif;letter-spacing:.04em}:root[data-theme=light] .ui-rt{background:#fffaf0;color:#30233f}.ui-rt[hidden]{display:none}.ui-rt svg{width:26px;height:26px;flex:none}.ui-rt small{display:block;font:12px Georgia,serif;letter-spacing:0;color:var(--mu,#a9a1c8);margin-top:-2px}.ui-rt .pm{font:700 9px Cinzel,serif;letter-spacing:.1em;color:#1d1204;background:var(--gold,#e0b45a);border-radius:99px;padding:1px 6px;margin-inline-start:2px;vertical-align:middle}.ui-rt.idx{left:118px}"
+ ".ui-sand{animation:uiSand 1.2s linear infinite}@keyframes uiSand{to{stroke-dashoffset:-5}}"
+ "html[dir=rtl] .ui-rt{left:auto;right:16px}html[dir=rtl] .ui-rt.idx{right:118px}"
+ "@media(max-width:860px){.ui-ib.ui-rb{position:fixed!important;top:auto!important;bottom:calc(90px + env(safe-area-inset-bottom));z-index:58;right:auto!important;left:104px;background:rgba(12,7,32,.85)}[dir=rtl] .ui-ib.ui-rb{left:auto;right:104px!important}.ui-rt,.ui-rt.idx{bottom:calc(142px + env(safe-area-inset-bottom));left:12px}html[dir=rtl] .ui-rt,html[dir=rtl] .ui-rt.idx{left:auto;right:12px}}"
+ ":root{--ui-tb:16px}@media(max-width:860px){:root{--ui-tb:calc(84px + env(safe-area-inset-bottom))}}"
+ "#ui-tray{position:fixed;right:12px;bottom:var(--ui-tb);z-index:58;display:flex;align-items:center;gap:8px;direction:ltr}"
+ ".ui-tr{display:flex;align-items:center;gap:8px;max-width:0;opacity:0;overflow:hidden;visibility:hidden;padding:6px 2px;transition:max-width .55s cubic-bezier(.2,.8,.2,1),opacity .3s,visibility 0s .55s}#ui-tray.open .ui-tr{max-width:420px;opacity:1;visibility:visible;transition:max-width .55s cubic-bezier(.2,.8,.2,1),opacity .3s,visibility 0s}"
+ ".ui-tr>*{flex:none;transform:translateX(26px) scale(.55);transition:transform .5s cubic-bezier(.3,1.5,.5,1)}#ui-tray.open .ui-tr>*{transform:none}#ui-tray.open .ui-tr>:nth-last-child(1){transition-delay:.05s}#ui-tray.open .ui-tr>:nth-last-child(2){transition-delay:.12s}#ui-tray.open .ui-tr>:nth-last-child(3){transition-delay:.19s}#ui-tray.open .ui-tr>:nth-last-child(4){transition-delay:.26s}"
+ "#ui-tray .ui-ib{position:relative!important;left:auto!important;right:auto!important;top:auto!important;bottom:auto!important;background:var(--gl,rgba(12,7,32,.85))}"
+ ".ui-fab{width:54px;height:54px;flex:none;border-radius:50%;border:1.5px solid var(--gold,#e0b45a);background:radial-gradient(circle at 35% 30%,#3a2370,#150a35);color:#f4ead2;box-shadow:0 8px 24px rgba(0,0,0,.45),0 0 0 4px rgba(224,180,90,.12);cursor:pointer;display:grid;place-items:center;padding:0;-webkit-tap-highlight-color:transparent}:root[data-theme=light] .ui-fab{background:radial-gradient(circle at 35% 30%,#fff3d2,#ecd5a0);color:#30233f}.ui-fab svg{width:30px;height:30px;overflow:visible}"
+ ".sc-p{transform-box:fill-box;transform-origin:50% 0;transform:scaleY(.04);transition:transform .5s cubic-bezier(.3,1.3,.5,1)}.sc-b{transform:translateY(-15px);transition:transform .5s cubic-bezier(.3,1.3,.5,1)}#ui-tray.open .sc-p{transform:none}#ui-tray.open .sc-b{transform:none}"
+ ".ui-tabs{display:flex;gap:26px;overflow-x:auto;scrollbar-width:none;padding:2px 6px 0;margin:4px 0 8px;border-bottom:1px solid var(--ln,rgba(190,160,255,.22))}.ui-tabs::-webkit-scrollbar{display:none}.ui-tabs[hidden]{display:none}.ui-tabs a{flex:none;font:700 21px 'Crimson Pro',Georgia,serif;color:var(--mu,#a9a1c8);text-decoration:none;padding:8px 2px 9px;border-bottom:3px solid transparent;margin-bottom:-1px}.ui-tabs a:hover{color:var(--ink,#f4ead2)}.ui-tabs a.on{color:var(--ink,#f4ead2);border-bottom-color:var(--k-a,#e0b45a)}"
+ "nav a[data-r=reader],nav a[data-r=authors],nav a[data-r=series],nav a[data-r=study]{display:none!important}"
+ "nav a.ui-studio{width:54px!important;height:54px!important;border-radius:50%;background:linear-gradient(135deg,#f0c25a,#d9546e)!important;color:#1d0a10!important;box-shadow:0 6px 18px rgba(217,84,110,.5),inset 0 0 0 2px rgba(255,255,255,.25);display:grid;place-items:center}nav a.ui-studio svg{width:28px;height:28px}nav a.ui-studio:hover{filter:brightness(1.1);background:linear-gradient(135deg,#f0c25a,#d9546e)!important}@media(max-width:860px){nav a.ui-studio{margin-top:-14px}}"
+ "[data-ui-by]{cursor:pointer;text-decoration:underline dotted;text-underline-offset:3px}[data-ui-by]:hover{color:var(--gold,#e0b45a)}"
+ "[dir=rtl] #ui-tray{right:auto;left:12px;flex-direction:row-reverse}[dir=rtl] .ui-tr{flex-direction:row-reverse}"
+ "html[dir=rtl] .sk{left:auto;right:-999px}html[dir=rtl] .sk:focus{left:auto;right:8px}html[dir=rtl],html[dir=rtl] body{overflow-x:hidden}[dir=rtl] .ui-ib b{right:auto;left:-5px}@media(prefers-reduced-motion:reduce){.ui-ib *{animation:none!important}}";
var st = D.createElement("style"); st.textContent = CSS; D.head.appendChild(st);
/* ---------- toast + popover ---------- */
var ts = D.createElement("div"); ts.className = "ui-ts"; ts.hidden = true; ts.setAttribute("role", "status"); D.body.appendChild(ts);
var tt; function toast(m) { ts.textContent = m; ts.hidden = false; clearTimeout(tt); tt = setTimeout(function () { ts.hidden = true; }, 4500); }
var pop = D.createElement("div"); pop.className = "ui-pop"; pop.hidden = true; D.body.appendChild(pop);
var popFor = null;
function showPop(btn, html) { if (popFor === btn && !pop.hidden) { pop.hidden = true; return; } popFor = btn; pop.innerHTML = html; pop.hidden = false; var r = btn.getBoundingClientRect(), w = pop.offsetWidth; var l = R.dir === "rtl" ? r.left : r.right - w; pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, l)) + "px"; var h = pop.offsetHeight, tp = r.bottom + 8; if (tp + h > innerHeight - 8) tp = Math.max(8, r.top - h - 8); pop.style.top = tp + "px"; }
D.addEventListener("click", function (e) { if (!pop.hidden && !pop.contains(e.target) && !e.target.closest(".ui-ib")) pop.hidden = true; });
D.addEventListener("keydown", function (e) { if (e.key === "Escape") pop.hidden = true; });
/* ---------- buttons next to the sun/moon switch ---------- */
var tg = null, bLn = null, bSd = null, bRt = null;
function place(btn) {
  if (tg.classList.contains("ui-fix")) { btn.classList.add("ui-fx"); btn.style.right = btn.dataset.off + "px"; D.body.appendChild(btn); }
  else tg.parentNode.insertBefore(btn, tg);
}
function mkBtn(cls, label, off) { var b = D.createElement("button"); b.type = "button"; b.className = "ui-ib " + cls; b.setAttribute("aria-label", label); b.setAttribute("title", label); b.dataset.off = off; return b; }
/* ---------- 2. lantern streak ---------- */
function load() { try { var s = JSON.parse(localStorage.getItem("ui-streak") || "{}"); return { n: s.n || 0, best: s.best || 0, days: s.days || [] }; } catch (e) { return { n: 0, best: 0, days: [] }; } }
function save(s) { try { localStorage.setItem("ui-streak", JSON.stringify(s)); } catch (e) {} }
function current(s) { var l = s.days[s.days.length - 1]; return (l === day(0) || l === day(1)) ? s.n : 0; }
var LAMP = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle class="ui-lg" cx="12" cy="13" r="10" fill="#ffcf6a"/><path d="M12 2.5q0-1.5 2-1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8.5 5h7l-1.2-2.2h-4.6z" fill="currentColor"/><rect x="8" y="5" width="8" height="13" rx="2" fill="#ffcf6a" stroke="currentColor" stroke-width="1.4"/><path class="ui-fl" d="M12 8.5c2 2 2.4 3.6 0 6.6-2.4-3-2-4.6 0-6.6z" fill="#e8741a"/><path d="M7.5 18h9l-1 3h-7z" fill="currentColor"/></svg>';
function paintStreak() { var s = load(), n = current(s); bLn.style.setProperty("--lv", Math.min(1, n / 14)); bLn.classList.toggle("lit", n > 0); var b = bLn.querySelector("b"); if (b) b.remove(); if (n > 0) { b = D.createElement("b"); b.textContent = n; bLn.appendChild(b); } bLn.setAttribute("aria-label", "Lantern streak: " + n + (n === 1 ? " day" : " days")); }
function streakHtml() { var s = load(), n = current(s), dots = ""; for (var i = 6; i >= 0; i--) dots += '<i class="' + (s.days.indexOf(day(i)) > -1 ? "on" : "") + '"></i>'; return "<h4>" + (n > 0 ? "Thy lantern burns" : "Thy lantern is dim") + "</h4><p>" + (n > 0 ? n + (n === 1 ? " day" : " days") + " in a row. Best: " + Math.max(s.best, n) + "." : "Read a few moments today to light it.") + "</p><div class=\"ui-dots\">" + dots + "</div><p style=\"font-size:14px;opacity:.8\">Read for half a minute each day to keep it lit. Kept on this device.</p>"; }
var secs = 0;
function reading() { if (D.hidden) return false; var rd = $("v-reader"); if (rd) return !rd.hidden; return !!D.querySelector("article.read"); }
function tick() { if (!reading()) return; secs++; if (secs === 25) lightToday(); }
function lightToday() { var s = load(), t = day(0); if (s.days.indexOf(t) > -1) return; s.n = (s.days[s.days.length - 1] === day(1)) ? s.n + 1 : 1; s.best = Math.max(s.best, s.n); s.days.push(t); s.days = s.days.slice(-60); save(s); paintStreak(); toast(s.n === 1 ? "Thy lantern is lit. Return tomorrow to keep it burning." : "Lantern lit: day " + s.n + " in a row!"); }
/* ---------- reading timer: counts up from 0:00 while the reader reads; can be shown or hidden.
   It is meant to become the first premium service: set RT_PREMIUM to true later and gate it on the account. ---------- */
var RT_PREMIUM = false, rtShow = false, rtMap = null, rtBox = null, rtSess = 0, rtDirty = 0;
try { rtShow = localStorage.getItem("ui-rt-show") === "1"; } catch (e) {}
var HOUR = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8.5 3.5h15M8.5 28.5h15" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M10.2 4c0 6.200 5.800 8.200 5.800 12s-5.800 5.800-5.800 12M21.800 4c0 6.200-5.800 8.200-5.800 12s5.800 5.800 5.800 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M12 6.500h8c-.5 3.200-4 4.200-4 6.500 0-2.300-3.500-3.300-4-6.500z" fill="#e8b04a"/><path d="M16 18l4.600 8.800H11.400z" fill="#e8b04a"/><path class="ui-sand" d="M16 13.500v5" stroke="#e8b04a" stroke-width="1.3" stroke-dasharray="1 1.600" stroke-linecap="round"/></svg>';
function rtLoad() { if (rtMap) return rtMap; try { rtMap = JSON.parse(localStorage.getItem("ui-rt") || "{}"); } catch (e) { rtMap = {}; } return rtMap; }
function rtFlush() { if (!rtMap || !rtDirty) return; rtDirty = 0; var ks = Object.keys(rtMap); if (ks.length > 150) ks.slice(0, ks.length - 150).forEach(function (k) { delete rtMap[k]; }); try { localStorage.setItem("ui-rt", JSON.stringify(rtMap)); } catch (e) {} }
function rtKey() {
  var rd = $("v-reader"); if (rd && !rd.hidden) { var h = rd.querySelector("#rd h2"); return "t:" + (h ? h.textContent.trim().slice(0, 80) : "reader"); }
  var a = D.querySelector("article.read[data-book],article.book[data-book]"); if (a) return "b:" + a.getAttribute("data-book");
  if (/(read|comic)\.html$/.test(location.pathname)) { var b = null; try { b = new URLSearchParams(location.search).get("b"); } catch (e) {} if (b) return "b:" + b; }
  return null;
}
function rtFmt(s) { var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), c = s % 60; return (h ? h + ":" + (m < 10 ? "0" : "") + m : m) + ":" + (c < 10 ? "0" : "") + c; }
function paintRt() { if (!bRt) return; var l = (rtShow ? "Hide" : "Show") + " the reading timer" + (RT_PREMIUM ? " (premium)" : " (premium service, free for now)"); bRt.setAttribute("aria-label", l); bRt.setAttribute("title", l); bRt.setAttribute("aria-pressed", rtShow ? "true" : "false"); bRt.classList.toggle("on", rtShow); if (!rtShow && rtBox) rtBox.hidden = true; }
function rtTick() {
  var k = rtKey(), live = k && !D.hidden; if (live) { var m = rtLoad(); m[k] = (m[k] || 0) + 1; rtSess++; if (++rtDirty >= 5) rtFlush(); }
  if (!rtShow || !k) { if (rtBox) rtBox.hidden = true; return; }
  if (!rtBox) { rtBox = D.createElement("div"); rtBox.className = "ui-rt"; rtBox.setAttribute("role", "timer"); rtBox.innerHTML = HOUR + "<div><span class=\"tv\"></span><small class=\"ts2\"></small></div><button type=\"button\" class=\"ui-x\" aria-label=\"Hide the reading timer\" style=\"background:none;border:0;color:inherit;cursor:pointer;font:18px Georgia,serif;opacity:.7\">\u00d7</button>"; rtBox.querySelector(".ui-x").onclick = function () { rtShow = false; try { localStorage.setItem("ui-rt-show", "0"); } catch (e) {} paintRt(); }; D.body.appendChild(rtBox); }
  rtBox.classList.toggle("idx", !!$("v-home") && innerWidth > 860); rtBox.hidden = false;
  rtBox.querySelector(".tv").textContent = rtFmt(rtLoad()[k] || 0); rtBox.querySelector(".ts2").textContent = "on this tale \u00b7 " + rtFmt(rtSess) + " this visit";
}
D.addEventListener("visibilitychange", function () { if (D.hidden) rtFlush(); }); addEventListener("pagehide", rtFlush);
/* ---------- the tray: one rolling button that holds Brother Lumen, the reading timer, the lantern streak and the cozy sounds ---------- */
var SCROLL = '<svg viewBox="0 0 32 32" aria-hidden="true"><g class="sc-p"><rect x="9" y="8" width="14" height="14" fill="#f1e2bf" stroke="#5a3a12" stroke-width="1.4"/><path d="M12 12h8M12 15h8M12 18h5" stroke="#7a5a2a" stroke-width="1.2" stroke-linecap="round"/></g><rect x="6.500" y="5.500" width="19" height="5" rx="2.500" fill="#e5cf9f" stroke="#5a3a12" stroke-width="1.4"/><g class="sc-b"><rect x="6.500" y="21.500" width="19" height="5" rx="2.500" fill="#e5cf9f" stroke="#5a3a12" stroke-width="1.4"/><circle cx="16" cy="24" r="1.600" fill="#c8323f"/></g></svg>';
var QUILL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 3.500C13 4 8.500 8.500 8 15.500l-.5 2.500 2.500-.5C17 17 19.500 11 20 3.500z"/><path d="M8 16c2.500-3.500 5.500-6 9-7.500"/><path d="M4 21h7"/><path d="M5 21c1.200-1.700 2.800-2.600 5-2.800"/><path d="M5.500 3.500v3M4 5h3" stroke-width="1.400"/></svg>';
var tray = null, trAc = 0;
function openTray() { if (!tray) return; tray.classList.add("open"); tray.querySelector(".ui-fab").setAttribute("aria-expanded", "true"); }
function closeTray() { if (!tray) return; tray.classList.remove("open"); tray.querySelector(".ui-fab").setAttribute("aria-expanded", "false"); pop.hidden = true; }
function autoClose(ms) { clearTimeout(trAc); trAc = setTimeout(function () { if (!tray) return; if (tray.matches(":hover") || (window.UiNpc && window.UiNpc.isOpen()) || tray.contains(D.activeElement)) { autoClose(3000); return; } closeTray(); }, ms); }
function buildTray() {
  tray = D.createElement("div"); tray.id = "ui-tray";
  tray.innerHTML = '<div class="ui-tr"></div><button type="button" class="ui-fab" aria-expanded="false" aria-label="Open the tools: Brother Lumen, reading timer, streak and sounds" title="Brother Lumen, reading timer, streak and sounds">' + SCROLL + '</button>';
  var tr = tray.querySelector(".ui-tr"); [bRt, bLn, bSd].forEach(function (b) { tr.appendChild(b); });
  tray.querySelector(".ui-fab").onclick = function () { clearTimeout(trAc); tray.classList.contains("open") ? closeTray() : openTray(); };
  D.body.appendChild(tray);
  var n = 0, iv = setInterval(function () { var npc = D.querySelector(".npc"); if (npc) { clearInterval(iv); tr.insertBefore(npc, tr.firstChild); npc.classList.add("in-tray"); } else if (++n > 40) clearInterval(iv); }, 250);
}
function welcome() {
  if (!$("v-home")) return;
  try { if (sessionStorage.getItem("ui-tray-hi")) return; sessionStorage.setItem("ui-tray-hi", "1"); } catch (e) {}
  (function go() { if (D.getElementById("ui-intro")) { setTimeout(go, 400); return; } setTimeout(function () { openTray(); setTimeout(function () { if (window.UiNpc) window.UiNpc.greet(); }, 800); autoClose(10500); }, 900); })();
}
/* ---------- section tabs, five-button menu, author names ---------- */
function tabsBar() {
  var hd = D.querySelector("#main > header"); if (!hd || $("ui-tabs") || !window.UiKinds) return;
  var t = D.createElement("div"); t.id = "ui-tabs"; t.className = "ui-tabs"; t.setAttribute("role", "navigation"); t.setAttribute("aria-label", "Formats");
  UiKinds.order.forEach(function (k) { var a = D.createElement("a"); a.href = ROOT + SLUG[k] + ".html"; a.setAttribute("data-kind", k); a.textContent = UiKinds.get(k).plural; t.appendChild(a); });
  hd.parentNode.insertBefore(t, hd.nextSibling); paintTabs();
}
function paintTabs() { var t = $("ui-tabs"); if (!t) return; var h = location.hash || "#home"; t.hidden = !(h === "#home" || h === "#library"); [].forEach.call(t.children, function (a) { a.classList.toggle("on", h === "#library" && a.getAttribute("data-kind") === "novel"); }); }
function hideNonNovel() {
  var lib = $("lib"); if (!lib || !ALLKIND) return;
  var rows = [].filter.call(lib.children, function (r) { return r.classList && r.classList.contains("ln"); }), nov = rows.filter(function (r) { var h = r.querySelector("h3"); return kindOf(h && h.textContent) === "novel"; });
  rows.forEach(function (r) { var show = !nov.length || nov.indexOf(r) > -1, v = show ? "" : "none"; if (r.style.display !== v) r.style.display = v; });
}
function studioNav() {
  var nv = D.querySelector("body nav"), sv = nv && nv.querySelector("a[data-r=saved]"); if (!sv || nv.querySelector(".ui-studio")) return;
  var a = D.createElement("a"); a.href = ROOT + "studio.html"; a.className = "ui-studio"; a.setAttribute("aria-label", "Author studio"); a.setAttribute("title", "Author studio"); a.innerHTML = QUILL; nv.insertBefore(a, sv);
}
function markBy() {
  [].forEach.call(D.querySelectorAll("#v-book .sub, #rd .sub"), function (s) { if (s.hasAttribute("data-ui-by") || s.children.length) return; var m = /^by\s+(.+)$/.exec(s.textContent.trim()); if (m) { s.setAttribute("data-ui-by", m[1]); s.setAttribute("role", "link"); s.tabIndex = 0; s.setAttribute("title", "See all books by " + m[1]); } });
}
function openAuthor(e) {
  var s = e.target.closest && e.target.closest("[data-ui-by]"); if (!s || (e.type === "keydown" && e.key !== "Enter")) return;
  var name = s.getAttribute("data-ui-by"); location.hash = "#authors"; var n = 0, iv = setInterval(function () { var c = [].filter.call(D.querySelectorAll("#au .cd[data-a]"), function (x) { return x.getAttribute("data-a") === name; })[0]; if (c) { clearInterval(iv); c.click(); } else if (++n > 25) clearInterval(iv); }, 150);
}
D.addEventListener("click", openAuthor); D.addEventListener("keydown", openAuthor);
/* ---------- 3. cozy sounds ---------- */
var AC = null, master = null, timer = 0, mode = "off", srcs = [];
try { mode = localStorage.getItem("ui-amb") || "off"; } catch (e) {}
var ICON = { off: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>', fire: '<svg viewBox="0 0 24 24" fill="none" stroke="#ff9a3c" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4.2.4 1.4 1 2 1.8 2.2C10.5 8 11 5.5 12 3z"/></svg>', rain: '<svg viewBox="0 0 24 24" fill="none" stroke="#7fb8ff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 14.5a4 4 0 0 1 .5-7.9A5 5 0 0 1 17 8a3.3 3.3 0 0 1 0 6.5z"/><path d="M9 17.5l-1 2.5M13 17.5l-1 2.5M17 17.5l-1 2.5"/></svg>' };
var LABEL = { off: "Cozy sounds: off", fire: "Cozy sounds: crackling fire", rain: "Cozy sounds: soft rain" };
function nbuf(kind, sec) { var n = Math.floor(AC.sampleRate * sec), b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0), last = 0; for (var i = 0; i < n; i++) { var w = Math.random() * 2 - 1; if (kind === "brown") { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; } return b; }
function chain(buf, nodes, gain) { var s = AC.createBufferSource(); s.buffer = buf; s.loop = true; var p = s; nodes.forEach(function (n) { p.connect(n); p = n; }); var g = AC.createGain(); g.gain.value = gain; p.connect(g); g.connect(master); s.start(); srcs.push(s); }
function filt(type, f, q) { var n = AC.createBiquadFilter(); n.type = type; n.frequency.value = f; if (q) n.Q.value = q; return n; }
function crack() { if (!AC || mode !== "fire") return; var t = AC.currentTime, s = AC.createBufferSource(); s.buffer = nbuf("white", 0.12); var b = filt("bandpass", 1200 + Math.random() * 3800, 1.8), g = AC.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.25 + Math.random() * 0.5, t + 0.003); g.gain.exponentialRampToValueAtTime(0.001, t + 0.03 + Math.random() * 0.06); s.connect(b); b.connect(g); g.connect(master); s.start(t); s.stop(t + 0.14); timer = setTimeout(crack, 70 + Math.random() * 520); }
function stopSound() { clearTimeout(timer); srcs.forEach(function (s) { try { s.stop(); } catch (e) {} }); srcs = []; if (master) { try { master.disconnect(); } catch (e) {} master = null; } }
function startSound() {
  stopSound(); if (mode === "off") return;
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); } catch (e) { return; }
  master = AC.createGain(); master.gain.value = 0; master.connect(AC.destination); master.gain.linearRampToValueAtTime(0.5, AC.currentTime + 1.5);
  if (mode === "rain") { chain(nbuf("white", 3), [filt("highpass", 900), filt("lowpass", 6500)], 0.2); chain(nbuf("brown", 3), [filt("lowpass", 350)], 0.35); }
  else { chain(nbuf("brown", 3), [filt("lowpass", 240)], 0.6); chain(nbuf("white", 3), [filt("bandpass", 3200, 0.5)], 0.03); crack(); }
}
function paintSound() { bSd.innerHTML = ICON[mode]; bSd.setAttribute("aria-label", LABEL[mode]); bSd.setAttribute("title", LABEL[mode]); bSd.classList.toggle("on", mode !== "off"); }
function armResume() { if (mode === "off") return; var go = function () { D.removeEventListener("pointerdown", go, true); D.removeEventListener("keydown", go, true); if (mode !== "off" && !master) startSound(); }; D.addEventListener("pointerdown", go, true); D.addEventListener("keydown", go, true); }
D.addEventListener("visibilitychange", function () { if (!AC) return; if (D.hidden) AC.suspend(); else if (mode !== "off") AC.resume(); });
window.UiAmb = { mode: function () { return mode; }, ctx: function () { return AC; }, master: function () { return master; } };
/* ---------- 1. sign-up worth it ---------- */
function isGuest() { return !BOT && !sess(); }
function lockCard() { var d = D.createElement("div"); d.className = "ui-lock"; d.innerHTML = "<h3>The next chapter awaits</h3><p>The first chapter is free for everyone. Sign in, it is free too, to keep reading, save thy place and keep thy library on every device.</p><a href=\"" + WELCOME + "\">SIGN IN OR CREATE ACCOUNT</a>"; return d; }
var busy = false;
function gate() {
  if (busy || !isGuest()) return; busy = true;
  var rd = $("rd");
  if (rd && !rd.querySelector(".ui-lock")) { var on = rd.querySelector(".chip.on[data-c]"); if (on && +on.getAttribute("data-c") >= FREE_CHAPTERS) { var ps = rd.querySelectorAll(":scope > p"); [].forEach.call(ps, function (p) { p.remove(); }); rd.appendChild(lockCard()); } }
  var art = D.querySelector("article.read"), m = /\/chapter-(\d+)\/?/.exec(location.pathname);
  if (art && m && +m[1] > FREE_CHAPTERS && !art.querySelector(".ui-lock")) { var pp = [].filter.call(art.querySelectorAll(":scope > p"), function (p) { return !p.classList.contains("kick"); }); pp.slice(3).forEach(function (p) { p.style.display = "none"; }); var nav = art.querySelector(".pn"); art.insertBefore(lockCard(), nav || null); }
  busy = false;
}
function paintAvatar() {
  var p = prefs(); if (!p || !p.avatar) return;
  ["us", "pav"].forEach(function (id) { var h = $(id), a = h && h.querySelector(".av"); if (!a || a.getAttribute("data-ui") === p.avatar.slice(0, 40)) return; a.textContent = ""; a.style.fontSize = ""; if (p.avatar.indexOf("data:image/") === 0) { var i = D.createElement("img"); i.alt = ""; i.src = p.avatar; a.appendChild(i); } else { a.textContent = p.avatar; a.style.fontSize = Math.round((a.offsetWidth || 40) * 0.55) + "px"; } a.setAttribute("data-ui", p.avatar.slice(0, 40)); });
}
var SIM = { epic: ["fantasy", "adventure"], folklore: ["fantasy", "historical"], "sci-fi": ["sci-fi", "science fiction"] };
function forYou() {
  var p = prefs(), home = $("v-home"); if (!p || !p.genres || !p.genres.length || !home || $("ui-fy")) return;
  var want = p.genres.map(function (g) { return g.toLowerCase(); }), seen = {}, hits = [];
  [].forEach.call(D.querySelectorAll("button.it[data-o]"), function (b) { var t = b.querySelector(".tt strong"), g = b.querySelector(".cv small"); if (!t || !g) return; var k = t.textContent.trim(), gg = g.textContent.trim().toLowerCase(); if (seen[k]) return; var all = [gg].concat(SIM[gg] || []); if (all.some(function (x) { return want.indexOf(x) > -1; })) { seen[k] = 1; hits.push({ t: k, g: g.textContent.trim(), b: b }); } });
  if (!hits.length) return;
  var sec = D.createElement("div"); sec.className = "gl ui-fy"; sec.id = "ui-fy"; sec.style.marginTop = "22px"; sec.innerHTML = "<h2>For you</h2><div class=\"chs\"></div>";
  hits.slice(0, 8).forEach(function (h) { var b = D.createElement("button"); b.type = "button"; b.innerHTML = "<span></span><small></small>"; b.firstChild.textContent = h.t; b.lastChild.textContent = h.g; b.onclick = function () { h.b.click(); }; sec.querySelector(".chs").appendChild(b); });
  var two = home.querySelector(".two"); home.insertBefore(sec, two || null);
}
/* ---------- start ---------- */
function init() {
  bLn = mkBtn("ui-ln", "Lantern streak", 100); bLn.innerHTML = LAMP; bLn.onclick = function () { showPop(bLn, streakHtml()); };
  bSd = mkBtn("ui-sd", "Cozy sounds", 144); bSd.onclick = function () { mode = mode === "off" ? "fire" : mode === "fire" ? "rain" : "off"; try { localStorage.setItem("ui-amb", mode); } catch (e) {} paintSound(); startSound(); };
  bRt = mkBtn("ui-rb", "Reading timer", 188); bRt.innerHTML = HOUR; bRt.onclick = function () { rtShow = !rtShow; try { localStorage.setItem("ui-rt-show", rtShow ? "1" : "0"); } catch (e) {} paintRt(); rtTick(); };
  buildTray(); paintStreak(); paintSound(); paintRt(); armResume();
  setInterval(tick, 1000); setInterval(rtTick, 1000);
  var mo = new MutationObserver(function () { if (!mo.q) mo.q = requestAnimationFrame(function () { mo.q = 0; gate(); paintAvatar(); forYou(); footerLinks(); sectionsPass(); }); });
  mo.observe(D.body, { childList: true, subtree: true });
  gate(); paintAvatar(); forYou();
  window.addEventListener("hashchange", function () { setTimeout(function () { gate(); forYou(); }, 150); });
  welcome();
}
/* ---------- new chapters show up at once on the pre-built book and chapter pages ---------- */
var SBU = "https://cqamtbmrlkkerwpnypdh.supabase.co", SBK = "sb_publishable_KGq6gw1-ItPA-VBDXgKoNA_cv2LWxil", ROOT = new URL("./", SRC).href;
function liveChapters(id) {
  return fetch(SBU + "/rest/v1/book_chapters?select=chapter_number,title&book_id=eq." + encodeURIComponent(id) + "&order=chapter_number.asc", { headers: { apikey: SBK, Accept: "application/json" } })
    .then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; });
}
function liveUrl(id, n) { return ROOT + "?book=" + encodeURIComponent(id) + "&ch=" + n; }
function liveFill() {
  if (BOT || typeof fetch !== "function") return;
  var book = D.querySelector("article.book[data-book]"), read = D.querySelector("article.read[data-book]");
  var art = book || read; if (!art) return;
  var id = art.getAttribute("data-book");
  fetch(SBU + "/rest/v1/books?select=kind&id=eq." + encodeURIComponent(id) + "&limit=1", { headers: { apikey: SBK, Accept: "application/json" } }).then(function (r) { return r.ok ? r.json() : []; }).then(function (r) { var k = r[0] && r[0].kind; if (k && k !== "novel") location.replace(readerUrl2(id, k)); }).catch(function () {});
  liveChapters(id).then(function (rows) {
    if (!rows || !rows.length) return;
    var have = [].map.call(D.querySelectorAll(".chl a"), function (a) { var m = /chapter-(\d+)/.exec(a.getAttribute("href") || ""); return m ? +m[1] : 0; });
    if (book) {
      var fresh = rows.filter(function (r) { return have.indexOf(r.chapter_number) < 0; });
      if (!fresh.length) return;
      var ol = D.querySelector(".chl");
      if (!ol) { var sec = D.createElement("section"); sec.className = "gl"; sec.innerHTML = '<h2>Chapters</h2><ol class="chl" style="list-style:none"></ol>'; book.parentNode.insertBefore(sec, book.nextSibling); ol = sec.querySelector("ol"); }
      fresh.forEach(function (r) { var li = D.createElement("li"); li.innerHTML = '<span></span><a></a> <small style="color:var(--gold,#e0b45a)">new</small>'; li.firstChild.textContent = r.chapter_number; var a = li.querySelector("a"); a.textContent = r.title || "Chapter " + r.chapter_number; a.href = liveUrl(id, r.chapter_number); ol.appendChild(li); });
    } else {
      var cur = +read.getAttribute("data-chapter"), nxt = rows.filter(function (r) { return r.chapter_number > cur; })[0], pn = D.querySelector(".pn");
      if (!nxt || !pn || [].some.call(pn.querySelectorAll("a"), function (a) { return /NEXT CHAPTER/i.test(a.textContent); })) return;
      var b = D.createElement("a"); b.className = "btn"; b.href = liveUrl(id, nxt.chapter_number); b.textContent = "NEXT CHAPTER \u203a"; pn.insertBefore(b, pn.lastElementChild);
    }
  });
}
function openChapterParam() {
  var q; try { q = new URLSearchParams(location.search); } catch (e) { return; }
  var n = +q.get("ch"); if (!n || !q.get("book")) return;
  var tries = 0, went = false;
  var iv = setInterval(function () {
    if (++tries > 70) { clearInterval(iv); return; }
    if (!went) { if (location.hash === "#book" || tries > 18) { location.hash = "#reader"; went = true; } return; }
    var chip = [].filter.call(D.querySelectorAll("#rd .chip[data-c]"), function (c) { return c.textContent.trim() === "Chapter " + n; })[0];
    if (chip) { chip.click(); clearInterval(iv); }
  }, 250);
}
/* ---------- formats: explore strip, footer links, and sending comics, one-shots and short stories to their own readers ---------- */
var SLUG = { novel: "novels", comic: "comics", oneshot: "one-shots", short: "short-stories" }, NONNOVEL = null;
function readerUrl2(id, kind) { return kind === "comic" ? ROOT + "comic.html?b=" + id : ROOT + "read.html?b=" + id; }
function loadKinds(cb) { if (window.UiKinds) { cb(); return; } var s = D.createElement("script"); s.src = ROOT + "ui-kinds.js"; s.onload = cb; D.head.appendChild(s); }
function exploreStrip(host, id) {
  host = host || $("v-home"); id = id || "ui-ex"; if (!host || $(id) || !window.UiKinds) return;
  var sec = D.createElement("div"); sec.className = "gl"; sec.id = id; sec.style.marginTop = "22px"; sec.innerHTML = "<h2>Explore by format</h2><div class=\"ui-exg\"></div>";
  UiKinds.order.forEach(function (k) { var K = UiKinds.get(k), a = D.createElement("a"); a.className = "ui-ext kb"; a.setAttribute("data-kind", k); a.href = ROOT + SLUG[k] + ".html"; a.innerHTML = "<span class=\"kicon\" data-kind=\"" + k + "\">" + UiKinds.icon(k, 22) + "</span><span><b></b><small></small></span>"; a.querySelector("b").textContent = K.plural; a.querySelector("small").textContent = K.tagline; sec.querySelector(".ui-exg").appendChild(a); });
  if (id === "ui-ex") host.insertBefore(sec, host.querySelector(".two") || null); else host.insertBefore(sec, host.firstChild);
}
function kindOf(title) { var b = ALLKIND && ALLKIND[String(title || "").trim()]; return (b && b.kind) || "novel"; }
function badges() {
  if (!ALLKIND || !window.UiKinds) return;
  [].forEach.call(D.querySelectorAll("button.it[data-o] .cv, .ln[data-o] .cv"), function (cv) {
    if (cv.querySelector(".ui-kt")) return; var t = cv.querySelector(".tt strong"), h = cv.closest(".ln"); var title = t ? t.textContent : (h && h.querySelector("h3") ? h.querySelector("h3").textContent : ""); var k = kindOf(title); if (k === "novel") return;
    var s = D.createElement("span"); s.className = "kbadge ui-kt"; s.setAttribute("data-kind", k); s.innerHTML = UiKinds.icon(k, 12) + UiKinds.get(k).label.toUpperCase(); cv.appendChild(s);
  });
}
function groupLibrary() {
  var lib = $("lib"); if (!lib || !ALLKIND || !window.UiKinds) return;
  var rows = [].slice.call(lib.children).filter(function (r) { return r.classList && r.classList.contains("ln"); }); if (!rows.length) return;
  var by = { novel: [], comic: [], oneshot: [], short: [] };
  rows.forEach(function (r) { var h = r.querySelector("h3"), k = kindOf(h && h.textContent); (by[k] || by.novel).push(r); });
  var ordered = []; UiKinds.order.forEach(function (k) { ordered = ordered.concat(by[k]); });
  var sig = ordered.map(function (r) { return r.getAttribute("data-o"); }).join(",");
  if (lib.getAttribute("data-ui-sig") === sig && lib.querySelector(".ui-sec")) return;
  [].forEach.call(lib.querySelectorAll(".ui-sec"), function (h) { h.remove(); });
  UiKinds.order.forEach(function (k) {
    if (!by[k].length) return; var K = UiKinds.get(k), h = D.createElement("a"); h.className = "ui-sec kb"; h.setAttribute("data-kind", k); h.href = ROOT + SLUG[k] + ".html";
    h.innerHTML = "<span class=\"kicon\" data-kind=\"" + k + "\">" + UiKinds.icon(k, 22) + "</span><span><b></b><small></small></span><em>OPEN SECTION \u203a</em>";
    h.querySelector("b").textContent = K.plural; h.querySelector("small").textContent = by[k].length + (by[k].length === 1 ? " work" : " works") + " \u00b7 " + K.tagline;
    lib.appendChild(h); by[k].forEach(function (r) { lib.appendChild(r); });
  });
  lib.setAttribute("data-ui-sig", sig);
}
function sectionsPass() { tabsBar(); badges(); hideNonNovel(); studioNav(); markBy(); paintTabs(); if (location.hash === "#study") location.hash = "#home"; }
function footerLinks() {
  function studio(after) { if (D.querySelector("footer a[href$='studio.html']")) return; var s = D.createElement("a"); s.href = ROOT + "studio.html"; s.textContent = "Author studio"; after.parentNode.insertBefore(s, after.nextSibling); }
  var lib = D.querySelector("footer a[href='#library']");
  if (lib && !D.querySelector("footer a[href$='comics.html']")) { var prev = lib; [["novel", "Novels"], ["comic", "Comics"], ["oneshot", "One-Shots"], ["short", "Short Stories"]].forEach(function (p) { var a = D.createElement("a"); a.href = ROOT + SLUG[p[0]] + ".html"; a.textContent = p[1]; prev.parentNode.insertBefore(a, prev.nextSibling); prev = a; }); studio(prev); }
  var ap = D.querySelector("footer a[href$='apply.html']"); if (ap) studio(ap);
}
var ALLKIND = null;
function loadNonNovel() {
  if (BOT || typeof fetch !== "function") return;
  fetch(SBU + "/rest/v1/books?select=id,title,kind&status=eq.published&limit=500", { headers: { apikey: SBK, Accept: "application/json" } }).then(function (r) { return r.ok ? r.json() : []; }).then(function (rows) { ALLKIND = {}; rows.forEach(function (b) { ALLKIND[b.title] = b; }); sectionsPass(); }).catch(function () {});
}
D.addEventListener("click", function (e) {
  if (!ALLKIND) return; var t = e.target.closest && e.target.closest("[data-o]"); if (!t) return;
  var te = t.querySelector(".tt strong,.ln h3,.cp b,h3,strong"), b = te && ALLKIND[te.textContent.trim()]; if (!b || !b.kind || b.kind === "novel") return;
  e.preventDefault(); e.stopImmediatePropagation(); location.href = readerUrl2(b.id, b.kind);
}, true);
function formats() { footerLinks(); loadNonNovel(); loadKinds(function () { sectionsPass(); setTimeout(sectionsPass, 1500); }); window.addEventListener("hashchange", function () { setTimeout(sectionsPass, 200); }); }
function boot() { init(); liveFill(); openChapterParam(); formats(); }
if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", boot); else boot();
})();
