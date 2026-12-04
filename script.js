"use strict";

const Sound = {
    ctx: null,
    enabled: localStorage.getItem("quiz-sound") !== "disabled",
    init() {
        if (!this.ctx && typeof AudioContext !== "undefined") {
            this.ctx = new(window.AudioContext || window.webkitAudioContext)();
        }
    },
    toggle() {
        this.enabled = !this.enabled;
        localStorage.setItem("quiz-sound", this.enabled ? "enabled" : "disabled");
        return this.enabled;
    },
    play(type) {
        if (!this.enabled) return;
        this.init();
        if (!this.ctx) return;
        if (this.ctx.state === "suspended") this.ctx.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        const now = this.ctx.currentTime;
        if (type === "correct") {
            osc.type = "sine";
            osc.frequency.setValueAtTime(523.25, now);
            osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.12);
            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
            osc.start(now);
            osc.stop(now + 0.25);
        } else if (type === "wrong") {
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(180, now);
            osc.frequency.exponentialRampToValueAtTime(110, now + 0.2);
            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
            osc.start(now);
            osc.stop(now + 0.25);
        } else if (type === "click") {
            osc.type = "triangle";
            osc.frequency.setValueAtTime(440, now);
            gain.gain.setValueAtTime(0.06, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
            osc.start(now);
            osc.stop(now + 0.05);
        } else if (type === "win") {
            osc.type = "sine";
            osc.frequency.setValueAtTime(523.25, now);
            osc.frequency.setValueAtTime(659.25, now + 0.12);
            osc.frequency.setValueAtTime(783.99, now + 0.24);
            osc.frequency.setValueAtTime(1046.50, now + 0.36);
            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
            osc.start(now);
            osc.stop(now + 0.6);
        }
    }
};

const UI = {
    ku: {
        title: "☀️ یاریی ڕۆژی ئاڵای کوردستان",
        eyebrow: "١٧ی کانوونی یەکەم • بیرەوەری • یەکگرتوویی",
        subtitle: "بە فێربوون و یاریکردن، جوانی و مانای ئاڵای ڕەنگینی کوردستان بزانە.",
        category: "📚 بابەتەکەت هەڵبژێرە",
        difficulty: "🎚 ئاست هەڵبژێرە",
        start: "دەست بە یاری بکە ☀️",
        language: "🇬🇧 English",
        light: "☀️ ڕووناک",
        dark: "🌙 تاریک",
        about: "ℹ️ دەربارەی ئاڵا",
        selected: "هەڵبژاردن: {category} — {difficulty}",
        question: "پرسیار {current} لە {total}",
        correct: "ئافرین! 🎉 {info}",
        wrong: "وەڵامی ڕاست: {info}",
        time: "کات تەواو بوو! ⏰ {info}",
        result: "ئەنجامەکەت",
        score: "⭐ {score} لە {total}",
        best: "🏅 باشترین سکۆرت لەم بەشە: {score}",
        again: "دووبارە یاری بکە 🔄",
        home: "بگەڕێوە بۆ سەرەتا",
        share: "هاوبەشی بکە",
        copied: "ئەنجامەکە کۆپی کرا ✓",
        excellent: "ناوازە! تۆ قەهرەمانی ئەم کەتەگۆرییەیت. 🌟",
        good: "زۆر باش! فێربوون بەردەوامە. 💪",
        retry: "هەموو وەڵامێک هەنگاوێکە بۆ فێربوون — جارێکی تر هەوڵ بدە. ✨",
        footer: "بۆ ڕۆژی ئاڵای کوردستان — یەکگرتوویی، ئاشتی و هیوا ☀️",
        factTitle: "💡 زانیارییەکی خێرا",
        starterNote: "٤ وەڵام • ٢٠ چرکە بۆ هەر پرسیار • دەتوانیت ژمارەی ١–٤ بەکاربهێنیت",
        streak: "زنجیرە",
        shortcut: "بۆ هەڵبژاردن، ژمارەی ١ تا ٤ لە کیبۆرد دابگرە.",
        pause: "یارییەکە کاتی وەستاند تا کاتێک بگەڕێیتەوە بۆ لاپەڕەکە.",
        learned: "ئەو زانیارییانەی فێربوون",
        games: "یاری",
        accuracy: "ڕێژەی ڕاستی",
        perfect: "تەواو",
        dialogTitle: "ئاڵای ڕەنگینی کوردستان",
        dialogLead: "ئەم یارییە بە بۆنەی ڕۆژی ئاڵای کوردستان دروست کراوە؛ بۆ ئەوەی یاری و زانیاری پێکەوە بن.",
        dialogStart: "ئامادەم بۆ یاری",
        soundOn: "🔊 دەنگ: چالاک",
        soundOff: "🔇 دەنگ: بێدەنگ",
        facts: [
            "ڕۆژی ئاڵای کوردستان هەموو ساڵێک لە ١٧ی کانوونی یەکەم یاد دەکرێتەوە.",
            "ئاڵاکە سێ نوارەی یەکسانی سوور، سپی و سەوزی هەیە.",
            "لە ناوەڕاستی ئاڵاکەدا خۆرێکی زێڕین بە ٢١ تیشک هەیە.",
            "٢١ تیشکەکە بە نەورۆز، ساڵی نوێی کوردی، پەیوەست کراوە.",
            "ڕەنگی سووری ئاڵا ئاماژەیە بۆ خوێنی شەهیدان و ئازایەتی.",
            "ڕەنگی سەوز نیشانەی سروشت و دیمەنە فێنکەکانی کوردستانە.",
            "ڕەنگی سپی ئاماژەیە بۆ ئاشتی و پێکەوەژیان."
        ]
    },
    en: {
        title: "☀️ Kurdistan Flag Day Quiz",
        eyebrow: "17 December • Memory • Unity",
        subtitle: "Play, learn, and explore the beauty and meaning of Kurdistan's colourful flag.",
        category: "📚 Choose a topic",
        difficulty: "🎚 Choose a level",
        start: "Start playing ☀️",
        language: "🇮🇶 کوردی",
        light: "☀️ Light",
        dark: "🌙 Dark",
        about: "ℹ️ About the flag",
        selected: "Selected: {category} — {difficulty}",
        question: "Question {current} of {total}",
        correct: "Correct! 🎉 {info}",
        wrong: "The right answer: {info}",
        time: "Time is up! ⏰ {info}",
        result: "Your result",
        score: "⭐ {score} out of {total}",
        best: "🏅 Your best in this set: {score}",
        again: "Play again 🔄",
        home: "Back to home",
        share: "Share result",
        copied: "Result copied ✓",
        excellent: "Excellent! You are the champion of this category. 🌟",
        good: "Very good! Keep learning. 💪",
        retry: "Every answer is a step toward learning — have another go. ✨",
        footer: "For Kurdistan Flag Day — unity, peace, and hope ☀️",
        factTitle: "💡 Quick fact",
        starterNote: "4 answers • 20 seconds per question • press 1–4 to answer",
        streak: "streak",
        shortcut: "Use number keys 1–4 to choose an answer.",
        pause: "The quiz timer is paused until you return to this page.",
        learned: "What you learned",
        games: "games",
        accuracy: "accuracy",
        perfect: "perfect",
        dialogTitle: "Kurdistan's colourful flag",
        dialogLead: "This learning game was created for Kurdistan Flag Day, bringing play and knowledge together.",
        dialogStart: "I am ready to play",
        soundOn: "🔊 Sound: On",
        soundOff: "🔇 Sound: Off",
        facts: [
            "Kurdistan Flag Day is observed every year on 17 December.",
            "The flag has three equal red, white, and green bands.",
            "Its centre carries a golden sun with 21 rays.",
            "The 21 rays are associated with Newroz, the Kurdish New Year.",
            "Red symbolizes the martyrs' sacrifice and bravery.",
            "Green represents the lush nature and mountains of Kurdistan.",
            "White signifies peace and peaceful coexistence."
        ]
    }
};

