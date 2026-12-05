/* Ui Books shared controls, loaded on every page.
   - Sun / moon switch at the top (same saved choice as the welcome page: "ui-theme").
   - Language button in the footer (same saved choice as the welcome page: "ui-lang").
   It only reads and writes those two saved settings. It never touches sign-in, books or any other data. */
(function () {
"use strict";
var D = document, R = D.documentElement;
var K = ["Home", "Library", "Authors", "Collections", "About", "Contact", "Privacy", "Terms", "Genres", "All books", "Write for us", "Copyright", "Sign in", "Sign out", "Create account", "Search books…", "Read", "Listen", "Focus", "Questions", "Reader", "Skip to content", "Loading…", "Popular Now", "Most Popular Picks", "Your Saved Books", "Start reading", "Explore Realms", "Study Motivation", "Schedule Reading", "Read by lantern light", "Light mode", "Dark mode", "Reader Friends", "Saved", "Study", "Profile", "Language"];
var T = {"zh": ["首页", "书库", "作者", "合集", "关于", "联系", "隐私", "条款", "类型", "全部书籍", "投稿合作", "版权", "登录", "退出登录", "创建账号", "搜索图书…", "阅读", "收听", "专注", "常见问题", "读者", "跳到内容", "加载中…", "热门", "最受欢迎", "我的收藏", "开始阅读", "探索世界", "学习动力", "安排阅读", "在灯笼光下阅读", "浅色模式", "深色模式", "读者好友", "已收藏", "学习", "个人资料", "语言"], "nl": ["Home", "Bibliotheek", "Auteurs", "Collecties", "Over ons", "Contact", "Privacy", "Voorwaarden", "Genres", "Alle boeken", "Schrijf voor ons", "Auteursrecht", "Inloggen", "Uitloggen", "Account maken", "Zoek boeken…", "Lezen", "Luisteren", "Focus", "Vragen", "Lezer", "Naar inhoud", "Laden…", "Nu populair", "Populairste keuzes", "Jouw opgeslagen boeken", "Begin met lezen", "Ontdek werelden", "Studiemotivatie", "Leestijd plannen", "Lezen bij lantaarnlicht", "Lichte modus", "Donkere modus", "Leesvrienden", "Opgeslagen", "Studeren", "Profiel", "Taal"], "fr": ["Accueil", "Bibliothèque", "Auteurs", "Collections", "À propos", "Contact", "Confidentialité", "Conditions", "Genres", "Tous les livres", "Écrire pour nous", "Droits d'auteur", "Se connecter", "Se déconnecter", "Créer un compte", "Rechercher des livres…", "Lire", "Écouter", "Concentration", "Questions", "Lecteur", "Aller au contenu", "Chargement…", "Populaire", "Les plus populaires", "Mes livres enregistrés", "Commencer à lire", "Explorer les royaumes", "Motivation d'étude", "Planifier la lecture", "Lire à la lueur d'une lanterne", "Mode clair", "Mode sombre", "Amis lecteurs", "Enregistrés", "Étude", "Profil", "Langue"], "ja": ["ホーム", "ライブラリ", "著者", "コレクション", "概要", "お問い合わせ", "プライバシー", "利用規約", "ジャンル", "すべての本", "寄稿する", "著作権", "ログイン", "ログアウト", "アカウント作成", "本を検索…", "読む", "聴く", "集中", "よくある質問", "読者", "本文へ移動", "読み込み中…", "人気", "一番人気", "保存した本", "読み始める", "世界を探索", "勉強のやる気", "読書の予定", "ランタンの灯りで読もう", "ライトモード", "ダークモード", "読書仲間", "保存済み", "勉強", "プロフィール", "言語"], "ar": ["الرئيسية", "المكتبة", "المؤلفون", "المجموعات", "حول", "اتصل بنا", "الخصوصية", "الشروط", "الأنواع", "كل الكتب", "اكتب لنا", "حقوق النشر", "تسجيل الدخول", "تسجيل الخروج", "إنشاء حساب", "ابحث عن كتب…", "اقرأ", "استمع", "تركيز", "الأسئلة", "القارئ", "انتقل إلى المحتوى", "جارٍ التحميل…", "الأكثر رواجًا", "الأكثر شعبية", "كتبك المحفوظة", "ابدأ القراءة", "استكشف العوالم", "دافع الدراسة", "جدولة القراءة", "اقرأ على ضوء الفانوس", "الوضع الفاتح", "الوضع الداكن", "أصدقاء القراءة", "المحفوظات", "الدراسة", "الملف الشخصي", "اللغة"], "es": ["Inicio", "Biblioteca", "Autores", "Colecciones", "Acerca de", "Contacto", "Privacidad", "Términos", "Géneros", "Todos los libros", "Escribe para nosotros", "Derechos de autor", "Iniciar sesión", "Cerrar sesión", "Crear cuenta", "Buscar libros…", "Leer", "Escuchar", "Enfoque", "Preguntas", "Lector", "Saltar al contenido", "Cargando…", "Popular ahora", "Más populares", "Tus libros guardados", "Empezar a leer", "Explorar reinos", "Motivación de estudio", "Programar lectura", "Lee a la luz de un farol", "Modo claro", "Modo oscuro", "Amigos lectores", "Guardados", "Estudio", "Perfil", "Idioma"], "de": ["Start", "Bibliothek", "Autoren", "Sammlungen", "Über uns", "Kontakt", "Datenschutz", "Nutzungsbedingungen", "Genres", "Alle Bücher", "Schreib für uns", "Urheberrecht", "Anmelden", "Abmelden", "Konto erstellen", "Bücher suchen…", "Lesen", "Hören", "Fokus", "Fragen", "Leser", "Zum Inhalt springen", "Wird geladen…", "Gerade beliebt", "Beliebteste Auswahl", "Deine gespeicherten Bücher", "Jetzt lesen", "Reiche entdecken", "Lernmotivation", "Lesezeit planen", "Lesen im Laternenlicht", "Heller Modus", "Dunkler Modus", "Leserfreunde", "Gespeichert", "Lernen", "Profil", "Sprache"], "pt": ["Início", "Biblioteca", "Autores", "Coleções", "Sobre", "Contato", "Privacidade", "Termos", "Gêneros", "Todos os livros", "Escreva para nós", "Direitos autorais", "Entrar", "Sair", "Criar conta", "Pesquisar livros…", "Ler", "Ouvir", "Foco", "Perguntas", "Leitor", "Ir para o conteúdo", "Carregando…", "Popular agora", "Mais populares", "Seus livros salvos", "Começar a ler", "Explorar reinos", "Motivação de estudo", "Agendar leitura", "Leia à luz de uma lanterna", "Modo claro", "Modo escuro", "Amigos leitores", "Salvos", "Estudo", "Perfil", "Idioma"], "ru": ["Главная", "Библиотека", "Авторы", "Коллекции", "О нас", "Контакты", "Конфиденциальность", "Условия", "Жанры", "Все книги", "Пишите для нас", "Авторские права", "Войти", "Выйти", "Создать аккаунт", "Поиск книг…", "Читать", "Слушать", "Фокус", "Вопросы", "Читатель", "К содержимому", "Загрузка…", "Сейчас популярно", "Самые популярные", "Ваши сохранённые книги", "Начать читать", "Исследуйте миры", "Мотивация к учёбе", "Запланировать чтение", "Читайте при свете фонаря", "Светлая тема", "Тёмная тема", "Друзья-читатели", "Сохранённое", "Учёба", "Профиль", "Язык"], "hi": ["होम", "लाइब्रेरी", "लेखक", "संग्रह", "परिचय", "संपर्क", "गोपनीयता", "शर्तें", "विधाएँ", "सभी किताबें", "हमारे लिए लिखें", "कॉपीराइट", "साइन इन", "साइन आउट", "खाता बनाएँ", "किताबें खोजें…", "पढ़ें", "सुनें", "फ़ोकस", "सवाल", "पाठक", "सामग्री पर जाएँ", "लोड हो रहा है…", "अभी लोकप्रिय", "सबसे लोकप्रिय", "आपकी सहेजी किताबें", "पढ़ना शुरू करें", "दुनियाएँ खोजें", "पढ़ाई की प्रेरणा", "पढ़ने का समय तय करें", "लालटेन की रोशनी में पढ़ें", "लाइट मोड", "डार्क मोड", "पाठक मित्र", "सहेजा गया", "पढ़ाई", "प्रोफ़ाइल", "भाषा"], "ko": ["홈", "서재", "작가", "컬렉션", "소개", "문의", "개인정보", "이용약관", "장르", "모든 책", "기고하기", "저작권", "로그인", "로그아웃", "계정 만들기", "책 검색…", "읽기", "듣기", "집중", "질문", "독자", "본문으로 건너뛰기", "불러오는 중…", "지금 인기", "가장 인기 있는 책", "저장한 책", "읽기 시작", "세계 탐험", "학습 동기", "독서 일정", "랜턴 불빛 아래 읽기", "라이트 모드", "다크 모드", "독서 친구", "저장됨", "학습", "프로필", "언어"]};
var N = {en:"English",zh:"中文",nl:"Nederlands",fr:"Français",ja:"日本語",ar:"العربية",es:"Español",de:"Deutsch",pt:"Português",ru:"Русский",hi:"हिन्दी",ko:"한국어"};
var M = {};
Object.keys(T).forEach(function (l) { M[l] = {}; K.forEach(function (k, i) { M[l][k.toLowerCase()] = T[l][i]; }); });
var G = {zh:"zh-CN",nl:"nl",fr:"fr",ja:"ja",ar:"ar",es:"es",de:"de",pt:"pt",ru:"ru",hi:"hi",ko:"ko"};
var SRC = (D.currentScript && D.currentScript.src) || location.href;
/* Novel titles and novel text: marked "do not translate" so stories stay in their original language */
var NT = ".tt strong,.cp b,.ln h3,.dr h1,#pt,#rd h2,#rd>p:not(.sub),article.book h1,article.read h1,article.read .kick,article.read>p,.chl a,.more li>a,div.t,.crumb a[href='../']";
function mark(r) {
  if (!r || r.nodeType !== 1) return;
  var l = r.matches && r.matches(NT) ? [r] : [];
  [].forEach.call(r.querySelectorAll(NT), function (e) { l.push(e); });
  l.forEach(function (e) { e.setAttribute("translate", "no"); e.classList.add("notranslate"); if (R.dir === "rtl") e.setAttribute("dir", "ltr"); });
}
function guard() {
  mark(D.body);
  new MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, mark); }); }).observe(D.body, { childList: true, subtree: true });
}
var theme = "dark", lang = "en", btn = null, lbtn = null, lmenu = null, obs = null, q = [], raf = 0;
try { theme = localStorage.getItem("ui-theme") === "light" ? "light" : "dark"; } catch (e) {}
try { var sl = localStorage.getItem("ui-lang"); if (sl && N[sl]) lang = sl; } catch (e) {}
function setTheme(t) { theme = t; if (t === "light") R.setAttribute("data-theme", "light"); else R.removeAttribute("data-theme"); syncBtn(); }
setTheme(theme);
if (lang !== "en") { R.lang = lang; R.dir = lang === "ar" ? "rtl" : "ltr"; }
function tt(k) { return lang === "en" || !M[lang] ? k : (M[lang][k.toLowerCase()] || k); }
function tx(o) {
  if (lang === "en" || !M[lang]) return o;
  var lead = o.match(/^\s*/)[0], trail = o.match(/\s*$/)[0], c = o.trim();
  if (!c) return o;
  var star = /\s*✦\s*$/.test(c); if (star) c = c.replace(/\s*✦\s*$/, "");
  var v = M[lang][c.toLowerCase()];
  if (v !== undefined) { if (c.length > 1 && c === c.toUpperCase() && /[A-Z]/.test(c)) v = v.toUpperCase(); return lead + v + (star ? " ✦" : "") + trail; }
  if (/read by lantern light/i.test(c)) return lead + c.replace(/read by lantern light/i, M[lang]["read by lantern light"]) + trail;
  return o;
}
function doText(n) {
  var d = n.data, o;
  if (n._t !== undefined && d === n._t) o = n._o; else { n._o = d; o = d; }
  var nv = tx(o); if (nv !== d) n.data = nv; n._t = nv;
}
function doAttr(el) {
  if (el.closest && el.closest(".ui-tg,.ui-lw,[translate=no]")) return;
  ["placeholder", "aria-label", "title"].forEach(function (a) {
    if (!el.hasAttribute(a)) return;
    var v = el.getAttribute(a), st = el._a || (el._a = {}), o = (st[a] && v === st[a].t) ? st[a].o : v, nv = tx(o);
    if (nv !== v) el.setAttribute(a, nv); st[a] = { o: o, t: nv };
  });
}
function walk(root) {
  if (root.nodeType === 3) { if (!/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(root.parentNode.nodeName)) doText(root); return; }
  if (root.nodeType !== 1 || (root.closest && root.closest(".ui-tg,.ui-lw,[translate=no]"))) return;
  var w = D.createTreeWalker(root, 4, { acceptNode: function (n) { var p = n.parentNode; return (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(p.nodeName) || (p.closest && p.closest(".ui-tg,.ui-lw,[translate=no]"))) ? 2 : 1; } });
  while (w.nextNode()) doText(w.currentNode);
  doAttr(root); [].forEach.call(root.querySelectorAll("[placeholder],[aria-label],[title]"), doAttr);
}
function watch(on) {
  if (!obs) obs = new MutationObserver(function (ms) {
    ms.forEach(function (m) { if (m.type === "childList") [].forEach.call(m.addedNodes, function (n) { q.push(n); }); else if (m.type === "characterData") q.push(m.target); else q.push(m.target); });
    if (!raf) raf = requestAnimationFrame(function () { raf = 0; var l = q; q = []; obs.disconnect(); l.forEach(function (n) { if (n.nodeType === 1) walk(n); else if (n.nodeType === 3 && n.parentNode) walk(n); }); on && obs.observe(D.body, OPT); });
  });
  obs.disconnect(); if (on) obs.observe(D.body, OPT);
}
var OPT = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "aria-label", "title"] };
function setLang(c, save) {
  if (!N[c]) return;
  if (save) {
    if (c === lang) return;
    try { localStorage.setItem("ui-lang", c); } catch (e) {}
    cookie(c); location.reload(); return;
  }
  lang = c; R.lang = c; R.dir = c === "ar" ? "rtl" : "ltr";
  if (obs) obs.disconnect();
  walk(D.body); watch(false); syncBtn(); if (lbtn) lbtn.querySelector(".nm").textContent = N[c];
  [].forEach.call(lmenu ? lmenu.children : [], function (b) { b.className = b.getAttribute("data-l") === c ? "on" : ""; });
}
function cookie(c) {
  /* tells the translator which language to show; English removes it */
  var base = "path=/", p2 = "path=" + new URL(SRC, location.href).pathname.replace(/[^\/]*$/, "");
  try {
    [base, p2].forEach(function (p) { D.cookie = "googtrans=" + (c === "en" ? "; expires=Thu, 01 Jan 1970 00:00:00 GMT" : "/en/" + G[c]) + "; " + p; });
  } catch (e) {}
}
function loadTranslator() {
  if (window.__uiGT || lang === "en") return; window.__uiGT = 1;
  var st = D.createElement("style");
  st.textContent = "body{top:0!important}.goog-te-banner-frame,.skiptranslate>iframe,#goog-gt-tt,.goog-te-balloon-frame,.VIpgJd-ZVi9od-ORHb-OEVmcd,.VIpgJd-ZVi9od-aZ2wEe-wOHMyf{display:none!important}.goog-text-highlight{background:none!important;box-shadow:none!important}#google_translate_element{display:none}";
  D.head.appendChild(st);
  var d = D.createElement("div"); d.id = "google_translate_element"; D.body.appendChild(d);
  window.uiGT = function () { try { new google.translate.TranslateElement({ pageLanguage: "en", includedLanguages: "zh-CN,nl,fr,ja,ar,es,de,pt,ru,hi,ko", autoDisplay: false }, "google_translate_element"); } catch (e) {} };
  var sc = D.createElement("script"); sc.src = "https://translate.google.com/translate_a/element.js?cb=uiGT"; sc.async = true; D.body.appendChild(sc);
}
function syncBtn() {
  if (!btn) return; var l = theme === "light", s = tt(l ? "Dark mode" : "Light mode");
  btn.setAttribute("aria-label", s); btn.setAttribute("title", s); btn.setAttribute("aria-pressed", l ? "true" : "false");
}
var CSS = ".ui-tg{position:relative;flex:none;width:72px;height:36px;padding:0;border-radius:99px;border:1px solid rgba(190,160,255,.35);cursor:pointer;overflow:hidden;background:radial-gradient(1.4px 1.4px at 13px 10px,#fff,transparent),radial-gradient(1px 1px at 27px 25px,#fff,transparent),radial-gradient(1px 1px at 40px 9px,#fff,transparent),linear-gradient(135deg,#1a0f3d,#0b0620);transition:background .5s,border-color .5s;-webkit-tap-highlight-color:transparent}:root[data-theme=light] .ui-tg{border-color:rgba(148,96,13,.45);background:linear-gradient(135deg,#8fd3ff,#ffeab8)}.ui-tg .kn{position:absolute;top:3px;left:3px;width:28px;height:28px;border-radius:0;background:none;box-shadow:none;transform:none;transition:transform .55s cubic-bezier(.5,1.5,.5,1)}:root[data-theme=light] .ui-tg .kn{transform:translateX(36px);background:none;box-shadow:none}:root[data-theme=light] .ui-tg .kn::after{display:none}.ui-tg svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;transition:opacity .4s,transform .6s}.ui-tg .su{opacity:0;transform:rotate(-80deg) scale(.5)}:root[data-theme=light] .ui-tg .mo{opacity:0;transform:rotate(80deg) scale(.5)}:root[data-theme=light] .ui-tg .su{opacity:1;transform:none}.ui-tg .or,.ui-tg .ry{transform-box:fill-box;transform-origin:center;animation:uiSpin 24s linear infinite}.ui-tg .ry{animation-duration:40s}@keyframes uiSpin{to{transform:rotate(360deg)}}.ui-tg:focus-visible{outline:3px solid #3fc6b8;outline-offset:3px}@media(prefers-reduced-motion:reduce){.ui-tg *{animation:none!important}}.ui-fix{position:fixed;top:14px;right:16px;z-index:60}.ui-lw{position:relative;display:inline-block}.ui-lbar{display:flex;justify-content:center;padding:6px 18px 34px}.ui-lb{display:inline-flex;gap:7px;align-items:center;cursor:pointer;border:1px solid var(--ln,rgba(190,160,255,.28));background:var(--gl,rgba(12,7,32,.6));color:var(--ink,#f4ead2);border-radius:99px;padding:7px 14px;font:600 14px/1 Georgia,serif}.ui-lb:hover{border-color:var(--gold,#e0b45a)}.ui-lm{position:absolute;bottom:calc(100% + 8px);width:min(86vw,300px);display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:10px;border-radius:16px;border:1px solid rgba(190,160,255,.3);background:#120a2e;box-shadow:0 14px 40px rgba(0,0,0,.45);z-index:70}:root[data-theme=light] .ui-lm{background:#fffaf0;border-color:rgba(93,62,122,.25)}.ui-lm[hidden]{display:none}.ui-lm button{cursor:pointer;color:var(--ink,#f4ead2);background:none;border:1px solid transparent;border-radius:10px;padding:8px;font:16px Georgia,serif}.ui-lm button:hover,.ui-lm button.on{border-color:var(--gold,#e0b45a);background:rgba(224,180,90,.14)}";
var SVG = "<svg class=\"mo\" viewBox=\"-20 -20 40 40\"><defs><radialGradient id=\"uisM\" cx=\".38\" cy=\".34\" r=\".85\"><stop offset=\"0\" stop-color=\"#fffef6\"/><stop offset=\".55\" stop-color=\"#efe6cc\"/><stop offset=\"1\" stop-color=\"#a49aae\"/></radialGradient></defs><g class=\"or\"><circle r=\"17.5\" fill=\"none\" stroke=\"#a98bff\" stroke-width=\"1\" stroke-dasharray=\"1.2 3.2\"/><circle cx=\"17.5\" r=\"1.8\" fill=\"#c9b7ff\"/><circle cx=\"-17.5\" r=\"1.4\" fill=\"#7ee8dc\"/></g><circle r=\"10.5\" fill=\"url(#uisM)\"/><g fill=\"#9a907f\" fill-opacity=\".45\"><circle cx=\"3\" cy=\"3.5\" r=\"2.4\"/><circle cx=\"-4\" cy=\"-3\" r=\"1.8\"/><circle cx=\"4.5\" cy=\"-4.5\" r=\"1.2\"/><circle cx=\"-3\" cy=\"5\" r=\"1.2\"/></g></svg><svg class=\"su\" viewBox=\"-20 -20 40 40\"><defs><radialGradient id=\"uisS\" cx=\".4\" cy=\".35\" r=\".8\"><stop offset=\"0\" stop-color=\"#ffd35a\"/><stop offset=\".8\" stop-color=\"#f5a02a\"/><stop offset=\"1\" stop-color=\"#e07a12\"/></radialGradient><radialGradient id=\"uisC\" cx=\".4\" cy=\".35\"><stop offset=\"0\" stop-color=\"#fffbe0\"/><stop offset=\"1\" stop-color=\"#ffd25a\"/></radialGradient></defs><g class=\"ry\" fill=\"none\" stroke=\"#ffb83d\" stroke-width=\"1.5\" stroke-linecap=\"round\"><path d=\"M12.8 0L18.8 0\"/><path d=\"M11.1 6.4L13.9 8\"/><path d=\"M6.4 11.1L9.4 16.3\"/><path d=\"M0 12.8L0 16\"/><path d=\"M-6.4 11.1L-9.4 16.3\"/><path d=\"M-11.1 6.4L-13.9 8\"/><path d=\"M-12.8 0L-18.8 0\"/><path d=\"M-11.1 -6.4L-13.9 -8\"/><path d=\"M-6.4 -11.1L-9.4 -16.3\"/><path d=\"M-0 -12.8L-0 -16\"/><path d=\"M6.4 -11.1L9.4 -16.3\"/><path d=\"M11.1 -6.4L13.9 -8\"/></g><circle r=\"10.5\" fill=\"url(#uisS)\"/><circle r=\"6.6\" fill=\"#c0631a\" stroke=\"#8f430f\" stroke-width=\".8\"/><circle r=\"5\" fill=\"url(#uisC)\"/><path d=\"M1-.5C1-2.6-1.6-2.8-2.6-1.4\" fill=\"none\" stroke=\"#fff\" stroke-width=\".9\" stroke-linecap=\"round\"/></svg>";
function init() {
  var has = false;
  try { for (var i = 0; i < D.styleSheets.length && !has; i++) { try { var r = D.styleSheets[i].cssRules; for (var j = 0; j < r.length; j++) if (/data-theme/.test(r[j].cssText)) { has = true; break; } } catch (e) {} } } catch (e) {}
  if (!has) { var f = D.createElement("style"); f.textContent = ":root[data-theme=light]{color-scheme:light;--ink:#30233f;--mu:#665c74;--ln:rgba(93,62,122,.24);--gold:#94600d;--gl:rgba(255,250,239,.92)}:root[data-theme=light] body{background:#f4efe6!important;color:#30233f!important}:root[data-theme=light] main a{color:#94600d}:root[data-theme=light] p,:root[data-theme=light] li{color:#403348!important}:root[data-theme=light] h1,:root[data-theme=light] h2,:root[data-theme=light] h3{color:#94600d!important;text-shadow:none!important}:root[data-theme=light] .muted{color:#665c74!important}"; D.head.appendChild(f); }
  var st = D.createElement("style"); st.id = "ui-shared-css"; st.textContent = CSS; D.head.appendChild(st);
  /* sun / moon switch, at the top */
  btn = D.createElement("button"); btn.type = "button"; btn.className = "ui-tg"; btn.innerHTML = '<span class="kn">' + SVG + "</span>";
  var us = D.getElementById("us"), hd = D.querySelector("header.hd");
  if (us && us.parentNode && us.parentNode.nodeName === "HEADER") { btn.style.marginInlineStart = "auto"; us.parentNode.insertBefore(btn, us); }
  else if (hd) { hd.appendChild(btn); }
  else { btn.classList.add("ui-fix"); D.body.appendChild(btn); }
  btn.addEventListener("click", function () { setTheme(theme === "light" ? "dark" : "light"); try { localStorage.setItem("ui-theme", theme); } catch (e) {} });
  /* language button, in the footer */
  var w = D.createElement("div"); w.className = "ui-lw";
  w.innerHTML = '<button type="button" class="ui-lb" aria-haspopup="true"><span aria-hidden="true">🌐</span> <span class="nm">' + N[lang] + '</span></button><div class="ui-lm" hidden></div>';
  lbtn = w.firstChild; lmenu = w.lastChild;
  Object.keys(N).forEach(function (c) { var b = D.createElement("button"); b.type = "button"; b.setAttribute("data-l", c); b.textContent = N[c]; b.onclick = function () { setLang(c, true); lmenu.hidden = true; }; lmenu.appendChild(b); });
  lbtn.addEventListener("click", function (e) { e.stopPropagation(); lmenu.hidden = !lmenu.hidden; if (!lmenu.hidden) { var rc = lbtn.getBoundingClientRect(); lmenu.style.left = rc.left > innerWidth / 2 ? "auto" : "0"; lmenu.style.right = rc.left > innerWidth / 2 ? "0" : "auto"; } });
  D.addEventListener("click", function (e) { if (lmenu && !w.contains(e.target)) lmenu.hidden = true; });
  D.addEventListener("keydown", function (e) { if (e.key === "Escape" && lmenu) lmenu.hidden = true; });
  var ft = D.querySelector("footer");
  if (ft) { w.style.marginInlineStart = "auto"; ft.appendChild(w); } else { var bar = D.createElement("div"); bar.className = "ui-lbar"; bar.appendChild(w); D.body.appendChild(bar); }
  w.setAttribute("translate", "no"); w.className += " notranslate"; btn.setAttribute("translate", "no"); btn.className += " notranslate";
  if (lang !== "en") guard();
  setLang(lang, false); syncBtn(); cookie(lang); loadTranslator();
  if (!window.__uiNoExtras) {
  try { var xj = D.createElement("script"); xj.src = new URL("ui-extras.js", SRC).href; xj.defer = true; D.body.appendChild(xj); } catch (e) {}
  try { var nj = D.createElement("script"); nj.src = new URL("ui-npc.js", SRC).href; nj.defer = true; D.body.appendChild(nj); } catch (e) {}
  }
  window.addEventListener("storage", function (e) { if (e.key === "ui-theme") setTheme(e.newValue === "light" ? "light" : "dark"); if (e.key === "ui-lang" && N[e.newValue] && e.newValue !== lang) { cookie(e.newValue); location.reload(); } });
}
if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", init); else init();
})();
