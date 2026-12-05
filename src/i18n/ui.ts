/**
 * Interface text used by client components on every page (navbar, dock, footer, search) and by
 * the small widgets on the translated pages. Page copy lives in src/i18n/pages/ (server only).
 * English is the reference; every other language must have the same keys (the type checks it).
 */
import type { Lang } from "./config";

const en = {
  nav: {
    work: "Work", play: "Play", about: "About", search: "Search", contact: "Contact", home: "Home", info: "Info",
    projects: "Projects", gallery: "Gallery", dashboard: "Dashboard", blog: "Blog", codingProfiles: "Coding profiles", uses: "Uses",
    games: "Games", gestureLab: "Gesture Lab", ar: "AR View", photos: "Photos", manifest: "Manifest", gestures: "Gestures", terminal: "Terminal", guestbook: "Guestbook", quotes: "Quotes",
    allPages: "All pages", aboutMe: "About me", privacy: "Privacy", terms: "Terms", siteGraph: "Site graph", everything: "Everything",
  },
  navDesc: {
    projects: "Things I've built and shipped.", gallery: "Generative art drawn by code.", dashboard: "What I've been coding lately.",
    blog: "Notes on building for the web.", developer: "LeetCode, GitHub and badges.", uses: "My laptop, desk and kit.",
  },
  language: "Language",
  searchLabel: "Search (Ctrl K)",
  searchPlaceholder: "Search pages, posts and actions",
  footer: { kicker: "Let's work together", title1: "Have an idea?", title2: "Let's make it real.", start: "Start a project", resume: "Resume (PDF)", top: "Back to top", nav: "Footer" },
  dock: { main: "Main", theme: "Toggle theme", cursor: "Drafting cursor" },
  place: "Jamshedpur, India",
  explore: {
    label: "Explore the site",
    items: [
      ["Every page in one bento grid", "Browse"], ["Notes on building for the web", "Read"], ["Generative art drawn by code", "View"],
      ["Rock paper scissors and a typing test", "Play"], ["Move 3D shapes with your hands", "Try"], ["Explore the site from a shell", "Type"],
      ["Leave a note for future visitors", "Sign"],
    ] as [string, string][],
  },
  ribbon: "Design · Build · Ship · Repeat",
  profile: { title: "Full stack developer", status: "Open to projects", contact: "Contact" },
  reveal: { hover: "Hover here. Good software hides its complexity.", a: "It is ", b: "thousands of small decisions", c: ", made carefully." },
  map: { label: "Map", based: "Based in", timeA: "It's ", timeB: " here (IST, UTC+5:30). I work with clients anywhere, remotely.", open: "Open in Google Maps ↗" },
  bloom: { titleA: "Take the site ", titleB: "with you.", body: "Tap the flower. Its petals scatter and settle into a working QR code for this site. Point your phone's camera at it and it opens right away.", download: "Download the QR" },
  badge: "3D name badge. Drag it to swing.",
  screen: { kicker: "Best on the big screen", title: "Made for a laptop or PC.", body: "The 3D scenes, hand gestures and terminal shine on a wide screen with a mouse and keyboard. Everything works here too, so look around.", ok: "Got it, explore", copy: "Copy link for later", copied: "Link copied", close: "Close" },
};

export type Ui = typeof en;