const CATEGORIES = {
    flag: { icon: "☀️", ku: "ڕۆژی ئاڵای کوردستان", en: "Kurdistan Flag Day", hintKu: "مێژوو، ڕەنگ و مانای ئاڵا", hintEn: "The flag's history, colours, and meaning" },
    uos: { icon: "🎓", ku: "زانکۆی سلێمانی", en: "University of Sulaimani", hintKu: "زانکۆ، بەشەکان و پەروەردەی بنەڕەتی", hintEn: "University, colleges, and Basic Education" },
    programming: { icon: "💻", ku: "کۆد و وێب", en: "Programming", hintKu: "HTML, CSS, JS, PHP", hintEn: "Web and software technology" },
    math: { icon: "📐", ku: "بیرکاری", en: "Math", hintKu: "ژمارە و لۆجیک", hintEn: "Numbers and logic" },
    general: { icon: "🌍", ku: "زانیاری گشتی", en: "General Knowledge", hintKu: "زانست، جوگرافیا و جیهان", hintEn: "Science, geography, and world" },
    random: { icon: "🎲", ku: "تێکەڵاو (ڕاندۆم)", en: "Random Mix", hintKu: "پرسیاری هەمەرەنگ لە هەموو بەشەکان", hintEn: "A surprise mix from all topics" }
};
const DIFFICULTIES = { easy: { icon: "🟢", ku: "ئاسان", en: "Easy" }, medium: { icon: "🟡", ku: "مامناوەند", en: "Medium" }, hard: { icon: "🔴", ku: "سەخت", en: "Hard" } };

// SVG Image Helpers for Image Questions
const SVG_ASSETS = {
    flagSun: `<svg width="220" height="130" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="130" rx="12" fill="#071b25"/><g transform="translate(110,65)"><circle r="42" fill="#ffca28"/><g fill="#ffca28">${Array.from({length:21}).map((_,i)=>` < rect x = "-3.5"
    y = "-56"
    width = "7"
    height = "18"
    rx = "3.5"
    transform = "rotate(${i*(360/21)})" / > `).join('')}</g></g></svg>`,
    flagRatio: `<svg width="220" height="130" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="43.3" fill="#ed2024"/><rect y="43.3" width="220" height="43.3" fill="#ffffff"/><rect y="86.6" width="220" height="43.3" fill="#278e43"/><text x="110" y="70" font-family="sans-serif" font-weight="bold" font-size="20" fill="#333" text-anchor="middle">2 : 3</text></svg>`,
    uosCap: `<svg width="220" height="130" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="130" rx="12" fill="#132a36"/><path d="M110 30 L180 60 L110 90 L40 60 Z" fill="#ffca28"/><path d="M65 73.5 V95 C65 102 155 102 155 95 V73.5" stroke="#ffca28" stroke-width="4" fill="none"/><rect x="174" y="60" width="6" height="35" fill="#ed2024"/></svg>`,
    rectMath: `<svg width="220" height="130" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="130" rx="12" fill="#0b222c"/><rect x="40" y="30" width="140" height="70" fill="none" stroke="#ffca28" stroke-width="4" stroke-dasharray="6,4"/><text x="110" y="22" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">سانی = ٦ سم</text><text x="25" y="70" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">بەرزی = ٤ سم</text></svg>`,
    triangleMath: `<svg width="220" height="130" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="130" rx="12" fill="#0b222c"/><polygon points="40,100 180,100 180,30" fill="none" stroke="#ffca28" stroke-width="4"/><text x="110" y="118" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">بنکە = ٨ سم</text><text x="195" y="70" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">بەرزی = ٦ سم</text></svg>`,
    codeHtml: `<svg width="220" height="130" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="130" rx="12" fill="#1e1e1e"/><text x="20" y="72" fill="#e5c07b" font-family="monospace" font-size="22" font-weight="bold">&lt;br&gt;</text></svg>`,
    codeImg: `<svg width="220" height="130" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="130" rx="12" fill="#1e1e1e"/><text x="20" y="72" fill="#61afef" font-family="monospace" font-size="20" font-weight="bold">&lt;img src="..."&gt;</text></svg>`,
    planetMars: `<svg width="220" height="130" viewBox="0 0 220 130" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="130" rx="12" fill="#050e14"/><circle cx="110" cy="65" r="45" fill="#d14e32"/><circle cx="95" cy="50" r="12" fill="#b83b22" opacity="0.6"/><circle cx="130" cy="80" r="8" fill="#b83b22" opacity="0.6"/></svg>`
};

const question = (ku, en, kuAnswers, enAnswers, correct, kuInfo, enInfo, svg = null) => ({
    q: { ku, en },
    a: { ku: kuAnswers, en: enAnswers },
    c: correct,
    info: { ku: kuInfo, en: enInfo },
    svg
});

