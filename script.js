"use strict";

/* University of Sulaimani facts were checked on 2026-11-29 against the official
   University, President Office and College of Basic Education sites. Sources in README. */
const UI = {
  ku: {
    title: "⚡ یاری پرسیار و وەڵام", eyebrow: "زانست • خۆشی • چالاکی", subtitle: "کەتەگۆری و ئاستەکەت هەڵبژێرە، پاشان خۆت تاقی بکەوە.",
    category: "📚 کەتەگۆری هەڵبژێرە", difficulty: "🎚 ئاست هەڵبژێرە", start: "دەستپێبکە 🚀", language: "🇬🇧 English", light: "☀️ ڕووناک", dark: "🌙 تاریک",
    selected: "هەڵبژاردن: {category} — {difficulty}", question: "پرسیار {current} لە {total}", correct: "ئافرین! 🎉 {info}", wrong: "نزیک بوو! {info}", time: "کات تەواو بوو! ⏰ {info}",
    result: "ئەنجامەکەت", score: "⭐ {score} لە {total}", best: "🏅 باشترین سکۆرت لەم بەشە: {score}", again: "دووبارە یاری بکە 🔄", home: "بگەڕێوە بۆ سەرەتا",
    excellent: "ناوازە! تۆ قەهرەمانی ئەم کەتەگۆرییەیت. 🌟", good: "زۆر باش! جارێکی تر بیکە بۆ ئاستێکی بەرزتر. 💪", retry: "سەرکەوتن بە ڕاهێنانە — جارێکی تر هەوڵ بدە. ✨", footer: "بۆ فێربوون، بیرکردنەوە و پێکەنینێکی بچووک ✨"
  },
  en: {
    title: "⚡ Quiz Game", eyebrow: "Learn • Play • Challenge", subtitle: "Choose a category and a level, then put your knowledge to the test.",
    category: "📚 Choose a category", difficulty: "🎚 Choose a difficulty", start: "Start the quiz 🚀", language: "🇮🇶 کوردی", light: "☀️ Light", dark: "🌙 Dark",
    selected: "Selected: {category} — {difficulty}", question: "Question {current} of {total}", correct: "Correct! 🎉 {info}", wrong: "Close! {info}", time: "Time is up! ⏰ {info}",
    result: "Your result", score: "⭐ {score} out of {total}", best: "🏅 Your best in this set: {score}", again: "Play again 🔄", home: "Back to home",
    excellent: "Excellent! You are the champion of this category. 🌟", good: "Very good! Try again at a tougher level. 💪", retry: "Practice makes progress — have another go. ✨", footer: "For learning, thinking, and a small smile ✨"
  }
};

const CATEGORIES = {
  math: { icon: "📐", ku: "بیرکاری", en: "Math", hintKu: "ژمارە و لۆجیک", hintEn: "Numbers and logic" },
  programming: { icon: "💻", ku: "کۆد", en: "Programming", hintKu: "وێب و تەکنەلۆژیا", hintEn: "Web and technology" },
  general: { icon: "🌍", ku: "گشتی", en: "General", hintKu: "زانینی گشتی", hintEn: "General knowledge" },
  uos: { icon: "🎓", ku: "زانکۆی سلێمانی", en: "University of Sulaimani", hintKu: "زانکۆ، بەشەکان و پەروەردەی بنەڕەتی", hintEn: "University, colleges, and Basic Education" }
};
const DIFFICULTIES = { easy: { icon: "🟢", ku: "ئاسان", en: "Easy" }, medium: { icon: "🟡", ku: "مامناوەند", en: "Medium" }, hard: { icon: "🔴", ku: "سەخت", en: "Hard" } };

const question = (ku, en, kuAnswers, enAnswers, correct, kuInfo, enInfo) => ({ q: { ku, en }, a: { ku: kuAnswers, en: enAnswers }, c: correct, info: { ku: kuInfo, en: enInfo } });