const hi: Ui = {
  nav: {
    work: "काम", play: "खेल", about: "परिचय", search: "खोजें", contact: "संपर्क", home: "होम", info: "जानकारी",
    projects: "प्रोजेक्ट", gallery: "गैलरी", dashboard: "डैशबोर्ड", blog: "ब्लॉग", codingProfiles: "कोडिंग प्रोफ़ाइल", uses: "मेरा सेटअप",
    games: "गेम्स", gestureLab: "जेस्चर लैब", ar: "AR व्यू", photos: "तस्वीरें", manifest: "मैनिफ़ेस्ट", gestures: "जेस्चर", terminal: "टर्मिनल", guestbook: "गेस्टबुक", quotes: "उद्धरण",
    allPages: "सभी पेज", aboutMe: "मेरे बारे में", privacy: "गोपनीयता", terms: "शर्तें", siteGraph: "साइट ग्राफ़", everything: "सब कुछ",
  },
  navDesc: {
    projects: "जो मैंने बनाया और लॉन्च किया।", gallery: "कोड से बनी जनरेटिव कला।", dashboard: "इन दिनों मैं क्या कोड कर रहा हूँ।",
    blog: "वेब के लिए बनाने पर नोट्स।", developer: "LeetCode, GitHub और बैज।", uses: "मेरा लैपटॉप, डेस्क और सामान।",
  },
  language: "भाषा",
  searchLabel: "खोजें (Ctrl K)",
  searchPlaceholder: "पेज, पोस्ट और ऐक्शन खोजें",
  footer: { kicker: "आइए साथ काम करें", title1: "कोई आइडिया है?", title2: "चलिए उसे सच करें।", start: "प्रोजेक्ट शुरू करें", resume: "रिज़्यूमे (PDF)", top: "ऊपर जाएँ", nav: "फ़ुटर" },
  dock: { main: "मुख्य", theme: "थीम बदलें", cursor: "ड्राफ़्टिंग कर्सर" },
  place: "जमशेदपुर, भारत",
  explore: {
    label: "साइट देखें",
    items: [
      ["हर पेज एक बेंटो ग्रिड में", "देखें"], ["वेब के लिए बनाने पर नोट्स", "पढ़ें"], ["कोड से बनी जनरेटिव कला", "देखें"],
      ["पत्थर-कागज़-कैंची और टाइपिंग टेस्ट", "खेलें"], ["हाथों से 3D आकार घुमाएँ", "आज़माएँ"], ["शेल से साइट घूमें", "टाइप करें"],
      ["आने वाले मेहमानों के लिए एक नोट छोड़ें", "लिखें"],
    ],
  },
  ribbon: "डिज़ाइन · बिल्ड · शिप · दोहराएँ",
  profile: { title: "फ़ुल स्टैक डेवलपर", status: "प्रोजेक्ट के लिए उपलब्ध", contact: "संपर्क" },
  reveal: { hover: "यहाँ होवर करें। अच्छा सॉफ़्टवेयर अपनी जटिलता छिपा लेता है।", a: "यह ", b: "हज़ारों छोटे फ़ैसलों", c: " से बनता है, जो सोच-समझकर लिए जाते हैं।" },
  map: { label: "नक्शा", based: "यहाँ रहता हूँ", timeA: "यहाँ अभी ", timeB: " बजे हैं (IST, UTC+5:30)। मैं कहीं के भी क्लाइंट के साथ रिमोट काम करता हूँ।", open: "Google Maps में खोलें ↗" },
  bloom: { titleA: "साइट को ", titleB: "साथ ले जाएँ।", body: "फूल पर टैप करें। उसकी पंखुड़ियाँ बिखरकर इस साइट का एक काम करने वाला QR कोड बन जाती हैं। फ़ोन का कैमरा उस पर रखें और साइट तुरंत खुल जाएगी।", download: "QR डाउनलोड करें" },
  badge: "3D नाम बैज। झुलाने के लिए खींचें।",
  screen: { kicker: "बड़ी स्क्रीन पर सबसे अच्छा", title: "लैपटॉप या पीसी के लिए बनाया गया।", body: "3D दृश्य, हाथ के इशारे और टर्मिनल चौड़ी स्क्रीन, माउस और कीबोर्ड पर सबसे अच्छे लगते हैं। यहाँ भी सब कुछ चलता है, तो घूमकर देखिए।", ok: "ठीक है, देखें", copy: "बाद के लिए लिंक कॉपी करें", copied: "लिंक कॉपी हो गया", close: "बंद करें" },
};

