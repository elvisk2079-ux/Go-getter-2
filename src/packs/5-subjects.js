// TITLE: School Subjects
// EYEBROW: Go Getter 2 · Vocabulary · School subjects · Школьные предметы
// SUB: 8 предметов — Art, English, French, Geography, History, Maths, Music, Science. Карточки с картинками и озвучкой, потом много заданий: что мы делаем на каждом уроке, переводим, пишем.
// BOARD: Твои предметы
// HOME: ../index.html
const META = { ls: "gg2-subjects" };
const P = [
  { id: "art", phrase: "Art", ru: "рисование, ИЗО", img: "artist-palette" },
  { id: "english", phrase: "English", ru: "английский язык", img: "flag-uk" },
  { id: "french", phrase: "French", ru: "французский язык", img: "flag-fr" },
  { id: "geography", phrase: "Geography", ru: "география", img: "globe-showing-europe-africa" },
  { id: "history", phrase: "History", ru: "история", img: "classical-building scroll" },
  { id: "maths", phrase: "Maths", ru: "математика", img: "abacus" },
  { id: "music", phrase: "Music", ru: "музыка", img: "musical-notes" },
  { id: "science", phrase: "Science", ru: "естествознание (природа, физика, химия)", img: "test-tube microscope" }
];
const DRILLS = [
  { type: "listenpic", title: "Послушай и найди", short: "Слушаем", instr: "Нажми 🔊, послушай название предмета и нажми на нужную картинку." },
  { type: "pic", title: "Какой это урок?", short: "Картинки", instr: "Посмотри на картинку и выбери предмет." },
  { type: "pick", title: "Прочитай и найди", short: "Читаем", instr: "Прочитай название предмета и нажми на нужную картинку." },
  { type: "match", title: "Найди пару", short: "Пары", instr: "Нажми на английское слово, потом на перевод." },
  { type: "listen", title: "Послушай и переведи", short: "На слух", instr: "Нажми 🔊, послушай и выбери перевод." },
  { type: "ru2en", title: "Переведи на английский", short: "RU → EN", instr: "Прочитай по-русски и выбери английское слово." },
  { type: "en2ru", title: "Переведи на русский", short: "EN → RU", instr: "Прочитай по-английски и выбери перевод." },
  { type: "rule", title: "Как правильно", short: "Правило", instr: "Прочитай — тут главные ловушки.",
    blocks: [
      { h: "Предметы пишем с большой буквы", lines: [
        ["*A*rt, *E*nglish, *F*rench, *G*eography, *H*istory, *M*aths, *M*usic, *S*cience", "в учебниках названия уроков — с большой буквы"]
      ] },
      { h: "Читаем правильно", lines: [
        ["Ma*th*s [mæθs]", "th — язык между зубами, не «матс»!"],
        ["Ge*o*graphy [dʒiˈɒɡrəfi]", "«джиО-графи», g = «дж»"],
        ["*Sc*ience [ˈsaɪəns]", "«сАйенс», c не читается"],
        ["Fren*ch* [frentʃ]", "«френч»"],
        ["Mus*i*c [ˈmjuːzɪk]", "«мьЮзик»"]
      ] },
      { h: "in + урок", lines: [
        ["We sing songs *in* Music.", "На уроке музыки мы поём песни."],
        ["I've got Maths *on* Monday.", "Математика у меня в понедельник."],
        ["My favourite subject is Art.", "Мой любимый предмет — рисование."]
      ] }
    ] },
  { type: "gaps", title: "На каком уроке? (из учебника)", short: "Урок", keepOrder: true, instr: "Прочитай, что делают на уроке, и выбери предмет.",
    items: [
      { id: "art", img: "artist-palette", t: "I paint pictures of flowers in {{*Art|Music|French}}." },
      { id: "french", img: "flag-fr", t: "We learn to say «Bonjour» in {{*French|English|Science}}." },
      { id: "geography", img: "globe-showing-europe-africa", t: "I learn about different countries in {{*Geography|Maths|Art}}." },
      { id: "maths", img: "abacus", t: "In {{*Maths|Music|History}} we can use a calculator for problems." },
      { id: "science", img: "test-tube microscope", t: "We do cool experiments in {{*Science|French|Art}}." },
      { id: "music", img: "musical-notes", t: "In {{*Music|Geography|Maths}} we sing lots of songs." },
      { id: "history", img: "classical-building scroll", t: "This book about the past is for {{*History|Science|Music}}." },
      { id: "english", img: "flag-uk", t: "Today's grammar lesson for {{*English|Art|Geography}} is «I can»." }
    ] },
  { type: "gaps", title: "Что мы делаем на уроке?", short: "Уроки", instr: "Прочитай и выбери предмет.",
    items: [
      { id: "art", img: "paintbrush", t: "We draw and paint in {{*Art|Maths|History}}." },
      { id: "english", img: "open-book", t: "We read stories about London in {{*English|Music|Science}}." },
      { id: "french", img: "croissant", t: "We learn the words «croissant» and «merci» in {{*French|Geography|Art}}." },
      { id: "geography", img: "world-map", t: "We look at maps of rivers and mountains in {{*Geography|Music|Maths}}." },
      { id: "history", img: "crown", t: "We learn about kings, queens and castles in {{*History|Science|English}}." },
      { id: "maths", img: "triangular-ruler", t: "We count numbers and draw triangles in {{*Maths|French|Music}}." },
      { id: "music", img: "violin", t: "We listen to Mozart and play the guitar in {{*Music|Geography|Maths}}." },
      { id: "science", img: "microscope", t: "We look at plants under a microscope in {{*Science|History|Art}}." }
    ] },
  { type: "sort", title: "Разложи по группам", short: "Группы", instr: "К какой группе относится предмет?",
    buckets: ["🗣 языки", "🔬 числа и опыты", "🎨 творчество", "🌍 мир и прошлое"],
    items: [
      { id: "english", img: "flag-uk", t: "English", b: 0 }, { id: "french", img: "flag-fr", t: "French", b: 0 },
      { id: "maths", img: "abacus", t: "Maths", b: 1 }, { id: "science", img: "test-tube", t: "Science", b: 1 },
      { id: "art", img: "artist-palette", t: "Art", b: 2 }, { id: "music", img: "musical-notes", t: "Music", b: 2 },
      { id: "geography", img: "globe-showing-europe-africa", t: "Geography", b: 3 }, { id: "history", img: "classical-building", t: "History", b: 3 }
    ] },
  { type: "tf", title: "Верно или нет?", short: "Верно?", instr: "Прочитай. Если неверно — посмотри исправление.",
    items: [
      { id: "music", t: "We sing songs in Music.", ok: true },
      { id: "maths", t: "We sing songs in Maths.", ok: false, fix: "We count numbers in Maths." },
      { id: "art", t: "We paint pictures in Art.", ok: true },
      { id: "history", t: "In History we learn about the future.", ok: false, fix: "In History we learn about the past." },
      { id: "geography", t: "We learn about different countries in Geography.", ok: true },
      { id: "french", t: "We learn to say «Bonjour» in English.", ok: false, fix: "We learn to say «Bonjour» in French." },
      { id: "science", t: "We do experiments in Science.", ok: true },
      { id: "english", t: "In English we learn grammar, like «I can».", ok: true }
    ] },
  { type: "gaps", title: "Впиши предмет", short: "Впиши", instr: "Впиши название предмета. Подсказка — картинка и перевод.",
    items: [
      { id: "art", img: "artist-palette", t: "Рисование — [[Art]]" },
      { id: "english", img: "flag-uk", t: "Английский — [[English]]" },
      { id: "french", img: "flag-fr", t: "Французский — [[French]]" },
      { id: "geography", img: "globe-showing-europe-africa", t: "География — [[Geography]]" },
      { id: "history", img: "classical-building scroll", t: "История — [[History]]" },
      { id: "maths", img: "abacus", t: "Математика — [[Maths/Math]]" },
      { id: "music", img: "musical-notes", t: "Музыка — [[Music]]" },
      { id: "science", img: "test-tube microscope", t: "Естествознание — [[Science]]" }
    ] },
  { type: "order", title: "Собери предложение", short: "Фразы", instr: "Нажимай на слова по порядку, чтобы получилось предложение.",
    items: [
      { id: "art", img: "artist-palette", q: "Я рисую картины на уроке рисования.", s: "I paint pictures in Art." },
      { id: "music", img: "musical-notes", q: "На музыке мы поём много песен.", s: "We sing lots of songs in Music." },
      { id: "science", img: "test-tube", q: "Мы делаем классные опыты на естествознании.", s: "We do cool experiments in Science." },
      { id: "maths", img: "abacus", q: "На математике можно пользоваться калькулятором.", s: "We can use a calculator in Maths." },
      { id: "geography", img: "globe-showing-europe-africa", q: "Я узнаю о разных странах.", s: "I learn about different countries." },
      { id: "history", img: "scroll", q: "Эта книга о прошлом.", s: "This book is about the past." },
      { id: "english", img: "flag-uk", q: "Мой любимый предмет — английский.", s: "My favourite subject is English." },
      { id: "french", img: "flag-fr", q: "У меня французский в понедельник.", s: "I've got French on Monday." }
    ] },
  { type: "translate", title: "Переведи предложение", short: "Перевод", instr: "Напиши по-английски. Главное — название предмета с большой буквы.",
    items: [
      { id: "art", ru: "Мне нравится рисование.", en: "I like Art.", key: "art" },
      { id: "english", ru: "Мой любимый предмет — английский.", en: "My favourite subject is English.", key: "english" },
      { id: "french", ru: "Мы учим французский.", en: "We learn French.", key: "french" },
      { id: "geography", ru: "На географии мы смотрим на карты.", en: "We look at maps in Geography.", key: "geography" },
      { id: "history", ru: "История — интересный предмет.", en: "History is an interesting subject.", key: "history" },
      { id: "maths", ru: "Сегодня у нас математика.", en: "We've got Maths today.", key: "maths?" },
      { id: "music", ru: "Мы поём песни на музыке.", en: "We sing songs in Music.", key: "music" },
      { id: "science", ru: "Я люблю опыты на естествознании.", en: "I love experiments in Science.", key: "science" }
    ] },
  { type: "letters", title: "Собери слово из букв", short: "Буквы", instr: "Нажимай на буквы по порядку, чтобы получилось название предмета." },
  { type: "write", title: "Напиши по-английски", short: "Пишем", instr: "Посмотри на картинку и перевод и напиши предмет. Забыл — вернись к карточкам." }
];