const QUESTIONS = {
    flag: {
        easy: [
            question("ئەم نیشانە بەنرخەی وێنەکە لە ناوەڕاستی ئاڵای کوردستان چەند تیشکی هەیە؟", "How many rays are shown in this golden sun emblem?", ["١٥", "١٧", "٢١", "٢٥"], ["15", "17", "21", "25"], 2, "خۆری زێڕینی ناو ئاڵای کوردستان ٢١ تیشکی یەکسانی هەیە.", "The sun has 21 equal golden rays.", SVG_ASSETS.flagSun),
            question("ڕۆژی ئاڵای کوردستان لە کام ڕۆژ یاد دەکرێتەوە؟", "On which date is Kurdistan Flag Day observed?", ["١٧ی کانوونی یەکەم", "٢١ی ئادار", "١ی نیسان", "٢٨ی کانوونی دووەم"], ["17 December", "21 March", "1 April", "28 January"], 0, "ڕۆژی ئاڵا هەموو ساڵە لە ١٧ی کانوونی یەکەم یاد دەکرێتەوە.", "Flag Day is observed every year on 17 December."),
            question("چەند نوار لە ئاڵای کوردستاندا هەیە؟", "How many horizontal bands are on the Kurdistan flag?", ["٢", "٣", "٤", "٥"], ["2", "3", "4", "5"], 1, "ئاڵاکە سێ نواری یەکسانی سوور، سپی و سەوزی هەیە.", "The flag has three equal red, white, and green bands."),
            question("کام ڕەنگ لە ناوەڕاستی ئاڵاکەیە؟", "Which colour is in the middle band of the flag?", ["سوور", "سەوز", "سپی", "شین"], ["Red", "Green", "White", "Blue"], 2, "نواری ناوەڕاست سپییە.", "The middle band is white."),
            question("لە ناوەڕاستی ئاڵای کوردستاندا چی هەیە؟", "What is at the centre of the Kurdistan flag?", ["ئەستێرەی شین", "خۆرێکی زێڕین", "مانگێکی سپی", "دارێکی سەوز"], ["A blue star", "A golden sun", "A white moon", "A green tree"], 1, "خۆرێکی زێڕین لە ناوەڕاستی ئاڵاکەدایە.", "A golden sun is at the flag's centre."),
            question("ڕەنگی سووری ئاڵای کوردستان هێمای چییە؟", "What does the red color of the Kurdistan flag symbolize?", ["خوێنی شەهیدان و ئازایەتی", "دەریا و ئاسمان", "سامانی کانزایی", "خوێندنگەکان"], ["Sacrifice of martyrs and bravery", "Seas and sky", "Mineral wealth", "Schools"], 0, "ڕەنگی سوور هێمای قوربانیدان و ئازایەتییە.", "Red symbolizes martyrdom and courage."),
            question("ڕەنگی سەوزی ئاڵای کوردستان نیشانەی چییە؟", "What does the green color on the flag represent?", ["سروشت و ئاوەدانی کوردستان", "ئاسفڵتی شەقامەکان", "زستان", "پیشەسازی"], ["Kurdistan's rich nature and life", "Road asphalt", "Winter", "Industry"], 0, "ڕەنگی سەوز نیشانەی سروشتی جوان و دیمەنەکانی کوردستانە.", "Green represents Kurdistan's nature and vitality.")
        ],
        medium: [
            question("پێوەری ڕەسمیی بەرز و درێژی ئاڵای کوردستان (وەک لە وێنەکەدا دیارە) چەندە؟", "What is the official aspect ratio of the Kurdistan flag shown below?", ["٢ : ٣", "١ : ٢", "٣ : ٤", "١ : ١"], ["2 : 3", "1 : 2", "3 : 4", "1 : 1"], 0, "ڕێژەی ڕەسمی درێژی و بەرزی ئاڵای کوردستان ٢ : ٣ یە.", "The official flag aspect ratio is 2:3.", SVG_ASSETS.flagRatio),
            question("ڕێکخستنی دروستی ڕەنگەکانی ئاڵاکە لە سەرەوە بۆ خوارەوە چۆنە؟", "What is the correct top-to-bottom order of the flag colours?", ["سوور، سپی، سەوز", "سەوز، سپی، سوور", "سپی، سوور، سەوز", "سوور، سەوز، سپی"], ["Red, white, green", "Green, white, red", "White, red, green", "Red, green, white"], 0, "لە سەرەوە بۆ خوارەوە: سوور، سپی، سەوز.", "From top to bottom: red, white, green."),
            question("٢١ تیشکی خۆرەکە زۆرتر بە کام بۆنە پەیوەست کراون؟", "The sun's 21 rays are most closely associated with which celebration?", ["نەورۆز", "کریسمس", "ڕەمەزان", "جەژنەی دەریا"], ["Newroz", "Christmas", "Ramadan", "Sea Festival"], 0, "٢١ تیشکەکە بە نەورۆز و ٢١ی ئادار پەیوەست کراوە.", "The 21 rays are associated with Newroz and 21 March."),
            question("ڕۆژی ئاڵا لە ساڵی کامدا بە بڕیاری فەرمی پەرلەمان دیاری کرا؟", "In which year was 17 December formally designated as Flag Day by Parliament?", ["١٩٩٢", "١٩٩٩", "٢٠٠٤", "٢٠٢٦"], ["1992", "1999", "2004", "2026"], 2, "بڕیاری ٤٨ لە ساڵی ٢٠٠٤ ڕۆژی ١٧ی کانوونی یەکەمی کردە ڕۆژی ئاڵا.", "Decision 48 in 2004 designated 17 December as Flag Day."),
            question("ناوی بەناوبانگی کوردی بۆ ئاڵای کوردستان چییە؟", "What is a well-known Kurdish name for the Kurdistan flag?", ["ئاڵای ڕەنگین", "ئاڵای شین", "ئاڵای باران", "ئاڵای دەریا"], ["Alaya Rengîn (Colourful Flag)", "Blue Flag", "Rain Flag", "Sea Flag"], 0, "«ئاڵای ڕەنگین» ناوێکی بەناوبانگە بۆ ئەم ئاڵایە.", "Alaya Rengîn means the colourful flag."),
            question("ڕەنگی سپی ئاڵای کوردستان بە واسیفەی چی دێت؟", "What does the white band in the flag express?", ["ئاشتی، ئازادی و یەکترقبوڵکردن", "تەم و مژ", "شەڕ", "بەفر"], ["Peace, freedom and coexistence", "Fog", "War", "Snow"], 0, "سپی هێمای ئاشتی و پێکەوەژیانە.", "White represents peace and coexistence.")
        ],
        hard: [
            question("لە کوێدا خۆرە زێڕینەکە دانراوە؟", "Where is the golden sun positioned on the flag?", ["لە گوشەی سەرەوە", "لە ناوەڕاست ڕێک لە نێوان سێ ڕەنگەکە", "لە تەنیشت چەپ", "لە ژێرەوە"], ["In the upper corner", "In the exact center across bands", "On the left side", "At the bottom"], 1, "خۆرەکە لە ناوەڕاستی سێ نوارەکەدایە.", "The sun is centred across the three bands."),
            question("نەورۆز زۆربەی کات لە کام ڕێکەوتە یاد دەکرێتەوە؟", "On which date is Newroz commonly celebrated?", ["٢١ی ئادار", "١٧ی کانوونی یەکەم", "١ی تەممووز", "١ی کانوونی دووەم"], ["21 March", "17 December", "1 July", "1 January"], 0, "نەورۆز بە ٢١ی ئادار پەیوەستە.", "Newroz is associated with 21 March."),
            question("لە ساڵی ١٩٩٢ کام دەزگا ئاڵای ئێستای هەرێمی کوردستانی وەک ئاڵای فەرمی دیاری کرد؟", "Which body declared the current flag the official flag of the Kurdistan Region in 1992?", ["ئەنجومەنی نیشتمانی کوردستان", "یەکێتیی ئەورووپا", "نەتەوە یەکگرتووەکان", "زانکۆی سلێمانی"], ["Kurdistan National Council", "European Union", "United Nations", "University of Sulaimani"], 0, "لە ١٩٩٢ ئەنجومەنی نیشتمانی کوردستان ئاڵای ئێستای وەک نیشان و ئاڵای فەرمی دیاری کرد.", "In 1992, the Kurdistan National Council declared the current design the official flag and symbol."),
            question("کام لەمانە وەسفێکی ڕاستە بۆ نوارەکانی ئاڵاکە؟", "Which statement correctly describes the flag's bands?", ["سێ نوارەکە بە پانی یەکسانن", "نواری سپی دوو هێندەی ئەوانی دیکەیە", "تەنها دوو نوار هەیە", "نوارەکان ستوونین"], ["The three bands have equal height", "The white band is twice as wide", "There are only two bands", "The bands are vertical"], 0, "هەر سێ نوارەکە پانیی یەکسانیان هەیە.", "All three bands have equal width."),
            question("سروودی نیشتمانی کوردستان کە لەگەڵ ئاڵاکەدا بەرز دەکرێتەوە ناوی چییە؟", "What is the national anthem of Kurdistan associated with the flag?", ["ئەی ڕەقیب", "نەورۆز", "نیشتمان", "کوردستان"], ["Ey Reqîb", "Newroz", "Nishtiman", "Kurdistan"], 0, "«ئەی ڕەقیب» سروودی فەرمیی نیشتمانیی کوردستانە.", "Ey Reqîb is Kurdistan's official anthem.")
        ]
    },
    uos: {
        easy: [
            question("ئەم ڕەمزە زانستییە ئاماژەیە بۆ دامەزراوەیەکی کام شاری کوردستان؟", "Which institution in Kurdistan does this academic icon represent?", ["زانکۆی سلێمانی", "زانکۆی پاریس", "مۆزەخانەی بەغدا", "فڕووکەخانە"], ["University of Sulaimani", "University of Paris", "Baghdad Museum", "Airport"], 0, "ئەمە ڕەمزی خوێندنی باڵا و زانکۆی سلێمانییە.", "This represents higher education and UoS.", SVG_ASSETS.uosCap),
            question("سەرۆکی ئێستای زانکۆی سلێمانی کێیە؟", "Who is the current President of the University of Sulaimani?", ["پڕۆف. د. کوسەر محەمەد عەلی", "د. گووگڵ", "مامۆستا ChatGPT", "کاپتن زانکۆ"], ["Prof. Dr. Kosar Mohammed Ali", "Dr. Google", "Professor ChatGPT", "Captain University"], 0, "پڕۆف. د. کوسەر محەمەد عەلی لە حوزەیرانی ٢٠٢٢ ـەوە سەرۆکی زانکۆیە.", "Prof. Dr. Kosar Mohammed Ali has been President since June 2022."),
            question("زانکۆی سلێمانی لە کام شارە؟", "In which city is the University of Sulaimani?", ["سلێمانی", "لەسەر مانگ", "کەرکووک", "بەغدا"], ["Sulaimani", "On the Moon", "Kirkuk", "Baghdad"], 0, "زانکۆ لە شاری سلێمانییە.", "The University is in Sulaimani."),
            question("زانکۆی سلێمانی لە کام ساڵ دامەزرا؟", "In which year was the University of Sulaimani founded?", ["١٩٦٨", "١٨٦٨", "٢٠٦٨", "ساڵی داهاتوو"], ["1968", "1868", "2068", "Next year"], 0, "دامەزراندنی زانکۆ دەگەڕێتەوە بۆ ١٩٦٨.", "The University was founded in 1968."),
            question("کۆلێژی پەروەردەی بنەڕەتی لە کوێیە؟", "Where is the College of Basic Education located?", ["کامپۆسی نوێ", "ژێر دەریا", "تەنها لە ئۆنلاین", "فرۆکەخانە"], ["New Campus", "Under the sea", "Only online", "Airport"], 0, "کۆلێژی پەروەردەی بنەڕەتی لە کامپۆسی نوێیە.", "The College of Basic Education is at the New Campus.")
        ],
        medium: [
            question("کۆلێژی پەروەردەی بنەڕەتی لە زانکۆی سلێمانی چەند بەشی هەیە؟", "How many departments does the College of Basic Education have?", ["٨", "٣", "١٢", "٥"], ["8", "3", "12", "5"], 0, "بەپێی ڕێبەری فەرمی زانکۆ، ٨ بەشی هەیە.", "The official University guide lists 8 departments."),
            question("کامەیان بەشێکی کۆلێژی پەروەردەی بنەڕەتییە؟", "Which is a department in the College of Basic Education?", ["پەروەردەی تایبەت", "پەروەردەی هەورەکان", "زانستی خەون", "گەشتی کات"], ["Special Education", "Cloud Education", "Dream Science", "Time Travel"], 0, "پەروەردەی تایبەت یەکێکە لە ٨ بەشەکە.", "Special Education is one of its eight departments."),
            question("کام بەش تایبەتە بە تەکنەلۆجیا و بەرنامەسازی؟", "Which department focuses on technology and programming?", ["زانستی کۆمپیوتەر", "زمانی کوردی", "باخچەی منداڵان", "زانستی خواردن"], ["Computer Science", "Kurdish Language", "Kindergarten", "Food Science"], 0, "بەشی زانستی کۆمپیوتەر بۆ تەکنەلۆجیا و بەرنامەسازییە.", "Computer Science focuses on technology and programming."),
            question("لە کۆلێژەکەدا کام بەش خوێندکار بە ڕاستەوخۆ وەردەگرێت؟", "Which department admits students directly?", ["هونەر", "هەموو بەشەکان", "زانستی کۆمپیوتەر", "هیچ بەشێک"], ["Art", "All departments", "Computer Science", "No department"], 0, "بەشی هونەر بە ڕاستەوخۆ خوێندکار وەردەگرێت.", "The Department of Art admits students directly.")
        ],
        hard: [
            question("پڕۆف. د. کوسەر محەمەد عەلی لە کام مانگی ساڵی ٢٠٢٢ بووە سەرۆکی زانکۆ؟", "In which month of 2022 did Prof. Dr. Kosar Mohammed Ali become President?", ["حوزەیران", "کانوونی دووەم", "نیسان", "تشرینی دووەم"], ["June", "January", "April", "November"], 0, "دەفتەری سەرۆکایەتی دەڵێت: لە حوزەیرانی ٢٠٢٢ ـەوە.", "The President's Office lists June 2022."),
            question("لە ساڵانی ٢٠٠٣–٢٠٠٤، کۆلێژی پەروەردەی بنەڕەتی بە کام ناو دەستی پێکرد؟", "What was the College of Basic Education called in 2003–2004?", ["کۆلێژی مامۆستایان", "کۆلێژی ئەستێرەناسی", "کۆلێژی ڕۆبۆت", "کۆلێژی خەو"], ["College of Teachers", "College of Astronomy", "College of Robots", "College of Sleep"], 0, "لە ٢٠٠٣–٢٠٠٤ بە ناوی کۆلێژی مامۆستایان دامەزرا.", "It was established as the College of Teachers in 2003–2004."),
            question("بەپێی ڕێبەری زانکۆ، زانکۆ بە گشتی چەند کۆلێژ و چەند بەش/لقی هەیە؟", "According to the University guide, how many colleges and departments/branches does UoS have?", ["٢٢ کۆلێژ و ١٠٢ بەش/لق", "٨ کۆلێژ و ٨ بەش", "١٠٠ کۆلێژ و ٢ بەش", "١٥ کۆلێژ و ٤٠ بەش"], ["22 colleges and 102 departments/branches", "8 colleges and 8 departments", "100 colleges and 2 departments", "15 colleges and 40 departments"], 0, "ڕێبەری ساڵی ٢٠٢٦ ژمارەی ٢٢ کۆلێژ و ١٠٢ بەش/لق دەخاتەڕوو.", "The 2026 guide lists 22 colleges and 102 departments/branches.")
        ]
    },
    programming: {
        easy: [
            question("تاگی HTMLی وێنەکە `<br>` بۆ چی بەکاردێت؟", "What is this HTML tag `<br>` used for?", ["شکاندن و ناردنی دێڕی نوێ", "دروستکردنی وێنە", "گۆڕینی ڕەنگی فۆنت", "داخستنی فۆرم"], ["Line break", "Making an image", "Font color change", "Form close"], 0, "تاگی `<br>` دێڕی کارپێکردن دەباتە خوارەوە (Line break).", "`<br>` inserts a single line break.", SVG_ASSETS.codeHtml),
            question("تاگی وێنەکە `<img src=\"...\">` لە HTML بۆ چی بەکاردێت؟", "What is the tag `<img src=\"...\">` used for in HTML?", ["پیشاندانی وێنە", "دروستکردنی دەنگ", "کۆدی بیرکاری", "بەستەری ئینتەرنێت"], ["Displaying images", "Playing sound", "Math code", "Internet link"], 0, "تاگی `<img>` بۆ نیشاندانی وێنەیە لەسەر وێبسایت.", "`<img>` is used to display images on a web page.", SVG_ASSETS.codeImg),
            question("HTML بە زۆری بۆ چی بەکاردێت؟", "What is HTML mainly used for?", ["پێکهاتەی وێب", "چێشتلێنان", "دروستکردنی ویندۆز", "شۆردنەوەی مۆبایل"], ["Structuring web pages", "Cooking", "Making Windows", "Washing a phone"], 0, "HTML پێکهاتەی ناوەڕۆکی وێبە.", "HTML structures web content."),
            question("CSS بە زۆری بۆ چی بەکاردێت؟", "What is CSS mainly used for?", ["دیزاین و ڕووکار", "تەنها بنکەدراوە", "فێرکردنی پشیلە", "نەخشەی شار"], ["Styling and layout", "Only databases", "Training cats", "City maps"], 0, "CSS ڕووکار و ڕێکخستنی وێب دەگۆڕێت.", "CSS controls a web page's presentation."),
            question("Python چییە؟", "What is Python?", ["زمانی بەرنامەسازی", "جۆرێک چاپکەر", "نەخشەیەکی وێب", "تەنها ناوی ئاژەڵ"], ["A programming language", "A type of printer", "A web map", "Only an animal name"], 0, "Python زمانێکی بەرنامەسازییە.", "Python is a programming language.")
        ],
        medium: [
            question("PHP بە زۆری لە کام بەشی وێب بەکاردێت؟", "PHP is mainly used on which side of the web?", ["پاشەوەی سێرڤەر (Server-side)", "تەنها کیبۆرد", "شاشەی مۆبایل", "کێبڵی ئینتەرنێت"], ["Server-side", "Only keyboards", "Phone screens", "Internet cables"], 0, "PHP زۆرجار لەسەر سێرڤەر کاردەکات.", "PHP commonly runs on the server."),
            question("CSS Flexbox چی چارەسەر دەکات؟", "What does CSS Flexbox help with?", ["ڕێکخستنی پێکهاتە و ڕووکار", "دروستکردنی وێرۆس", "کوژاندنەوەی Wi-Fi", "گۆڕینی زمان"], ["Layout alignment and distribution", "Making viruses", "Turning off Wi-Fi", "Changing language"], 0, "Flexbox ئامرازێکە بۆ ڕێکخستنی پێکهاتەکان.", "Flexbox is a layout tool."),
            question("API بە سادەیی چییە؟", "In simple terms, what is an API?", ["ڕێگای گفتوگۆ و پەیوەندی بەرنامەکان", "تەنها جۆرێک یاری", "کۆدی نهێنی Wi-Fi", "ناوی کۆمپیوتەر"], ["A way for programs to communicate", "Only a game type", "A secret Wi-Fi code", "A computer name"], 0, "API ڕێگە دەدات سیستەمەکان زانیاری بگۆڕنەوە.", "An API lets systems exchange information."),
            question("GitHub بۆ چی بەکاردێت؟", "What is GitHub known for?", ["میوانداریکردنی کۆد و هاوکاری", "دروستکردنی قاوە", "تاقیکردنەوەی خوێندنگە", "وێنەگرتن"], ["Hosting code and collaboration", "Making coffee", "Taking exams", "Taking photos"], 0, "GitHub یارمەتیدەدات تیمەکان لەسەر کۆد هاوبەش کار بکەن.", "GitHub helps teams collaborate on code."),
            question("SQL بە کاردێت بۆ پەیوەندیکردن لەگەڵ چی؟", "What is SQL used to communicate with?", ["بنکەدراوەکان (Databases)", "مانیتۆر", "ماوس", "چاپی پەیپەر"], ["Databases", "Monitors", "Mice", "Paper printing"], 0, "SQL زمانی مامەڵەکردنە لەگەڵ بنکەدراوەکان.", "SQL is used to manage and query databases.")
        ],
        hard: [
            question("Node.js چییە؟", "What is Node.js?", ["ڕانتایمی JavaScript لە دەرەوەی وێبگەڕ", "زمانێکی نوێی جیاواز", "سیستەمی کارپێکردن", "جۆری فایلی وێنە"], ["A JavaScript runtime environment", "A new language", "An operating system", "An image file type"], 0, "Node.js ڕێگە بە JavaScript دەدات لەسەر سێرڤەر کار بکات.", "Node.js runs JavaScript on the server side."),
            question("React چییە؟", "What is React?", ["کتێبخانەیەکی UI بۆ JavaScript", "سیستەمی کارپێکردن", "داتابەیس", "مۆدێلێکی مۆبایل"], ["A UI library for JavaScript", "An operating system", "A database", "A phone model"], 0, "React بۆ دروستکردنی ڕووکارەکانی بەکارهێنەر بەکاردێت.", "React is used to build user interfaces."),
            question("Git بۆ چی بەکاردێت؟", "What is Git used for?", ["کۆنترۆڵی وەشان (Version Control)", "دیزاینی وێنە", "خۆشکردنی مایکرۆفۆن", "ناردنی ئیمەیڵ"], ["Version control", "Image design", "Microphone tuning", "Emailing"], 0, "Git مێژووی گۆڕانکارییەکانی کۆد دەپارێزێت.", "Git tracks the history of code changes."),
            question("HTTP Error 404 بە زۆری چی واتایە؟", "What does HTTP 404 usually mean?", ["لاپەڕە یان فۆڵدەر نەدۆزرایەوە", "سێرڤەر زۆر خێراکار دەکات", "وشەی نهێنی دروستە", "سیستەم سووتاوە"], ["Resource/Page Not Found", "Server is super fast", "Password is correct", "System burned"], 0, "٤٠٤ واتای ئەوەیە سەرچاوەی داواکراو نەدۆزرایەوە.", "404 means the requested resource was not found.")
        ]
    },
    math: {
        easy: [
            question("ڕووبەری (Area) ئەم لاکێشەیەی وێنەکە چەندە؟", "What is the area of this rectangle?", ["٢٤ سم²", "٢٠ سم²", "١٠ سم²", "١٢ سم²"], ["24 cm²", "20 cm²", "10 cm²", "12 cm²"], 0, "ڕووبەری لاکێشە = پانی × بەرزی (٦ × ٤ = ٢٤).", "Area = width × height (6 × 4 = 24).", SVG_ASSETS.rectMath),
            question("ڕووبەری (Area) ئەم سێگۆشەیەی وێنەکە چەندە؟", "What is the area of this triangle?", ["٢٤ سم²", "٤٨ سم²", "١٤ سم²", "٢٠ سم²"], ["24 cm²", "48 cm²", "14 cm²", "20 cm²"], 0, "ڕووبەری سێگۆشە = ½ × بنکە × بەرزی (½ × ٨ × ٦ = ٢٤).", "Area = ½ × base × height (½ × 8 × 6 = 24).", SVG_ASSETS.triangleMath),
            question("٢ + ٢ چەندە؟", "What is 2 + 2?", ["٣", "٤", "٥", "٦"], ["3", "4", "5", "6"], 1, "٢ + ٢ = ٤.", "2 + 2 = 4."),
            question("٥ + ٣ چەندە؟", "What is 5 + 3?", ["٧", "١٠", "٩", "٨"], ["7", "10", "9", "8"], 3, "٥ + ٣ = ٨.", "5 + 3 = 8."),
            question("کام ژمارە تاکە؟", "Which number is odd?", ["٨", "١٢", "١٥", "٢٠"], ["8", "12", "15", "20"], 2, "١٥ بە ٢ دابەش نابێت.", "15 is not divisible by 2."),
            question("١٠ − ٦ چەندە؟", "What is 10 − 6?", ["٤", "٣", "٥", "٦"], ["4", "3", "5", "6"], 0, "١٠ − ٦ = ٤.", "10 − 6 = 4.")
        ],
        medium: [
            question("١٢ × ٣ چەندە؟", "What is 12 × 3?", ["٣٦", "٣٠", "٤٠", "٤٢"], ["36", "30", "40", "42"], 0, "١٢ × ٣ = ٣٦.", "12 × 3 = 36."),
            question("٢٥٪ی ٢٠٠ چەندە؟", "What is 25% of 200?", ["٢٥", "٤٠", "٥٠", "٧٥"], ["25", "40", "50", "75"], 2, "یەک چارەکی ٢٠٠ دەکاتە ٥٠.", "One quarter of 200 is 50."),
            question("کۆی گووشەکانی سێگۆشە چەند پلەیە؟", "How many degrees are in a triangle?", ["٩٠", "١٨٠", "٢٧٠", "٣٦٠"], ["90", "180", "270", "360"], 1, "کۆی گووشەکانی سێگۆشە ١٨٠ پلەیە.", "A triangle's angles total 180°."),
            question("١٥ ÷ ٣ چەندە؟", "What is 15 ÷ 3?", ["٤", "٥", "٦", "٣"], ["4", "5", "6", "3"], 1, "١٥ ÷ ٣ = ٥.", "15 ÷ 3 = 5."),
            question("٧ × ٨ چەندە؟", "What is 7 × 8?", ["٤٩", "٥٤", "٥٦", "٦٣"], ["49", "54", "56", "63"], 2, "٧ × ٨ = ٥٦.", "7 × 8 = 56.")
        ],
        hard: [
            question("١٦ × ١٦ چەندە؟", "What is 16 × 16?", ["٢١٦", "٢٥٦", "١٩٦", "٢٢٦"], ["216", "256", "196", "226"], 1, "١٦ × ١٦ = ٢٥٦.", "16 × 16 = 256."),
            question("ڕەگی دووجای ١٦٩ چەندە؟", "What is the square root of 169?", ["١١", "١٢", "١٤", "١٣"], ["11", "12", "14", "13"], 3, "١٣ × ١٣ = ١٦٩.", "13 × 13 = 169."),
            question("ئەگەر x + ٧ = ١٩، x چەندە؟", "If x + 7 = 19, what is x?", ["١٠", "١٢", "١٤", "٢٦"], ["10", "12", "14", "26"], 1, "١٩ − ٧ = ١٢.", "19 − 7 = 12."),
            question("٢٥ × ٢٥ چەندە؟", "What is 25 × 25?", ["٦٢٥", "٥٧٥", "٦٠٠", "٦٥٠"], ["625", "575", "600", "650"], 0, "٢٥ × ٢٥ = ٦٢٥.", "25 × 25 = 625."),
            question("٢ لۆگاریزمی ٨ (Log base 2 of 8) چەندە؟", "What is log2(8)?", ["٢", "٣", "٤", "٨"], ["2", "3", "4", "8"], 1, "٢ لە هێزی ٣ دەکاتە ٨.", "2 to the power of 3 equals 8.")
        ]
    },
    general: {
        easy: [
            question("ئەم هەسارەیەی وێنەکە بە سیارەی سوور ناسراوە، ناوی چییە؟", "Which planet shown below is known as the Red Planet?", ["مەریخ (Mars)", "زۆهەل (Saturn)", "مشتەری (Jupiter)", "زەوی (Earth)"], ["Mars", "Saturn", "Jupiter", "Earth"], 0, "مەریخ بەهۆی ڕەنگەکەی بە سیارەی سوور ناسراوە.", "Mars is known as the Red Planet.", SVG_ASSETS.planetMars),
            question("خۆر چییە؟", "What is the Sun?", ["ئەستێرە", "هەسارە", "مانگ", "زەوی"], ["A star", "A planet", "The moon", "Earth"], 0, "خۆر ئەستێرەی سیستەمی خۆرەکییە.", "The Sun is the star in our solar system."),
            question("فۆرمۆڵی کیمیایی ئاو چییە؟", "What is the formula for water?", ["CO₂", "H₂O", "O₂", "NaCl"], ["CO₂", "H₂O", "O₂", "NaCl"], 1, "ئاو H₂O ـە.", "Water is H₂O."),
            question("زەوی چییە؟", "What is Earth?", ["ئەستێرە", "خۆر", "مانگ", "هەسارە"], ["A star", "The Sun", "The moon", "A planet"], 3, "زەوی هەسارەیەکە.", "Earth is a planet."),
            question("پایتەختی عێراق چییە؟", "What is the capital of Iraq?", ["هەولێر", "بەغدا", "بەسرە", "موسڵ"], ["Erbil", "Baghdad", "Basra", "Mosul"], 1, "بەغدا پایتەختی عێراقە.", "Baghdad is Iraq's capital.")
        ],
        medium: [
            question("پایتەختی فەڕەنسا چییە؟", "What is the capital of France?", ["لیۆن", "مارسی", "پاریس", "نیس"], ["Lyon", "Marseille", "Paris", "Nice"], 2, "پاریس پایتەختی فەڕەنساست.", "Paris is the capital of France."),
            question("یەک ساڵی پرش‌دار بە چەند ڕۆژە؟", "How many days are in a leap year?", ["٣٦٥", "٣٦٦", "٣٦٤", "٣٦٠"], ["365", "366", "364", "360"], 1, "ساڵی پرش‌دار ٣٦٦ ڕۆژی هەیە.", "A leap year has 366 days."),
            question("کامەیان بەرزترین شاخی جیهانە؟", "Which is the world's highest mountain?", ["K2", "ئێڤەرست", "ئارارات", "هەڵگورد"], ["K2", "Everest", "Ararat", "Halgurd"], 1, "شاخی ئێڤەرست بەرزترینە لەسەر ئاستی دەریا.", "Mount Everest is the highest above sea level."),
            question("زمانی فەرمی و زۆربەی خەڵکی برازیل چییە؟", "What official language do most people in Brazil speak?", ["ئیسپانی", "پورتوگالی", "فەڕەنسی", "ئینگلیزی"], ["Spanish", "Portuguese", "French", "English"], 1, "زمانی فەرمی برازیل پورتوگالییە.", "Portuguese is Brazil's official language."),
            question("داهێنەری تیۆری یاساکانی ڕاکێشانی زەوی (Gravity) کێ بوو؟", "Who formulated the law of universal gravitation?", ["ئیسحاق نیوتن", "ئەلبێرت ئەنشتایین", "گالیلۆ", "تۆماس ئیدیسۆن"], ["Isaac Newton", "Albert Einstein", "Galileo", "Thomas Edison"], 0, "ئیسحاق نیوتن یاساکانی ڕاکێشانی دۆزییەوە.", "Isaac Newton discovered the law of gravity.")
        ],
        hard: [
            question("گەورەترین ئۆقیانوسی جیهان کامەیە؟", "Which is the largest ocean?", ["هیندی", "ئارام (پاسفیک)", "ئەتلەسی", "ئەرکتیکی"], ["Indian", "Pacific", "Atlantic", "Arctic"], 1, "ئۆقیانوسی ئارام گەورەترینە.", "The Pacific Ocean is the largest."),
            question("DNA بە زۆری چی هەڵدەگرێت؟", "What does DNA primarily carry?", ["زانیارییە ژنێتییەکان", "خواردن", "ئاو", "کارەبا"], ["Genetic information", "Food", "Water", "Electricity"], 0, "DNA ڕێنمایی ژنێتییەکانی زیندووەران هەڵدەگرێت.", "DNA carries genetic instructions."),
            question("کام توخم ژمارەی ئەتۆمی ٦ ـیە؟", "Which element has atomic number 6?", ["ئۆکسجین", "کاربۆن", "ئازۆت", "ئاسن"], ["Oxygen", "Carbon", "Nitrogen", "Iron"], 1, "کاربۆن ژمارەی ئەتۆمی ٦ ـیە.", "Carbon has atomic number 6."),
            question("پایتەختی کەنەدا چییە؟", "What is the capital of Canada?", ["تۆرۆنتۆ", "ڤانکۆڤەر", "ئۆتاوا", "مۆنتریال"], ["Toronto", "Vancouver", "Ottawa", "Montreal"], 2, "ئۆتاوا پایتەختی فەرمیی کەنەدایە.", "Ottawa is the official capital of Canada.")
        ]
    }
};