const QUESTIONS = {
  math: {
    easy: [
      question("٢ + ٢ چەندە؟", "What is 2 + 2?", ["٣", "٤", "٥", "٦"], ["3", "4", "5", "6"], 1, "٢ + ٢ = ٤.", "2 + 2 = 4."),
      question("٥ + ٣ چەندە؟", "What is 5 + 3?", ["٧", "١٠", "٩", "٨"], ["7", "10", "9", "8"], 3, "٥ + ٣ = ٨.", "5 + 3 = 8."),
      question("کام ژمارە تاکە؟", "Which number is odd?", ["٨", "١٢", "١٥", "٢٠"], ["8", "12", "15", "20"], 2, "١٥ بە ٢ دابەش نابێت.", "15 is not divisible by 2."),
      question("١٠ − ٦ چەندە؟", "What is 10 − 6?", ["٤", "٣", "٥", "٦"], ["4", "3", "5", "6"], 0, "١٠ − ٦ = ٤.", "10 − 6 = 4.")
    ],
    medium: [
      question("١٢ × ٣ چەندە؟", "What is 12 × 3?", ["٣٦", "٣٠", "٤٠", "٤٢"], ["36", "30", "40", "42"], 0, "١٢ × ٣ = ٣٦.", "12 × 3 = 36."),
      question("٢٥٪ی ٢٠٠ چەندە؟", "What is 25% of 200?", ["٢٥", "٤٠", "٥٠", "٧٥"], ["25", "40", "50", "75"], 2, "یەک چارەکی ٢٠٠ دەکاتە ٥٠.", "One quarter of 200 is 50."),
      question("کۆی گووشەکانی سێگۆشە چەند پلەیە؟", "How many degrees are in a triangle?", ["٩٠", "١٨٠", "٢٧٠", "٣٦٠"], ["90", "180", "270", "360"], 1, "کۆی گووشەکانی سێگۆشە ١٨٠ پلەیە.", "A triangle's angles total 180°."),
      question("١٥ ÷ ٣ چەندە؟", "What is 15 ÷ 3?", ["٤", "٥", "٦", "٣"], ["4", "5", "6", "3"], 1, "١٥ ÷ ٣ = ٥.", "15 ÷ 3 = 5.")
    ],
    hard: [
      question("١٦ × ١٦ چەندە؟", "What is 16 × 16?", ["٢١٦", "٢٥٦", "١٩٦", "٢٢٦"], ["216", "256", "196", "226"], 1, "١٦ × ١٦ = ٢٥٦.", "16 × 16 = 256."),
      question("ڕەگی دووجای ١٦٩ چەندە؟", "What is the square root of 169?", ["١١", "١٢", "١٤", "١٣"], ["11", "12", "14", "13"], 3, "١٣ × ١٣ = ١٦٩.", "13 × 13 = 169."),
      question("ئەگەر x + ٧ = ١٩، x چەندە؟", "If x + 7 = 19, what is x?", ["١٠", "١٢", "١٤", "٢٦"], ["10", "12", "14", "26"], 1, "١٩ − ٧ = ١٢.", "19 − 7 = 12."),
      question("٢٥ × ٢٥ چەندە؟", "What is 25 × 25?", ["٦٢٥", "٥٧٥", "٦٠٠", "٦٥٠"], ["625", "575", "600", "650"], 0, "٢٥ × ٢٥ = ٦٢٥.", "25 × 25 = 625.")
    ]
  },
  programming: {
    easy: [
      question("HTML بە زۆری بۆ چی بەکاردێت؟", "What is HTML mainly used for?", ["پێکهاتەی وێب", "چێشتلێنان", "دروستکردنی ویندۆز", "شۆردنەوەی مۆبایل"], ["Structuring web pages", "Cooking", "Making Windows", "Washing a phone"], 0, "HTML پێکهاتەی ناوەڕۆکی وێبە.", "HTML structures web content."),
      question("CSS بە زۆری بۆ چی بەکاردێت؟", "What is CSS mainly used for?", ["دیزاین و ڕووکار", "تەنها بنکەدراوە", "فێرکردنی پشیلە", "نەخشەی شار"], ["Styling and layout", "Only databases", "Training cats", "City maps"], 0, "CSS ڕووکار و ڕێکخستنی وێب دەگۆڕێت.", "CSS controls a web page's presentation."),
      question("کامەیان وێبگەڕێکە؟", "Which one is a web browser?", ["Chrome", "HTML", "CSS", "USB"], ["Chrome", "HTML", "CSS", "USB"], 0, "Chrome وێبگەڕێکە.", "Chrome is a browser."),
      question("Python چییە؟", "What is Python?", ["زمانی بەرنامەسازی", "جۆرێک چاپکەر", "نەخشەیەکی وێب", "تەنها ناوی ئاژەڵ"], ["A programming language", "A type of printer", "A web map", "Only an animal name"], 0, "Python زمانێکی بەرنامەسازییە.", "Python is a programming language.")
    ],
    medium: [
      question("PHP بە زۆری لە کام بەشی وێب بەکاردێت؟", "PHP is mainly used on which side of the web?", ["پاشەوەی سێرڤەر", "تەنها کیبۆرد", "شاشەی مۆبایل", "بەستەری ئینتەرنێت"], ["Server side", "Only keyboards", "Phone screens", "Internet cables"], 0, "PHP زۆرجار لەسەر سێرڤەر کاردەکات.", "PHP commonly runs on the server."),
      question("CSS Flexbox چی چارەسەر دەکات؟", "What does CSS Flexbox help with?", ["ڕێکخستنی پێکهاتە", "دروستکردنی وێرۆس", "کوژاندنەوەی Wi‑Fi", "گۆڕینی زمان بۆ پشیلە"], ["Layout", "Making viruses", "Turning off Wi‑Fi", "Turning language into cats"], 0, "Flexbox ئامرازێکە بۆ ڕێکخستنی پێکهاتەکان.", "Flexbox is a layout tool."),
      question("API بە سادەیی چییە؟", "In simple terms, what is an API?", ["ڕێگای گفتوگۆی بەرنامەکان", "تەنها جۆرێک یاری", "کۆدی نهێنی Wi‑Fi", "ناوی کۆمپیوتەر"], ["A way for programs to communicate", "Only a game type", "A secret Wi‑Fi code", "A computer name"], 0, "API ڕێگە دەدات سیستەمەکان زانیاری بگۆڕنەوە.", "An API lets systems exchange information."),
      question("GitHub بۆ چی ناسراوە؟", "What is GitHub known for?", ["میوانداریکردنی کۆد و هاوکاری", "دروستکردنی قاوە", "تاقیکردنەوە", "تەنها وێنەگرتن"], ["Hosting code and collaboration", "Making coffee", "Taking exams", "Only taking photos"], 0, "GitHub یارمەتیدەدات تیمەکان لەسەر کۆد هاوبەش کار بکەن.", "GitHub helps teams collaborate on code.")
    ],
    hard: [
      question("Node.js چییە؟", "What is Node.js?", ["ڕانتایمی JavaScript", "زمانێکی نوێ", "سیستەمی کارپێکردن", "جۆری فایلی وێنە"], ["A JavaScript runtime", "A new language", "An operating system", "An image file type"], 0, "Node.js ڕێگە بە JavaScript دەدات لە دەرەوەی وێبگەڕ کار بکات.", "Node.js runs JavaScript outside the browser."),
      question("React چییە؟", "What is React?", ["کتێبخانەی UI", "سیستەمی کارپێکردن", "داتابەیس", "جۆرێک چای"], ["A UI library", "An operating system", "A database", "A type of tea"], 0, "React بۆ دروستکردنی ڕووکارەکانی بەکارهێنەر بەکاردێت.", "React is used to build user interfaces."),
      question("Git بۆ چی بەکاردێت؟", "What is Git used for?", ["کۆنترۆڵی وەشان", "دیزاینی وێنە", "خۆشکردنی مایکرۆفۆن", "تەنها ناردنی ئیمەیڵ"], ["Version control", "Image design", "Improving microphones", "Only sending email"], 0, "Git مێژووی گۆڕانکارییەکانی کۆد دەپارێزێت.", "Git tracks the history of code changes."),
      question("HTTP 404 بە زۆری چی واتایە؟", "What does HTTP 404 usually mean?", ["لاپەڕە نەدۆزرایەوە", "سێرڤەر خۆشحاڵە", "وشەی نهێنی دروستە", "کۆد بێ‌کێشەیە"], ["Page not found", "Server is happy", "Password is correct", "Code has no bugs"], 0, "٤٠٤ واتای ئەوەیە سەرچاوەی داواکراو نەدۆزرایەوە.", "404 means the requested resource was not found.")
    ]
  },
  general: {
    easy: [
      question("خۆر چییە؟", "What is the Sun?", ["ئەستێرە", "هەسارە", "مانگ", "زەوی"], ["A star", "A planet", "The moon", "Earth"], 0, "خۆر ئەستێرەی سیستەمی خۆرەکییە.", "The Sun is the star in our solar system."),
      question("فۆرمۆڵی ئاو چییە؟", "What is the formula for water?", ["CO₂", "H₂O", "O₂", "NaCl"], ["CO₂", "H₂O", "O₂", "NaCl"], 1, "ئاو H₂O ـە.", "Water is H₂O."),
      question("زەوی چییە؟", "What is Earth?", ["ئەستێرە", "خۆر", "مانگ", "هەسارە"], ["A star", "The Sun", "The moon", "A planet"], 3, "زەوی هەسارەیەکە.", "Earth is a planet."),
      question("پایتەختی عێراق چییە؟", "What is the capital of Iraq?", ["هەولێر", "بەغدا", "بەسرە", "موسڵ"], ["Erbil", "Baghdad", "Basra", "Mosul"], 1, "بەغدا پایتەختی عێراقە.", "Baghdad is Iraq's capital.")
    ],
    medium: [
      question("پایتەختی فەڕەنسا چییە؟", "What is the capital of France?", ["لیۆن", "مارسی", "پاریس", "نیس"], ["Lyon", "Marseille", "Paris", "Nice"], 2, "پاریس پایتەختی فەڕەنساست.", "Paris is the capital of France."),
      question("یەک ساڵی پرش‌دار بە چەند ڕۆژە؟", "How many days are in a leap year?", ["٣٦٥", "٣٦٦", "٣٦٤", "٣٦٠"], ["365", "366", "364", "360"], 1, "ساڵی پرش‌دار ٣٦٦ ڕۆژی هەیە.", "A leap year has 366 days."),
      question("کامەیان بەرزترین شاخی جیهانە؟", "Which is the world's highest mountain?", ["K2", "ئێڤەرست", "ئارارات", "هەڵگورد"], ["K2", "Everest", "Ararat", "Halgurd"], 1, "شاخی ئێڤەرست بەرزترینە لەسەر ئاستی دەریا.", "Mount Everest is the highest above sea level."),
      question("زمانی زۆربەی خەڵکی برازیل چییە؟", "What language do most people in Brazil speak?", ["ئیسپانی", "پورتوگالی", "فەڕەنسی", "ئینگلیزی"], ["Spanish", "Portuguese", "French", "English"], 1, "زمانی فەرمی برازیل پورتوگالییە.", "Portuguese is Brazil's official language.")
    ],
    hard: [
      question("گەورەترین ئۆقیانوسی جیهان کامەیە؟", "Which is the largest ocean?", ["هیندی", "ئارام", "ئەتلەسی", "ئەرکتیکی"], ["Indian", "Pacific", "Atlantic", "Arctic"], 1, "ئۆقیانوسی ئارام گەورەترینە.", "The Pacific Ocean is the largest."),
      question("کام سیارە بە «سیارەی سور» ناسراوە؟", "Which planet is called the Red Planet?", ["زۆهەل", "مەریخ", "زوهرە", "مشتەری"], ["Saturn", "Mars", "Venus", "Jupiter"], 1, "مەریخ بەهۆی ڕەنگی سوراوییەوە ناوبانگە.", "Mars is known for its reddish appearance."),
      question("DNA بە زۆری چی هەڵدەگرێت؟", "What does DNA primarily carry?", ["زانیارییە ژنێتییەکان", "خواردن", "ئاو", "کارەبا"], ["Genetic information", "Food", "Water", "Electricity"], 0, "DNA ڕێنمایی ژنێتییەکانی زیندووەران هەڵدەگرێت.", "DNA carries genetic instructions."),
      question("کام توخم ژمارەی ئەتۆمی ٦ ـیە؟", "Which element has atomic number 6?", ["ئۆکسجین", "کاربۆن", "ئازۆت", "ئاسن"], ["Oxygen", "Carbon", "Nitrogen", "Iron"], 1, "کاربۆن ژمارەی ئەتۆمی ٦ ـیە.", "Carbon has atomic number 6.")
    ]
  },
  uos: {
    easy: [
      question("سەرۆکی ئێستای زانکۆی سلێمانی کێیە؟", "Who is the current President of the University of Sulaimani?", ["پڕۆف. د. کوسەر محەمەد عەلی", "د. گووگڵ", "مامۆستا ChatGPT", "کاپتن زانکۆ"], ["Prof. Dr. Kosar Mohammed Ali", "Dr. Google", "Professor ChatGPT", "Captain University"], 0, "پڕۆف. د. کوسەر محەمەد عەلی لە حوزەیرانی ٢٠٢٢ ـەوە سەرۆکی زانکۆیە.", "Prof. Dr. Kosar Mohammed Ali has been President since June 2022."),
      question("زانکۆی سلێمانی لە کام شارە؟", "In which city is the University of Sulaimani?", ["سلێمانی", "لەسەر مانگ", "کەرکووک", "بەغدا"], ["Sulaimani", "On the Moon", "Kirkuk", "Baghdad"], 0, "زانکۆ لە شاری سلێمانییە؛ هێشتا لەسەر مانگ کامپۆسی نییە!", "The University is in Sulaimani; it does not have a Moon campus yet!"),
      question("زانکۆی سلێمانی لە کام ساڵ دامەزرا؟", "In which year was the University of Sulaimani founded?", ["١٩٦٨", "١٨٦٨", "٢٠٦٨", "ساڵی داهاتوو"], ["1968", "1868", "2068", "Next year"], 0, "دامەزراندنی زانکۆ دەگەڕێتەوە بۆ ١٩٦٨.", "The University was founded in 1968."),
      question("کۆلێژی پەروەردەی بنەڕەتی لە کوێیە؟", "Where is the College of Basic Education located?", ["کامپۆسی نوێ", "ژێر دەریا", "تەنها لە ئۆنلاین", "فرۆکەخانە"], ["New Campus", "Under the sea", "Only online", "Airport"], 0, "کۆلێژی پەروەردەی بنەڕەتی لە کامپۆسی نوێیە.", "The College of Basic Education is at the New Campus."),
      question("ئامانجی سەرەکی کۆلێژی پەروەردەی بنەڕەتی چییە؟", "What is a main aim of the College of Basic Education?", ["ئامادەکردنی مامۆستای لێهاتوو", "فێرکردنی فڕین", "دروستکردنی ڕۆبۆتی خواردن", "ڕێکخستنی خەو"], ["Preparing capable teachers", "Teaching people to fly", "Building food robots", "Organising sleep"], 0, "کۆلێژەکە مامۆستای لێهاتوو بۆ پەروەردەی بنەڕەتی ئامادە دەکات.", "The College prepares capable teachers for basic education.")
    ],
    medium: [
      question("کۆلێژی پەروەردەی بنەڕەتی چەند بەشی هەیە؟", "How many departments does the College of Basic Education have?", ["٨", "٣", "١٢", "بەپێی کاتی خواردنی نانی بەیانی"], ["8", "3", "12", "It depends on breakfast time"], 0, "بەپێی ڕێبەری فەرمی زانکۆ، ٨ بەشی هەیە.", "The official University guide lists 8 departments."),
      question("کامەیان بەشێکی کۆلێژی پەروەردەی بنەڕەتییە؟", "Which is a department in the College of Basic Education?", ["پەروەردەی تایبەت", "پەروەردەی هەورەکان", "زانستی خەون", "گەشتی کات"], ["Special Education", "Cloud Education", "Dream Science", "Time Travel"], 0, "پەروەردەی تایبەت یەکێکە لە ٨ بەشەکە.", "Special Education is one of its eight departments."),
      question("کام بەش تایبەتە بە تەکنەلۆجیا و بەرنامەسازی؟", "Which department focuses on technology and programming?", ["زانستی کۆمپیوتەر", "زمانی کوردی", "باخچەی منداڵان", "زانستی خواردن"], ["Computer Science", "Kurdish Language", "Kindergarten", "Food Science"], 0, "بەشی زانستی کۆمپیوتەر بۆ تەکنەلۆجیا و بەرنامەسازییە.", "Computer Science focuses on technology and programming."),
      question("لە کۆلێژەکەدا کام بەش خوێندکار بە ڕاستەوخۆ وەردەگرێت؟", "Which department admits students directly?", ["هونەر", "هەموو بەشەکان", "زانستی کۆمپیوتەر", "هیچ بەشێک"], ["Art", "All departments", "Computer Science", "No department"], 0, "بەشی هونەر بە ڕاستەوخۆ خوێندکار وەردەگرێت.", "The Department of Art admits students directly."),
      question("توێژینەوەی پەروەردەی بنەڕەتی بە کام زمانان دەتوانێت بێت؟", "In which languages can Basic Education theses/dissertations be written?", ["کوردی، عەرەبی و ئینگلیزی", "تەنها زمانی ئیمۆجی", "تەنها لاتینی", "تەنها دەنگ"], ["Kurdish, Arabic, and English", "Emoji only", "Latin only", "Audio only"], 0, "ڕێبەری زانکۆ کوردی، عەرەبی و ئینگلیزی دیاری کردووە.", "The University guide lists Kurdish, Arabic, and English.")
    ],
    hard: [
      question("پڕۆف. د. کوسەر محەمەد عەلی لە کام مانگی ساڵی ٢٠٢٢ بووە سەرۆکی زانکۆ؟", "In which month of 2022 did Prof. Dr. Kosar Mohammed Ali become President?", ["حوزەیران", "کانوونی دووەم", "نیسان", "تشرینی دووەم"], ["June", "January", "April", "November"], 0, "دەفتەری سەرۆکایەتی دەڵێت: لە حوزەیرانی ٢٠٢٢ ـەوە.", "The President's Office lists June 2022."),
      question("لە ساڵانی ٢٠٠٣–٢٠٠٤، کۆلێژەکە بە کام ناو دەستی پێکرد؟", "What was the College of Basic Education called in 2003–2004?", ["کۆلێژی مامۆستایان", "کۆلێژی ئەستێرەناسی", "کۆلێژی ڕۆبۆت", "کۆلێژی خەو"], ["College of Teachers", "College of Astronomy", "College of Robots", "College of Sleep"], 0, "لە ٢٠٠٣–٢٠٠٤ بە ناوی کۆلێژی مامۆستایان دامەزرا.", "It was established as the College of Teachers in 2003–2004."),
      question("ناوی کۆلێژی مامۆستایان لە کام ساڵی خوێندندا گۆڕا بۆ پەروەردەی بنەڕەتی؟", "In which academic year was it renamed the College of Basic Education?", ["٢٠٠٥–٢٠٠٦", "١٩٦٨–١٩٦٩", "٢٠٢٥–٢٠٢٦", "لە کاتی ڕازیبوونی پشیلەکان"], ["2005–2006", "1968–1969", "2025–2026", "Whenever cats agree"], 0, "لە ٢٠٠٥–٢٠٠٦ ناوەکە گۆڕا بۆ کۆلێژی پەروەردەی بنەڕەتی.", "It was renamed in 2005–2006."),
      question("بەشی زمانی کوردی یەکەم وەرزی خوێندکاری خۆی لە کام ساڵی خوێندندا وەرگرت؟", "In which academic year did the Kurdish Language Department admit its first cohort?", ["٢٠١٢–٢٠١٣", "٢٠٠٠–٢٠٠١", "٢٠٢٠–٢٠٢١", "٢٠٦٠–٢٠٦١"], ["2012–2013", "2000–2001", "2020–2021", "2060–2061"], 0, "بەشی زمانی کوردی لە ٢٠١٢–٢٠١٣ یەکەم وەرزی وەرگرت.", "The Kurdish Language Department admitted its first cohort in 2012–2013."),
      question("بەپێی ڕێبەری زانکۆ، زانکۆ بە گشتی چەند کۆلێژ و چەند بەش/لقی هەیە؟", "According to the University guide, how many colleges and departments/branches does UoS have?", ["٢٢ کۆلێژ و ١٠٢ بەش/لق", "٨ کۆلێژ و ٨ بەش", "١٠٠ کۆلێژ و ٢ بەش", "ژمارەکە لە قاوەوە دەردەکەوێت"], ["22 colleges and 102 departments/branches", "8 colleges and 8 departments", "100 colleges and 2 departments", "The number appears in coffee"], 0, "ڕێبەری ساڵی ٢٠٢٦ ژمارەی ٢٢ کۆلێژ و ١٠٢ بەش/لق دەخاتەڕوو.", "The 2026 guide lists 22 colleges and 102 departments/branches.")
    ]
  }
};

