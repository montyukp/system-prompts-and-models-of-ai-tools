// Sesotho (Southern Sotho), South African spelling. Please have a Sesotho speaker check it.
// Add a unit or lesson here and it appears on the path automatically.
// about: lines shown before the words, explaining how they work.
// words: [sesotho, english, when to use it, example in sesotho, example in english] (5 or more)
// sentences: [sesotho, english] (2 or more)
const COURSE = { name: "Sesotho", voice: "st", units: [
  { title: "Dumela!", color: "#6c5ce7", tip: "To be polite, add ntate (sir) or mme (ma'am) when you greet a grown-up.", lessons: [
    { title: "Greetings", icon: "👋",
      about: ["Greeting people matters a lot. Greet first, before you ask for anything.",
        "There are two goodbyes. Sala means stay and tsamaya means go. Hantle means well.",
        "To be polite, add ntate (sir) or mme (ma'am) after the greeting."],
      words: [
        ["dumela","hello (to one person)","Say this to one person.","dumela ntate","hello sir"],
        ["dumelang","hello (to many people)","Say this to two or more people.","dumelang bomme","hello ladies"],
        ["sala hantle","goodbye (to someone staying)","You are leaving and they stay. It means 'stay well'.","sala hantle mme","stay well ma'am"],
        ["tsamaya hantle","goodbye (to someone leaving)","They are leaving. It means 'go well'.","tsamaya hantle ntate","go well sir"],
        ["ke a leboha","thank you","Say this whenever someone gives you something or helps you.","ke a leboha mme","thank you ma'am"]],
      sentences: [["dumela ntate","hello sir"],["dumela mme","hello ma'am"],["ke a leboha ntate","thank you sir"]] },
    { title: "Being polite", icon: "🤝",
      about: ["Ke means I. You will see it at the start of many sentences.",
        "Ke kopa is the polite way to ask for something. Put the thing you want after it.",
        "When someone asks o phela jwang, answer ke phela hantle.",
        "Lebitso means name and la ka means my. So lebitso la ka ke ... means 'my name is ...'."],
      words: [
        ["ee","yes","Use it to agree.","ee ke a leboha","yes thank you"],
        ["tjhe","no","Add thank you to say no politely.","tjhe ke a leboha","no thank you"],
        ["ke kopa","may I please have","Put the thing you want after it.","ke kopa metsi","may I please have water"],
        ["o phela jwang","how are you","Ask this after you say hello.","o phela jwang ntate","how are you sir"],
        ["ke phela hantle","I am well","The answer to 'how are you'.","ke phela hantle ke a leboha","I am well thank you"],
        ["robala hantle","sleep well","Say it at bedtime.","robala hantle nkgono","sleep well grandmother"]],
      sentences: [["ke phela hantle ke a leboha","I am well thank you"],["lebitso la ka ke {name}","my name is {name}"],["ee ke a leboha","yes thank you"]] } ] },
  { title: "Family & food", color: "#d9572b", tip: "Ausi and abuti are also friendly ways to greet someone around your own age.", lessons: [
    { title: "Family", icon: "🏡",
      about: ["Family words are also used to show respect to people who are not your family.",
        "Call an older woman mme and an older man ntate.",
        "Put the family word after the greeting: dumela nkgono."],
      words: [
        ["mme","mother","Also means ma'am.","dumela mme","hello mother"],
        ["ntate","father","Also means sir.","dumela ntate","hello father"],
        ["nkgono","grandmother","Also used for very old women.","sala hantle nkgono","stay well grandmother"],
        ["ntatemoholo","grandfather","Also used for very old men.","ke a leboha ntatemoholo","thank you grandfather"],
        ["ausi","sister","Also a friendly way to address a girl or young woman.","dumela ausi","hello sister"],
        ["abuti","brother","Also a friendly way to address a boy or young man.","tsamaya hantle abuti","go well brother"],
        ["ngwana","child","A young person.","dumela ngwana","hello child"],
        ["motswalle","friend","Someone you like to play with.","dumela motswalle","hello friend"]],
      sentences: [["dumela nkgono","hello grandmother"],["sala hantle ausi","goodbye sister (you are leaving)"],["tsamaya hantle abuti","goodbye brother (they are leaving)"]] },
    { title: "Food", icon: "🍞",
      about: ["Ke batla means I want. Put the food after it: ke batla bohobe.",
        "At the table it is more polite to say ke kopa (may I please have)."],
      words: [
        ["bohobe","bread","Food.","ke batla bohobe","I want bread"],
        ["nama","meat","Food.","ke kopa nama","may I please have meat"],
        ["lehe","egg","Food.","ke batla lehe","I want an egg"],
        ["papa","maize porridge","A very common food in South Africa.","ke kopa papa","may I please have porridge"],
        ["ke batla","I want","Put what you want after it.","ke batla papa","I want porridge"]],
      sentences: [["ke batla bohobe","I want bread"],["ke kopa nama","may I please have meat"],["ke batla lehe","I want an egg"]] },
    { title: "Drinks", icon: "🥛",
      about: ["Drinks work the same way as food: ke batla or ke kopa, then the drink.",
        "Add mme or ntate at the end to be extra polite."],
      words: [
        ["metsi","water","A drink.","ke batla metsi","I want water"],
        ["lebese","milk","A drink.","ke kopa lebese","may I please have milk"],
        ["tee","tea","A drink.","ke kopa tee","may I please have tea"],
        ["kofi","coffee","A drink, mostly for grown-ups.","ke kopa kofi ntate","may I please have coffee sir"],
        ["ke batla","I want","Put what you want after it.","ke batla lebese","I want milk"]],
      sentences: [["ke batla metsi","I want water"],["ke kopa lebese","may I please have milk"],["ke kopa tee mme","may I please have tea ma'am"]] } ] },
  { title: "Animals & numbers", color: "#0f8b7d", tip: "Look out for tau and tlou if you visit a game reserve!", lessons: [
    { title: "Animals", icon: "🦁",
      about: ["Le means and: ntja le katse is 'a dog and a cat'.",
        "Sesotho has no separate word for 'a' or 'the'. Ntja can mean 'a dog' or 'the dog'."],
      words: [
        ["ntja","dog","A pet.","ke batla ntja","I want a dog"],
        ["katse","cat","A pet.","ntja le katse","a dog and a cat"],
        ["kgomo","cow","A farm animal.","kgomo le pere","a cow and a horse"],
        ["pere","horse","A farm animal.","ke batla pere","I want a horse"],
        ["nku","sheep","A farm animal.","nku le kgomo","a sheep and a cow"],
        ["tau","lion","A wild animal.","tau le tlou","a lion and an elephant"],
        ["tlou","elephant","A wild animal.","tlou le tau","an elephant and a lion"]],
      sentences: [["ke batla ntja","I want a dog"],["ke batla katse","I want a cat"],["ke batla pere","I want a horse"]] },
    { title: "Count 1 to 5", icon: "✋",
      about: ["Learn these as a counting chant, saying them in order on your fingers."],
      words: [
        ["nngwe","one","The first number.","nngwe pedi","one two"],
        ["pedi","two","Comes after nngwe.","nngwe pedi tharo","one two three"],
        ["tharo","three","Comes after pedi.","pedi tharo nne","two three four"],
        ["nne","four","Comes after tharo.","tharo nne hlano","three four five"],
        ["hlano","five","A whole hand.","nne hlano","four five"]],
      sentences: [["nngwe pedi tharo","one two three"],["tharo nne hlano","three four five"]] },
    { title: "Count 6 to 10", icon: "🔟",
      about: ["Carry on the chant from five, using your second hand."],
      words: [
        ["tshelela","six","Comes after hlano.","hlano tshelela","five six"],
        ["supa","seven","Comes after tshelela.","tshelela supa","six seven"],
        ["robedi","eight","Comes after supa.","supa robedi","seven eight"],
        ["robong","nine","Comes after robedi.","robedi robong","eight nine"],
        ["leshome","ten","Both hands.","robong leshome","nine ten"]],
      sentences: [["tshelela supa robedi","six seven eight"],["robedi robong leshome","eight nine ten"]] } ] }
]};

