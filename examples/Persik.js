// Персик • карманный кот для Scriptable RU 0.2.1-ru3
// Запустите скрипт, выберите «Показать виджет» и нажмите «На главный экран».
// Размер — средний, поле параметра оставьте пустым. Интернет не нужен.
const name = "Персик";
const fm = FileManager.local();
const file = fm.joinPath(fm.documentsDirectory(), "persik-pet-v1.json");
const now = Date.now();
const hour = 3600000;
const cap = n => Math.min(100, Math.max(0, n));
let pet = { food: 66, joy: 78, energy: 83, xp: 0, time: now, nap: 0 };
if (fm.fileExists(file)) {
  try {
    const saved = JSON.parse(fm.readString(file));
    if (Object.keys(pet).every(k => Number.isFinite(saved[k]))) pet = saved;
  } catch (_) { console.warn("Начинаем знакомство заново."); }
}
const elapsed = Math.max(0, (now - pet.time) / hour);
const rested = Math.max(0, (Math.min(pet.nap, now) - pet.time) / hour);
pet.food = cap(pet.food - elapsed * 4);
pet.joy = cap(pet.joy - elapsed * 3);
pet.energy = cap(pet.energy + rested * 150 - (elapsed - rested) * 2);
pet.time = now;
const sleeping = () => pet.nap > now;
function mood() {
  if (sleeping()) return "Сплю ещё " + Math.ceil((pet.nap-now)/60000) + " мин";
  if (pet.food < 25) return "Где моя миска?";
  if (pet.energy < 20) return "Слипаются глаза…";
  if (pet.joy < 35) return "Поиграем?";
  if (pet.joy > 90) return "Мур-р-р! ♥";
  return "Ловлю солнечный луч";
}
const pick = list => list[Math.floor(Math.random()*list.length)];
const actions = ["feed", "play", sleeping() ? "wake" : "sleep"];
let action = (args.queryParameters || {}).pet;
if (!config.runsInWidget && !actions.includes(action)) {
  const menu = new Alert();
  menu.title = name + "  ·  Ур. " + (1 + Math.floor(pet.xp / 5));
  menu.message = mood() + "\nСытость " + Math.round(pet.food) + "%    Радость " +
    Math.round(pet.joy) + "%\nЭнергия " + Math.round(pet.energy) + "%";
  menu.addAction("Покормить");
  menu.addAction("Поиграть");
  menu.addAction(sleeping() ? "Разбудить" : "Вздремнуть на 30 минут");
  menu.addCancelAction("Показать виджет");
  action = actions[await menu.presentSheet()];
}
let line = "", earned = false;
if (action === "sleep") {
  pet.nap = now + hour / 2;
  line = "Снюсь сам себе…";
} else if (action === "wake") {
  pet.nap = 0;
  line = "Потя-я-ягушки!";
} else if (action === "feed" || action === "play") {
  if (sleeping()) line = "Тс-с… Я ещё сплю";
  else if (action === "feed") {
    if (pet.food >= 95) line = "Сыт по самые уши!";
    else {
      pet.food = cap(pet.food + 32);
      pet.energy = cap(pet.energy + 5);
      line = pick(["Хрум-хрум!", "Ещё бы рыбки…", "Усы в сметане!"]);
      earned = true;
    }
  } else if (pet.energy < 15) line = "Сначала посплю";
  else if (pet.food < 12) line = "Сначала покорми";
  else {
    pet.food = cap(pet.food - 12);
    pet.energy = cap(pet.energy - 15);
    pet.joy = cap(pet.joy + 22);
    line = pick(["Поймал клубок!", "Победил тапок!", "Охота на хвост!", "Занавески целы!"]);
    earned = true;
  }
}
if (earned && ++pet.xp % 5 === 0) line = "Новый уровень! ♥";
if (!config.runsInWidget || actions.includes(action)) fm.writeString(file, JSON.stringify(pet));

// Рисуем кота из цветных пикселей. Каждая строка задаёт ряд спрайта.
const ink = { X:"322238", o:"FFA954", c:"FFF0CF", s:"DE703C", p:"FF8B90",
              w:"FFFFFF", h:"FF657D", l:"BEA9FF", y:"FFDF81" };
