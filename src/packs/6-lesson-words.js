// TITLE: What Do We Do in Lessons?
// EYEBROW: Go Getter 2 · Vocabulary · School subjects · Слова из упражнения
// SUB: 16 слов и фраз из упражнения про уроки — paint, picture, flower, learn to say, different, country, use, calculator, problem, do experiments, cool, sing, song, lots of, the past, grammar lesson. Много заданий: читаем, переводим, вставляем в предложения и в текст.
// BOARD: Твои слова
// HOME: ../index.html
const META = { ls: "gg2-lesson-words" };
const P = [
  { id: "paint", phrase: "paint", ru: "рисовать красками", img: "paintbrush" },
  { id: "picture", phrase: "picture", ru: "картина, рисунок (pictures — картины)", img: "framed-picture" },
  { id: "flower", phrase: "flower", ru: "цветок (flowers — цветы)", img: "tulip" },
  { id: "learn", phrase: "learn to say", ru: "учиться говорить", img: "speaking-head" },
  { id: "different", phrase: "different", ru: "разный, другой", img: "red-circle blue-square" },
  { id: "country", phrase: "country", ru: "страна (countries — страны)", img: "globe-showing-americas" },
  { id: "use", phrase: "use", ru: "использовать, пользоваться", img: "backhand-index-pointing-right calculator" },
  { id: "calculator", phrase: "calculator", ru: "калькулятор", img: "calculator" },
  { id: "problem", phrase: "problem", ru: "задача, проблема", img: "puzzle-piece" },
  { id: "experiments", phrase: "do experiments", ru: "делать опыты", img: "test-tube" },
  { id: "cool", phrase: "cool", ru: "классный, крутой", img: "smiling-face-with-sunglasses" },
  { id: "sing", phrase: "sing", ru: "петь", img: "singer" },
  { id: "song", phrase: "song", ru: "песня (songs — песни)", img: "musical-note" },
  { id: "lots", phrase: "lots of", ru: "много", img: "red-apple red-apple red-apple" },
  { id: "past", phrase: "the past", ru: "прошлое", img: "sauropod" },
  { id: "grammar", phrase: "grammar lesson", ru: "урок грамматики", img: "memo" }
];
const DRILLS = [
  { type: "pic", title: "Что на картинке?", short: "Картинки", instr: "Посмотри на картинку и выбери слово." },
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на перевод." },
  { type: "listen", title: "Послушай и переведи", short: "На слух", instr: "Нажми 🔊, послушай и выбери перевод." },
  { type: "en2ru", title: "Переведи на русский", short: "EN → RU", instr: "Прочитай слово и выбери перевод." },
  { type: "ru2en", title: "Переведи на английский", short: "RU → EN", instr: "Прочитай по-русски и выбери английское слово." },
  { type: "rule", title: "Запомни", short: "Правило", instr: "Прочитай — эти мелочи помогут не ошибаться.",
    blocks: [
      { h: "Много — добавляем -s", lines: [
        ["a picture → lots of picture*s*", "картина → много картин"],
        ["a flower → flower*s*, a song → song*s*, a problem → problem*s*", "цветы, песни, задачи"]
      ] },
      { h: "y → ies", warn: true, lines: [
        ["a countr*y* → countr*ies*", "страна → страны"],
        ["different countr*ies*", "разные страны"]
      ] },
      { h: "Какие слова дружат", lines: [
        ["*paint* pictures", "рисовать картины"],
        ["*sing* songs", "петь песни"],
        ["*do* experiments", "делать опыты (не make!)"],
        ["*use* a calculator", "пользоваться калькулятором"],
        ["*learn* to say «Hello»", "учиться говорить «Привет»"],
        ["*lots of* songs / *lots of* flowers", "много песен / много цветов"]
      ] },
      { h: "Читаем правильно", lines: [
        ["c*a*lculator [ˈkælkjuleɪtə]", "«кЭлкьюлейтэ»"],
        ["c*ou*ntry [ˈkʌntri]", "«кАнтри»"],
        ["exp*e*riment [ɪkˈsperɪmənt]", "«икспЕримент»"],
        ["gr*a*mm*a*r [ˈɡræmə]", "«грЭмэ»"]
      ] }
    ] },
  { type: "mcq", title: "Какое слово подходит?", short: "Пары слов", instr: "Какое слово дружит с этим? Выбери.",
    items: [
      { id: "paint", q: "paint …", o: ["pictures", "songs", "experiments"] },
      { id: "sing", q: "sing …", o: ["songs", "pictures", "calculators"] },
      { id: "experiments", q: "do …", o: ["experiments", "songs", "flowers"] },
      { id: "use", q: "use a …", o: ["calculator", "song", "flower"] },
      { id: "learn", q: "learn to …", o: ["say «Bonjour»", "past", "calculator"] },
      { id: "country", q: "different …", o: ["countries", "countrys", "country"] },
      { id: "flower", q: "pictures of …", o: ["flowers", "calculators", "the past"] },
      { id: "lots", q: "lots … songs", o: ["of", "on", "in"] },
      { id: "past", q: "a book about the …", o: ["past", "cool", "sing"] },
      { id: "grammar", q: "grammar …", o: ["lesson", "flower", "sing"] }
    ] },
  { type: "mcq", title: "Угадай слово", short: "Загадки", instr: "Прочитай описание и выбери слово.",
    items: [
      { id: "calculator", q: "You use it in Maths to count numbers.", o: ["a calculator", "a flower", "a song"] },
      { id: "flower", q: "It's red, yellow or white. It grows in the garden.", o: ["a flower", "a problem", "a country"] },
      { id: "song", q: "You sing it in Music.", o: ["a song", "a picture", "an experiment"] },
      { id: "picture", q: "You paint it in Art.", o: ["a picture", "a song", "a calculator"] },
      { id: "country", q: "Russia, France and Spain are …", o: ["countries", "flowers", "songs"] },
      { id: "past", q: "Dinosaurs lived in …", o: ["the past", "the future", "the lesson"] },
      { id: "problem", q: "In Maths you solve it: 25 + 7 = ?", o: ["a problem", "a flower", "a song"] },
      { id: "experiments", q: "In Science you mix water and colours. You …", o: ["do experiments", "sing songs", "paint flowers"] },
      { id: "cool", q: "Wow! This game is great! It's really …", o: ["cool", "different", "past"] },
      { id: "grammar", q: "In this lesson we learn «I can», «he can't».", o: ["a grammar lesson", "a Music lesson", "an Art lesson"] }
    ] },
  { type: "sort", title: "Действие или предмет?", short: "Группы", instr: "Это делают (глагол) или это вещь (существительное)?",
    buckets: ["🏃 действие (что делать?)", "📦 предмет (что?)", "✨ какой?"],
    items: [
      { id: "paint", t: "paint", b: 0 }, { id: "sing", t: "sing", b: 0 }, { id: "use", t: "use", b: 0 },
      { id: "calculator", t: "calculator", b: 1 }, { id: "flower", t: "flower", b: 1 }, { id: "song", t: "song", b: 1 },
      { id: "country", t: "country", b: 1 }, { id: "picture", t: "picture", b: 1 }, { id: "problem", t: "problem", b: 1 },
      { id: "cool", t: "cool", b: 2 }, { id: "different", t: "different", b: 2 }
    ] },
  { type: "gaps", title: "Предложения из учебника", short: "Учебник", keepOrder: true, instr: "Вспомни предложения из упражнения и выбери слово.",
    items: [
      { id: "paint", t: "I {{*paint|sing|use}} pictures of {{*flowers|songs|problems#flower}} in Art." },
      { id: "learn", t: "We {{*learn to say|use|paint}} «Bonjour» in French." },
      { id: "country", t: "I learn about {{*different|cool|lots}} {{*countries|countrys|country#country}} in Geography." },
      { id: "use", t: "In Maths we can {{*use|sing|paint}} a {{*calculator|flower|song#calculator}} for {{*problems|pictures|songs#problem}}." },
      { id: "experiments", t: "We {{*do|make|sing#experiments}} {{*cool|different|past#cool}} experiments in Science." },
      { id: "sing", t: "In Music we {{*sing|paint|use}} {{*lots of|lots|lot#lots}} {{*songs|flowers|problems#song}}." },
      { id: "past", t: "This book about the {{*past|lesson|song}} is for History." },
      { id: "grammar", t: "Today's {{*grammar lesson|calculator|experiment}} for English is «I can»." }
    ] },
  { type: "gaps", title: "Выбери слово", short: "Предложения", instr: "Прочитай предложение и выбери подходящее слово.",
    items: [
      { id: "paint", t: "My little sister likes to {{*paint|sing|use}} with red and yellow colours." },
      { id: "picture", t: "There is a beautiful {{*picture|song|problem}} of the sea on the wall." },
      { id: "flower", t: "Mum loves roses. They are her favourite {{*flowers|countries|calculators}}." },
      { id: "learn", t: "In English we {{*learn to say|paint|sing}} «Good morning»." },
      { id: "different", t: "My friends and I are {{*different|cool|past}}: I like Maths, and Kate likes Art." },
      { id: "country", t: "France is a big {{*country|flower|lesson}}." },
      { id: "use", t: "Can I {{*use|sing|paint}} your pen, please?" },
      { id: "calculator", t: "This sum is difficult. I need a {{*calculator|flower|song}}." },
      { id: "problem", t: "Our Maths homework has got ten {{*problems|songs|flowers}}." },
      { id: "experiments", t: "In Science we {{*do experiments|sing songs|paint pictures}} with water and ice." },
      { id: "cool", t: "Your new bike is really {{*cool|different|past}}!" },
      { id: "sing", t: "Can you {{*sing|paint|use}} «Happy Birthday»?" },
      { id: "song", t: "My favourite {{*song|problem|country}} is about the summer." },
      { id: "lots", t: "There are {{*lots of|lot|lots}} books in our library." },
      { id: "past", t: "In History we learn about kings and castles in the {{*past|lesson|country}}." },
      { id: "grammar", t: "In our {{*grammar lesson|Art lesson|Music lesson}} we learn the Present Simple." }
    ] },
  { type: "gaps", title: "Мой школьный день", short: "Текст", keepOrder: true, layout: "text", instr: "Прочитай рассказ Мии и выбери слова.",
    items: [
      { id: "cool", t: "Hi! I'm Mia. I love my school — the lessons are really {{*cool|past|different}}!" },
      { id: "paint", t: "On Monday we've got Art. I {{*paint|sing|use#paint}} {{*pictures|problems|countries#picture}} of my cat and lots of {{*flowers|calculators|songs#flower}}." },
      { id: "learn", t: "On Tuesday we've got French. We {{*learn to say|use|paint#learn}} «Merci» and «Bonjour»." },
      { id: "country", t: "In Geography we look at maps of {{*different|cool|lots#different}} {{*countries|songs|lessons#country}}." },
      { id: "use", t: "Maths is difficult. Sometimes we {{*use|sing|do#use}} a {{*calculator|flower|picture#calculator}} for the {{*problems|songs|pictures#problem}}." },
      { id: "experiments", t: "My favourite lesson is Science. We {{*do experiments|sing songs|paint flowers#experiments}} with water and colours!" },
      { id: "sing", t: "On Friday we've got Music. We {{*sing|paint|use#sing}} {{*lots of|lot|many of#lots}} {{*songs|problems|countries#song}}." },
      { id: "past", t: "In History we read books about the {{*past|song|calculator#past}}, and in English we have a {{*grammar lesson|Music lesson|flower#grammar}} every week." }
    ] },
  { type: "tf", title: "Верно или нет?", short: "Верно?", instr: "Прочитай. Если неверно — посмотри исправление.",
    items: [
      { id: "paint", t: "We paint pictures in Art.", ok: true },
      { id: "sing", t: "We sing songs in Maths.", ok: false, fix: "We sing songs in Music." },
      { id: "calculator", t: "We use a calculator in Maths.", ok: true },
      { id: "experiments", t: "We do experiments in French.", ok: false, fix: "We do experiments in Science." },
      { id: "country", t: "We learn about different countries in Geography.", ok: true },
      { id: "past", t: "In History we learn about the past.", ok: true },
      { id: "learn", t: "We learn to say «Bonjour» in English.", ok: false, fix: "We learn to say «Bonjour» in French." },
      { id: "flower", t: "A rose is a flower.", ok: true },
      { id: "lots", t: "There are lots of song in Music.", ok: false, fix: "There are lots of songs in Music.", why: "lots of + слово во множественном числе" },
      { id: "country", t: "France and Spain are countrys.", ok: false, fix: "France and Spain are countries.", why: "y → ies" }
    ] },
  { type: "gaps", title: "Впиши слово", short: "Впиши", instr: "Впиши английское слово. Подсказка — перевод в скобках.",
    items: [
      { id: "paint", t: "I like to [[paint]] in Art. (рисовать красками)" },
      { id: "picture", t: "This is my [[picture]] of a cat. (рисунок)" },
      { id: "flower", t: "A tulip is a [[flower]]. (цветок)" },
      { id: "country", t: "Russia is a big [[country]]. (страна)" },
      { id: "country", t: "We learn about different [[countries]]. (страны)" },
      { id: "use", t: "Can I [[use]] your ruler? (воспользоваться)" },
      { id: "calculator", t: "Where is my [[calculator]]? (калькулятор)" },
      { id: "problem", t: "This [[problem]] is easy: 2 + 2 = 4. (задача)" },
      { id: "experiments", t: "We do [[experiments]] in Science. (опыты)" },
      { id: "cool", t: "This film is [[cool]]! (классный)" },
      { id: "sing", t: "Birds [[sing]] in the morning. (поют)" },
      { id: "song", t: "Let's sing a [[song]]! (песня)" },
      { id: "lots", t: "I've got [[lots of]] friends. (много)" },
      { id: "past", t: "Dinosaurs lived in the [[past]]. (прошлое)" },
      { id: "different", t: "We are [[different]]. (разные)" },
      { id: "grammar", t: "We've got a [[grammar]] lesson today. (грамматика)" }
    ] },
  { type: "order", title: "Собери предложение", short: "Фразы", instr: "Нажимай на слова по порядку, чтобы получилось предложение.",
    items: [
      { id: "paint", q: "Я рисую картины с цветами.", s: "I paint pictures of flowers." },
      { id: "learn", q: "Мы учимся говорить «Привет» по-французски.", s: "We learn to say «Hello» in French." },
      { id: "country", q: "Я узнаю о разных странах.", s: "I learn about different countries." },
      { id: "use", q: "Мы пользуемся калькулятором на математике.", s: "We use a calculator in Maths." },
      { id: "experiments", q: "Мы делаем классные опыты.", s: "We do cool experiments." },
      { id: "sing", q: "Мы поём много песен.", s: "We sing lots of songs." },
      { id: "past", q: "Эта книга о прошлом.", s: "This book is about the past." },
      { id: "grammar", q: "Сегодня у нас урок грамматики.", s: "We've got a grammar lesson today." },
      { id: "problem", q: "Эта задача очень сложная.", s: "This problem is very difficult." }
    ] },
  { type: "translate", title: "Переведи предложение", short: "Перевод", instr: "Напиши предложение по-английски. Главное — правильное слово из урока.",
    items: [
      { id: "paint", ru: "Я рисую красками.", en: "I paint.", key: "paint" },
      { id: "picture", ru: "Это моя картина.", en: "This is my picture.", key: "picture" },
      { id: "flower", ru: "Мне нравятся цветы.", en: "I like flowers.", key: "flowers" },
      { id: "learn", ru: "Мы учимся говорить «Спасибо».", en: "We learn to say «Thank you».", key: "learn to say" },
      { id: "country", ru: "Россия — большая страна.", en: "Russia is a big country.", key: "country" },
      { id: "different", ru: "Это разные страны.", en: "They are different countries.", key: "different countries" },
      { id: "calculator", ru: "Можно мне калькулятор?", en: "Can I have a calculator?", key: "calculator" },
      { id: "use", ru: "Я пользуюсь калькулятором.", en: "I use a calculator.", key: "use" },
      { id: "problem", ru: "Это трудная задача.", en: "It's a difficult problem.", key: "problem" },
      { id: "experiments", ru: "Мы делаем опыты.", en: "We do experiments.", key: "do experiments" },
      { id: "cool", ru: "Наша школа классная!", en: "Our school is cool!", key: "cool" },
      { id: "sing", ru: "Я люблю петь.", en: "I love singing.", key: "sing(ing)?" },
      { id: "song", ru: "Это моя любимая песня.", en: "This is my favourite song.", key: "song" },
      { id: "lots", ru: "У меня много книг.", en: "I've got lots of books.", key: "lots of" },
      { id: "past", ru: "Мне нравятся книги о прошлом.", en: "I like books about the past.", key: "the past" },
      { id: "grammar", ru: "Сегодня урок грамматики.", en: "Today is a grammar lesson.", key: "grammar lesson" }
    ] },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось слово." },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Прочитай перевод и напиши слово или фразу. Забыл — вернись к карточкам." }
];