// How each word sounds, written for an English reader. CAPITALS = hold that part a little longer.
// These are approximations and do not show tone. A new Sesotho word needs an entry here.
const SOUNDS = Object.fromEntries(`dumela doo-MEH-lah,dumelang doo-MEH-lahng,bomme bohm-MEH,sala SAH-lah,tsamaya tsah-MAH-yah,
hantle HAHN-tleh,ke keh,a ah,leboha leh-BOH-hah,ee EH-eh,tjhe CHEH,kopa KOH-pah,o oh,phela PEH-lah,jwang jwahng,
robala roh-BAH-lah,lebitso leh-BEE-tsoh,la lah,ka kah,mme mm-MEH,ntate n-TAH-teh,nkgono n-KHOH-noh,
ntatemoholo n-tah-teh-moh-HOH-loh,ausi ah-OO-see,abuti ah-BOO-tee,ngwana NGWAH-nah,motswalle moh-TSWAHL-leh,
bohobe boh-HOH-beh,nama NAH-mah,lehe LEH-heh,papa PAH-pah,batla BAH-tlah,metsi MEH-tsee,lebese leh-BEH-seh,
tee TEH-eh,kofi KOH-fee,le leh,ntja n-CHAH,katse KAH-tseh,kgomo KHOH-moh,pere PEH-reh,nku n-KOO,tau TAH-oo,
tlou TLOH-oo,nngwe n-NGWEH,pedi PEH-dee,tharo TAH-roh,nne n-NEH,hlano HLAH-noh,tshelela tseh-LEH-lah,
supa SOO-pah,robedi roh-BEH-dee,robong roh-BOHNG,leshome leh-SHOH-meh`.split(",").map(s => s.trim().split(" ")));

const SOUND_GUIDE = [
  "ph and th are a p and a t with a puff of air. They are not the f in phone or the th in thing.",
  "kg is a rough k from the back of the throat, like the end of the Scottish word loch.",
  "hl: put your tongue where you say L, then blow.",
  "ng can start a word. It is the sound at the end of sing."];