const $ = id => document.getElementById(id);
const ROUND_SECONDS = 20;
const state = {
    lang: localStorage.getItem("quiz-language") || "ku",
    category: localStorage.getItem("quiz-category") || "flag",
    difficulty: localStorage.getItem("quiz-difficulty") || "easy",
    questions: [],
    index: 0,
    score: 0,
    streak: 0,
    timer: null,
    advanceTimer: null,
    remaining: ROUND_SECONDS,
    locked: false,
    visibilityPaused: false,
    learned: []
};
const text = entry => entry[state.lang];
const fmt = (template, values) => Object.entries(values).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, value), template);
const num = value => state.lang === "ku" ? String(value).replace(/[0-9]/g, digit => "٠١٢٣٤٥٦٧٨٩" [digit]) : String(value);
const shuffle = list => { const copy = [...list]; for (let i = copy.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy; };
const activeGame = () => !$("game").classList.contains("hidden");
const saveSetup = () => { localStorage.setItem("quiz-language", state.lang);
    localStorage.setItem("quiz-category", state.category);
    localStorage.setItem("quiz-difficulty", state.difficulty); };
const readStats = () => { try { return JSON.parse(localStorage.getItem("flag-quiz-stats")) || { games: 0, correct: 0, questions: 0, perfect: 0 }; } catch { return { games: 0, correct: 0, questions: 0, perfect: 0 }; } };
const writeStats = stats => localStorage.setItem("flag-quiz-stats", JSON.stringify(stats));

function makeChoice(key, item, type) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `choice ${key === state[type] ? "active" : ""}${key === "flag" ? " flag-choice" : ""}`;
    button.setAttribute("aria-pressed", String(key === state[type]));
    const label = document.createElement("strong");
    label.textContent = `${item.icon} ${text(item)}`;
    button.append(label);
    if (type === "category") {
        const hint = document.createElement("small");
        hint.textContent = state.lang === "ku" ? item.hintKu : item.hintEn;
        button.append(hint);
    }
    button.addEventListener("click", () => { Sound.play("click");
        state[type] = key;
        saveSetup();
        renderMenu(); });
    return button;
}