const bn: Ui = {
  nav: {
    work: "কাজ", play: "খেলা", about: "পরিচিতি", search: "খুঁজুন", contact: "যোগাযোগ", home: "হোম", info: "তথ্য",
    projects: "প্রজেক্ট", gallery: "গ্যালারি", dashboard: "ড্যাশবোর্ড", blog: "ব্লগ", codingProfiles: "কোডিং প্রোফাইল", uses: "আমার সেটআপ",
    games: "গেমস", gestureLab: "জেসচার ল্যাব", ar: "AR ভিউ", photos: "ছবি", manifest: "ম্যানিফেস্ট", gestures: "জেসচার", terminal: "টার্মিনাল", guestbook: "গেস্টবুক", quotes: "উক্তি",
    allPages: "সব পেজ", aboutMe: "আমার সম্পর্কে", privacy: "গোপনীয়তা", terms: "শর্তাবলি", siteGraph: "সাইট গ্রাফ", everything: "সবকিছু",
  },
  navDesc: {
    projects: "যা আমি বানিয়েছি ও চালু করেছি।", gallery: "কোডে আঁকা জেনারেটিভ আর্ট।", dashboard: "ইদানীং কী কোড করছি।",
    blog: "ওয়েবের জন্য তৈরি নিয়ে লেখা।", developer: "LeetCode, GitHub আর ব্যাজ।", uses: "আমার ল্যাপটপ, ডেস্ক আর সরঞ্জাম।",
  },
  language: "ভাষা",
  searchLabel: "খুঁজুন (Ctrl K)",
  searchPlaceholder: "পেজ, পোস্ট আর অ্যাকশন খুঁজুন",
  footer: { kicker: "চলুন একসাথে কাজ করি", title1: "কোনো আইডিয়া আছে?", title2: "চলুন সেটা বাস্তব করি।", start: "প্রজেক্ট শুরু করুন", resume: "রেজিউমে (PDF)", top: "উপরে যান", nav: "ফুটার" },
  dock: { main: "প্রধান", theme: "থিম বদলান", cursor: "ড্রাফটিং কার্সর" },
  place: "জামশেদপুর, ভারত",
  explore: {
    label: "সাইট ঘুরে দেখুন",
    items: [
      ["সব পেজ এক বেন্টো গ্রিডে", "দেখুন"], ["ওয়েবের জন্য তৈরি নিয়ে লেখা", "পড়ুন"], ["কোডে আঁকা জেনারেটিভ আর্ট", "দেখুন"],
      ["রক পেপার সিজার্স আর টাইপিং টেস্ট", "খেলুন"], ["হাত দিয়ে 3D আকার নাড়ান", "চেষ্টা করুন"], ["শেল থেকে সাইট ঘুরুন", "টাইপ করুন"],
      ["পরের অতিথিদের জন্য একটা নোট রেখে যান", "লিখুন"],
    ],
  },
  ribbon: "ডিজাইন · বিল্ড · শিপ · আবার",
  profile: { title: "ফুল স্ট্যাক ডেভেলপার", status: "প্রজেক্টের জন্য প্রস্তুত", contact: "যোগাযোগ" },
  reveal: { hover: "এখানে কার্সর রাখুন। ভালো সফটওয়্যার তার জটিলতা লুকিয়ে রাখে।", a: "এটা ", b: "হাজারো ছোট সিদ্ধান্ত", c: ", যত্ন নিয়ে নেওয়া।" },
  map: { label: "মানচিত্র", based: "থাকি", timeA: "এখানে এখন ", timeB: " (IST, UTC+5:30)। আমি যেকোনো জায়গার ক্লায়েন্টের সঙ্গে রিমোটে কাজ করি।", open: "Google Maps-এ খুলুন ↗" },
  bloom: { titleA: "সাইটটা ", titleB: "সঙ্গে নিয়ে যান।", body: "ফুলে ট্যাপ করুন। পাপড়িগুলো ছড়িয়ে গিয়ে এই সাইটের একটা কাজের QR কোড হয়ে যায়। ফোনের ক্যামেরা ধরলেই সাইট খুলে যাবে।", download: "QR ডাউনলোড করুন" },
  badge: "3D নামের ব্যাজ। দোলাতে টেনে ধরুন।",
  screen: { kicker: "বড় স্ক্রিনে সবচেয়ে ভালো", title: "ল্যাপটপ বা পিসির জন্য তৈরি।", body: "3D দৃশ্য, হাতের ইশারা আর টার্মিনাল চওড়া স্ক্রিনে মাউস ও কিবোর্ডে সবচেয়ে ভালো লাগে। এখানেও সব চলে, তাই ঘুরে দেখুন।", ok: "ঠিক আছে, দেখি", copy: "পরের জন্য লিংক কপি করুন", copied: "লিংক কপি হয়েছে", close: "বন্ধ করুন" },
};