const $ = id => document.getElementById(id);
const state = { lang: localStorage.getItem("quiz-language") || "ku", category: localStorage.getItem("quiz-category") || "uos", difficulty: localStorage.getItem("quiz-difficulty") || "easy", questions: [], index: 0, score: 0, timer: null, locked: false };
const text = entry => entry[state.lang];
const fmt = (template, values) => Object.entries(values).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, value), template);
const num = value => state.lang === "ku" ? String(value).replace(/[0-9]/g, d => "٠١٢٣٤٥٦٧٨٩"[d]) : String(value);
const shuffle = list => { const copy = [...list]; for (let i = copy.length - 1; i > 0; i -= 1) { const j = Math.floor(Math.random() * (i + 1)); [copy[i], copy[j]] = [copy[j], copy[i]]; } return copy; };
const saveSetup = () => { localStorage.setItem("quiz-language", state.lang); localStorage.setItem("quiz-category", state.category); localStorage.setItem("quiz-difficulty", state.difficulty); };

function renderMenu() {
  const ui = UI[state.lang];
  document.documentElement.lang = state.lang; document.documentElement.dir = state.lang === "ku" ? "rtl" : "ltr"; document.title = ui.title;
  $("eyebrow").textContent = ui.eyebrow; $("title").textContent = ui.title; $("subtitle").textContent = ui.subtitle; $("categoryLabel").textContent = ui.category; $("difficultyLabel").textContent = ui.difficulty; $("startButton").textContent = ui.start; $("languageButton").textContent = ui.language; $("themeButton").textContent = document.body.classList.contains("light") ? ui.dark : ui.light; $("footer").textContent = ui.footer;
  $("categoryChoices").replaceChildren(...Object.entries(CATEGORIES).map(([key, item]) => {
    const button = document.createElement("button"); button.type = "button"; button.className = `choice ${key === state.category ? "active" : ""}`; button.setAttribute("aria-pressed", String(key === state.category)); button.innerHTML = `<strong>${item.icon} ${text(item)}</strong><small>${state.lang === "ku" ? item.hintKu : item.hintEn}</small>`;
    button.addEventListener("click", () => { state.category = key; saveSetup(); renderMenu(); }); return button;
  }));
  $("difficultyChoices").replaceChildren(...Object.entries(DIFFICULTIES).map(([key, item]) => {
    const button = document.createElement("button"); button.type = "button"; button.className = `choice ${key === state.difficulty ? "active" : ""}`; button.setAttribute("aria-pressed", String(key === state.difficulty)); button.textContent = `${item.icon} ${text(item)}`;
    button.addEventListener("click", () => { state.difficulty = key; saveSetup(); renderMenu(); }); return button;
  }));
  $("selectionNote").textContent = fmt(ui.selected, { category: text(CATEGORIES[state.category]), difficulty: text(DIFFICULTIES[state.difficulty]) });
}