function renderMenu() {
    const ui = UI[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ku" ? "rtl" : "ltr";
    document.title = ui.title;
    $("eyebrow").textContent = ui.eyebrow;
    $("title").textContent = ui.title;
    $("subtitle").textContent = ui.subtitle;
    $("categoryLabel").textContent = ui.category;
    $("difficultyLabel").textContent = ui.difficulty;
    $("startButton").textContent = ui.start;
    $("starterNote").textContent = ui.starterNote;
    $("languageButton").textContent = ui.language;
    $("themeButton").textContent = document.body.classList.contains("light") ? ui.dark : ui.light;
    $("soundButton").textContent = Sound.enabled ? ui.soundOn : ui.soundOff;
    $("infoButton").textContent = ui.about;
    $("footer").textContent = ui.footer;
    $("shortcutHint").textContent = ui.shortcut;
    $("pauseText").textContent = ui.pause;
    $("categoryChoices").replaceChildren(...Object.entries(CATEGORIES).map(([key, item]) => makeChoice(key, item, "category")));
    $("difficultyChoices").replaceChildren(...Object.entries(DIFFICULTIES).map(([key, item]) => makeChoice(key, item, "difficulty")));
    $("selectionNote").textContent = fmt(ui.selected, { category: text(CATEGORIES[state.category]), difficulty: text(DIFFICULTIES[state.difficulty]) });
    $("flagFactTitle").textContent = ui.factTitle;
    const dailyFact = ui.facts[new Date().getDate() % ui.facts.length];
    $("flagFact").textContent = dailyFact;
    const stats = readStats();
    const accuracy = stats.questions ? Math.round(stats.correct / stats.questions * 100) : 0;
    $("playerStats").replaceChildren(...[
        `🎮 ${num(stats.games)} ${ui.games}`, `🎯 ${num(accuracy)}٪ ${ui.accuracy}`, `☀️ ${num(stats.perfect)} ${ui.perfect}`
    ].map(label => { const chip = document.createElement("span");
        chip.className = "stat-chip";
        chip.textContent = label; return chip; }));
    renderDialog();
}

function renderDialog() {
    const ui = UI[state.lang];
    $("aboutTitle").textContent = ui.dialogTitle;
    $("aboutLead").textContent = ui.dialogLead;
    $("dialogStart").textContent = ui.dialogStart;
    $("closeDialog").setAttribute("aria-label", state.lang === "ku" ? "داخستن" : "Close");
    $("aboutFacts").replaceChildren(...ui.facts.map(fact => { const item = document.createElement("li");
        item.textContent = fact; return item; }));
}

function clearRoundTimers() { clearInterval(state.timer);
    clearTimeout(state.advanceTimer);
    state.timer = null;
    state.advanceTimer = null; }

function getQuestionPool() {
    if (state.category === "random") {
        let pool = [];
        Object.keys(QUESTIONS).forEach(cat => {
            if (QUESTIONS[cat][state.difficulty]) {
                pool = pool.concat(QUESTIONS[cat][state.difficulty]);
            }
        });
        return pool;
    }
    return QUESTIONS[state.category][state.difficulty] || [];
}

function startQuiz() {
    Sound.play("click");
    clearRoundTimers();
    const pool = getQuestionPool();
    state.questions = shuffle(pool).slice(0, 8);
    state.index = 0;
    state.score = 0;
    state.streak = 0;
    state.learned = [];
    state.locked = false;
    state.visibilityPaused = false;
    $("pauseBanner").classList.add("hidden");
    $("menu").classList.add("hidden");
    $("result").classList.add("hidden");
    $("game").classList.remove("hidden");
    showQuestion();
}

function showQuestion() {
    if (state.index >= state.questions.length) return finishQuiz();
    state.locked = false;
    state.visibilityPaused = false;
    $("pauseBanner").classList.add("hidden");
    const item = state.questions[state.index];
    const answers = shuffle(item.a[state.lang].map((answer, original) => ({ answer, original })));

    // Render Image / SVG if present
    const mediaContainer = $("questionMedia");
    if (item.svg) {
        mediaContainer.innerHTML = item.svg;
        mediaContainer.classList.remove("hidden");
    } else {
        mediaContainer.innerHTML = "";
        mediaContainer.classList.add("hidden");
    }

    $("questionCounter").textContent = fmt(UI[state.lang].question, { current: num(state.index + 1), total: num(state.questions.length) });
    $("score").textContent = num(state.score);
    $("streak").textContent = num(state.streak);
    $("question").textContent = item.q[state.lang];
    $("feedback").replaceChildren();
    $("quizProgress").style.width = `${state.index / state.questions.length * 100}%`;
    $("answers").replaceChildren(...answers.map((itemAnswer, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "answer";
        button.dataset.answer = String(itemAnswer.original);
        const key = document.createElement("span");
        key.className = "answer-key";
        key.textContent = num(index + 1);
        const label = document.createElement("span");
        label.textContent = itemAnswer.answer;
        button.append(key, label);
        button.addEventListener("click", () => answer(itemAnswer.original, button));
        return button;
    }));
    startTimer(true);
}

function paintTimer() {
    const remaining = Math.max(state.remaining, 0);
    $("timer").textContent = num(remaining);
    $("timeProgress").style.width = `${remaining / ROUND_SECONDS * 100}%`;
    $("timerPill").classList.toggle("danger", remaining <= 5);
}

function startTimer(reset) {
    clearInterval(state.timer);
    if (reset) state.remaining = ROUND_SECONDS;
    paintTimer();
    state.deadline = Date.now() + state.remaining * 1000;
    state.timer = window.setInterval(() => {
        state.remaining = Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
        paintTimer();
        if (state.remaining <= 0) answer(null, null);
    }, 200);
}

function answer(answerIndex, selected) {
    if (state.locked || state.visibilityPaused) return;
    state.locked = true;
    clearInterval(state.timer);
    const item = state.questions[state.index];
    const right = answerIndex === item.c;
    document.querySelectorAll("#answers .answer").forEach(button => {
        button.disabled = true;
        if (Number(button.dataset.answer) === item.c) button.classList.add("correct");
    });
    if (selected && !right) selected.classList.add("wrong");
    if (right) { state.score += 1;
        state.streak += 1;
        Sound.play("correct"); } else { state.streak = 0;
        Sound.play("wrong"); }
    state.learned.push(item);
    if (navigator.vibrate) navigator.vibrate(right ? 55 : [45, 40, 45]);
    $("score").textContent = num(state.score);
    $("streak").textContent = num(state.streak);
    const kind = answerIndex === null ? "time" : right ? "correct" : "wrong";
    const lead = document.createElement("strong");
    lead.textContent = UI[state.lang][kind].replace(" {info}", "");
    const detail = document.createTextNode(item.info[state.lang]);
    $("feedback").replaceChildren(lead, detail);
    state.advanceTimer = window.setTimeout(() => { state.index += 1;
        showQuestion(); }, 1800);
}

function renderLearnedFacts() {
    const ui = UI[state.lang];
    const heading = document.createElement("h3");
    heading.textContent = ui.learned;
    const grid = document.createElement("div");
    grid.className = "fact-grid";
    state.learned.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "fact-item";
        const question = document.createElement("strong");
        question.textContent = `${num(index + 1)}. ${item.q[state.lang]}`;
        const fact = document.createElement("span");
        fact.textContent = item.info[state.lang];
        card.append(question, fact);
        grid.append(card);
    });
    $("learned").replaceChildren(heading, grid);
}