const fr: Ui = {
  nav: {
    work: "Travaux", play: "Jeux", about: "À propos", search: "Rechercher", contact: "Contact", home: "Accueil", info: "Infos",
    projects: "Projets", gallery: "Galerie", dashboard: "Tableau de bord", blog: "Blog", codingProfiles: "Profils de code", uses: "Mon setup",
    games: "Jeux", gestureLab: "Labo gestuel", ar: "Vue AR", photos: "Photos", manifest: "Manifest", gestures: "Gestes", terminal: "Terminal", guestbook: "Livre d'or", quotes: "Citations",
    allPages: "Toutes les pages", aboutMe: "Qui suis-je", privacy: "Confidentialité", terms: "Conditions", siteGraph: "Carte du site", everything: "Tout",
  },
  navDesc: {
    projects: "Ce que j'ai conçu et mis en ligne.", gallery: "De l'art génératif dessiné par du code.", dashboard: "Ce que je code ces temps-ci.",
    blog: "Notes sur la création pour le web.", developer: "LeetCode, GitHub et badges.", uses: "Mon portable, mon bureau et mon matériel.",
  },
  language: "Langue",
  searchLabel: "Rechercher (Ctrl K)",
  searchPlaceholder: "Rechercher des pages, articles et actions",
  footer: { kicker: "Travaillons ensemble", title1: "Une idée ?", title2: "Concrétisons-la.", start: "Lancer un projet", resume: "CV (PDF)", top: "Retour en haut", nav: "Pied de page" },
  dock: { main: "Principal", theme: "Changer de thème", cursor: "Curseur de dessin" },
  place: "Jamshedpur, Inde",
  explore: {
    label: "Explorer le site",
    items: [
      ["Toutes les pages dans une grille bento", "Parcourir"], ["Notes sur la création pour le web", "Lire"], ["De l'art génératif dessiné par du code", "Voir"],
      ["Pierre-feuille-ciseaux et un test de frappe", "Jouer"], ["Déplacez des formes 3D avec vos mains", "Essayer"], ["Explorez le site depuis un shell", "Taper"],
      ["Laissez un mot aux prochains visiteurs", "Signer"],
    ],
  },
  ribbon: "Concevoir · Construire · Livrer · Recommencer",
  profile: { title: "Développeur full stack", status: "Disponible pour des projets", contact: "Contact" },
  reveal: { hover: "Survolez ici. Un bon logiciel cache sa complexité.", a: "C'est ", b: "des milliers de petites décisions", c: ", prises avec soin." },
  map: { label: "Carte", based: "Basé à", timeA: "Il est ", timeB: " ici (IST, UTC+5:30). Je travaille à distance avec des clients du monde entier.", open: "Ouvrir dans Google Maps ↗" },
  bloom: { titleA: "Emportez le site ", titleB: "avec vous.", body: "Touchez la fleur. Ses pétales s'envolent et forment un vrai QR code vers ce site. Visez-le avec l'appareil photo de votre téléphone et il s'ouvre aussitôt.", download: "Télécharger le QR" },
  badge: "Badge nominatif en 3D. Faites-le glisser pour le balancer.",
  screen: { kicker: "Meilleur sur grand écran", title: "Pensé pour un ordinateur.", body: "Les scènes 3D, les gestes de la main et le terminal brillent sur un grand écran avec souris et clavier. Tout fonctionne ici aussi : faites le tour.", ok: "Compris, on y va", copy: "Copier le lien pour plus tard", copied: "Lien copié", close: "Fermer" },
};

