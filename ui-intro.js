/* Ui Books opening scene (about 6.5 seconds, tap or click anywhere to skip).
   The logo is drawn from left to right, Brother Lumen walks in carrying an unlit lantern, lights it,
   sets it in the curve of the U, and then he and the whole scene fade away.
   Plays once per visit, only on the first page. Skipped for reduced-motion, data-saver and calm-mode visitors. */
(function () {
"use strict";
var D = document, R = D.documentElement;
try { if (sessionStorage.getItem("ui-intro")) return; } catch (e) {}
var SRC = (D.currentScript && D.currentScript.src) || location.href;
var here = location.pathname.replace(/[^\/]*$/, ""), root = new URL("./", SRC).pathname, file = location.pathname.slice(here.length);
if (here !== root || !/^(|index\.html|welcome\.html)$/.test(file)) return;
if (/[?&]code=/.test(location.search) || /bot|crawl|spider|slurp|google|bing|facebookexternalhit|twitter|whatsapp/i.test(navigator.userAgent)) return;
var ov0 = null; try { ov0 = localStorage.getItem("ui-calm"); } catch (e) {}
var lite = false;
try { var nv = navigator, c = nv.hardwareConcurrency || 8, m = nv.deviceMemory || 8; lite = c <= 2 || m <= 1 || !!(nv.connection && nv.connection.saveData) || matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
if (ov0 === "on") lite = true;
try { sessionStorage.setItem("ui-intro", "1"); } catch (e) {}
if (lite || !document.documentElement.animate) return;
var light = false; try { light = localStorage.getItem("ui-theme") === "light"; } catch (e) {}
var LET = ["M219.8 312.6Q219.8 329.2 223.5 338.9Q227.2 348.6 234.2 352.7Q241.3 356.9 251.3 356.9Q267 356.9 275.3 346.4Q283.5 335.9 283.5 310.6V246.5L263.7 244.2V234.6H312.7V244.2L295.4 246.3V313.2Q295.4 334.7 288.9 347.9Q282.5 361.2 271.1 367.3Q259.6 373.5 244.1 373.5Q229.2 373.5 217.8 368Q206.3 362.4 199.8 350.4Q193.3 338.4 193.3 319V296.7Q193.3 284 193.3 271.3Q193.3 258.5 192.9 245.9L176.9 244.2V234.6H239V244.2L220.2 246.3Q220 258.7 219.9 271.4Q219.8 284 219.8 296.7Z", "M356.4 250.4Q349.9 250.4 345.4 246.3Q340.9 242.2 340.9 235.9Q340.9 229.3 345.4 225.2Q349.9 221.2 356.4 221.2Q362.9 221.2 367.3 225.2Q371.7 229.3 371.7 235.9Q371.7 242.2 367.3 246.3Q362.9 250.4 356.4 250.4ZM381.3 361.6V370H330.7V361.6L344.2 359Q344.4 351.4 344.4 342.5Q344.4 333.7 344.4 327.1V317.5Q344.4 309.2 344.3 303.5Q344.2 297.9 343.8 291.8L329.3 290V282.2L366 269.3L369.3 271.4L368.7 300.2V327.1Q368.7 333.7 368.7 342.5Q368.7 351.4 368.9 359.2Z", "M468.7 306.3V298.3Q468.7 285.3 468.7 272.2Q468.7 259.1 468.3 246.1L451.2 244.2V234.6H513.6Q537.1 234.6 548.3 243.8Q559.6 253 559.6 267.1Q559.6 277.7 552.2 286.4Q544.9 295.1 526.5 298.5Q548.1 301.2 557.5 310.4Q566.9 319.6 566.9 332.4Q566.9 339.2 564 345.8Q561 352.4 554.4 358Q547.7 363.5 536.4 366.7Q525.1 370 508.1 370H451.2V360.4L468.3 358.6Q468.7 345.7 468.7 332.6Q468.7 319.6 468.7 306.3ZM504 304.7H494.8Q494.8 319.8 495 333.1Q495.1 346.5 495.3 359.4H504.9Q539.4 359.4 539.4 332.4Q539.4 318.3 530.8 311.5Q522.2 304.7 504 304.7ZM506.1 245H495.3Q495.1 258.1 495 271Q494.8 283.8 494.8 294.7H503.2Q518.9 294.7 526.3 288.3Q533.6 282 533.6 268.9Q533.6 256.3 526.8 250.7Q520 245 506.1 245Z", "M635.9 372.9Q622.1 372.9 610.9 366.7Q599.8 360.6 593.3 349Q586.7 337.3 586.7 321.2Q586.7 304.9 593.6 293.2Q600.4 281.6 611.6 275.5Q622.9 269.3 635.9 269.3Q649 269.3 660.2 275.5Q671.5 281.6 678.4 293.1Q685.3 304.7 685.3 321.2Q685.3 337.5 678.7 349.1Q672.1 360.6 660.9 366.7Q649.8 372.9 635.9 372.9ZM635.9 362.9Q647 362.9 652.8 352.6Q658.6 342.4 658.6 321.4Q658.6 279.3 635.9 279.3Q613.5 279.3 613.5 321.4Q613.5 342.4 619.2 352.6Q624.9 362.9 635.9 362.9Z", "M755 372.9Q741.1 372.9 730 366.7Q718.8 360.6 712.3 349Q705.8 337.3 705.8 321.2Q705.8 304.9 712.6 293.2Q719.4 281.6 730.7 275.5Q741.9 269.3 755 269.3Q768 269.3 779.3 275.5Q790.5 281.6 797.4 293.1Q804.4 304.7 804.4 321.2Q804.4 337.5 797.7 349.1Q791.1 360.6 780 366.7Q768.9 372.9 755 372.9ZM755 362.9Q766 362.9 771.8 352.6Q777.6 342.4 777.6 321.4Q777.6 279.3 755 279.3Q732.5 279.3 732.5 321.4Q732.5 342.4 738.2 352.6Q743.9 362.9 755 362.9Z", "M821.9 229.5 859.1 220.3 862.2 222.2 861.3 251V318.1L895.4 283.8L880.9 280.8V272.2H928.3V280.8L909.7 283.4L889.1 303.4L920.6 358.8L933.8 361.6V370H899.3L872 320.2L861.3 330.6Q861.3 337.5 861.5 345Q861.6 352.4 861.8 359.2L875.4 361.6V370H822.6V361.6L836.4 359Q836.6 351.2 836.7 342.6Q836.8 334.1 836.8 327.1V239.5L821.9 237.5Z", "M980.6 372.9Q971.2 372.9 963.3 370.7Q955.5 368.6 947.7 364.3L947.5 340.6H961.2L964.9 359.6Q972.2 362.6 980.8 362.6Q991.2 362.6 996.3 359Q1001.4 355.3 1001.4 348.8Q1001.4 343 997.3 339.5Q993.2 335.9 983.4 332.6L973.2 329.2Q961.8 325.5 955.2 318.3Q948.5 311.2 948.5 300.4Q948.5 291.8 953 284.8Q957.5 277.7 966.2 273.5Q974.9 269.3 987.3 269.3Q996.1 269.3 1003.4 271.5Q1010.6 273.6 1017.7 277.7L1016.7 299.2H1003.3L999.6 282Q993.9 279.5 986.9 279.5Q978.8 279.5 974.3 283Q969.8 286.5 969.8 292.4Q969.8 297.9 973.5 301.3Q977.3 304.7 987.7 308.1L995.9 310.6Q1010.8 315.7 1017.1 323.2Q1023.5 330.8 1023.5 341.4Q1023.5 355.1 1012.3 364Q1001.2 372.9 980.6 372.9Z"], UCX = 244.8, BOWL = 356.5, SF = 1.6, FEET = 590, SC = 1.0, XL = UCX + 92;
var ink = light ? "#8a5a10" : "#ffe9b0";
var T = [0, 300, 750, 1050, 1350, 1650, 1950];
var svg = '<svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid meet" style="width:100%;height:100%;display:block" aria-hidden="true"><defs>'
 + '<radialGradient id="iGl"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset=".4" stop-color="#ffb347" stop-opacity=".38"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>'
 + '<linearGradient id="iGd" x1="0" x2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".5" stop-color="#e0b45a"/><stop offset="1" stop-color="#c98a2a"/></linearGradient></defs>'
 + '<circle id="iG" cx="' + UCX + '" cy="' + (BOWL - 40) + '" r="330" fill="url(#iGl)" opacity="0"/>'
 + '<g id="iLg" fill="url(#iGd)" stroke="' + ink + '" stroke-width="2.4" stroke-linejoin="round">' + LET.map(function (d) { return '<path class="lt" d="' + d + '" pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:1;fill-opacity:0"/>'; }).join("") + '</g>'
 + '<g id="iM" style="transform:translate(1330px,' + FEET + 'px) scale(' + SC + ')">'
 + '<g id="iV"><g id="iBob"><g id="iTr">'
 + '<ellipse cx="-4" cy="3" rx="54" ry="7" fill="#000" opacity=".28"/>'
 + '<path d="M-52 0C-58-60-46-112-4-126C38-112 50-60 44 0Z" fill="#4a3590" stroke="#1a1033" stroke-width="3"/>'
 + '<path d="M-24 0C-28-40-22-84-10-110M18 0C22-40 18-84 8-110" fill="none" stroke="#2f2270" stroke-width="3" stroke-linecap="round"/>'
 + '<path d="M-42-116C-42-162-22-188-2-188C18-188 38-162 38-116C26-134 14-142-2-142C-18-142-30-134-42-116Z" fill="#3a2a7a" stroke="#1a1033" stroke-width="3"/>'
 + '<ellipse cx="-8" cy="-139" rx="23" ry="21" fill="#1d1240"/>'
 + '<path d="M-27-128C-25-102 5-102 9-128C1-120-19-120-27-128Z" fill="#ebe3d2"/>'
 + '<g id="iF"><ellipse cx="-17" cy="-143" rx="6.5" ry="8.5" fill="#fff"/><ellipse cx="0" cy="-143" rx="6.5" ry="8.5" fill="#fff"/><circle class="pp" cx="-19" cy="-142" r="2.8" fill="#1a1033"/><circle class="pp" cx="-2" cy="-142" r="2.8" fill="#1a1033"/>'
 + '<path d="M-26-154L-11-160M3-160L18-154" stroke="#ebe3d2" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="-8" cy="-122" rx="3.6" ry="5.2" fill="#0d0720"/><path d="M16-152q4 6 0 10q-4-4 0-10z" fill="#7fd0ff"/></g>'
 + '<g id="iC" opacity="0" fill="none" stroke="#ffd36a" stroke-width="3" stroke-linecap="round"><path d="M-25-143q8-9 16 0M-7-143q8-9 16 0"/><path d="M-17-124q9 8 18 0" stroke="#ebe3d2" stroke-width="2.6" opacity=".0"/></g>'
 + '<path d="M-30-100C-48-98-60-94-72-92" stroke="#4a3590" stroke-width="15" stroke-linecap="round" fill="none"/><circle cx="-72" cy="-92" r="7.5" fill="#e8c9a0" stroke="#1a1033" stroke-width="2"/>'
 + '</g></g></g>'
 + '<g transform="translate(-72 -92)"><g id="iN" style="transform:translate(0px,0px) scale(1)">'
 + '<circle id="iHa" cx="0" cy="26" r="52" fill="url(#iGl)" opacity="0"/>'
 + '<circle r="3.2" fill="none" stroke="#2a1a0e" stroke-width="2"/><path d="M0 3V12" stroke="#2a1a0e" stroke-width="2"/><path d="M-10 13L-6 7H6L10 13Z" fill="#2a1a0e"/>'
 + '<rect x="-8" y="13" width="16" height="24" rx="3" fill="#3a3550" stroke="#2a1a0e" stroke-width="2"/><rect id="iLs" x="-8" y="13" width="16" height="24" rx="3" fill="#ffcf6a" opacity="0"/>'
 + '<path id="iFl" d="M0 34C-4.5 30-3.5 24 0 18C3.5 24 4.5 30 0 34Z" fill="#ff8a1a" opacity="0" style="transform-box:fill-box;transform-origin:50% 100%"/><path d="M0 34C-2 31.500-1.500 28 0 25.500C1.500 28 2 31.500 0 34Z" fill="#ffe9a8" opacity="0" id="iFi"/>'
 + '<path d="M0 13V37M-8 25H8" stroke="#2a1a0e" stroke-width="1.3"/><path d="M-10 37H10L8 42H-8Z" fill="#2a1a0e"/>'
 + '<circle id="iSp" cx="0" cy="26" r="12" fill="#fff3c4" opacity="0"/></g></g></g></svg>'
 + '<div style="position:absolute;left:0;right:0;bottom:18px;text-align:center;font:13px Georgia,serif;letter-spacing:.08em;color:' + (light ? "rgba(70,50,90,.6)" : "rgba(210,200,240,.6)") + ';opacity:0" id="iHint">tap anywhere to skip</div>';
var ov = D.createElement("div"); ov.id = "ui-intro"; ov.setAttribute("translate", "no"); ov.className = "notranslate";
ov.style.cssText = "position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147483000;cursor:pointer;touch-action:manipulation;background:" + (light ? "radial-gradient(ellipse at 50% 55%,#fff3d2,#f4efe6 70%)" : "radial-gradient(ellipse at 50% 55%,#1b0e40,#04020d 72%)");
ov.innerHTML = svg; R.appendChild(ov);
var $ = function (i) { return ov.querySelector("#" + i); }, anims = [], timers = [], done = false;
function an(el, kf, o) { if (!el) return null; var a = el.animate(kf, Object.assign({ fill: "both", easing: "ease" }, o || {})); anims.push(a); return a; }
function xf(x, y, s) { return "translate(" + x + "px," + y + "px) scale(" + s + ")"; }
var tr = function (e, s) { return { transform: e }; };
/* 1. the logo is drawn from left to right */
[].forEach.call(ov.querySelectorAll(".lt"), function (p, i) { var t0 = 250 + T[i]; an(p, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 560, delay: t0, easing: "ease-in-out" }); an(p, [{ fillOpacity: 0 }, { fillOpacity: 1 }], { duration: 420, delay: t0 + 380 }); });
an($("iHint"), [{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: 900 });
/* 2. Lumen walks in from the right corner, frightened */
an($("iM"), [{ transform: xf(1330, FEET, SC) }, { transform: xf(XL, FEET, SC) }], { duration: 2400, delay: 700, easing: "cubic-bezier(.25,.6,.35,1)" });
an($("iBob"), [{ transform: "translateY(0px)" }, { transform: "translateY(-5px)" }, { transform: "translateY(0px)" }], { duration: 420, delay: 700, iterations: 5, easing: "ease-in-out" });
an($("iTr"), [{ transform: "rotate(-1.3deg)" }, { transform: "rotate(1.3deg)" }], { duration: 110, delay: 700, iterations: 22, direction: "alternate" });
[].forEach.call(ov.querySelectorAll(".pp"), function (p) { an(p, [{ transform: "translateX(-1.5px)" }, { transform: "translateX(2px)" }, { transform: "translateX(-1.5px)" }], { duration: 700, delay: 700, iterations: 4 }); });
/* 3. he stops, lifts the lantern and lights it */
an($("iN"), [{ transform: xf(0, 0, 1) }, { transform: xf(-4, -20, 1) }], { duration: 380, delay: 3150, easing: "ease-out" });
an($("iSp"), [{ opacity: 0, transform: "scale(.2)" }, { opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(2.2)" }], { duration: 420, delay: 3560 });
an($("iFl"), [{ opacity: 0, transform: "scale(.3)" }, { opacity: 1, transform: "scale(1)" }], { duration: 260, delay: 3620 });
an($("iFi"), [{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 3620 });
an($("iLs"), [{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: 3620 });
an($("iHa"), [{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: 3620 });
an($("iF"), [{ opacity: 1 }, { opacity: 0 }], { duration: 260, delay: 3700 });
an($("iC"), [{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 3700 });
timers.push(setTimeout(function () { an($("iFl"), [{ transform: "scaleY(1) scaleX(1)" }, { transform: "scaleY(1.14) scaleX(.94)" }], { duration: 380, iterations: Infinity, direction: "alternate", delay: 0 }); }, 3900));
/* 4. he sets it in the curve of the U */
var dx = (UCX - XL) / SC + 72, dy = (BOWL - 42 * SF - FEET) / SC + 92, ls = SF / SC;
an($("iN"), [{ transform: xf(-4, -20, 1) }, { transform: xf(dx * 0.5, dy - 110, (1 + ls) / 2), offset: 0.5 }, { transform: xf(dx, dy - 8, ls), offset: 0.85 }, { transform: xf(dx, dy, ls) }], { duration: 900, delay: 4100, easing: "ease-in-out", fill: "forwards" });
an($("iG"), [{ opacity: 0 }, { opacity: 0.95 }], { duration: 800, delay: 4850 });
an($("iLg"), [{ stroke: ink }, { stroke: "#fff7d6" }, { stroke: ink }], { duration: 900, delay: 4850, fill: "forwards" });
/* 5. Lumen vanishes, then everything else */
an($("iV"), [{ opacity: 1, transform: "translateY(0px)" }, { opacity: 0, transform: "translateY(-16px)" }], { duration: 520, delay: 4950 });
an($("iLg"), [{ opacity: 1 }, { opacity: 0 }], { duration: 600, delay: 5350, easing: "ease-in", fill: "forwards" });
an($("iG"), [{ opacity: 0.95 }, { opacity: 0 }], { duration: 600, delay: 5450, fill: "forwards" });
an($("iM"), [{ opacity: 1 }, { opacity: 0 }], { duration: 450, delay: 5550, fill: "forwards" });
an($("iHint"), [{ opacity: 1 }, { opacity: 0 }], { duration: 300, delay: 5200, fill: "forwards" });
function finish(fast) {
  if (done) return; done = true; timers.forEach(clearTimeout); anims.forEach(function (a) { try { a.cancel(); } catch (e) {} });
  var o = ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: fast ? 240 : 350, fill: "forwards" }); o.onfinish = function () { ov.remove(); };
  D.removeEventListener("keydown", skip, true);
}
function skip() { finish(true); }
ov.addEventListener("pointerdown", skip); ov.addEventListener("click", skip); D.addEventListener("keydown", skip, true);
timers.push(setTimeout(function () { finish(false); }, 5950));
})();