function celebrate() {
    Sound.play("win");
    const colours = ["#ed2024", "#ffca28", "#278e43", "#fffdf5"];
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < 46; index += 1) {
        const piece = document.createElement("i");
        piece.style.left = `${Math.random() * 100}%`;
        piece.style.background = colours[index % colours.length];
        piece.style.setProperty("--x", `${(Math.random() - .5) * 210}px`);
        piece.style.animationDelay = `${Math.random() * .3}s`;
        fragment.append(piece);
    }
    $("confetti").replaceChildren(fragment);
    window.setTimeout(() => $("confetti").replaceChildren(), 2300);
}

function finishQuiz() {
    clearRoundTimers();
    $("game").classList.add("hidden");
    $("result").classList.remove("hidden");
    const total = state.questions.length;
    const key = `quiz-best-${state.category}-${state.difficulty}`;
    const previousBest = Number(localStorage.getItem(key) || 0);
    const best = Math.max(state.score, previousBest);
    localStorage.setItem(key, String(best));
    const stats = readStats();
    stats.games += 1;
    stats.correct += state.score;
    stats.questions += total;
    if (state.score === total) stats.perfect += 1;
    writeStats(stats);
    const ui = UI[state.lang];
    const ratio = state.score / total;
    $("resultMark").textContent = ratio === 1 ? "☀️" : ratio >= .8 ? "🏆" : ratio >= .5 ? "🌿" : "✨";
    $("resultTitle").textContent = ui.result;
    $("finalScore").textContent = fmt(ui.score, { score: num(state.score), total: num(total) });
    $("bestScore").textContent = fmt(ui.best, { score: num(best) });
    $("resultMessage").textContent = ratio >= .8 ? ui.excellent : ratio >= .5 ? ui.good : ui.retry;
    $("againButton").textContent = ui.again;
    $("shareButton").textContent = ui.share;
    $("homeButton").textContent = ui.home;
    renderLearnedFacts();
    if (ratio >= .8) celebrate();
}

