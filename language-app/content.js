// Sesotho (Southern Sotho), South African spelling. Please have a Sesotho speaker check it.
// Add a unit or lesson here and it appears on the path automatically.
// words: [sesotho, english] (5 or more)   sentences: [sesotho, english] (2 or more)
const COURSE = { name: "Sesotho", voice: "st", units: [
  { title: "Dumela!", color: "#6c5ce7", tip: "To be polite, add ntate (sir) or mme (ma'am) when you greet a grown-up.", lessons: [
    { title: "Greetings", icon: "👋",
      words: [["dumela","hello (to one person)"],["dumelang","hello (to many people)"],["sala hantle","goodbye (to someone staying)"],["tsamaya hantle","goodbye (to someone leaving)"],["ke a leboha","thank you"]],
      sentences: [["dumela ntate","hello sir"],["dumela mme","hello ma'am"],["ke a leboha ntate","thank you sir"]] },
    { title: "Being polite", icon: "🤝",
      words: [["ee","yes"],["tjhe","no"],["ke kopa","may I please have"],["o phela jwang","how are you"],["ke phela hantle","I am well"],["robala hantle","sleep well"]],
      sentences: [["ke phela hantle ke a leboha","I am well thank you"],["lebitso la ka ke {name}","my name is {name}"],["ee ke a leboha","yes thank you"]] } ] },
  { title: "Family & food", color: "#d9572b", tip: "Ausi and abuti are also friendly ways to greet someone around your own age.", lessons: [
    { title: "Family", icon: "🏡",
      words: [["mme","mother"],["ntate","father"],["nkgono","grandmother"],["ntatemoholo","grandfather"],["ausi","sister"],["abuti","brother"],["ngwana","child"],["motswalle","friend"]],
      sentences: [["dumela nkgono","hello grandmother"],["sala hantle ausi","goodbye sister (you are staying)"],["tsamaya hantle abuti","goodbye brother (you are leaving)"]] },
    { title: "Food", icon: "🍞",
      words: [["bohobe","bread"],["nama","meat"],["lehe","egg"],["papa","maize porridge"],["ke batla","I want"]],
      sentences: [["ke batla bohobe","I want bread"],["ke kopa nama","may I please have meat"],["ke batla lehe","I want an egg"]] },
    { title: "Drinks", icon: "🥛",
      words: [["metsi","water"],["lebese","milk"],["tee","tea"],["kofi","coffee"],["ke batla","I want"]],
      sentences: [["ke batla metsi","I want water"],["ke kopa lebese","may I please have milk"],["ke kopa tee mme","may I please have tea ma'am"]] } ] },
  { title: "Animals & numbers", color: "#0f8b7d", tip: "Look out for tau and tlou if you visit a game reserve!", lessons: [
    { title: "Animals", icon: "🦁",
      words: [["ntja","dog"],["katse","cat"],["kgomo","cow"],["pere","horse"],["nku","sheep"],["tau","lion"],["tlou","elephant"]],
      sentences: [["ke batla ntja","I want a dog"],["ke batla katse","I want a cat"],["ke batla pere","I want a horse"]] },
    { title: "Count 1 to 5", icon: "✋",
      words: [["nngwe","one"],["pedi","two"],["tharo","three"],["nne","four"],["hlano","five"]],
      sentences: [["nngwe pedi tharo","one two three"],["tharo nne hlano","three four five"]] },
    { title: "Count 6 to 10", icon: "🔟",
      words: [["tshelela","six"],["supa","seven"],["robedi","eight"],["robong","nine"],["leshome","ten"]],
      sentences: [["tshelela supa robedi","six seven eight"],["robedi robong leshome","eight nine ten"]] } ] }
]};