const art = new DrawContext();
art.size = new Size(108,96);
art.opaque = false;
art.respectScreenScale = false;
function pixel(x,y,w,h,key) {
  art.setFillColor(new Color(ink[key]));
  art.fillRect(new Rect(x*4,y*4,w*4,h*4));
}
function stamp(x,y,rows) {
  rows.forEach((row,j) => {
    for(let i=0;i<row.length;) {
      const ch=row[i]; let end=i+1;
      while(row[end]===ch) end++;
      if(ink[ch]) pixel(x+i,y+j,end-i,1,ch);
      i=end;
    }
  });
}
pixel(3,21,21,1,"X"); pixel(5,22,17,1,"X");
stamp(19,12,["....XXX","...XccX","...XooX","...XssX","...XooX","..XXooX","XXoosX","ooosX","XXXX"]);
stamp(4,2,[
 ".XX..........XX.",
 ".XoX........XoX.",
 ".XpoXXXXXXXXopX.",
 ".XppooossoooppX.",
 ".XooosososooooX.",
 "XoooooosoooooooX",
 "XooooooooooooooX",
 "XooccccccccccooX",
 "XooccccccccccooX",
 "XoopccccccccpooX",
 ".XccccccccccccX.",
 "..XXccccccccXX..",
 "...XssssssssX...",
 "..XooooyyooooX..",
 "..XoosccccsooX..",
 "..XooccccccooX..",
 "..XssccccccssX..",
 "..XooXccccXooX..",
 "..XccXooooXccX..",
 "...XXXXXXXXXX..."
]);
if (sleeping() || (earned && action === "feed")) {
  pixel(7,10,3,1,"X");pixel(14,10,3,1,"X");
} else {
  for (const x of [8,15]) {
    pixel(x,9,2,2,"X");pixel(x,9,1,1,"w");
  }
}
pixel(11,11,2,1,"s"); pixel(10,12,1,1,"X");pixel(13,12,1,1,"X");
if (sleeping()) stamp(21,2,["llll","..l.",".l..","llll"]);
else if (action==="play" && earned) stamp(21,3,[".hhh.","hwwhh","hhhhh","hhhhh",".hhh."]);
else stamp(20,2,[".hh.hh.","hhhhhhh","hhhhhhh",".hhhhh.","..hhh..","...h..."]);
stamp(0,5,[".y.","yyy",".y."]);
stamp(23,9,[".l.","lll",".l."]);

const w = new ListWidget();
w.setPadding(12,12,11,12);
const g = new LinearGradient();
g.colors = (sleeping()?["171838","303360"]:["28213F","44315B"]).map(c=>new Color(c));
g.locations=[0,1]; g.startPoint=new Point(0,0); g.endPoint=new Point(1,1);
w.backgroundGradient=g;
const runURL = URLScheme.forRunningScript();
function label(box,value,size,color,bold=false) {
  const t=box.addText(value);
  t.font=bold?Font.boldSystemFont(size):Font.mediumSystemFont(size);
  t.textColor=new Color(color);t.lineLimit=1;t.minimumScaleFactor=0.72;
  return t;
}
const row=w.addStack();row.layoutHorizontally();row.centerAlignContent();row.spacing=10;
const cat=row.addImage(art.getImage());cat.imageSize=new Size(90,80);
const info=row.addStack(); info.layoutVertically();info.spacing=2;
label(info,name+"   ·   Ур. "+(1+Math.floor(pet.xp/5)),16,"FFF4DC",true);
label(info,line || mood(),12,"F8D5A7");
function meter(title,n,color) {
  const strip=info.addStack();strip.layoutHorizontally();strip.centerAlignContent();strip.spacing=5;
  const tag=strip.addStack();tag.size=new Size(54,14);
  label(tag,title,10,"E6DBF9");
  const bar=strip.addStack();bar.layoutHorizontally();bar.spacing=2;
  for(let i=0;i<8;i++){
    const part=bar.addStack();part.size=new Size(7,6);part.cornerRadius=2;
    part.backgroundColor=new Color(i<Math.round(n*8/100)?color:"605273");
  }
}
meter("Сытость",pet.food,"FFB960");
meter("Радость",pet.joy,"FF8EAC");
meter("Энергия",pet.energy,"78E3C5");
w.addSpacer(7);w.addSpacer();
const buttons=w.addStack(); buttons.layoutHorizontally();buttons.spacing=6;
["Кормить","Играть",sleeping()?"Будить":"Спать"].forEach((caption,i)=>{
  const b=buttons.addStack();b.layoutVertically();b.size=new Size(82,33);
  b.cornerRadius=11;b.backgroundColor=new Color(["FFD096","FFA9C3","CAB9FF"][i]);
  b.url=runURL+"&background=1&pet="+(i===2 ? (sleeping() ? "wake" : "sleep") : actions[i]);
  b.addSpacer();label(b,caption,12,"30213F",true).centerAlignText();b.addSpacer();
});
w.refreshAfterDate=new Date(sleeping()?pet.nap:now+hour);
Script.setWidget(w);
if(!config.runsInWidget) {
  console.log(line || mood());
  console.log("Нажимайте кнопки виджета или откройте меню через «Запуск».");
  await w.presentMedium();
}