function goHome() { Sound.play("click");
    clearRoundTimers();
    state.visibilityPaused = false;
    $("game").classList.add("hidden");
    $("result").classList.add("hidden");
    $("menu").classList.remove("hidden");
    renderMenu(); }
async function shareResult() {
    Sound.play("click");
    const ui = UI[state.lang];
    const message = state.lang === "ku" ? `لە یاریی ڕۆژی ئاڵای کوردستان ${num(state.score)} لە ${num(state.questions.length)}م وەرگرت! ☀️` : `I scored ${state.score}/${state.questions.length} in the Kurdistan Flag Day Quiz! ☀️`;
    try {
        if (navigator.share) await navigator.share({ title: ui.title, text: message });
        else if (navigator.clipboard) await navigator.clipboard.writeText(message);
        else return;
        $("shareButton").textContent = ui.copied;
        window.setTimeout(() => { $("shareButton").textContent = ui.share; }, 2200);
    } catch (error) { if (error.name !== "AbortError") console.warn("Sharing failed:", error); }
}

$("startButton").addEventListener("click", startQuiz);
$("againButton").addEventListener("click", startQuiz);
$("homeButton").addEventListener("click", goHome);
$("shareButton").addEventListener("click", shareResult);
$("languageButton").addEventListener("click", () => { Sound.play("click"); if (activeGame()) return;
    state.lang = state.lang === "ku" ? "en" : "ku";
    saveSetup();
    renderMenu(); });