const zh: Ui = {
  nav: {
    work: "作品", play: "娱乐", about: "关于", search: "搜索", contact: "联系", home: "首页", info: "信息",
    projects: "项目", gallery: "画廊", dashboard: "数据面板", blog: "博客", codingProfiles: "编程档案", uses: "我的装备",
    games: "游戏", gestureLab: "手势实验室", ar: "AR 视图", photos: "照片", manifest: "愿望清单", gestures: "手势", terminal: "终端", guestbook: "留言簿", quotes: "名言",
    allPages: "所有页面", aboutMe: "关于我", privacy: "隐私", terms: "条款", siteGraph: "站点图谱", everything: "全部",
  },
  navDesc: {
    projects: "我构建并上线的作品。", gallery: "由代码绘制的生成艺术。", dashboard: "我最近在写什么代码。",
    blog: "关于 Web 开发的笔记。", developer: "LeetCode、GitHub 和徽章。", uses: "我的笔记本、桌面和装备。",
  },
  language: "语言",
  searchLabel: "搜索（Ctrl K）",
  searchPlaceholder: "搜索页面、文章和操作",
  footer: { kicker: "一起合作吧", title1: "有想法吗？", title2: "让它成为现实。", start: "开始一个项目", resume: "简历（PDF）", top: "回到顶部", nav: "页脚" },
  dock: { main: "主导航", theme: "切换主题", cursor: "制图光标" },
  place: "印度，詹谢普尔",
  explore: {
    label: "探索本站",
    items: [
      ["所有页面汇于一张便当网格", "浏览"], ["关于 Web 开发的笔记", "阅读"], ["由代码绘制的生成艺术", "查看"],
      ["石头剪刀布和打字测试", "开玩"], ["用双手移动 3D 图形", "试试"], ["在命令行里浏览本站", "输入"],
      ["给未来的访客留言", "签名"],
    ],
  },
  ribbon: "设计 · 构建 · 上线 · 重复",
  profile: { title: "全栈开发者", status: "可接项目", contact: "联系" },
  reveal: { hover: "把光标移到这里。好的软件会隐藏它的复杂性。", a: "它是", b: "成千上万个小决定", c: "，每一个都经过斟酌。" },
  map: { label: "地图", based: "所在地", timeA: "这里现在是 ", timeB: "（IST，UTC+5:30）。我远程与世界各地的客户合作。", open: "在 Google 地图中打开 ↗" },
  bloom: { titleA: "把网站", titleB: "随身带走。", body: "轻触这朵花。花瓣会散开，然后拼成一个可用的本站二维码。用手机相机对准它，网站就会立即打开。", download: "下载二维码" },
  badge: "3D 姓名牌。拖动它让它摆动。",
  screen: { kicker: "大屏幕体验最佳", title: "为笔记本或电脑打造。", body: "3D 场景、手势控制和终端在宽屏、鼠标和键盘上效果最好。这里也一切可用，随便看看吧。", ok: "知道了，去看看", copy: "复制链接，稍后打开", copied: "链接已复制", close: "关闭" },
};

const de: Ui = {
  nav: {
    work: "Arbeit", play: "Spielen", about: "Über mich", search: "Suche", contact: "Kontakt", home: "Start", info: "Info",
    projects: "Projekte", gallery: "Galerie", dashboard: "Dashboard", blog: "Blog", codingProfiles: "Coding-Profile", uses: "Mein Setup",
    games: "Spiele", gestureLab: "Gesten-Labor", ar: "AR-Ansicht", photos: "Fotos", manifest: "Manifest", gestures: "Gesten", terminal: "Terminal", guestbook: "Gästebuch", quotes: "Zitate",
    allPages: "Alle Seiten", aboutMe: "Über mich", privacy: "Datenschutz", terms: "Nutzungsbedingungen", siteGraph: "Seitengraph", everything: "Alles",
  },
  navDesc: {
    projects: "Was ich gebaut und veröffentlicht habe.", gallery: "Generative Kunst, mit Code gezeichnet.", dashboard: "Woran ich zuletzt programmiert habe.",
    blog: "Notizen zum Bauen fürs Web.", developer: "LeetCode, GitHub und Abzeichen.", uses: "Mein Laptop, Schreibtisch und Zubehör.",
  },
  language: "Sprache",
  searchLabel: "Suche (Strg K)",
  searchPlaceholder: "Seiten, Beiträge und Aktionen suchen",
  footer: { kicker: "Lass uns zusammenarbeiten", title1: "Eine Idee?", title2: "Machen wir sie wahr.", start: "Projekt starten", resume: "Lebenslauf (PDF)", top: "Nach oben", nav: "Fußzeile" },
  dock: { main: "Hauptnavigation", theme: "Design wechseln", cursor: "Zeichen-Cursor" },
  place: "Jamshedpur, Indien",
  explore: {
    label: "Die Website erkunden",
    items: [
      ["Alle Seiten in einem Bento-Raster", "Stöbern"], ["Notizen zum Bauen fürs Web", "Lesen"], ["Generative Kunst, mit Code gezeichnet", "Ansehen"],
      ["Schere, Stein, Papier und ein Tipptest", "Spielen"], ["3D-Formen mit den Händen bewegen", "Ausprobieren"], ["Die Website aus einer Shell erkunden", "Tippen"],
      ["Hinterlass eine Notiz für künftige Besucher", "Eintragen"],
    ],
  },
  ribbon: "Entwerfen · Bauen · Ausliefern · Wiederholen",
  profile: { title: "Full-Stack-Entwickler", status: "Offen für Projekte", contact: "Kontakt" },
  reveal: { hover: "Hier drüberfahren. Gute Software verbirgt ihre Komplexität.", a: "Sie besteht aus ", b: "Tausenden kleiner Entscheidungen", c: ", sorgfältig getroffen." },
  map: { label: "Karte", based: "Ansässig in", timeA: "Hier ist es ", timeB: " Uhr (IST, UTC+5:30). Ich arbeite remote mit Kunden überall auf der Welt.", open: "In Google Maps öffnen ↗" },
  bloom: { titleA: "Nimm die Website ", titleB: "mit.", body: "Tippe auf die Blume. Ihre Blütenblätter verstreuen sich und ordnen sich zu einem funktionierenden QR-Code für diese Website. Halte die Handykamera darauf und sie öffnet sich sofort.", download: "QR-Code herunterladen" },
  badge: "3D-Namensschild. Zum Schwingen ziehen.",
  screen: { kicker: "Am besten auf großem Bildschirm", title: "Gemacht für Laptop oder PC.", body: "Die 3D-Szenen, Handgesten und das Terminal glänzen auf einem breiten Bildschirm mit Maus und Tastatur. Hier funktioniert auch alles, also schau dich um.", ok: "Verstanden, los", copy: "Link für später kopieren", copied: "Link kopiert", close: "Schließen" },
};

