/* Ui Books - the visual identity of each publishing format.
   One place that defines, for novels, comics, one-shots and short stories:
   its name, what a part is called, an icon, a colour palette (dark and light) and a banner pattern.
   Pages that include this file get the styles automatically; the author studio, the admin page and the
   browsing sections all use the same definitions so a format always looks like itself.
   Use:  <div class="kb" data-kind="comic">...</div>     banner with the format's colours and pattern
         <span class="kbadge" data-kind="novel">...</span>   small coloured label
         UiKinds.icon("comic", 22)  ->  SVG markup */
(function () {
"use strict";
if (window.UiKinds) { return; }

var KINDS = {
  novel:   { key: "novel",   label: "Novel",       plural: "Novels",        part: "Chapter", parts: "Chapters", mode: "text",   multi: true,  slug: "novels",
             tagline: "Long stories told chapter by chapter.", howto: "Write chapters, schedule each one, and build a world readers return to." },
  comic:   { key: "comic",   label: "Comic",       plural: "Comics",        part: "Episode", parts: "Episodes", mode: "images", multi: true,  slug: "comics",
             tagline: "Stories told in pictures, episode by episode.", howto: "Upload the pages of each episode, put them in order, and release episodes on a schedule." },
  oneshot: { key: "oneshot", label: "One-Shot",    plural: "One-Shots",     part: "Story",   parts: "Story",    mode: "text",   multi: false, slug: "one-shots",
             tagline: "A complete story in a single sitting.", howto: "Write one finished story and publish or schedule it as a whole." },
  short:   { key: "short",   label: "Short Story", plural: "Short Stories", part: "Story",   parts: "Story",    mode: "text",   multi: false, slug: "short-stories",
             tagline: "Quiet, polished stories you can read in minutes.", howto: "Publish a short literary work on its own page." }
};
var ORDER = ["novel", "comic", "oneshot", "short"];

var ICONS = {
  novel:   '<path d="M3 5.5c3-1.4 6-1.4 9 .8 3-2.2 6-2.2 9-.8V19c-3-1.4-6-1.4-9 .8-3-2.2-6-2.2-9-.8z"/><path d="M12 6.3v13.5"/>',
  comic:   '<rect x="3" y="3" width="10" height="8" rx="1.5"/><rect x="15" y="3" width="6" height="8" rx="1.5"/><rect x="3" y="13" width="6" height="8" rx="1.5"/><rect x="11" y="13" width="10" height="8" rx="1.5"/>',
  oneshot: '<path d="M12 3c.9 3.1 4.5 4.6 4.5 8.8a4.5 4.5 0 0 1-9 0c0-1.6.7-2.8 1.6-3.7.2 1.5 1 2.1 1.7 2.1.1-3.1.3-5.2 1.2-7.2z"/><path d="M8 21h8"/>',
  short:   '<path d="M20 4c-7 0-12 4-13 11l-2 5 5-2c7-1 11-6 10-14z"/><path d="M7 15l7-7"/>'
};

var CSS =
  /* palettes: dark theme */
  '[data-kind]{--k-a:#e0b45a;--k-1:#4a2394;--k-2:#1b0f3e;--k-ink:#f4ead2;--k-soft:rgba(224,180,90,.16)}' +
  '[data-kind=comic]{--k-a:#ff5468;--k-1:#a3162f;--k-2:#0b0507;--k-ink:#fff1f1;--k-soft:rgba(255,84,104,.16)}' +
  '[data-kind=oneshot]{--k-a:#f2b45f;--k-1:#7a1d32;--k-2:#1d0a10;--k-ink:#fbeedd;--k-soft:rgba(242,180,95,.16)}' +
  '[data-kind=short]{--k-a:#8fe0d4;--k-1:#126a68;--k-2:#08191c;--k-ink:#e8efe9;--k-soft:rgba(143,224,212,.16)}' +
  /* palettes: light theme */
  ':root[data-theme=light] [data-kind]{--k-a:#94600d;--k-1:#d8c8f4;--k-2:#f4eeff;--k-ink:#30233f;--k-soft:rgba(148,96,13,.12)}' +
  ':root[data-theme=light] [data-kind=comic]{--k-a:#b0152f;--k-1:#f6b8c1;--k-2:#fff1f3;--k-ink:#3a1018;--k-soft:rgba(176,21,47,.12)}' +
  ':root[data-theme=light] [data-kind=oneshot]{--k-a:#9a5a0a;--k-1:#f1c3b5;--k-2:#fff3e8;--k-ink:#3c1d12;--k-soft:rgba(154,90,10,.12)}' +
  ':root[data-theme=light] [data-kind=short]{--k-a:#0b6b66;--k-1:#bfe7e1;--k-2:#eef6f4;--k-ink:#17302e;--k-soft:rgba(11,107,102,.12)}' +
  /* banner */
  '.kb{position:relative;overflow:hidden;border-radius:18px;color:var(--k-ink);background:linear-gradient(135deg,var(--k-1),var(--k-2))}' +
  '.kb>*{position:relative;z-index:1}.kb::before,.kb::after{content:"";position:absolute;inset:0;pointer-events:none}' +
  /* novel: antique rings and a warm glow */
  '.kb[data-kind=novel]::before{background:radial-gradient(circle at 88% 30%,transparent 0 46px,rgba(224,180,90,.30) 47px 48px,transparent 49px 66px,rgba(224,180,90,.18) 67px 68px,transparent 69px 92px,rgba(224,180,90,.12) 93px 94px,transparent 95px)}' +
  '.kb[data-kind=novel]::after{background:radial-gradient(ellipse at 100% 100%,rgba(224,180,90,.22),transparent 55%)}' +
  /* comic: halftone dots and diagonal slashes */
  '.kb[data-kind=comic]::before{background-image:radial-gradient(circle,rgba(255,84,104,.38) 1.6px,transparent 1.8px);background-size:13px 13px;-webkit-mask-image:linear-gradient(100deg,transparent 35%,#000);mask-image:linear-gradient(100deg,transparent 35%,#000)}' +
  '.kb[data-kind=comic]::after{background:repeating-linear-gradient(115deg,transparent 0 22px,rgba(255,255,255,.06) 22px 25px)}' +
  /* one-shot: a single warm flame glow */
  '.kb[data-kind=oneshot]::before{background:radial-gradient(circle at 86% 42%,rgba(242,180,95,.55),transparent 38%)}' +
  '.kb[data-kind=oneshot]::after{background:linear-gradient(90deg,transparent 78%,rgba(242,180,95,.14) 78.3%,transparent 78.6%)}' +
  /* short story: fine ruled lines and a cool glow */
  '.kb[data-kind=short]::before{background:repeating-linear-gradient(0deg,rgba(143,224,212,.12) 0 1px,transparent 1px 10px)}' +
  '.kb[data-kind=short]::after{background:radial-gradient(ellipse at 95% 0%,rgba(143,224,212,.30),transparent 52%)}' +
  ':root[data-theme=light] .kb[data-kind]::before,:root[data-theme=light] .kb[data-kind]::after{opacity:.55}' +
  /* badge and icon tile */
  '.kbadge{display:inline-flex;align-items:center;gap:6px;border-radius:99px;padding:3px 12px 3px 8px;font:700 11px Cinzel,serif;letter-spacing:.07em;color:var(--k-a);background:var(--k-soft);border:1px solid var(--k-a)}' +
  '.kbadge svg{width:15px;height:15px}' +
  '.kicon{display:inline-grid;place-items:center;width:46px;height:46px;border-radius:14px;color:var(--k-a);background:var(--k-soft);border:1px solid var(--k-a)}';

function icon(kind, size) {
  var p = ICONS[kind] || ICONS.novel;
  size = size || 20;
  return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
}
function get(kind) { return KINDS[kind] || KINDS.novel; }
function all() { return ORDER.map(function (k) { return KINDS[k]; }); }
function badge(kind) { var k = get(kind); return '<span class="kbadge" data-kind="' + k.key + '">' + icon(k.key, 15) + k.label.toUpperCase() + '</span>'; }

var STATUS = {
  draft:     { label: "Draft",     icon: "\u270E", hint: "Only you can see it." },
  scheduled: { label: "Scheduled", icon: "\u23F0", hint: "Goes live automatically." },
  published: { label: "Published", icon: "\u2713", hint: "Readers can see it." },
  archived:  { label: "Archived",  icon: "\u25A3", hint: "Taken offline." }
};

window.UiKinds = { get: get, all: all, icon: icon, badge: badge, status: STATUS, css: CSS, order: ORDER };

if (typeof document !== "undefined" && !document.getElementById("ui-kinds-css")) {
  var st = document.createElement("style"); st.id = "ui-kinds-css"; st.textContent = CSS; document.head.appendChild(st);
}
})();