$("themeButton").addEventListener("click", () => { Sound.play("click");
    document.body.classList.toggle("light");
    localStorage.setItem("quiz-theme", document.body.classList.contains("light") ? "light" : "dark");
    renderMenu(); });
$("soundButton").addEventListener("click", () => { Sound.toggle();
    renderMenu(); });
$("infoButton").addEventListener("click", () => { Sound.play("click");
    $("aboutDialog").showModal(); });
$("closeDialog").addEventListener("click", () => $("aboutDialog").close());
$("dialogStart").addEventListener("click", () => { $("aboutDialog").close();
    startQuiz(); });
document.addEventListener("keydown", event => {
    if (!activeGame() || state.locked || state.visibilityPaused || event.altKey || event.ctrlKey || event.metaKey) return;
    const index = Number(event.key) - 1;
    const answers = [...document.querySelectorAll("#answers .answer")];
    if (index >= 0 && index < answers.length) { event.preventDefault();
        answers[index].click(); }
});
document.addEventListener("visibilitychange", () => {
    if (!activeGame() || state.locked) return;
    if (document.hidden) { state.visibilityPaused = true;
        clearInterval(state.timer);
        $("pauseBanner").classList.remove("hidden"); } else if (state.visibilityPaused) { state.visibilityPaused = false;
        $("pauseBanner").classList.add("hidden");
        startTimer(false); }
});
if (localStorage.getItem("quiz-theme") === "light") document.body.classList.add("light");
renderMenu();
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(error => console.warn("Service worker registration failed:", error)));