const ru: Ui = {
  nav: {
    work: "Работы", play: "Игры", about: "Обо мне", search: "Поиск", contact: "Контакты", home: "Главная", info: "Инфо",
    projects: "Проекты", gallery: "Галерея", dashboard: "Дашборд", blog: "Блог", codingProfiles: "Профили кодинга", uses: "Мой сетап",
    games: "Игры", gestureLab: "Лаборатория жестов", ar: "AR-просмотр", photos: "Фото", manifest: "Манифест", gestures: "Жесты", terminal: "Терминал", guestbook: "Гостевая книга", quotes: "Цитаты",
    allPages: "Все страницы", aboutMe: "Обо мне", privacy: "Конфиденциальность", terms: "Условия", siteGraph: "Граф сайта", everything: "Всё",
  },
  navDesc: {
    projects: "То, что я создал и запустил.", gallery: "Генеративное искусство, нарисованное кодом.", dashboard: "Что я кодил в последнее время.",
    blog: "Заметки о веб-разработке.", developer: "LeetCode, GitHub и значки.", uses: "Мой ноутбук, стол и оборудование.",
  },
  language: "Язык",
  searchLabel: "Поиск (Ctrl K)",
  searchPlaceholder: "Искать страницы, статьи и действия",
  footer: { kicker: "Давайте работать вместе", title1: "Есть идея?", title2: "Давайте воплотим её.", start: "Начать проект", resume: "Резюме (PDF)", top: "Наверх", nav: "Подвал сайта" },
  dock: { main: "Основное меню", theme: "Сменить тему", cursor: "Чертёжный курсор" },
  place: "Джамшедпур, Индия",
  explore: {
    label: "Исследовать сайт",
    items: [
      ["Все страницы в одной бенто-сетке", "Обзор"], ["Заметки о веб-разработке", "Читать"], ["Генеративное искусство, нарисованное кодом", "Смотреть"],
      ["Камень, ножницы, бумага и тест печати", "Играть"], ["Двигайте 3D-фигуры руками", "Попробовать"], ["Исследуйте сайт из командной строки", "Ввести"],
      ["Оставьте запись для будущих гостей", "Подписать"],
    ],
  },
  ribbon: "Дизайн · Разработка · Запуск · Снова",
  profile: { title: "Full stack разработчик", status: "Открыт для проектов", contact: "Связаться" },
  reveal: { hover: "Наведите сюда. Хорошее ПО скрывает свою сложность.", a: "Это ", b: "тысячи маленьких решений", c: ", принятых с заботой." },
  map: { label: "Карта", based: "Нахожусь в", timeA: "Здесь сейчас ", timeB: " (IST, UTC+5:30). Я работаю удалённо с клиентами из любой точки мира.", open: "Открыть в Google Картах ↗" },
  bloom: { titleA: "Возьмите сайт ", titleB: "с собой.", body: "Нажмите на цветок. Его лепестки разлетятся и сложатся в рабочий QR-код этого сайта. Наведите на него камеру телефона, и сайт сразу откроется.", download: "Скачать QR-код" },
  badge: "3D-бейдж с именем. Потяните, чтобы раскачать.",
  screen: { kicker: "Лучше всего на большом экране", title: "Создано для ноутбука или ПК.", body: "3D-сцены, управление жестами и терминал лучше всего раскрываются на широком экране с мышью и клавиатурой. Здесь тоже всё работает, так что осмотритесь.", ok: "Понятно, смотреть", copy: "Скопировать ссылку на потом", copied: "Ссылка скопирована", close: "Закрыть" },
};