function startQuiz() { clearInterval(state.timer); state.questions = shuffle(QUESTIONS[state.category][state.difficulty]); state.index = 0; state.score = 0; $("menu").classList.add("hidden"); $("result").classList.add("hidden"); $("game").classList.remove("hidden"); showQuestion(); }
function showQuestion() {
  if (state.index >= state.questions.length) return finishQuiz();
  state.locked = false; const item = state.questions[state.index]; const answers = shuffle(item.a[state.lang].map((answer, original) => ({ answer, original })));
  $("questionCounter").textContent = fmt(UI[state.lang].question, { current: num(state.index + 1), total: num(state.questions.length) }); $("score").textContent = num(state.score); $("question").textContent = item.q[state.lang]; $("feedback").textContent = ""; $("quizProgress").style.width = `${state.index / state.questions.length * 100}%`;
  $("answers").replaceChildren(...answers.map(itemAnswer => { const button = document.createElement("button"); button.type = "button"; button.className = "answer"; button.textContent = itemAnswer.answer; button.addEventListener("click", () => answer(itemAnswer.original, button)); return button; })); startTimer();
}
function startTimer() {
  let remaining = 15; clearInterval(state.timer); $("timer").textContent = num(remaining); $("timeProgress").style.width = "100%"; $("timerPill").classList.remove("danger");
  state.timer = setInterval(() => { remaining -= 1; $("timer").textContent = num(Math.max(remaining, 0)); $("timeProgress").style.width = `${Math.max(remaining, 0) / 15 * 100}%`; $("timerPill").classList.toggle("danger", remaining <= 5); if (remaining <= 0) answer(null, null); }, 1000);
}
function answer(answerIndex, selected) {
  if (state.locked) return; state.locked = true; clearInterval(state.timer); const item = state.questions[state.index]; const right = answerIndex === item.c; const correctAnswer = item.a[state.lang][item.c];
  [...document.querySelectorAll("#answers .answer")].forEach(button => { button.disabled = true; if (button.textContent === correctAnswer) button.classList.add("correct"); }); if (selected && !right) selected.classList.add("wrong"); if (right) state.score += 1; if (navigator.vibrate) navigator.vibrate(right ? 50 : [50, 45, 50]); $("score").textContent = num(state.score);
  const kind = answerIndex === null ? "time" : right ? "correct" : "wrong"; $("feedback").textContent = fmt(UI[state.lang][kind], { info: item.info[state.lang] }); window.setTimeout(() => { state.index += 1; showQuestion(); }, 1500);
}
function finishQuiz() {
  clearInterval(state.timer); $("game").classList.add("hidden"); $("result").classList.remove("hidden"); const total = state.questions.length; const key = `quiz-best-${state.category}-${state.difficulty}`; const best = Math.max(state.score, Number(localStorage.getItem(key) || 0)); localStorage.setItem(key, String(best)); const ui = UI[state.lang];
  $("resultTitle").textContent = ui.result; $("finalScore").textContent = fmt(ui.score, { score: num(state.score), total: num(total) }); $("bestScore").textContent = fmt(ui.best, { score: num(best) }); $("resultMessage").textContent = state.score / total >= .8 ? ui.excellent : state.score / total >= .5 ? ui.good : ui.retry; $("againButton").textContent = ui.again; $("homeButton").textContent = ui.home;
}
function goHome() { clearInterval(state.timer); $("game").classList.add("hidden"); $("result").classList.add("hidden"); $("menu").classList.remove("hidden"); renderMenu(); }
$("startButton").addEventListener("click", startQuiz); $("againButton").addEventListener("click", startQuiz); $("homeButton").addEventListener("click", goHome);
$("languageButton").addEventListener("click", () => { state.lang = state.lang === "ku" ? "en" : "ku"; saveSetup(); renderMenu(); });
$("themeButton").addEventListener("click", () => { document.body.classList.toggle("light"); localStorage.setItem("quiz-theme", document.body.classList.contains("light") ? "light" : "dark"); renderMenu(); });
if (localStorage.getItem("quiz-theme") === "light") document.body.classList.add("light"); renderMenu();
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(error => console.warn("Service worker registration failed:", error)));