const ja: Ui = {
  nav: {
    work: "作品", play: "遊ぶ", about: "紹介", search: "検索", contact: "お問い合わせ", home: "ホーム", info: "情報",
    projects: "プロジェクト", gallery: "ギャラリー", dashboard: "ダッシュボード", blog: "ブログ", codingProfiles: "コーディングプロフィール", uses: "愛用品",
    games: "ゲーム", gestureLab: "ジェスチャーラボ", ar: "AR ビュー", photos: "写真", manifest: "マニフェスト", gestures: "ジェスチャー", terminal: "ターミナル", guestbook: "ゲストブック", quotes: "名言",
    allPages: "すべてのページ", aboutMe: "自己紹介", privacy: "プライバシー", terms: "利用規約", siteGraph: "サイトグラフ", everything: "すべて",
  },
  navDesc: {
    projects: "作ってリリースしたもの。", gallery: "コードで描いたジェネラティブアート。", dashboard: "最近コーディングしていること。",
    blog: "Web 制作についてのメモ。", developer: "LeetCode、GitHub、バッジ。", uses: "ノート PC、デスク、愛用品。",
  },
  language: "言語",
  searchLabel: "検索（Ctrl K）",
  searchPlaceholder: "ページ、記事、操作を検索",
  footer: { kicker: "一緒に仕事しましょう", title1: "アイデアがありますか？", title2: "形にしましょう。", start: "プロジェクトを始める", resume: "履歴書（PDF）", top: "トップへ戻る", nav: "フッター" },
  dock: { main: "メイン", theme: "テーマ切り替え", cursor: "製図カーソル" },
  place: "インド、ジャムシェドプル",
  explore: {
    label: "サイトを探索",
    items: [
      ["全ページをひとつのベントーグリッドに", "見る"], ["Web 制作についてのメモ", "読む"], ["コードで描いたジェネラティブアート", "鑑賞"],
      ["じゃんけんとタイピングテスト", "遊ぶ"], ["手で 3D の図形を動かす", "試す"], ["シェルからサイトを探索", "入力"],
      ["未来の訪問者にメッセージを残す", "記帳"],
    ],
  },
  ribbon: "デザイン · 開発 · リリース · 繰り返す",
  profile: { title: "フルスタック開発者", status: "案件受付中", contact: "連絡する" },
  reveal: { hover: "ここにカーソルを。良いソフトウェアは複雑さを隠します。", a: "それは", b: "何千もの小さな決断", c: "を、丁寧に重ねたものです。" },
  map: { label: "地図", based: "拠点", timeA: "こちらは今 ", timeB: "（IST、UTC+5:30）。世界中のクライアントとリモートで仕事をしています。", open: "Google マップで開く ↗" },
  bloom: { titleA: "サイトを", titleB: "持ち歩こう。", body: "花をタップしてください。花びらが散って、このサイトの QR コードになります。スマホのカメラを向ければすぐに開きます。", download: "QR をダウンロード" },
  badge: "3D の名札。ドラッグして揺らせます。",
  screen: { kicker: "大きな画面がおすすめ", title: "ノートPC・デスクトップ向けに作りました。", body: "3D シーン、ハンドジェスチャー、ターミナルは、マウスとキーボードのある広い画面で真価を発揮します。ここでもすべて動くので、ぜひ見て回ってください。", ok: "OK、見てみる", copy: "あとで開くためにリンクをコピー", copied: "リンクをコピーしました", close: "閉じる" },
};

export const ui: Record<Lang, Ui> = { en, hi, bn, fr, zh, de, ru, ja };
