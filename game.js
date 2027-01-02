(()=>{
"use strict";
const mods=Object.create(null);
mods["network.js"]=(()=>{
// Frame bounds in the five original transparent sheets, in atlas order.
const sheets=[204381,684168,540934,360112,679257];
const bounds=[
 [32,16,462,471],[535,0,467,484],[1036,11,482,472],[20,499,480,506],[537,505,467,494],[1042,497,475,507],
 [34,10,454,470],[529,13,474,466],[1051,5,465,474],[11,499,482,493],[530,506,471,486],[1032,492,484,501],
 [14,10,472,483],[513,11,496,484],[1034,7,494,485],[13,523,483,484],[522,506,492,506],[1047,511,474,500],
 [19,7,480,486],[516,7,504,487],[1041,4,475,491],[16,493,483,514],[529,494,459,518],[1038,514,481,493],
 [37,15,440,463],[536,13,462,466],[1048,8,454,471],[25,500,456,492],[531,503,465,489],[1037,508,482,482]
];
const number=n=>('0'+n).slice(-2);
function sprite(n){
 if(n===31||n===32)return '<span aria-hidden="true" class="hearth"><i style="width:100%;height:100%;background-image:url(art/'+(n===31?'elm':'mulciber')+'-hearth.webp);background-size:contain;background-position:center"></i></span>';
 const [x,y,w,h]=bounds[n-1];
 const sheet=sheets[Math.floor((n-1)/6)],d=Math.max(w,h);
 // Clip a single drawing with its own aspect ratio.
 const style='width:'+100*w/d+'%;height:'+100*h/d+'%;background-image:url(art/'+sheet+'.webp);background-size:'+153600/w+'% '+102400/h+'%;background-position:'+100*x/(1536-w)+'% '+100*y/(1024-h)+'%';
 return '<span aria-hidden="true" class="hearth"><i style="'+style+'"></i></span>';
}

// Each row owns exactly one visual and one destination.
const rows=[
 ['«Дырявый котёл»','diagon','Хозяин кивает на пустой стул у очага. На деревянной спинке кто-то вырезал две буквы и крошечный герб Хогвартса. Если провести по нему пальцем, лев сонно открывает один глаз.'],
 ['Лавка волшебных палочек Олливандера','diagon',null,'ollivander'],
 ['Книжный магазин «Флориш и Блоттс»','diagon','В отделе путеводителей раскрылась книга. На развороте виден этот же магазин, а в витрине, если присмотреться, видно, как ты листаешь книгу.'],
 ['Банк «Гринготтс»','diagon','У мраморной лестницы звякнул сикль. Гоблин за стойкой, даже не подняв головы, назвал год чеканки и номер сейфа, из которого сбежала монета.'],
 ['«Сладкое королевство»','hogsmeade','В банке с леденцами идёт снег. Продавщица стучит ложечкой по стеклу, и крошечная метель укладывается на дно сахарной пудрой.'],
 ['Министерство магии','london','Служебная записка пикирует прямо в карман мантии. «Всем сотрудникам. Если вы встретите в атриуме самого себя, пропустите его вперёд. Он опаздывает».'],
 ['Больница Святого Мунго','london','У стойки регистрации кто-то тихонько кашляет. Из рукава его мантии вылетает стайка жёлтых канареек. Ведьма за стойкой молча подаёт ему сачок.'],
 ['Редакция «Ежедневного пророка»','london','Из типографии тянет краской. На первой полосе фотограф в третий раз пытается усадить министра в кресло, но тот упрямо уходит на страницу со спортивными новостями.'],
 ['Хогвартс','hogwarts','За дверями Большого зала гремят приборы. На лестнице староста вполголоса пересчитывает первокурсников. На обратном пути их почему-то всегда на одного больше.'],
 ['Малфой-мэнор','wiltshire','На чёрном мраморе лежит белое перо. В высоком зеркале за спиной распускает хвост павлин. В самой гостиной, кроме тебя, никого нет.'],
 ['Визжащая хижина','hogsmeade','Под ногой скрипнула половица. Наверху что-то тут же скрипнуло в ответ. Два шага к двери, два скрипа над головой. А вот третий шаг наверху сделали первым.'],
 ['Магазин мадам Малкин','diagon','Сантиметровая лента деловито обмеряет рукав. У портнихи сегодня срочный заказ. До отправления школьного поезда ей осталось пришить триста семь пуговиц.'],
 ['«Нора» семейства Уизли','west','Во дворе «Норы» бельё сорвалось с верёвки. Молли зовёт на помощь. Полосатый носок уже взял курс на соседнее графство.'],
 ['Хижина Хагрида','hogwarts','Из трубы тянет дымком, на подоконнике остывают каменные кексы. Из корзинки под столом доносится чихание. Один из кексов тут же загорается.'],
 ['Азкабан','sea','За узким окном ревёт море. От железной решётки по каменному полу тянется иней. Из кармана выпадает кусочек шоколада в смятой фольге. Хорошо, что он остался.'],
 ['Кабинет премьер-министра Великобритании','london','В кабинете тикают часы. Маленький человечек на портрете возле камина прикладывает палец к губам и шепчет, что у премьер-министра как раз важный звонок.'],
 ['«Три метлы»','hogsmeade','У огня сушатся три пары варежек. Хозяйка ставит на стойку кружку сливочного пива. На пене проступает рисунок заснеженной деревни, совсем как за окном.'],
 ['«Кабанья голова»','hogsmeade','Хозяин вытирает стакан и поглядывает на дверь. У дальней стены двое в капюшонах азартно играют в шахматы. Все фигуры уже спрятались под столом.'],
 ['Кабинет Горация Слагхорна','hogwarts',null,'classroom'],
 ['Тайная комната','hogwarts','Капля за каплей вода падает с каменного клыка. Сквозь расходящиеся круги на миг проступает отражение зелёных глаз. Неплохой повод вернуться к камину.'],
 ['Годрикова впадина','west','У дверей заснеженной церкви снеговик машет прохожим веткой. Как только за оградой показывается викарий, ветка замирает.'],
 ['«Горбин и Бёрк»','knockturn','Из-за стекла тебе машет восковая рука. Торговец невозмутимо опускает на витрину бархатную штору. «Не отвечайте. Она потом ходит за покупателями до самого дома».'],
 ['Магазин «Зонко»','hogsmeade','На прилавке одиноко лежит кнат. Стоит наклониться поближе, как из-под монетки доносится сдавленный смешок. Продавец закашлялся и отвернулся.'],
 ['Аптека Джиггера','diagon',null,'apothecary'],
 ['Центр «Совы»','diagon','Сова встряхивает крыльями. Из трёх конвертов на стол сыплются обрывки со словами. Придётся собрать письма, пока почта не улетела!'],
 ['Зелья мадам Примпернель','diagon','На витрине стоит флакон духов «Первое свидание». Для каждого прохожего они пахнут по-своему. Интересно, какой запах почувствуешь ты?'],
 ['Всё для квиддича','diagon','Чуть слышное жужжание за левым ухом, золотой отблеск в стекле… Продавец вздыхает и снова переворачивает табличку на двери. «Закрыто, ловим снитч».'],
 ['Паб «Белая виверна»','knockturn','У стойки пустуют два табурета. На одном выжжено «Хвост», на другом «Крылья». Из-под потолка сыплется штукатурка, и бармен поспешно ставит на стойку блюдце молока.'],
 ['Кафе мадам Паддифут','hogsmeade',null,'puddifoot'],
 ['Радио «Волшебное радиовещание»','london','Загорается красная лампа «В эфире». Диктор беззвучно показывает на записку у микрофона. «Если у вас сажа в носу, чихайте, пожалуйста, в перерыве».'],
 ['E.L.M — волшебные похороны и бальзамирование','knockturn',null,'elm'],
 ['Букмекерская контора «Мальсибер и сыновья»','knockturn',null,'mulciber']
];
const minigames={
 1:'barman',3:'books',4:'vault',5:'sweets',6:'files',7:'pipes',8:'press',
 9:'portrait',10:'family',11:'changes',12:'robes',13:'laundry',14:'burrow',
 15:'escape',16:'letter',17:'tray',18:'dice',20:'maze',21:'tiles',22:'relics',
 23:'bubbles',25:'owls',26:'vials',27:'snitch',28:'cups',30:'radio'
};
const network=rows.map(([name,region,story,game],index)=>({
 name,region,story,game:game||minigames[index+1],n:index+1
}));

// Flame centres and label widths in the supplied map (1350 × 940).
const areas={
 hogwarts:{title:'Хогвартс',mark:[592,213,106],gold:true},
 hogsmeade:{title:'Хогсмид',mark:[753,312,104]},
 sea:{title:'Северное море',mark:[1173,435,158],gold:true},
 knockturn:{title:'Лютный переулок',mark:[1087,567,190]},
 london:{title:'Лондон',mark:[889,633,96]},
 wiltshire:{title:'Уилтшир',mark:[678,699,110],gold:true},
 west:{title:'Западная Англия',mark:[468,757,184]},
 diagon:{title:'Косой переулок',mark:[988,757,168],gold:true}
};
for(const [id,area] of Object.entries(areas))area.stops=network.filter(p=>p.region===id);

// Map placements are percentages of the illustrations. Signs lead to the same destinations.
const maps={
 diagon:{sigil:'dia',ratio:1536/1024,size:8.3,points:{
  1:[13.55,89.1,null,[14.2,75.7,13.6,5.7]],
  2:[47.2,84.7,null,[47,73.4,11.5,5.6]],
  3:[21.93,59.45,null,[20.5,48.5,14.8,6]],
  4:[89.35,23.7,null,[89.2,8.6,12.6,5.8]],
  12:[34.15,39.45,null,[34.5,22.5,11.6,5.7]],
  24:[71.48,79.69,null,[72,69.4,10.6,5.7]],
  25:[58.0,57.2,null,[64.1,46.5,9.9,5.1]],
  26:[84.38,64.06,null,[83.2,44.2,16.1,6.2]],
  27:[56.7,28.7,null,[56.5,15.3,14.1,6]]
 }},
 hogwarts:{sigil:'hog',ratio:1586/992,size:9.4,points:{
  9:[45.7,36.3,'Хогвартс'],14:[15.5,67.3,'Хижина Хагрида'],
  19:[84,48.2,'Кабинет Слагхорна'],20:[73.6,75.2,'Тайная комната']
 }},
 knockturn:{sigil:'knock',ratio:1586/992,size:12.7,order:[22,31,32,28],points:{
  22:[17.4,77.9,'«Горбин и Бёрк»'],31:[45.55,59.9,'E.L.M',[45.45,41,15.2,6.6]],
  32:[82.45,37.5,'«Мальсибер и сыновья»',[82.1,20.5,18.3,8.8]],28:[83.1,78.7,'«Белая виверна»']
 }},
 west:{sigil:'west-hills',ratio:1585/992,size:11.25,order:[21,13],points:{
  21:[22.05,77.5,null,[22.05,91.1,26.4,6.9]],
  13:[77.48,69.4,null,[77.48,91.1,18.4,6.9]]
 }},
 london:{sigil:'clock-tower',ratio:1586/992,size:9.3,order:[16,6,7,8,30],points:{
  16:[18.6,36.3,'Кабинет премьер-министра'],
  6:[74.27,30.9,'Министерство магии'],
  7:[19.4,81.4,'Больница Святого Мунго'],
  8:[53.45,81.4,'«Ежедневный пророк»'],
  30:[83.45,81.4,'Волшебное радиовещание']
 }},
 hogsmeade:{sigil:'village',ratio:1586/992,size:8.65,order:[11,17,18,5,23,29],points:{
  11:[20.6,40.6,'Визжащая хижина'],
  17:[50.2,45.3,'«Три метлы»'],
  18:[82.15,46.5,'«Кабанья голова»'],
  5:[20.3,82.8,'«Сладкое королевство»'],
  23:[51.3,82.8,'Магазин «Зонко»'],
  29:[83.0,82.8,'Кафе мадам Паддифут']
 }},
 wiltshire:{sigil:'estate',ratio:1586/992,format:'.webp',size:14.7,points:{
  10:[50,75.6,'Малфой-мэнор']
 }},
 sea:{sigil:'sea-fort',ratio:1585/992,format:'.webp',size:15.9,points:{
  15:[49.65,74.75,'Азкабан']
 }}
};

return {number,sprite,network,areas,maps};})();
mods["catalog.js"]=(()=>{
const prizes=[
 {
  "n": 1,
  "place": "«Дырявый котёл»",
  "reward": "20 галлеонов",
  "gift": "Латунный ключ от комнаты № 7",
  "note": "Просили тихий номер. Нам дали тот, где шкаф поёт только по пятницам."
 },
 {
  "n": 2,
  "place": "Лавка волшебных палочек Олливандера",
  "reward": "+1 к атаке на один бой",
  "gift": "Волшебная палочка с камнем, который выбрал игрок",
  "note": "Первая подожгла портьеры. Вторая укусила продавца. А эта сразу попросилась к тебе."
 },
 {
  "n": 3,
  "place": "Книжный магазин «Флориш и Блоттс»",
  "reward": "Бесплатный пазл",
  "gift": "Закладка «Ещё одну главу»",
  "note": "Стоит сказать «я спать», и книга открывается на самом интересном месте."
 },
 {
  "n": 4,
  "place": "Банк «Гринготтс»",
  "reward": "100 галлеонов",
  "gift": "Крошечный сейф с последним галлеоном",
  "note": "На чёрный день. Или на вторник, если он опять будет таким, как прошлый."
 },
 {
  "n": 5,
  "place": "«Сладкое королевство»",
  "reward": "20 галлеонов",
  "gift": "Парные кульки Орлы и Раймонда",
  "note": "Вишнёвые я оставил тебе. За бордовые не ручаюсь."
 },
 {
  "n": 6,
  "place": "Министерство магии",
  "reward": "50 галлеонов",
  "gift": "Бумажный самолётик с печатью Министерства",
  "note": "Срочно. Лично в руки. Очень по тебе скучаю."
 },
 {
  "n": 7,
  "place": "Больница Святого Мунго",
  "reward": "+3 HP",
  "gift": "Флакон отборного хохота с мерной ложечкой",
  "note": "По три хихика после еды. В особо тяжёлые дни принимать вдвоём."
 },
 {
  "n": 8,
  "place": "Редакция «Ежедневного пророка»",
  "reward": "Бесплатная графика для заявки на нужного",
  "gift": "Газетная вырезка «Опровержение»",
  "note": "Вчера вместо «скучаю» было напечатано «занят». Редакция приносит извинения."
 },
 {
  "n": 9,
  "place": "Хогвартс",
  "reward": "Бесплатный пазл",
  "gift": "Живой портрет Полной Дамы",
  "note": "Пароль я забыл. Скажи, что от меня, она и так откроет."
 },
 {
  "n": 10,
  "place": "Малфой-мэнор",
  "reward": "Фон «Галерея Малфоев»",
  "gift": "Белый павлин с фамильным медальоном",
  "note": "Мой отец узнает об этом… Павлин уже пошёл докладывать."
 },
 {
  "n": 11,
  "place": "Визжащая хижина",
  "reward": "Фон «Полнолуние над Хогсмидом»",
  "gift": "Две колдографии хижины с семью отличиями",
  "note": "На одной из них в окне кто-то есть. Я очень надеюсь, что это ты."
 },
 {
  "n": 12,
  "place": "Магазин мадам Малкин",
  "reward": "Фон из каталога на выбор",
  "gift": "Бархатная мантия с потайным карманом",
  "note": "В левом кармане лежит комплимент. В правом ещё один, если первому не поверишь."
 },
 {
  "n": 13,
  "place": "«Нора» семейства Уизли",
  "reward": "20 галлеонов",
  "gift": "Сорок второй носок",
  "note": "Молли нашла его на дне корзины. Эван, можешь больше не пересчитывать!"
 },
 {
  "n": 14,
  "place": "Хижина Хагрида",
  "reward": "30 галлеонов",
  "gift": "Нюхлер в вязаной варежке",
  "note": "Попросил его найти самое дорогое. Теперь он от тебя не отлипает."
 },
 {
  "n": 15,
  "place": "Азкабан",
  "reward": "+1 к защите на один бой",
  "gift": "Серебряный медальон с тремя рунными кольцами",
  "note": "Поверни кольца. Внутри тот самый день, когда мы смеялись до слёз."
 },
 {
  "n": 16,
  "place": "Кабинет премьер-министра Великобритании",
  "reward": "20 галлеонов",
  "gift": "Секретное письмо, склеенное из девяти обрывков",
  "note": "Я восемь раз передумал это отправлять. В девятый пришлось искать клей."
 },
 {
  "n": 17,
  "place": "«Три метлы»",
  "reward": "30 галлеонов",
  "gift": "Поднос с двумя кружками сливочного пива",
  "note": "Обе донёс. Даже пену. Теперь твоя очередь произнести тост."
 },
 {
  "n": 18,
  "place": "«Кабанья голова»",
  "reward": "Переброс кубика",
  "gift": "Волшебные игральные кости",
  "note": "Если выпадут две шестёрки, ты идёшь со мной. Если нет, то я с тобой."
 },
 {
  "n": 19,
  "place": "Кабинет Горация Слагхорна",
  "reward": "30 галлеонов",
  "gift": "Котёл с бурлящим зельем",
  "note": "Из котла почему-то пахнет тобой. А по рецепту должно было получиться средство от икоты."
 },
 {
  "n": 20,
  "place": "Тайная комната",
  "reward": "Фон «Чернила при свечах»",
  "gift": "Дневник с проступающей надписью",
  "note": "Я вычеркнул все имена. Твоё каждый раз проступает заново."
 },
 {
  "n": 21,
  "place": "Годрикова впадина",
  "reward": "Парный фон «Соседи»",
  "gift": "Снежный шар с двумя домиками",
  "note": "Вчера между нашими калитками был нетронутый снег. Сегодня уже тропинка."
 },
 {
  "n": 22,
  "place": "«Горбин и Бёрк»",
  "reward": "40 галлеонов",
  "gift": "Парные зеркальца «Только между нами»",
  "note": "Второе у меня. Если опять увидишь, как я третий час пишу первое предложение, постучи."
 },
 {
  "n": 23,
  "place": "Магазин «Зонко»",
  "reward": "20 галлеонов",
  "gift": "Баночка мыльных пузырей «Лопни меня»",
  "note": "В каждом пузыре по ругательству. В чёрном записан голос декана."
 },
 {
  "n": 24,
  "place": "Аптека Джиггера",
  "reward": "+3 HP",
  "gift": "Зелье здоровья",
  "note": "На случай, если твоё «у меня всё под контролем» опять закончится в Мунго."
 },
 {
  "n": 25,
  "place": "Центр «Совы»",
  "reward": "Один подарок из каталога",
  "gift": "Совёнок в почтальонской фуражке",
  "note": "Попросили доставить лично в руки. Теперь он требует, чтобы его так и носили."
 },
 {
  "n": 26,
  "place": "Зелья мадам Примпернель",
  "reward": "40 галлеонов",
  "gift": "Духи «Первое свидание»",
  "note": "У меня пахнут дождём, твоим шарфом и пирогом, который мы так и забыли в духовке."
 },
 {
  "n": 27,
  "place": "Всё для квиддича",
  "reward": "30 галлеонов",
  "gift": "Золотой снитч в раскрытом футляре",
  "note": "Держи крепче. У меня на это ушло полдня и две вазы."
 },
 {
  "n": 28,
  "place": "Паб «Белая виверна»",
  "reward": "Переброс кубика",
  "gift": "Золотая монета с белой виверной",
  "note": "Спрятал под левым напёрстком. Остальные два поднимай для вида."
 },
 {
  "n": 29,
  "place": "Кафе мадам Паддифут",
  "reward": "Парный фон «Столик у окна»",
  "gift": "Торт «Сердце Хогсмида»",
  "note": "Вторую вилку мне принесли по ошибке. Но раз уж ты здесь…"
 },
 {
  "n": 30,
  "place": "Радио «Волшебное радиовещание»",
  "reward": "Графика в подпись с любимой пластинкой",
  "gift": "Карманное радио «Для одного слушателя»",
  "note": "Следующую песню просили передать человеку, который сейчас читает эту подпись."
 },
 {
  "n": 31,
  "place": "E.L.M — волшебные похороны и бальзамирование",
  "reward": "Фон «Семь свечей»",
  "gift": "Надгробие «Здесь покоится неловкая пауза»",
  "note": "Мы так долго молчали, что я уже всё организовал. Как дела?"
 },
 {
  "n": 32,
  "place": "Букмекерская контора «Мальсибер и сыновья»",
  "reward": "50 галлеонов",
  "gift": "Билет «Сто к одному» с четырьмя крошечными мётлами",
  "note": "Ставлю на то, что мы однажды закончим наш первый эпизод. Прошу, не разори меня."
 },
 {
  "n": 33,
  "place": "Все 32 камина",
  "reward": "500 галлеонов, ачивка «Хранитель каминной сети» и фон «Все огни Британии»",
  "gift": "«Домой»",
  "note": "Маленький камин под стеклянным колпаком. В зелёном пламени видна комната, в которой тебя ждут."
 }
];
const routes=[["Мне как обычно",[1,28,17,18]],["Совы отдыхают",[25,6,16,30]],["Плохая компания",[22,20,10,15]],["А дома уже ждут",[13,21,14]],["Хранитель каминной сети",[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32]]];

return {prizes,routes};})();
mods["wands.js"]=(()=>{
// The four choices are read from the same transparent illustration.
const stones=['Янтарь','Сапфир','Аметист','Изумруд'];
const offsets=[54,289,524,755];
const colours=['#ffb532','#45d8ff','#de87ff','#47f4a5'];
function wandArt(n){
 const position=100*offsets[n]/(1024-222);
 return '<span class="wand-art" aria-hidden="true" style="--tone:'+colours[n]+';background-position:50% '+position+'%"></span>';
}

function makeSequence(random=Math.random){
 // Three sparkles at first, then one new step on each pass.
 const sequence=[];
 for(let step=0;step<6;step++){
  const options=stones.map((_,idx)=>idx).filter(i=>i!==sequence.at(-1));
  sequence.push(options[Math.floor(random()*options.length)]);
 }
 return sequence;
}

function mountWands(visual,host,win){
 const sequence=makeSequence();
 let mode='ready', round=1, cursor=0, disposed=false;
 const rounds=sequence.length-2;
 const timers=new Set();
 const after=(ms,fn)=>{
  const id=setTimeout(()=>{timers.delete(id);if(!disposed) fn()},ms);
  timers.add(id);
  return id;
 };
 const clearTimers=()=>{for(const id of timers)clearTimeout(id);timers.clear()};
 const dialog=host.closest('dialog');
 const board=host.closest('.game-board');
 const size=()=>round+2;
 host.innerHTML=`
 <section class="wand-game" aria-label="Испытание на память">
   <div class="wand-round"></div>
   <h3 class="wand-title"></h3>
   <p class="wand-note" aria-live="polite" aria-atomic="true"></p>
   <div class="wand-rack" role="group" aria-label="Волшебные палочки">
    ${stones.map((stone,i)=>`<button type="button" class="wand-pad" style="--tone:${colours[i]}" aria-label="${i+1}. ${stone}" aria-keyshortcuts="${i+1}">
      <span class="wand-number" aria-hidden="true">${i+1}</span>${wandArt(i)}
    </button>`).join('')}
   </div>
   <div class="wand-line" aria-label="Ход раунда" role="group"></div>
   <div class="wand-footer">
    <button type="button" class="wand-start action"></button>
    <span class="wand-step" role="status" aria-live="polite"></span>
   </div>
 </section>`;
 const get=s=>host.querySelector(s);
 const game=get('.wand-game'), title=get('.wand-title'),note=get('.wand-note'),line=get('.wand-line');
 const meter=get('.wand-round'),action=get('.wand-start'),message=get('.wand-step');
 const pads=Array.from(host.querySelectorAll('.wand-pad'));
 const setMode=(next,heading,details,caption='')=>{
  mode=next;game.dataset.mode=next;
  meter.textContent='Раунд '+round+' из '+rounds;
  title.textContent=heading;note.textContent=details;
  action.hidden=!caption;message.hidden=!!caption;
  if(caption)action.textContent=caption;
  message.textContent='';
  for(const pad of pads){
   pad.setAttribute('aria-disabled',String(mode!=='input'));
   pad.tabIndex=mode==='input'?0:-1;
  }
 };
 const dots=()=>{
  line.innerHTML='<i></i>'.repeat(size());
  line.setAttribute('aria-label','0 из '+size());
 };
 const dark=()=>{
  for(const pad of pads)pad.classList.remove('lit','missed');
  visual.classList.remove('casting');
 };
 let pulse;
 const light=(n,ms)=>{
  clearTimeout(pulse);timers.delete(pulse);dark();
  const pad=pads[n];
  pad.classList.add('lit');
  visual.style.setProperty('--tone',colours[n]);
  visual.classList.add('casting');
  pulse=after(ms,dark);
 };
 const ready=()=>{
  dots();
  setMode('ready','Запомни вспышки','Посмотри, как загораются палочки, и нажми на них в том же порядке.','Начать');
 };
 const show=()=>{
  if(disposed||!['ready','retry','between'].includes(mode))return;
  clearTimers();dark();cursor=0;dots();
  setMode('show','Смотри внимательно','Запомни, в каком порядке загораются палочки.');
  if(board.getBoundingClientRect().bottom>innerHeight-6)board.scrollIntoView({block:'end',behavior:'instant'});
  let i=0;
  const flash=()=>{
   if(i===size()){
    dark();dots();
    setMode('input','Твоя очередь',matchMedia('(pointer:fine)').matches?'Нажимай на палочки или на клавиши 1–4.':'Повтори вспышки по порядку.');
    message.textContent='Выбрано 0 из '+size();
    if(document.activeElement===document.body||document.activeElement===dialog)pads[0].focus({preventScroll:true});
    return;
   }
   const n=sequence[i];
   light(n,590);
   message.textContent='Вспышка '+(i+1)+' из '+size()+' · '+stones[n];
   line.children[i].classList.add('on');
   i++;
   after(900,flash);
  };
  after(550,flash);
 };
 const choose=n=>{
  if(mode!=='input'||disposed)return;
  if(sequence[cursor]!==n){
   dark();pads[n].classList.add('missed');
   setMode('retry','Попробуй ещё раз','Мастер покажет ту же последовательность.','Повторить раунд');
   action.focus({preventScroll:true});
   return;
  }
  light(n,245);
  line.children[cursor].classList.add('on');
  ++cursor;
  line.setAttribute('aria-label',cursor+' из '+size());
  message.textContent='Выбрано '+cursor+' из '+size();
  if(cursor!==size())return;
  if(round<rounds){
   setMode('between','Верно!','В следующем раунде добавится одна вспышка.','Следующий раунд');
   action.focus({preventScroll:true});
  }else{
   setMode('won','Испытание пройдено!','Теперь выбери свою палочку.');
   light(n,760);
   after(1050,win);
  }
 };
 action.onclick=()=>{
  if(mode==='between')round++;
  show();
 };
 pads.forEach((pad,i)=>pad.onclick=()=>choose(i));
 const onKey=e=>{
  if(disposed||!dialog.open||mode!=='input'||e.ctrlKey||e.metaKey||e.altKey||e.repeat||!/^([1-4])$/.test(e.key))return;
  e.preventDefault();choose(Number(e.key)-1);
 };
 const onVisibility=()=>{
  if(document.hidden&&mode==='show'){
   clearTimers();dark();dots();
   setMode('retry','Продолжим?','Посмотри последовательность с начала раунда.','Показать вспышки');
  }
 };
 document.addEventListener('keydown',onKey);
 document.addEventListener('visibilitychange',onVisibility);
 ready();
 return ()=>{
  disposed=true;clearTimers();dark();
  document.removeEventListener('keydown',onKey);
  document.removeEventListener('visibilitychange',onVisibility);
 };
}

return {stones,colours,wandArt,makeSequence,mountWands};})();
mods["rewards.js"]=(()=>{
const {network,areas,number}=mods["network.js"];
const {prizes,routes}=mods["catalog.js"];
const {stones:stoneNames,colours}=mods["wands.js"];
const stones=['янтарём','сапфиром','аметистом','изумрудом'];
const backgrounds={10:['10'],11:['11'],20:['20'],21:['21a','21b'],29:['29a','29b'],31:['31'],33:['33']};
const link='<a href="#rewards" class="atlas-link rw-link"><img src="rewards/medal-6.png" alt="">Награды</a>';
const pageURL=location.protocol==='https:' ? new URL('./',document.baseURI).href : 'https://renegatjo-commits.github.io/safespace-floo/';
const dialog=document.createElement('dialog');
dialog.className='rw-dialog';
dialog.setAttribute('aria-labelledby','rw-heading');
document.body.append(dialog);
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
window.addEventListener('hashchange',()=>dialog.close());
const byN=n=>network[n-1];
function item(n,saved){
 // Older saves record the last flash in saved.wand, not a gift selection.
 const p=prizes[n-1],choice=saved.wandChoice;
 if(n===2&&Number.isInteger(choice)&&stones[choice])return {...p,stone:choice,gift:'Волшебная палочка с '+stones[choice],image:'rewards/wand-'+choice+'.png'};
 return {...p,image:'rewards/'+number(n)+'.png'};
}
const won=(saved,n)=>saved[byN(n).game]===true;
const count=(saved,list)=>list.filter(n=>won(saved,n)).length;
function attachLink(world){
 const nav=world.querySelector('.al-links,.gallery-bar')||document.querySelector('.jumpbar');
 if(!nav||nav.querySelector('.rw-link'))return;
 const before=nav.querySelector('.filter,.finish-count');
 if(before)before.insertAdjacentHTML('beforebegin',link);
 else nav.insertAdjacentHTML('beforeend',link);
}
function wandPicker(p){
 return '<fieldset class="rw-wands"><legend>Выбери палочку в подарок</legend><div>'+
  stoneNames.map((name,i)=>'<label style="--stone:'+colours[i]+'">'+
    '<input type="radio" aria-label="'+name+'" name="gift-wand" value="'+i+'" autocomplete="off"'+(p.stone===i?' checked':'')+'>'+
    '<img src="rewards/wand-'+i+'.png" alt="">'+name+'</label>').join('')+
  '</div></fieldset>';
}
function giftSummary(p){
 const wand=p.n===2;
 const label=wand&&p.stone===undefined?'Выбери палочку для BB-кода':p.gift;
 return (wand?'':'<img src="'+p.image+'" alt="">')+'<span><b>'+p.reward+'</b><br>'+label+'</span>'+
  (wand&&p.stone===undefined?'':'<span aria-hidden="true">›</span>');
}
function winGift(n,saved){
 const p=item(n,saved);
 return (n===2?wandPicker(p):'')+
 '<button class="rw-won" type="button" aria-haspopup="dialog"'+(n===2&&p.stone===undefined?' disabled':'')+'>'+giftSummary(p)+'</button>';
}
function bindPrize(target,n,saved,refresh,persist){
 const card=target.querySelector('.rw-won');
 card.onclick=()=>openGift(n,saved,true);
 if(n===2){
  target.querySelectorAll('.rw-wands input').forEach((radio,i)=>{
   radio.onchange=()=>{
    if(!radio.checked)return;
    saved.wandChoice=i;
    persist();
    card.disabled=false;
    card.innerHTML=giftSummary(item(n,saved));
    refresh();
   };
  });
 }
 return ()=>{
  const p=item(n,saved);
  if(n===2&&p.stone===undefined)return null;
  const lines=['[b]Подтверждение поручения[/b] — ','[b]Награда[/b] '+p.reward,
  '[b]Подарок[/b] '+p.gift,
  '[img]'+pageURL+forumImage(p.image)+'[/img]'];
  if(n!==29)lines.push('[b]Кому[/b] — ','[b]Записка[/b] — ');
  return lines.join('\n');
 };
}
const close='<button type="button" class="rw-close" aria-label="Закрыть" autofocus>×</button>';
function popup(html){
 dialog.innerHTML='<div class="rw-body">'+close+html+'</div>';
 dialog.querySelector('.rw-close').onclick=()=>dialog.close();
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function makeBanner(n){
 const radio=n===30;
 const editor=dialog.querySelector('.rw-studio');
 editor.innerHTML='<summary>'+(radio?'Сделать подпись с пластинкой':'Оформить объявление')+'</summary><label>'+(radio?'Исполнитель':'Кого ищем')+'<input maxlength="55" placeholder="'+(radio?'Любимая группа':'Имя персонажа')+'"></label><label>'+(radio?'Композиция':'Текст заявки')+'<input maxlength="90" placeholder="'+(radio?'Название песни':'Кем мы друг другу приходимся')+'"></label><img width="1200" height="270" alt="'+(radio?'Подпись с пластинкой':'Объявление в газете')+'">';
 const [first,second]=editor.querySelectorAll('input'),preview=editor.querySelector('img'),cv=document.createElement('canvas'),bg=new Image();
 cv.width=1200;cv.height=270;
 const ctx=cv.getContext('2d');
 function paint(){
  if(!bg.naturalWidth)return;
  ctx.drawImage(bg,0,0,1200,270);ctx.textAlign='center';ctx.textBaseline='middle';
  function line(text,y,size,color,weight=''){
   ctx.fillStyle=color;
   do{ctx.font=weight+' '+size--+'px Georgia, serif'}while(ctx.measureText(text).width>648&&size>15);
   ctx.fillText(text,747,y,648);
  }
  ctx.shadowColor='#030c0a';ctx.shadowBlur=6;
  line(radio?'В О Л Ш Е Б Н О Е   Р А Д И О':'Е Ж Е Д Н Е В Н Ы Й   П Р О Р О К',60,21,'#e9bf7c');
  line(first.value.trim()||(radio?'Для одного слушателя':'Разыскивается волшебник'),130,54,'#fff0c8','bold');
  line(second.value.trim()||(radio?'Поставьте нашу пластинку':'Подробности в редакции'),202,36,'#ffdea6','italic');
  preview.src=cv.toDataURL();
 }
 bg.onload=paint;bg.src='rewards/banner-'+n+'.jpg';
 first.oninput=second.oninput=paint;
}
function wallSection(walls,label){
 if(!walls)return '';
 const name=label.match(/фон «([^»]+)»/i)?.[1]||label;
 const samples=walls.map((f,i)=>{
  const title=name+(walls.length>1?' · '+(i+1):'');
  const src='rewards/forum/bg-'+f+'.jpg';
  return '<div class="rw-wall"><div class="rw-picture">'+
   '<img src="'+src+'" srcset="'+src+' 1x, rewards/bg-'+f+'.jpg 2x" alt="'+title+'" width="250" height="408">'+
   '<span aria-hidden="true"><b>'+title+'</b></span></div>'+
   '<button class="rw-address" type="button" data-src="'+src+'">Скопировать ссылку</button>'+
   '<input type="text" aria-label="Ссылка на фон '+title+'" hidden readonly></div>';
 });
 return '<section class="rw-backgrounds" aria-label="Фоны профиля">'+
 '<div class="rw-modes" role="group" aria-label="Вид фона"><button type="button" aria-pressed="true">Целиком</button><button type="button" aria-pressed="false">В профиле</button></div>'+
 '<label class="rw-height" hidden>Высота профиля <output>460 пикс.</output><input type="range" min="408" max="620" value="460" aria-label="Высота профиля в пикселях"></label>'+
 '<div class="rw-walls">'+samples.join('')+'</div><a class="rw-try" target="_blank" rel="noopener noreferrer" href="https://safespace.rusff.me/viewtopic.php?id=1220">Открыть примерочную на форуме</a></section>';
}
function enableWalls(){
 const box=dialog.querySelector('.rw-backgrounds');
 const modes=box.querySelectorAll('.rw-modes button');
 const control=box.querySelector('.rw-height'),height=control.querySelector('input');
 height.oninput=()=>{
  const h=Number(height.value);
  box.style.setProperty('--rw-height',h);
  control.querySelector('output').textContent=h+' пикс.';
 };
 modes.forEach((mode,i)=>mode.onclick=()=>{
  box.classList.toggle('rw-profile-view',i===1);
  control.hidden=i!==1;
  modes.forEach(other=>other.setAttribute('aria-pressed',String(other===mode)));
 });
 box.querySelectorAll('.rw-address').forEach(button=>{
  button.onclick=async()=>{
   const address=pageURL+button.dataset.src;
   const field=button.nextElementSibling;
   try{
    await navigator.clipboard.writeText(address);
    field.hidden=true;button.textContent='Ссылка скопирована';
    clearTimeout(button.resetLabel);
    button.resetLabel=setTimeout(()=>{button.textContent='Скопировать ссылку'},2400);
   }catch{
    field.hidden=false;field.value=address;field.focus();field.select();
   }
  };
 });
}
const forumImage=image=>image.replace('rewards/','rewards/forum/');
function openGift(n,saved,fromGame=false){
 const p=item(n,saved),pt=byN(n),walls=backgrounds[n],final=n===33;
 const task=final?'Все 32 камина':areas[pt.region].title+' • № '+number(n);
 const bg=wallSection(walls,p.reward);
 popup('<div class="rw-kicker">'+task+'</div><h2 id="rw-heading">'+p.place+'</h2>'+
 '<img class="rw-big" src="'+p.image+'" alt=""><h3>'+p.gift+'</h3><div class="rw-amount">'+p.reward+'</div><blockquote>'+p.note+'</blockquote>'+
 (n===2&&!fromGame?'<div class="rw-stones">'+stoneNames.map((gem,i)=>'<span><img src="rewards/wand-'+i+'.png" alt="">'+gem+'</span>').join('')+'</div>':'')+
 bg+([8,30].includes(n)?'<details class="rw-studio"></details>':'')+
 (fromGame?'<a class="rw-go" href="#rewards">К каминной полке</a>':final?'':'<a class="rw-go" href="#'+pt.game+'">'+(won(saved,n)?(n===2?'Выбрать палочку для BB-кода':'К поручениям и BB-коду'):'Перейти к игре')+' ›</a>'));
 if(walls)enableWalls();
 if(n===8||n===30)makeBanner(n);
}
function showMedal(i,saved){
 const [title,list]=routes[i],num=count(saved,list),complete=num===list.length;
 popup('<div class="rw-kicker">'+(complete?'Все игры маршрута пройдены':'Неигровая ачивка')+'</div><h2 id="rw-heading">'+title+'</h2><img class="rw-big medal" src="rewards/medal-'+(i+1)+'.png" alt="">'+
 '<p class="rw-amount">Игр пройдено • '+num+' из '+list.length+'</p>'+
 (i===4?'<p class="rw-end">За полное прохождение полагаются ещё 500 галлеонов, фон «Все огни Британии» и подарок «Домой».</p><button class="rw-go" id="rw-final">Рассмотреть финальную награду</button>':'')+
 '<div class="rw-list">'+list.map(n=>'<button data-visit="'+n+'"><span>'+number(n)+'</span>'+byN(n).name+'<span>›</span></button>').join('')+'</div>');
 dialog.querySelectorAll('[data-visit]').forEach(b=>b.onclick=()=>openGift(+b.dataset.visit,saved));
 if(i===4)dialog.querySelector('#rw-final').onclick=()=>openGift(33,saved);
}
function showShelf(world,saved){
 world.innerHTML='<nav class="gallery-bar rw-nav"><a class="atlas-link" href="#britain">‹ Карта Британии</a><a class="atlas-link" href="#atlas">Атлас каминов</a><a class="atlas-link" href="#scenes">Галерея</a></nav>'+
 '<section class="rw-shelf"><header class="rw-head"><div class="rw-kicker">Каминная сеть &nbsp; ✦ &nbsp; Safe Space</div><h1>На каминной полке</h1><p>Загляни в любой камин, пройди игру и выполни одно из двух поручений. Скопируй BB-код, добавь подтверждение и ссылки на два поста. Размести отчёт на форуме.</p></header>'+
 '<div class="rw-progress"></div><div class="rw-medals"></div>'+
 '<div class="rw-tools"><h2>Подарки и награды</h2><label class="filter"><select aria-label="Регион"><option value="">Вся Британия</option>'+Object.entries(areas).map(([k,a])=>'<option value="'+k+'">'+a.title+'</option>').join('')+'</select></label>'+
 '<label class="filter"><select aria-label="Статус"><option value="">Все камины</option><option value="done">Игра пройдена</option><option value="open">Игра не пройдена</option></select></label></div>'+
 '<div class="rw-grid"></div><p class="rw-foot">Подарок и награду за каждый камин можно получить один раз. Карта сохраняет только игровой прогресс. Поручения проверяет и награды выдаёт администрация форума.</p></section>';
 const [place,filter]=world.querySelectorAll('.rw-tools select');
 const grid=world.querySelector('.rw-grid');
 function paint(){
  world.querySelector('.rw-progress').innerHTML='<span>Игр пройдено <b>'+network.filter(p=>won(saved,p.n)).length+'/32</b></span>';
  world.querySelector('.rw-medals').innerHTML=routes.map(([name,ids],i)=>{
    const x=count(saved,ids),ok=x===ids.length;
    return '<button data-route="'+i+'" class="'+(ok?'rw-done':'')+'"><img src="rewards/medal-'+(i+1)+'.png" alt=""><span>'+name+'</span><small>Игр пройдено · '+x+' / '+ids.length+'</small></button>';
  }).join('');
  world.querySelectorAll('[data-route]').forEach(b=>b.onclick=()=>showMedal(+b.dataset.route,saved));
  display();
 }
 function display(){
  const filtered=network.filter(p=>(!place.value||p.region===place.value)&&(!filter.value||filter.value===(won(saved,p.n)?'done':'open')));
  const items=filtered.map(p=>p.n);
  if(!place.value&&!filter.value)items.push(33);
  grid.innerHTML=items.map(n=>{
   const p=item(n,saved),done=n!==33&&won(saved,n);
   return '<button class="rw-cell'+(done?' rw-done':'')+(n===33?' rw-ultimate':'')+'" data-gift="'+n+'"><span class="rw-index">'+(n===33?'Финал':'№ '+number(n))+'</span><span class="rw-state">'+(done?'Игра пройдена':'')+'</span><img loading="lazy" src="'+p.image+'" alt=""><span class="rw-title">'+p.place+'</span><span class="rw-caption">'+p.gift+'</span><b>'+(n===33?'500 галлеонов, фон и ачивка':p.reward)+'</b></button>';
  }).join('')||'<p class="rw-empty">Здесь пока пусто. Выбери другой регион или статус.</p>';
  grid.querySelectorAll('[data-gift]').forEach(b=>b.onclick=()=>openGift(+b.dataset.gift,saved));
 }
 place.onchange=filter.onchange=display;paint();
 return paint;
}

return {attachLink,winGift,bindPrize,showShelf};})();
mods["quests.js"]=(()=>{
// Keep links to a specific thread separate from lists of episodes, diaries and profiles.
const topic=id=>'https://safespace.rusff.me/viewtopic.php?id='+id;
const forum=id=>'https://safespace.rusff.me/viewforum.php?id='+id;
const destinations={
 gifts:topic(22),
 // Numbered threads are replaced over the course of the event.
 thoughts:forum(10),
 flood:forum(10),
 play:forum(8),
 episodes:forum(8),
 bio:forum(14),
 archive:forum(18),
 quotes:topic(113),
 diaries:forum(25),
 letters:topic(418),
 bets:topic(1329),
 bank:topic(20),
 mask:topic(107),
 facts:topic(1168),
 assoc:topic(347),
 achievements:topic(21),
 beans:topic(1325),
 thanks:topic(442),
 gameStart:topic(7),
 chat:topic(913),
 mages:topic(344),
 memes:topic(64),
 powers:topic(1199),
 discussion:topic(1160),
 collage:topic(1312),
 playlist:topic(93),
 puzzle:topic(45),
 food:topic(1356),
 photos:topic(268),
 bottle:forum(7)
};

// Inline references are shared by the choice panel and its BBCode.
const tasks={
 relics:[
  "Составь привлекательное рекламное объявление о продаже проклятого артефакта. Запрещено врать, но разрешено очень грамотно недоговаривать. Объявление можно разместить в [мыслительной|thoughts].",
  "Найди в [подарках|gifts] предмет, который является магическим артефактом или мог бы им оказаться. Подари его кому-то и коротко подпиши, для чего пригодится этот подарок."
 ],
 cups:[
  "Принеси в [мыслительную|thoughts], [флуд|flood] или [пост|play] три совершенно невероятные сплетни о персонажах форума или своём персонаже. Пусть одну из них действительно можно будет подтвердить фактами из [биографий|bio] или [игровых эпизодов|episodes].",
  "Найди в [игровых постах|play] трёх разных персонажей по одной реплике и составь из них диалог, после которого в пабе совершенно точно началась бы драка. Принеси его в [цитаты|quotes] или [мыслительную|thoughts]."
 ],
 elm:[
  "Напиши шуточную эпитафию своему персонажу, основываясь на событиях его последнего [игрового поста|play]. Опубликуй её в [мыслительной комнате|thoughts], в [дневнике|diaries] или добавь к себе в [пост|play].",
  "Составь завещание своего персонажа. Распредели между пятью разными персонажами форума его имущество, долги, обязанности и совершенно бесполезные вещи. Добавь завещание к себе в [пост|play] либо выложи во [флуде|flood] и отметь этих персонажей."
 ],
 mulciber:[
  "Сделай три ставки в [мыслительной комнате|thoughts] или во [флуде|flood] на события, которые могут произойти в ближайшее время на форуме. Кто первым напишет десять постов, кто поссорится, а кто неожиданно поцелуется?",
  "Поспорь с кем-то в [посте|play] от имени персонажа на деньги, желание или ещё какой-то выигрыш."
 ],
 barman:[
  "Загляни во [флуд|flood] и угости пятерых игроков напитками, которые, по твоему мнению, им подходят. К каждому напитку приложи небольшое объяснение.",
  "Напиши в [мыслительной|thoughts], в [письме|letters] или в [посте|play] жалобу на проживание в «Дырявом котле» от лица своего персонажа. В жалобе обязательно должны фигурировать другой постоялец, одно магическое существо и предмет мебели."
 ],
 ollivander:[
  "Подбери трём персонажам форума совершенно необычные волшебные палочки, используя нестандартные материалы для самих палочек и их сердцевин. Объясни свой выбор. Напиши об этом во [флуде|flood], упомянув этих персонажей.",
  "Напиши в [посте|play], как твой персонаж по какой-то причине справляется с бытовыми делами без волшебной палочки."
 ],
 books:[
  "Выбери любой чужой [игровой эпизод|episodes] и, ориентируясь исключительно на его название, напиши во [флуде|flood] аннотацию к нему, как к книге. Отметь участников эпизода.",
  "Придумай пять названий книг, которые могли бы написать персонажи форума. Отметь авторов и укажи жанры. Напиши об этом во [флуде|flood] или в [посте|play]."
 ],
 vault:[
  "Запишись в [гоблинские ставки|bets].",
  "Сходи в [банк|bank] и забери деньги, положенные тебе за посты, или сделай заказ на что-нибудь."
 ],
 robes:[
  "Сыграй [под маской|mask].",
  "Напиши приятное послание последнему отписавшемуся во [флуде|flood] игроку."
 ],
 apothecary:[
  "Принеси в [тему любопытных фактов|facts] пять интересных фактов о растениях, грибах или животных, которые потенциально могли бы пригодиться в зельеварении.",
  "Принеси ассоциацию на что-то или кого-то из игры в [тему ассоциаций|assoc]."
 ],
 owls:[
  "Отправь приятные сезонные или новогодние [подарки|gifts] трём игрокам, с которыми ты редко общаешься или ещё ни разу не играл.",
  "Напиши в [игровые письма|letters] письмо другому персонажу от лица своего персонажа. Замени пять слов кляксами так, чтобы из-за них смысл написанного стал понятен с трудом."
 ],
 vials:[
  "Напиши в [посте|play] или [письме|letters] положительный или негативный отзыв на приобретённое косметическое зелье, которое сработало слишком буквально.",
  "Духи «Первое свидание» пахнут для каждого по-своему. Назови три запаха, которые уловил бы твой персонаж, и расскажи, какое воспоминание вызывает каждый из них. Напиши об этом в [дневнике|diaries] или в [мыслительной|thoughts]."
 ],
 snitch:[
  "Опиши в своём [посте|play] происходящее так, словно ты комментатор финала чемпионата мира по квиддичу. Минимум 200 символов.",
  "Забери новую [ачивку|achievements]."
 ],
 sweets:[
  "Съешь [конфетку Берти Боттс|beans].",
  "Подбери своему соигроку сладости, которыми ты бы его угостил. На каждую букву его имени должно начинаться название лакомства. Можно использовать существующие и придуманные сладости. Напиши об этом во [флуде|flood], отметив его."
 ],
 changes:[
  "Почему по ночам в Визжащей хижине кричат? Придумай три версии. Одну рассказывает первокурсник, вторую — хозяин паба, а третью — призрак. Поделись ими во [флуде|flood] или в [мыслительной|thoughts].",
  "Твой персонаж слышит, как в пустой хижине кто-то шепчет его имя. Опиши, как он ищет выход в темноте, только через звуки, запахи и прикосновения. Добавь сцену в [дневник|diaries] или [игровой пост|play]."
 ],
 tray:[
  "Произнеси в [благодарностях и посвящениях|thanks] три тоста в честь трёх разных игроков форума. Каждый тост должен быть посвящён чему-то конкретному, за что ты ценишь этого человека.",
  "Напиши в [посте|play], [дневнике|diaries], [письме|letters] или [мыслительной|thoughts] пять признаний, которые твой персонаж мог бы сделать исключительно после изрядного количества выпитого сливочного пива или огневиски."
 ],
 dice:[
  "Найди в чужих [игровых постах|play] три пары совершенно не связанных между собой реплик, которые могли бы стать паролями и отзывами для тайной организации.\n— Вы тоже считаете, что овсянка сегодня подгорела?\n— Моя бабушка умерла при совершенно иных обстоятельствах.",
  "Расширяем круг знакомств. [Открой эпизод|gameStart] с персонажем, с которым тебе до этого не доводилось играть."
 ],
 bubbles:[
  "Поделись во [флуде|flood] или [мыслительной комнате|thoughts] забавной ситуацией, которая происходила в твоей ролевой жизни.",
  "Оставь в [домовом чате Хогвартса|chat] запись о том, как твой персонаж стал жертвой розыгрыша или его организатором."
 ],
 puddifoot:[
  "Составь три неожиданные романтические пары из [персонажей форума|bio], которые не состоят в отношениях друг с другом. Объясни, почему у них могло бы что-нибудь получиться и почему они, вероятнее всего, расстанутся.",
  "Подари кому-то романтический [подарок|gifts]."
 ],
 files:[
  "Перепись населения! Оставь цифру в теме [«Волшебницы против Волшебников #1»|mages].",
  "Используй имя своего персонажа в качестве аббревиатуры нового подразделения Министерства магии. Расшифруй название и расскажи, чем занимаются сотрудники. Например, ЭВАН — Экспертное ведомство аномальных неприятностей. Можно написать в [мыслительной|thoughts]."
 ],
 pipes:[
  "Срочная юмористическая помощь! Принеси в [мемошную|memes] смешной мем, способный спасти в тяжёлый день.",
  "Это не здорово… Придумай суперспособность в игре [«А мой брат летать умеет!»|powers]."
 ],
 press:[
  "Выбери три чужих [игровых эпизода|episodes] и придумай для каждого максимально скандальный газетный заголовок, формально не искажающий произошедших событий.",
  "Напиши вопрос герою «Пяти вечеров»."
 ],
 letter:[
  "Ответь на вопрос в [дискуссионном клубе|discussion].",
  "Жизнь волшебников всегда необычна! Принеси в [коллажную мастерскую|collage] коллаж, рассказывающий об обычной жизни твоего персонажа."
 ],
 radio:[
  "Принеси последнюю понравившуюся песню в [плейлист|playlist].",
  "Из песни слов не выкинешь. Попроси во [флуде|flood] кого-то назвать пять случайных слов и используй их в своём [посте|play]. Единственное требование — эти слова должны быть в ходу в Британии 70-х."
 ],
 portrait:[
  "Изучи последние три [игровых поста|play], которые тебе написали один или несколько соигроков. За поступки их персонажей начисли очки их бывшим факультетам или сними с них очки. Напиши об этом в [мыслительной|thoughts] или во [флуде|flood].",
  "Собери [пазл|puzzle]."
 ],
 burrow:[
  "Выбери опасное магическое существо и составь объявление о поиске для него заботливых хозяев. Постарайся описать все его недостатки с максимально положительной стороны. Выложи это в [мыслительную|thoughts], в [дневник|diaries] или добавь в свой [пост|play].",
  "Поделись рецептом любимого домашнего блюда в теме [«Здрасти, гастроСТРАСТИ»|food]."
 ],
 classroom:[
  "Поделись в [мыслительной|thoughts] или во [флуде|flood] одним своим маленьким достижением за последний месяц.",
  "Поставь лайки пяти чужим [игровым постам|play]."
 ],
 maze:[
  "Напиши запись в [дневнике|diaries] или создай его.",
  "Напиши пять с-с-сообщений во [флуде|flood] на змеином языке, ис-с-спользуя как можно больше букв «с-с-с-с». Это должен быть диалог с кем-то. Спам не засчитывается!"
 ],
 laundry:[
  "Наведи порядок в Омуте памяти в своей [анкете|bio]!",
  "Выбери три маггловских предмета и опиши их назначение от лица чистокровного волшебника, который впервые видит эти вещи и абсолютно уверен в правильности своих выводов. Добавь это в [пост|play] или выложи в [мыслительную|thoughts] или [дневник|diaries]."
 ],
 tiles:[
  "Принеси уютное фото в [«Фотографии и колдографии»|photos].",
  "Назови во [флуде|flood] и отметь двух персонажей форума, которых хотел бы иметь в качестве соседей. Объясни свой выбор."
 ],
 family:[
  "Напиши в [мыслительной комнате|thoughts] или в [посте|play] какую-то негативную мысль, но вежливо и изящно, как сформулировал бы её аристократ.",
  "Напиши в [мыслительной|thoughts] сообщение, заканчивающееся словами «Мой отец узнает об этом…»."
 ],
 escape:[
  "Найди в уже сыгранных [эпизодах|archive] своего персонажа три счастливых момента, воспоминания о которых помогли бы ему вызвать Патронуса. Принеси цитаты из постов в [тему цитат|quotes].",
  "Поцелуй кого-то в [бутылочке|bottle] или будь поцелованным."
 ]
};

const reference=/\[([^\[\]|]+)\|(\w+)\]/g;
function taskBB(id,index){
 return tasks[id][index].replace(reference,(_,label,key)=>'[url='+destinations[key]+']'+label+'[/url]');
}
function renderText(node,text){
 let offset=0;
 for(const match of text.matchAll(reference)){
  const [,label,key]=match;
  const link=document.createElement('a');
  link.href=destinations[key];link.target='_blank';link.rel='noopener noreferrer';
  link.textContent=label;
  node.append(text.slice(offset,match.index),link);
  offset=match.index+match[0].length;
 }
 node.append(text.slice(offset));
}
function mountTasks(host,id,choice,select){
 const heading=document.createElement('legend');
 heading.textContent='Выбери одно поручение';
 host.append(heading);
 tasks[id].forEach((text,i)=>{
  const label=document.createElement('label');
  label.className='errand';
  const radio=document.createElement('input');
  radio.type='radio';radio.name='errand';radio.value=i+1;
  radio.checked=i===choice;
  radio.onchange=()=>{if(radio.checked)select(i)};
  const mark=document.createElement('span');
  mark.className='errand-mark';mark.setAttribute('aria-hidden','true');
  mark.textContent=i+1;
  const body=document.createElement('span');
  renderText(body,text);
  // Following an inline link is also a choice, even with keyboard activation.
  body.addEventListener('click',event=>{
   if(event.target.closest('a')&&!radio.checked){radio.checked=true;select(i)}
  });
  label.append(radio,mark,body);
  host.append(label);
 });
 select(choice);
}

return {destinations,tasks,taskBB,mountTasks};})();
mods["people.js"]=(()=>{
// Each row follows the people in the photograph, from left to right.
// Percent of image: head centre x/y, radii x/y, torso base x/y and half-width.
const people = {
  1: [
    ["Карадок Дирборн",17.5,21,10.2,13.5,17.1,60.8,17.4],
    ["Ноа Лангарм",35.1,14.6,6.9,11.2,34.5,40.4,9.4],
    ["Джон Долиш",56,20,7.4,12.5,55.8,57.7,16.6],
    ["Виктор Шерборн",88.3,27.7,9.1,14.4,87.4,61.7,15.8]
  ],
  2: [
    ["Гаррик Олливандер",36.9,20,12,14.5,33.3,79.1,20.7],
    ["Джон Говард Хьюз",84.8,24.3,9.1,11.9,83.5,78.1,16.5]
  ],
  3: [
    ["Грэм Пэджетт",25.4,15.2,10.3,15.6,18.9,44.8,14.9],
    ["Симона Фиорелли",51.5,19.6,11.2,15.4,49.8,45.2,16],
    ["Тристиан Гринграсс",74.5,16,8.6,14.4,81.8,44.6,14.8]
  ],
  4: [
    ["Кайл Уилкис",28.3,12.7,8.8,13.1,21.8,35.4,21.1],
    ["Кассиан Август Бёрк",50.9,11.5,4,5,51.4,34.8,8.3],
    ["Дирк Крессвел",79.2,17.5,8.6,14,80.3,35.4,21.5]
  ],
  5: [
    ["Орла Флинн Булстроуд",28.5,19.6,12.5,16.5,17.1,38.3,14.2],
    ["Раймонд Пиритс",70.9,16.2,13.2,17.1,84.3,38.1,15.4]
  ],
  6: [
    ["Далия Шафик",16,19.8,8.3,13.7,12.2,48.3,13.1],
    ["Джудит Миллиган",37.7,20.8,8,12.7,36.8,48.3,11.4],
    ["Дарклиан Кэллай Эйвери",60,16.7,7.8,12.9,62.2,48.3,14],
    ["Джорджи Роуэн Калпепер",84.7,23.8,8.7,12.2,87.4,48.3,12.6]
  ],
  7: [
    ["Янус Тики",19.4,17.9,6.8,11.3,8.8,49.4,8.5],
    ["Эммелина Вэнс",49.7,16.9,7.5,12.1,46.5,29.6,13.1],
    ["Гелберт Сплин",66.8,14,6.9,10.8,68.6,34.9,12.7],
    ["Дамокл Белби",84.3,16.3,8.35,12.1,92,49,9.3]
  ],
  8: [
    ["Ксенофилиус Лавгуд",24.3,18.3,8,11.5,18.3,54,14.3],
    ["Эмма Сквиггл",46.2,22.3,10.2,13.3,47.1,54,15.1],
    ["Гилдерой Локхарт",71.9,18.2,7.1,11.9,77.4,54.3,14.5]
  ],
  9: [
    ["Поппи Помфри",17.8,14.8,8,11.9,11.2,81.5,11.5],
    ["Обсидиан Эйвери",47.5,13.3,8,11.9,46.3,30.8,20],
    ["Жозефина Гамп",78.2,18.7,9.5,12.5,88,81,10.9]
  ],
  10: [
    ["Люциус Малфой",15.1,21.9,9.8,15,14.9,84.6,14.2],
    ["Беллатрикс Лестрейндж",30.8,29.6,8.6,12.9,37.7,81.9,8.5],
    ["Рудольфус Лестрейндж",47.5,19.4,6.6,11.7,48.9,67.3,6.6]
  ],
  11: [
    ["Ремус Люпин",16.9,14.4,9.7,14.4,8.6,49,8.5],
    ["Сириус Блэк",38.3,22.3,11.5,14.2,31.8,49.8,16.3],
    ["Марлин МакКиннон",60,25.6,10.2,14.4,62.8,49.6,15.5],
    ["Питер Петтигрю",82.6,23.5,9.8,15.4,89.2,49.2,9.4]
  ],
  12: [
    ["Ларунда Руквуд",15.7,18.5,10,14,13,50,14],
    ["Элизабет Блэквуд",49.4,15.1,10.5,14.4,48,50,18],
    ["Ванесса Мур",79,17.8,10.6,14.8,81,50,17]
  ],
  13: [
    ["Гидеон Пруэтт",23.7,17.5,9.4,13,10.3,65.2,12.3],
    ["Молли Уизли",39.3,29.8,10.7,13.8,35.4,68.2,13.4],
    ["Артур Уизли",62.6,24.5,8.7,14.1,65.1,67.9,16],
    ["Чарити Бербидж",85.6,28.4,9.7,12.5,91.3,65.7,9.3]
  ],
  14: [
    ["Ипполит Скамандер",13.7,14.3,6.6,10.2,11.3,48.8,11.6],
    ["Роуз Харланд",37.1,25.7,9.3,12.1,35.7,50.7,14.3],
    ["Вальдес Фоули",55.6,13.2,9,10.9,61.4,49.8,11.4],
    ["Тильда Фоули",85.1,18.8,8.7,11.6,83.4,45,10.9]
  ],
  15: [
    ["Натаниэль Нотт",15,32,6.2,9,11.5,98,11.5],
    ["Дементор",50.4,15.2,9.1,13.6,50,28.2,24]
  ],
  16: [
    ["Миллисент Бэгнольд",34.3,14.8,12.1,15.4,30.9,46.3,19.9],
    ["Эллен Рейн",65.7,17.9,11.6,15.4,69.3,46.1,19.9]
  ],
  17: [
    ["Итан Синклер",14,34.5,11.1,17.3,13.7,66.8,16.6],
    ["Габриэль Лавгуд",33.1,18.9,10.3,17.3,36.4,63,10.1],
    ["Уиспер Уисп",60.9,30.7,11.1,16.4,55.9,63,15],
    ["Эван Розье",85.4,29.5,8.7,15.7,86.9,65.7,16]
  ],
  18: [
    ["Фенрир Сивый",24.3,22.3,7.9,9.3,28.3,53.2,21.1],
    ["Фебус Хоулинг",76.5,22.3,9.7,10.6,73,53,18.3]
  ],
  19: [
    ["Гораций Слагхорн",34.6,12.7,7.6,11.4,32.7,39.6,18.9],
    ["Нефтида Эйвери",65.1,18.4,7.7,12,67.3,39.6,14.6]
  ],
  20: [
    ["Йозеф фон Вейгель",77.9,14.6,9.4,14.5,87.6,80,13]
  ],
  21: [
    ["Лили Поттер",29,19.6,10.7,15.2,25.6,55.5,21.1],
    ["Джеймс Поттер",68.3,17.7,10,17,72.9,55.7,23.7]
  ],
  22: [
    ["Аулус Целер Бёрк",16,15.36,6.29,11.25,8.71,75,9.29],
    ["Теяла МакФасти",31.14,18.93,6.71,10.54,24.43,57.14,4.43],
    ["Вивьен Эшборн",50,12.14,7,10.71,49.43,31.25,12.71],
    ["Эммет Уолш",71.57,13.93,6.14,10.54,78.14,55.71,7.29],
    ["Кориолан Лавгуд",86.43,16.07,6.43,11.25,92.86,74.29,6.57]
  ],
  23: [
    ["Барти Крауч-младший",27.7,24,10.6,17.1,17.9,91,18.7],
    ["Арнольд Селвин",75.7,28.2,12.2,16.3,82,89.5,17.5]
  ],
  24: [
    ["Петуния Эванс",24.29,37,8.43,8.57,21.14,63.86,13.57],
    ["Арсениус Джиггер",46.57,32.14,6.71,8.71,49.86,68.57,13],
    ["Тихон Фролов",73.29,32.57,8.71,9.29,77.71,54.57,13.57]
  ],
  25: [
    ["Регулус Блэк",33.43,13.39,10.29,13.57,30.57,33.57,17.29],
    ["Джулия Уайт",67,15.54,9,13.04,68.71,32.86,14.57]
  ],
  26: [
    ["Жизель Долохова",33,20.18,11.43,15.89,25.71,37.86,15],
    ["Антонин Долохов",71,15.18,9.29,15.36,73.43,37.32,21.71]
  ],
  27: [
    ["Лорин Морган",19.86,33.39,8.57,11.79,14.14,66.61,12.86],
    ["Гвендолин Морган",44,28.75,12.43,14.11,48.57,67.14,17.86],
    ["Эмма Имер Вэнити",77.71,35.89,9.86,11.96,86.71,86.07,13.14]
  ],
  28: [
    ["Гестия Джонс",14,23.39,8.86,11.43,6.14,55.89,6],
    ["Арман Скабиор",34.71,22.68,11.57,14.82,35.43,68.93,27],
    ["Макс Трэверс",66.29,20.18,5.43,9.46,63.14,47.68,5.43],
    ["Фергюс Кэлли",81.57,19.64,6.86,11.07,83,64.46,14]
  ],
  29: [
    ["Вирсавия Макнейр",20.71,19.29,12.43,16.79,17.14,62.32,19.14],
    ["Кристофер Торн",77.86,17.14,11.57,15.36,81.43,61.96,18.57]
  ],
  30: [
    ["Эддион Эббот",13.1,15.2,7.1,11.5,6.7,38.2,7.8],
    ["Эвелин Хоук",31.14,20.54,10.57,13.93,27.86,50,18.57],
    ["Кадван Воган",48.9,12.7,7.55,11.6,48.8,34.5,6.2],
    ["Шеймус Макмиллан",67.05,15.2,11.3,15.25,72.14,50,23.71]
  ],
  31: [
    ["Морвран Эйвери",16.57,16.79,7.71,12.86,15.71,46.61,12.86],
    ["Александрит Эйвери",39,24.64,8.57,11.25,37.14,43.57,11.86],
    ["Эльстан Эйвери",62.43,23.75,7.14,12.14,59.29,41.07,13.14],
    ["Эсмер Амонет Эйвери",83.57,20.36,8.71,12.68,86.86,46.43,12.43]
  ],
  32: [
    ["Энтони Мальсибер",15.14,13.57,7.29,12.5,10.29,44.82,9.71],
    ["Аврора Мальсибер",31.29,20.89,7.71,10.71,28.14,45,8.14],
    ["Лавиния Мальсибер",48.57,20.89,7.71,11.07,48.14,45.18,12.57],
    ["Альдо Забини",68.29,17.68,6.57,10.89,67.71,45.18,8.43],
    ["Луцилла Руквуд",86.14,21.79,8,11.79,88.71,45.18,12.71]
  ],
};

return {people};})();
mods["portraits.js"]=(()=>{
const {people}=mods["people.js"];

// A head takes precedence over a neighbouring shoulder. Pick the closest
// centre line if two sleeves overlap. Coordinates are in the unscaled art.
function personAt(cast,x,y,padX=0,padY=0){
  let nearest=null, best=Infinity;
  for(const person of cast){
    const [,cx,cy,rx,ry,bx,by,bw]=person;
    const d=((x-cx)/(rx+padX))**2+((y-cy)/(ry+padY))**2;
    if(d<=1 && d<best){nearest=person;best=d}
    const neck=cy+ry*.55;
    if(best<=1 || y<neck || y>by || by<=neck)continue;
    const t=(y-neck)/(by-neck);
    const center=cx+(bx-cx)*t;
    const half=rx*.84+(bw-rx*.84)*Math.min(1,t*2);
    const side=Math.abs(x-center)/half;
    if(side<=1 && 2+side<best){nearest=person;best=2+side}
  }
  return nearest;
}

// Card thumbnails are cropped, the large album prints are contained,
// and the short mobile layouts of two games only show part of a square.
function artRect(root,n,frame){
  if(root.classList.contains('visual')){
    const {left,top,width,height}=frame;
    if(n===6||n===25)return {left,top,width,height:width*1122/1402};
    if(n===2)return {left,top,width,height:width};
    if(n===18){
      const bottom=getComputedStyle(root).backgroundPositionY==='100%';
      return {left,top:top+(height-width)*(bottom?1:.5),width,height:width};
    }
    return frame;
  }
  const img=root.querySelector(':scope > img');
  if(!img?.naturalWidth)return null;
  const r=img.getBoundingClientRect();
  const cover=root.classList.contains('al-photo');
  if(!cover&&root.classList.contains('has-table'))return r;
  const scale=(cover?Math.max:Math.min)(r.width/img.naturalWidth,r.height/img.naturalHeight);
  const width=img.naturalWidth*scale, height=img.naturalHeight*scale;
  return {left:r.left+(r.width-width)/2,top:r.top+(r.height-height)*(cover?.25:.5),width,height};
}

// Use the existing scene as the event surface. No new hit targets, so even a
// moving game piece under the nameplate still receives its original events.
const tag=document.createElement('span');
tag.className='portrait-name';
tag.setAttribute('aria-hidden','true');
let timer,press;
function dismiss(){
  clearTimeout(timer);
  tag.remove();
}
function labelPortraits(root,n){
  if(tag.parentNode===root)dismiss();
  root.dataset.portraits=n;
  if(root.tagName!=='BUTTON')root.setAttribute('role','group');
  root.setAttribute('aria-description',people[n].map(p=>p[0]).join(', '));
}

function showAt(e,tap){
  const root=e.target.closest?.('[data-portraits]');
  if(!root || root.matches('.magnified,.bb-closeup') ||
     (root.classList.contains('visual') && e.target.closest('button:enabled,input,select,a')))return dismiss();
  const n=Number(root.dataset.portraits), frame=root.getBoundingClientRect();
  const rect=artRect(root,n,frame);
  if(!rect?.width||!rect.height)return dismiss();
  const x=(e.clientX-rect.left)*100/rect.width,y=(e.clientY-rect.top)*100/rect.height;
  const p=personAt(people[n],x,y,tap?400/rect.width:0,tap?400/rect.height:0);
  if(!p)return dismiss();
  if(!tap&&tag.parentNode===root&&tag.textContent===p[0])return;
  dismiss();
  tag.textContent=p[0];
  root.append(tag);
  const scaleX=root.offsetWidth/frame.width,scaleY=root.offsetHeight/frame.height;
  const anchor=(rect.left+rect.width*p[1]/100-frame.left)*scaleX-root.clientLeft;
  const eye=(rect.top+rect.height*p[2]/100-frame.top)*scaleY-root.clientTop;
  const ry=rect.height*p[4]/100*scaleY;
  const w=tag.offsetWidth,h=tag.offsetHeight;
  const left=Math.max(6,Math.min(anchor-w/2,root.clientWidth-w-6));
  const above=eye-ry-h-9;
  const below=eye+ry+9;
  tag.style.left=left+'px';
  tag.style.top=Math.max(6,Math.min(above>=6?above:below,root.clientHeight-h-6))+'px';
  tag.style.setProperty('--pin',Math.max(11,Math.min(anchor-left,w-11))+'px');
  tag.classList.toggle('above',above>=6);
  if(tap)timer=setTimeout(dismiss,3000);
}

const passive={capture:true,passive:true};
function hover(e){
  if(e.pointerType==='touch'||e.buttons)return;
  showAt(e,false);
}
document.addEventListener('pointerover',hover,passive);
document.addEventListener('pointermove',hover,passive);
document.addEventListener('pointerout',e=>{
  if(e.pointerType!=='touch'&&tag.parentNode&&!tag.parentNode.contains(e.relatedTarget))dismiss();
},passive);
document.addEventListener('pointerdown',e=>{
  dismiss();
  press=e.pointerType==='touch'&&e.isPrimary?{x:e.clientX,y:e.clientY,id:e.pointerId}:null;
},passive);
document.addEventListener('pointerup',e=>{
  if(press?.id===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)<10)showAt(e,true);
  press=null;
},passive);
document.addEventListener('pointercancel',()=>{press=null;dismiss()},passive);
document.addEventListener('close',dismiss,true);
document.addEventListener('keydown',dismiss,true);
window.addEventListener('hashchange',dismiss);
window.addEventListener('blur',dismiss);
window.addEventListener('resize',dismiss);
window.addEventListener('scroll',dismiss,passive);

return {personAt,labelPortraits};})();
mods["scenes.js"]=(()=>{
// Coordinates are measured on the artwork before any viewport scaling.
// [image, left, top, width, height, enlarged width, enlarged height]
const surfaces={
 books:[3,14.32,48.31,72.2,43.15,70.4,87.97],
 vault:[4,29.32,39.75,41.26,51.33,68.079,84.6945],
 files:[6,10.45,52,78.2,37.85,96,59],
 pipes:[7,30.05,40.25,40.9,53.35],
 press:[8,12.7,57,68.2,36.3,95,60],
 portrait:[9,28.5,38,42.7,49.1],
 robes:[12,0,0,100,100],
 escape:[15,27.18,33.2,43.98,56.83,71.5,89.35],
 letter:[16,33.8,50.65,31,38.9],
 maze:[20,11.8,29.9,70.45,56.67,94,75.61],
 tiles:[21,10.5,60,79,34,94,62],
 bubbles:[23,0,0,100,100],
 owls:[25,6,49.1,88,49.5,97,62],
 vials:[26,29.7,41.75,40.5,49.3,70.065,85.289],
 snitch:[27,0,0,100,100],
 radio:[30,22.4,55.38,54.95,35.13,93,59.45]
};
const sceneVersions={2:'hughes',7:'belby-4cb1f94240bf',8:'lockhart2',12:'blackwood-3e38080c',15:'nott-1501',30:'abbott'};
function sceneImage(n){
 const version=sceneVersions[n];
 return 'art/scene-'+n+'.webp'+(version?'?v='+version:'');
}
function setScene(el,id){
 const box=surfaces[id];
 el.toggleAttribute('data-scene',!!box);
 if(!box){el.style.removeProperty('--scene');return}
 const [n,x,y,w,h,zx=73,zy=91.25]=box;
 el.style.setProperty('--scene','url("'+sceneImage(n)+'")');
 for(const [key,value] of Object.entries({x,y,w,h,zx,zy}))el.style.setProperty('--prop-'+key,value+'%');
}
function mountZoom(visual,id){
 if(!surfaces[id]||surfaces[id][3]===100||!visual.closest('#play'))return;
 const control=document.createElement('button');
 control.type='button';control.className='prop-lens';
 const update=large=>{
  visual.classList.toggle('magnified',large);
  control.setAttribute('aria-pressed',String(large));
  control.title=large?'Вернуть общий вид':'Увеличить игровое поле';
  control.setAttribute('aria-label',control.title);
  control.innerHTML='<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7.5"/><path d="M16 16l5.5 5.5M6.5 10h7'+(large?'':'M10 6.5v7')+'"/></svg>';
 };
 update(false);
 control.onclick=()=>update(!visual.classList.contains('magnified'));
 visual.prepend(control);
}
function finishScene(visual,id){
 if(!surfaces[id])return false;
 visual.classList.remove('magnified');visual.querySelector('.prop-lens')?.remove();
 if(id==='files'){
  visual.innerHTML='<div class="play-field" aria-hidden="true"><div class="mail-done">Почта доставлена</div></div>';
  return true;
 }
 const field=visual.querySelector('.play-field');
 if(field?.firstElementChild){
  field.inert=true;field.setAttribute('aria-hidden','true');return true;
 }
 visual.innerHTML=surfaces[id][3]===100?'':'<div class="play-field prop-solved" aria-hidden="true">'+
 '<svg class="icon" viewBox="0 0 100 100"><circle cx="50" cy="50" r="41"/><circle cx="50" cy="50" r="36" stroke-dasharray="1 4"/><path d="M28 52 43 66 74 34" stroke-width="5"/></svg></div>';
 return true;
}

return {surfaces,sceneImage,setScene,mountZoom,finishScene};})();
mods["owl-letters.js"]=(()=>{
// A row holds the topic page, post number, verified author profile ID, recipient and a short excerpt.
// Only braces mark the movable words. Preserve the wording of each letter.
const excerpts=[
 [1,41681,73,'Папе','А ещё никто из {русалок} не {вылез} нас {приветствовать}.'],
 [2,42730,162,'Энни','Я {обещала} написать тебе {сотню} писем в этом году, это будет {первое}.'],
 [2,45190,53,'Санте','Если в мире есть {магия}, если моя {сестра} оказалась {волшебницей}, то ты тоже есть.'],
 [3,47331,104,'Кассандре Пэджетт','Письма в этой {шкатулке} никогда не будут {мяться} и {выцветать}. Береги её.'],
 [4,55114,5,'Мисс Грин','Вот, собственно, об этом я и {говорил} — совершенно не {умею} писать {письма}.'],
 [6,69856,237,'Энтони Мальсиберу','Наша {свадьба} надвигается с {необратимостью} непростительного {заклинания}.'],
 [5,59918,8,'Авроре','Ты можешь {расслабиться}, это не письмо с {признанием}, Мерлин сохрани, в {любви}.'],
 [7,90770,168,'Маме','Я сегодня видела {сон}, как будто у меня есть свой собственный {розовый} {дракон}.'],
 [7,94278,5,'Марлин МакКиннон','Мы не {виделись} всего десять {часов}, а я тут без тебя на {стенку} лезу.'],
 [8,116859,238,'Симоне Фиорелли','Спасибо за то, что {составила} мне компанию в {разработке} этого {заклинания}.'],
 [8,121158,274,'Виктору','Подарок {передам} при {встрече}, давай пожалеем эту несчастную {сову}.'],

 [8,121161,238,'Питеру Петтигрю','Сейчас {кухня} выглядит так, будто там {взорвался} {котел} с {зельем}.'],
 [2,45534,35,'Маме','На {факультете} много {интересных} ребят, у меня {появились} {друзья}.'],
 [2,43800,168,'Грэму Пэджетту','Общение по {письмам} — это {прекрасно}, но я {соскучилась} по живому {диалогу}.'],
 [3,49490,4,'Феликсу Розье','Он одним {ударом} может {свалить} чужого охотника с {метлы} и обещал {научить} меня так же.'],
 [2,42691,7,'Эвану Розье','Я пытался {начать} это {письмо} трижды и каждый раз {выходило} что-то совершенно {нелепое}.'],
 [6,74637,88,'Мастерам дома Belladonna di Castellavento','Мне {срочно} требуются две новые {мантии}. Мне нужны {цвета}. Яркие. {Вызывающие}.'],
 [4,55386,5,'Ремусу Люпину','Как я понял, у тебя {строгие} {родители}, но они же {разрешат} ходить в {Хогсмид}?'],
 [5,61396,162,'Ипполиту Скамандеру','Знаю, мы {виделись} вечером и {увидимся} этим {утром}, я могла бы передать {подарок} сама.'],
 [8,121018,249,'Маме','Твоя {выпечка} всегда на {высоте}, и мне это {очевидно} даже на {расстоянии}.'],
 [1,41670,114,'Винсу','Приятно было {получить} твоё {послание}, отдельное спасибо за {коллекционный} набор {костей}, я оценил.'],
 [8,121226,318,'Гидеону Пруэтту','Пусть все, кого ты {любишь}, {встретят} следующее {Рождество} с тобой за одним {столом}.'],

 [2,45373,7,'Эвану Розье','Из {приятного} — здесь всё {украшено} в квиддичной тематике, даже {ёлка} сделана из старых квиддичных {мётёл} и перемотана забавной {гирляндой}.'],
 [1,41638,7,'Стивену','Матч, признаюсь, был {великолепен}, хотя {жара} стояла {невыносимая}, а {стадион} гудел как {улей}.'],
 [8,121079,290,'Карадоку Дирборну','Не {растеряй} своего {энтузиазма} и {постарайся} дожить с ним до {глубокой} {старости}.'],
 [5,63234,4,'Уисперу Уиспу','Пишу тебе из самого {романтичного} {города} на свете, который {оказался} {скучным}, когда в нём нет {тебя}.'],
 [6,69851,162,'Янусу Тики','К концу {недели} будем {ждать} от вас {отчёт} с перечислением рассказанных {анекдотов} и сделанных {комплиментов}.'],
 [7,84480,162,'Ипполиту Скамандеру','У меня есть хорошая {новость}: мама {подарила} мне настоящую {сову}, а это значит, что мы сможем {писать} друг другу {письма}!'],
 [8,102914,26,'Лили Поттер','Если не {сможешь} — ничего {страшного}, тогда просто {напиши}, как у тебя {дела}, а увидимся уже в {школе}.'],
 [8,119818,8,'Авроре Мальсибер','Это не тот {разговор}, который стоит {доверять} {сове}, даже если она достаточно умна, чтобы не {болтать} {лишнего}.'],
 [8,121034,324,'Арсениусу Джиггеру','У нас всё {благополучно}, если не считать того, что отец опять {зачаровал} ёлочные {украшения} {петь} {хором}.'],
 [8,121210,162,'Мадам Помфри','Если не {разберёте}, что нарисовано {глазурью} на самом большом {печенье} — это вы с {зельем} и волшебной {палочкой}.'],
 [8,121207,8,'Авроре Мальсибер','Не буду {желать} тебе «{чудес}» — ты горазда {создавать} их {самостоятельно}, даже когда никакого {праздника} и нет.']
];
const letters=excerpts.map(([page,id,author,to,body])=>{
 const parts=body.split(/\{([^{}]+)\}/);
 return {id,author,to,parts,words:parts.filter((_,i)=>i%2),text:parts.join(''),
  url:'https://safespace.rusff.me/viewtopic.php?id=418'+(page===1?'':'&p='+page)+'#p'+id};
});
function shuffle(items){
 const arr=items.slice();
 for(let i=arr.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]];
 }
 return arr;
}
// Draw a new letter at the start of each actual round. Album previews
// and unseen rounds never consume an entry in the local deck.
const memory=new Map();
function drawLetter(size){
 const pool=letters.filter(row=>row.words.length===size);
 const key='ss-floo-mail-deck-v1-'+size;
 let played=memory.get(size);
 if(!played){
  try{played=JSON.parse(localStorage.getItem(key))}catch{}
  if(!Array.isArray(played))played=[];
 }
 let available=pool.filter(x=>!played.includes(x.id));
 if(!available.length){
  available=pool.filter(x=>x.id!==played.at(-1));played=[];
 }
 const entry=shuffle(available)[0]||pool[0];
 played.push(entry.id);
 memory.set(size,played);
 try{localStorage.setItem(key,JSON.stringify(played))}catch{}
 return entry;
}

return {letters,shuffle,drawLetter};})();
mods["owls.js"]=(()=>{
const {letters,drawLetter,shuffle}=mods["owl-letters.js"];

const owlLabel=['Сбежавшие слова','Восстанови три письма. Перетащи слова с обрывков в пропуски или нажми на слово, а затем на его место в письме.'];
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function el(tag,cls,text=''){
 const e=document.createElement(tag);e.className=cls;e.textContent=text;
 if(tag==='button')e.type='button';
 return e;
}
function original(letter,label){
 const a=el('a','ow-source',label);
 a.href=letter.url;a.target='_blank';a.rel='noopener noreferrer';
 return a;
}
function parchment(field){
 const title=el('div','ow-sign','Совиная почта');
 const sheet=el('section','ow-paper');
 field.replaceChildren(title,sheet);
 return sheet;
}
function writeLetter(field,letter,stage){
 const paper=parchment(field);
 const header=el('header','ow-heading','Кому • '+letter.to);
 const body=el('p','ow-text'),slotList=[],slips=[];
 const rack=el('div','ow-rack');
 rack.setAttribute('role','group');rack.setAttribute('aria-label','Вырезанные слова');
 paper.append(header,body,rack);
 for(let i=0;i<letter.parts.length;i++){
  const t=letter.parts[i];
  if(i%2===0){body.append(t);continue}
  const index=slotList.length;
  const slot=el('button','ow-slot');
  slot.dataset.index=index;
  slot.setAttribute('aria-label','Пропуск '+(index+1));
  slot.setAttribute('aria-pressed','false');
  const fit=el('span','ow-measure',t);
  fit.setAttribute('aria-hidden','true');
  slot.append(fit,el('span','ow-hole',String(index+1)));
  body.append(slot);slotList.push(slot);
 }
 const indices=shuffle(letter.words.map((_,i)=>i));
 if(indices.every((idx,i)=>idx===i))indices.push(indices.shift());
 for(const i of indices){
  const slip=el('button','ow-cut',letter.words[i]);
  slip.dataset.index=i;slip.setAttribute('aria-pressed','false');
  rack.append(slip);slips.push(slip);
 }
 field.querySelector('.ow-sign').textContent='Письмо '+stage+' из 3';
 return {paper,body,rack,slotList,slips};
}

function mountOwls({field,actions,progress,note,cleanup,win}){
 const dialog=field.closest('#play');
 // Gallery previews should not use up a letter from a player's deck.
 if(!dialog){writeLetter(field,letters[0],1);return}
 let current,letter,chosen=null,activeHole=null,drag=null,delay,done=false,posting=false;
 const sent=[];
 const hint=el('button','ow-hint','Подсказать слово');
 const guide=actions.closest('.game-guide');
 const icon=el('img','ow-mascot');icon.src='rewards/25.png';icon.alt='';
 guide.prepend(icon);
 actions.append(hint);
 const status=el('span','ow-sr');status.setAttribute('role','status');
 guide.append(status);
 const updateProgress=()=>{
  const number=sent.length+1,total=letter.words.length;
  const correct=current.slotList.filter(b=>b.disabled).length;
  progress('Письмо '+number+' из 3  ·  Слова '+correct+' из '+total,(sent.length+correct/total)/3);
  return correct===total;
 };
 function clearChoice(){
  for(const e of [chosen,activeHole])e?.setAttribute('aria-pressed','false');
  chosen=activeHole=null;
  current.paper.querySelectorAll('.ow-clue').forEach(e=>e.classList.remove('ow-clue'));
 }
 function showMatch(){
  if(posting||done)return;
  const b=chosen||current.slips.find(e=>!e.disabled&&(!activeHole||activeHole.dataset.index===e.dataset.index));
  if(!b)return;
  clearChoice();chosen=b;
  const gap=current.slotList[+b.dataset.index];
  b.setAttribute('aria-pressed','true');gap.classList.add('ow-clue');
  note('Слово «'+b.textContent+'» подходит в пропуск '+(+b.dataset.index+1)+'.');
  gap.focus({preventScroll:true});
 }
 hint.onclick=showMatch;
 function pair(slip,hole,withKeys=false){
  if(!slip||!hole||slip.disabled||hole.disabled||posting||done)return;
  clearChoice();
  const good=slip.dataset.index===hole.dataset.index;
  const word=slip.textContent;
  const index=+hole.dataset.index;
  if(!good){
   note('«'+word+'» сюда не подходит. Попробуй другое место.');
   for(const node of [slip,hole]){
    node.classList.remove('ow-miss');void node.offsetWidth;node.classList.add('ow-miss');
   }
   status.textContent='Не тот пропуск для слова '+word;
   if(withKeys)slip.focus({preventScroll:true});
   return;
  }
  hole.classList.remove('ow-miss');slip.classList.remove('ow-miss');
  hole.disabled=true;hole.removeAttribute('aria-pressed');hole.setAttribute('aria-label',word);
  hole.querySelector('.ow-hole').textContent=word;
  slip.disabled=true;slip.setAttribute('aria-hidden','true');
  status.textContent='Вставлено слово «'+word+'».';
  if(updateProgress()){
   current.paper.classList.add('ow-complete');
   // Reflow the finished letter with its original punctuation and spacing.
   current.body.replaceChildren(...letter.parts.map((part,i)=>i%2?el('strong','ow-ink',part):part));
   hint.hidden=true;
   const send=el('button','ow-send','Отправить совой');
   const line=el('div','ow-confirm');
   line.append(original(letter,'Читать оригинал'),send);
   current.rack.replaceChildren(line);
   note('Все слова на месте! Теперь письмо можно отправить.');
   send.onclick=dispatch;resize();
   if(withKeys)send.focus({preventScroll:true});
  }else{
   note('Верно! Продолжай собирать письмо.');
   if(withKeys)current.slips.find(s=>!s.disabled)?.focus({preventScroll:true});
  }
 }
 function select(el,isHole,byKey){
  if(posting||done||el.disabled)return;
  if(isHole&&chosen)return pair(chosen,el,byKey);
  if(!isHole&&activeHole)return pair(el,activeHole,byKey);
  const same=el===chosen||el===activeHole;
  clearChoice();
  if(same){note('Выбери слово или пропуск.');return}
  if(isHole)activeHole=el;else chosen=el;
  el.setAttribute('aria-pressed','true');
  note(isHole?'Выбери слово для пропуска '+(+el.dataset.index+1)+'.':'Куда поставить «'+el.textContent+'»?');
 }
 function endDrag(){
  if(!drag)return;
  const {ghost,over,source,id}=drag;drag=null;
  ghost?.remove();over?.classList.remove('ow-over');
  source.classList.remove('ow-lift');
  if(source.hasPointerCapture(id))source.releasePointerCapture(id);
 }
 // Pointer capture keeps a word attached to the pointer even outside the
 // parchment. The actual slot rectangles stay fixed throughout a gesture.
 function take(slip){
  let suppress=false;
  slip.onclick=e=>{
   if(suppress&&e.detail>0){suppress=false;return}
   select(slip,false,e.detail===0);
  };
  slip.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0||drag||slip.disabled||posting||done)return;
   suppress=false;
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,source:slip,ghost:null,over:null};
   slip.setPointerCapture(e.pointerId);
  };
  const above=(x,y)=>{
   let best=null,score=Infinity;
   for(const h of current.slotList){
    if(h.disabled)continue;
    const r=h.getBoundingClientRect();
    if(x<r.left-7||x>r.right+7||y<r.top-8||y>r.bottom+8)continue;
    const d=Math.hypot((x-r.left-r.width/2)/r.width,(y-r.top-r.height/2)/r.height);
    if(d<score){score=d;best=h}
   }
   return best;
  };
  slip.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(!drag.ghost){
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
    clearChoice();
    const g=drag.ghost=el('span','ow-drag',slip.textContent);
    g.setAttribute('aria-hidden','true');g.style.fontSize=getComputedStyle(slip).fontSize;
    dialog.append(g);slip.classList.add('ow-lift');
   }
   drag.ghost.style.left=e.clientX+'px';
   drag.ghost.style.top=e.clientY+'px';
   const next=above(e.clientX,e.clientY);
   if(next!==drag.over){drag.over?.classList.remove('ow-over');next?.classList.add('ow-over');drag.over=next}
  };
  slip.onpointerup=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const ghost=drag.ghost,over=above(e.clientX,e.clientY);
   suppress=!!ghost;
   endDrag();
   if(!ghost)return;
   if(!over||over.dataset.index!==slip.dataset.index){
    if(!reduced()){
     const r=slip.getBoundingClientRect();
     slip.animate([{translate:(e.clientX-r.left-r.width/2)+'px '+(e.clientY-r.top-r.height/2)+'px'},{translate:'0px 0px'}],{duration:245,easing:'ease-out'});
    }
   }
   if(over)pair(slip,over);
   else note('Отпусти слово над пропуском в письме.');
  };
  slip.onpointercancel=slip.onlostpointercapture=e=>{if(drag?.id===e.pointerId)endDrag()};
 }
 function dispatch(){
  if(done||posting)return;
  posting=true;endDrag();
  sent.push(letter.id);
  current.paper.inert=true;
  current.paper.classList.add('ow-away');
  const air=el('div','ow-flight');
  air.setAttribute('aria-hidden','true');field.append(air);
  note('Сова вылетела!');
  delay=setTimeout(()=>{
   if(done)return;
   if(sent.length===3){
    showSent(field,sent);
    win(sent.slice());return;
   }
   begin();
  },reduced()?20:810);
 }
 function begin(){
  posting=false;
  letter=drawLetter(3+sent.length);
  current=writeLetter(field,letter,sent.length+1);
  hint.hidden=false;
  for(const h of current.slotList)h.onclick=e=>select(h,true,e.detail===0);
  for(const slip of current.slips)take(slip);
  updateProgress();
  note('Вырезанные слова лежат под текстом.');
  if(sent.length){
   status.textContent='Новое письмо. '+letter.to;
   if(dialog.scrollTop>0)dialog.scrollTop=0;
   current.slips[0].focus({preventScroll:true});
  }
  resize();
 }
 function resize(){
  if(!current||posting||done)return;
  const {body,paper}=current;
  paper.style.removeProperty('--ow-size');
  if(getComputedStyle(field).position!=='absolute')return;
  let size=parseFloat(getComputedStyle(body).fontSize);
  while(size>16&&(paper.scrollHeight>paper.clientHeight+1||body.scrollHeight>body.clientHeight+1||body.scrollWidth>body.clientWidth+1)){
   size=Math.max(16,size-.5);paper.style.setProperty('--ow-size',size+'px');
  }
 }
 const observer=new ResizeObserver(resize);observer.observe(field);
 begin();
 cleanup(()=>{done=true;observer.disconnect();clearTimeout(delay);endDrag()});
}
function showSent(field,ids){
 const paper=parchment(field);
 field.querySelector('.ow-sign').textContent='Совиная почта';
 paper.classList.add('ow-receipt');
 paper.append(el('div','ow-heading',ids?.length?'Письма отправлены':'Совиная почта работает'));
 const list=el('div','ow-receivers');
 for(const id of ids||[]){
  const entry=letters.find(row=>row.id===id);
  if(entry)list.append(original(entry,entry.to));
 }
 if(!list.children.length)list.append(el('span','','Награда за прошлую игру сохранена.'));
 paper.append(list,el('i','ow-finish',ids?.length?'Доставлено в совятню':'Камин восстановлен'));
}
function deliveredOwls(visual,ids){
 if(!visual)return;
 visual.classList.remove('magnified');
 const field=el('div','play-field');
 visual.replaceChildren(field);showSent(field,ids);
}

return {owlLabel,mountOwls,deliveredOwls};})();
mods["seal.js"]=(()=>{
const sealLabel=['Рунный замок','Собери печать. Выстрой три светящиеся руны под золотой меткой вверху. Среднее кольцо вращает оба соседних в обратную сторону.'];

const slot=n=>(n%8+8)%8;
const distance=n=>Math.min(slot(n),8-slot(n));

// Keep unwrapped angles so crossing the upper mark never reverses the animation.
function turnSeal(values,ring,steps){
 return values.map((value,i)=>value+(ring===i?steps:ring===1?-steps:0));
}

// Align the middle first. The two offsets left after that turn are a+b and c+b.
function sealStarts(){
 const starts=[];
 for(let a=1;a<8;a++)for(let b=1;b<8;b++)for(let c=1;c<8;c++){
  const left=distance(a+b),right=distance(c+b);
  const moves=distance(b)+left+right;
  if(left&&right&&moves>=5&&moves<=8)starts.push([a,b,c]);
 }
 return starts;
}

// Measured on the 1254px square metalwork. Each band has its own hit area.
const bands=[
 {name:'Внешнее',radius:551,track:438,scale:1.04,
  mark:'M0 52V19M-37 -11 0 -49 37 -11 0 23Z M0 -22 11 -10 0 2 -11 -10Z M-51 -3 -20 29M51 -3 20 29'},
 {name:'Среднее',radius:372,track:302,scale:1.02,
  mark:'M0 -51V51 M-40 -35 0 5 40 -35 M-34 -2 0 32 34 -2 M-40 -35V-14 M40 -35V-14'},
 {name:'Внутреннее',radius:232,track:192,scale:.72,
  mark:'M0 -44V-7M-37 -26 0 11 37 -26 M0 3 19 22 0 41 -19 22Z'}
];
const sigils=[
 'M-25 34V-34L23 -9 -25 12 M-25 -5 19 34',
 'M-26 -34 26 34 M26 -34 -26 34 M0 -36V36',
 'M0 36V-36 M-27 -12 0 -36 27 -12 M-27 15 0 -9 27 15',
 'M-26 -36V36L26 -36V36',
 'M0 36V-36 M-28 -27 -22 -3 0 12 22 -3 28 -27',
 'M-23 37V-37L23 -17 -23 2 23 19Z',
 'M-25 34 22 -10 0 -36 -22 -10 25 34'
];

function engrave(band,i){
 const {radius:r,track:t,scale:s,mark}=band;
 const signs=Array.from({length:8},(_,j)=>{
  const d=j?sigils[(j+2*i)%7]:mark;
  return '<g transform="rotate('+45*j+') translate(0 -'+t+') scale('+s+')" class="'+(j?'seal-letter':'seal-fragment')+'">'+
   '<path class="seal-incision" d="'+d+'"/><path class="seal-inlay" d="'+d+'"/></g>';
 }).join('');
 const ornament=Array.from({length:8},(_,j)=>
  '<g transform="rotate('+(22.5+45*j)+') translate(0 -'+t+') scale('+s+')">'+
  '<path d="M0 -13 8 0 0 13 -8 0Z" fill="#ba925a" stroke="#291b0f" stroke-width="4"/>'+
  (i===2?'':'<path d="M-39 2 -15 0 0 -25 15 0 39 2 M-15 0 0 25 15 0" fill="none" stroke="#b48b52" stroke-width="2.5"/>')+'</g>'
 ).join('');
 return '<svg class="seal-rotor" aria-hidden="true" viewBox="-'+r+' -'+r+' '+2*r+' '+2*r+'">'+
  '<circle class="seal-edge" r="'+t+'" fill="none" stroke-width="'+(i===2?60:108)+'"/>'+ornament+signs+'</svg>';
}

const marker='<svg class="seal-fixed" aria-hidden="true" viewBox="0 0 1254 1254">'+
 '<g class="seal-marker" transform="translate(619 0)">'+
 '<path d="M-66 32 -32 24 0 6 32 24 66 32 0 119Z" fill="#462710" stroke="#18110d" stroke-width="10"/>'+
 '<path d="M-66 32 -32 24 0 6 32 24 66 32 0 119Z" fill="#e1a34b" stroke="#ffdf91" stroke-width="5"/>'+
 '<path d="M-58 34 0 109 0 64Z" fill="#fff1a7"/><path d="M58 34 0 109 0 64Z" fill="#90501e"/>'+
 '<path d="M0 18 29 44 0 81 -29 44Z" fill="#653412" stroke="#fff1b1" stroke-width="4"/>'+
 '<path d="M0 27 19 44 0 69 -19 44Z" fill="#ffe473"/><path d="M0 27 19 44 0 48 -19 44Z" fill="#fffbea"/></g>'+
 '<g class="seal-magic"><path d="M619 111V450" stroke="#ffedb2" stroke-width="6"/>'+
 '<path d="M607 609a25 25 0 1 1 30 0l6 63h-42Z" fill="#fdffff"/></g></svg>';

function buildGate(field){
 field.innerHTML='<div class="seal-door"><div class="seal-grate"><div class="seal-lock">'+
  bands.map((band,i)=>'<button type="button" class="seal-band" style="width:'+band.radius*200/1254+'%" aria-keyshortcuts="ArrowLeft ArrowRight">'+engrave(band,i)+'</button>').join('')+
  '<span class="seal-hub" aria-hidden="true"></span>'+marker+'</div></div></div>';
 return [...field.querySelectorAll('.seal-band')];
}

function mountSeal(ctx){
 const {field}=ctx,options=sealStarts();
 let state=options[Math.floor(Math.random()*options.length)];
 let drag=null,finished=false;
 const buttons=buildGate(field);
 const lock=field.querySelector('.seal-lock');
 const tracker=ctx.actions.parentNode.querySelector('.game-tracker span');
 tracker.setAttribute('role','status');
 ctx.note('Вращай кольца мышью или пальцем. Одно нажатие сдвигает кольцо на деление по часовой стрелке.');

 function rotate(values){
  buttons.forEach((b,i)=>b.style.setProperty('--turn',values[i]*45+'deg'));
 }
 function draw(){
  rotate(state);
  let count=0;
  buttons.forEach((b,i)=>{
   const position=slot(state[i]),aligned=position===0;
   if(aligned)count++;
   b.classList.toggle('aligned',aligned);
   const desc=aligned?'Руна под меткой':'Положение руны по часовой стрелке от метки — '+position+' из 8';
   b.setAttribute('aria-label',bands[i].name+' кольцо. '+desc);
  });
  ctx.progress('Руны под меткой · '+count+' из 3',count/3);
  if(count===3){
   finished=true;
   lock.classList.add('complete');
   ctx.win();
  }
 }
 function adjust(index,steps){
  if(finished||drag)return;
  state=turnSeal(state,index,steps);
  draw();
 }
 function release(cancel){
  const {index,moved,arc}=drag;
  drag=null;
  lock.classList.remove('dragging');
  if(cancel)return rotate(state);
  adjust(index,moved?Math.round(arc/45):1);
 }
 buttons.forEach((b,index)=>{
  b.onkeydown=e=>{
   if(e.altKey||e.ctrlKey||e.metaKey)return;
   const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:1,ArrowDown:-1}[e.key];
   if(d){e.preventDefault();adjust(index,d)}
  };
  // Mouse/touch are handled on release. Keyboard and assistive clicks have detail 0.
  b.onclick=e=>{if(e.detail===0)adjust(index,1)};
  b.onpointerdown=e=>{
   if(finished||drag||e.button!==0||!e.isPrimary)return;
   e.preventDefault();
   const r=b.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
   b.focus({preventScroll:true});
   b.setPointerCapture(e.pointerId);
   drag={id:e.pointerId,index,cx,cy,angle:Math.atan2(e.clientY-cy,e.clientX-cx),arc:0,moved:false,minRadius:r.width*.18};
  };
  b.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return;
   const x=e.clientX-drag.cx,y=e.clientY-drag.cy;
   if(Math.hypot(x,y)<drag.minRadius){drag.angle=null;return}
   const angle=Math.atan2(y,x);
   if(drag.angle!==null){
    const delta=angle-drag.angle;
    drag.arc+=Math.atan2(Math.sin(delta),Math.cos(delta))*180/Math.PI;
   }
   drag.angle=angle;
   if(!drag.moved&&Math.abs(drag.arc)>9){
    drag.moved=true;
    lock.classList.add('dragging');
   }
   if(drag.moved)rotate(turnSeal(state,index,drag.arc/45));
  };
  b.onpointerup=e=>{if(drag?.id===e.pointerId)release(false)};
  b.onlostpointercapture=b.onpointercancel=e=>{if(drag?.id===e.pointerId)release(true)};
 });
 ctx.cleanup(()=>{finished=true;drag=null});
 draw();
}

// Preserve the solved metalwork during the opening movement. Returning
// players see the open passage immediately, including pre-redesign saves.
function showPassage(visual){
 visual.classList.remove('magnified');
 visual.querySelector('.prop-lens')?.remove();
 let field=visual.querySelector('.play-field');
 if(!field){
  field=document.createElement('div');
  field.className='play-field';
  visual.append(field);
 }
 field.inert=true;
 field.setAttribute('aria-hidden','true');
 const door=field.querySelector('.seal-door');
 if(!door){
  field.innerHTML='<div class="seal-door unlocked"></div>';
  return;
 }
 const grate=door.querySelector('.seal-grate');
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)grate.remove();
 else grate.addEventListener('animationend',()=>grate.remove(),{once:true});
 door.classList.add('unlocked');
}

return {sealLabel,turnSeal,sealStarts,mountSeal,showPassage};})();
mods["snitch.js"]=(()=>{
// Silhouette in the original 1402 x 1122 photograph. Clip the *flight layer*
// so that the parts hidden by a person cannot intercept a pointer either.
const sky=[
 [0,0],[1402,0],[1402,684],[1372,587],[1367,548],[1357,526],[1324,487],[1280,465],
 [1243,453],[1221,454],[1229,430],[1215,399],[1191,372],[1160,317],[1132,285],[1106,271],[1086,269],
 [1061,272],[1029,278],[1008,291],[989,311],[979,342],[963,350],[951,367],[944,392],
 [949,436],[933,461],[930,477],[938,488],[929,512],[937,528],[946,530],[948,552],
 [965,572],[982,572],[986,557],[994,603],[1026,680],[1049,761],[911,773],[859,702],
 [888,718],[924,722],[946,709],[964,686],[969,650],[961,617],[928,547],
 [898,487],[882,477],[904,457],[899,445],[890,443],[907,414],[910,395],[900,390],[906,369],
 [901,360],[892,363],[873,398],[865,405],[871,360],[866,351],[858,356],[844,396],[827,424],
 [816,412],[815,385],[803,362],[795,349],[798,326],[783,300],[764,286],[755,260],[728,237],
 [716,210],[697,199],[679,196],[661,174],[636,164],[620,162],[603,166],[591,160],[573,167],
 [564,177],[550,174],[537,189],[514,196],[500,211],[495,230],[478,239],[469,254],[461,273],
 [467,285],[453,305],[439,315],[430,334],[433,348],[418,375],[423,390],[417,405],[429,425],
 [418,443],[430,459],[438,478],[430,495],[447,514],[435,538],[420,578],[416,617],[421,630],
 [408,652],[404,704],[384,761],[343,755],[393,627],[406,589],[406,551],[394,516],[370,493],
 [364,476],[382,448],[395,422],[392,386],[380,351],[361,307],[334,273],[311,258],[289,254],
 [274,247],[252,250],[228,253],[199,266],[177,287],[159,324],[154,344],[157,376],[147,401],
 [128,439],[98,458],[74,486],[41,522],[36,569],[0,622]
];
const skyContour='polygon('+sky.map(([x,y])=>100*x/1402+'% '+100*y/1122+'%').join(',')+')';
function inSky(x,y){
 let inside=false;
 for(let i=0,j=sky.length-1;i<sky.length;j=i++){
  const [a,b]=sky[j],[c,d]=sky[i];
  if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside;
 }
 return inside;
}

const snitchArt='<span class="sn-body" aria-hidden="true"><span class="sn-gold"></span><span class="sn-wing sn-left"></span><span class="sn-wing sn-right"></span></span>';
// [x %, y %, apparent size, seconds to next point, behind figures on this segment].
// All depth changes happen in clear air above the heads.
const path=[
 [62,22,.95,.40],[81,9,.78,.51],[92,47,.94,.46],[63,66,1.08,.46],[26,76,1.11,.36],
 [10,55,.89,.53],[8,14,.64,.31,1],[21,38,.59,.46,1],[51,22,.54,.27,1],[63,16,.63,.36],
 [79,52,1.08,.44],[49,69,1.18,.37],[25,59,.98,.39],[35,27,.89,.41],
 [57,48,1.08,.42],[84,69,1.01,.36],[93,41,.79,.37],[92,13,.63,.36,1],
 [79,33,.52,.33,1],[65,24,.6,.35,1],[47,37,.55,.41,1],[27,14,.67,.31],
 [9,31,.96,.48],[35,64,1.16,.41],[60,83,1.24,.39],[85,62,.93,.47],
 [62,35,.86,.43],[31,51,1.09,.39],[15,26,.76,.35],[25,10,.61,.41,1],
 [46,25,.5,.36,1],[67,10,.58,.35,1],[81,26,.53,.27,1],[92,14,.65,.38],
 [80,37,.89,.34]
];
const duration=path.reduce((sum,p)=>sum+p[3],0);
const point=index=>path[(index+path.length)%path.length];
function curve(a,b,c,d,t){
 return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
}
function flightAt(seconds){
 let dt=seconds%duration,i=0;
 while(i<path.length-1&&dt>=path[i][3])dt-=path[i++][3];
 const p=point(i),t=dt/p[3],rear=!!p[4];
 const at=(k,f)=>curve(point(i-1)[k],p[k],point(i+1)[k],point(i+2)[k],f);
 const x=at(0,t),y=at(1,t),scale=at(2,t);
 const bank=Math.max(-27,Math.min(27,(at(0,t+.01)-x)*29+(at(1,t+.01)-y)*17));
 const visible=!rear||[0,-.055,.055].some(dx=>inSky((x/100+scale*dx)*1402,y*11.22));
 return {x,y,scale,bank,rear,visible};
}

function showSnitch(visual){
 visual.innerHTML='<div class="play-field" inert aria-hidden="true"><div class="ac-field ac-snitch"><div class="ac-snitch-ball sn-rest">'+snitchArt+'</div></div></div>';
}

return {skyContour,snitchArt,flightAt,showSnitch};})();
mods["vials.js"]=(()=>{
// The glass case holds six rows. A crossing counts its shared vial once.
const goal=30;
const kinds=['Розовое сердце','Синий квадрат','Изумрудная капля','Янтарное солнце','Лиловый ромб'];
const vialsLabel=['Цветная реакция','Собери '+goal+' флаконов. Меняй местами два соседних, чтобы в ряд или в столбец выстроились хотя бы три одинаковых.'];
const ids=Array.from({length:36},(_,i)=>i);
const col=i=>i%6,row=i=>Math.floor(i/6);
const near=(i,j)=>Math.abs(col(i)-col(j))+Math.abs(row(i)-row(j))===1;
const choose=items=>items[Math.floor(Math.random()*items.length)];
const types=kinds.map((_,i)=>i);
function swap(a,i,j){[a[i],a[j]]=[a[j],a[i]]}
function matches(a){
 const hit=new Set();
 for(const i of ids)for(const d of [1,6]){
  if((d===1?col(i):row(i))<4&&a[i]===a[i+d]&&a[i]===a[i+d*2]){
   hit.add(i);hit.add(i+d);hit.add(i+d*2);
  }
 }
 return hit;
}
function playable(a){
 for(const i of ids)for(const d of [1,6]){
  if((d===1?col(i):row(i))===5||a[i]===a[i+d])continue;
  swap(a,i,i+d);
  const ok=matches(a).size>0;
  swap(a,i,i+d);
  if(ok)return true;
 }
 return false;
}
function fresh(){
 const a=[];
 do{
  for(const i of ids)a[i]=choose(types.filter(v=>
   !(col(i)>=2&&a[i-1]===v&&a[i-2]===v)&&!(row(i)>=2&&a[i-6]===v&&a[i-12]===v)));
 }while(!playable(a));
 return a;
}
function groups(a,hit){
 const left=new Set(hit),clusters=[];
 for(const start of hit){
  if(!left.delete(start))continue;
  const group=[start];
  for(const j of group)for(const i of left){
   if(a[i]===a[j]&&near(i,j)){group.push(i);left.delete(i)}
  }
  clusters.push(group);
 }
 return clusters;
}
// Track how many shelf heights each bottle travels, including new arrivals.
function settle(a,hit){
 const falls=ids.map(()=>0);
 for(let x=0;x<6;x++){
  let dest=30+x;
  for(let i=dest;i>=0;i-=6)if(!hit.has(i)){
   falls[dest]=(dest-i)/6;a[dest]=a[i];dest-=6;
  }
  const count=row(dest)+1;
  for(;dest>=0;dest-=6){a[dest]=choose(types);falls[dest]=count}
 }
 return falls;
}

function add(parent,cls,tag='div'){
 const node=document.createElement(tag);node.className=cls;parent.append(node);return node;
}
function sparkles(parent,n){
 for(let k=0;k<n;k++){
  const star=add(parent,'pv-spark','i');
  const angle=k*2.4,radius=260+(k%4)*75;
  star.style.setProperty('--dx',Math.cos(angle)*radius+'%');
  star.style.setProperty('--dy',Math.sin(angle)*radius+'%');
  star.style.setProperty('--twist',k*29+'deg');
  star.style.animationDelay=(k%4)*23+'ms';
 }
}
function vials(ctx){
 const board=add(ctx.field,'gd-board gd-vials');
 board.style.setProperty('--cols',6);
 board.setAttribute('aria-busy','false');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const guide=ctx.actions.closest('.game-guide');
 const content=ctx.field.closest('.game-content');
 let vessel,sky;
 if(guide){
  const display=add(guide,'pv-display');
  guide.querySelector('.game-tracker').before(display);
  vessel=add(display,'pv-essence');
  vessel.setAttribute('aria-hidden','true');
  add(display,'pv-caption').textContent='Духи «Первое свидание»';
 }
 if(content&&!reduced){sky=add(content,'pv-sky');sky.setAttribute('aria-hidden','true')}
 let a=fresh(),score=0,selected=-1,locked=false,closed=false,drag=null;
 const timers=new Set();
 function after(ms,fn){
  const id=setTimeout(()=>{timers.delete(id);if(!closed)fn()},reduced?0:ms);
  timers.add(id);
 }
 ctx.cleanup(()=>{
  closed=true;
  timers.forEach(id=>clearTimeout(id));timers.clear();
  sky?.remove();drag=null;
 });
 const cells=ids.map(i=>{
  const b=add(board,'gd-cell','button');b.type='button';
  add(add(b,'pv-piece','span'),'pv-glass','span');
  b.onclick=()=>pick(i);
  b.onkeydown=e=>{
   const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-6,ArrowDown:6}[e.key];
   if(!d)return;e.preventDefault();
   const j=i+d;
   if(cells[j]&&near(i,j))cells[j].focus({preventScroll:true});
  };
  b.onpointerdown=e=>{
   if(locked||closed||e.button!==0||!e.isPrimary)return;
   drag={i,x:e.clientX,y:e.clientY,id:e.pointerId};
   b.setPointerCapture(e.pointerId);
  };
  b.onpointercancel=b.onlostpointercapture=()=>{drag=null};
  b.onpointerup=e=>{
   if(!drag||drag.id!==e.pointerId||locked||closed)return;
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag=null;
   if(Math.max(Math.abs(dx),Math.abs(dy))<Math.max(7,b.getBoundingClientRect().width*.31))return;
   const j=i+(Math.abs(dx)>Math.abs(dy)?Math.sign(dx):Math.sign(dy)*6);
   if(cells[j]&&near(i,j))exchange(i,j);
  };
  return b;
 });
 function busy(value){locked=value;board.setAttribute('aria-busy',String(value))}
 function paint(){
  cells.forEach((b,i)=>{
   b.className='gd-cell';
   b.dataset.kind=a[i];
   b.setAttribute('aria-pressed',String(i===selected));
   b.setAttribute('aria-label',(row(i)+1)+', '+(col(i)+1)+' — '+kinds[a[i]]);
  });
 }
 function track(){
  ctx.progress('Собрано '+score+' из '+goal,score/goal);
  vessel?.style.setProperty('--empty',(score===goal?0:93-score/goal*56)+'%');
 }
 function pick(i){
  if(locked||closed)return;
  ctx.note('');
  if(selected!==-1&&near(i,selected))return exchange(selected,i);
  selected=i===selected?-1:i;paint();
 }
 function move(i,x,y,mode){
  const b=cells[i];
  b.style.setProperty('--vx',100*(x-col(i))+'%');
  b.style.setProperty('--vy',100*(y-row(i))+'%');
  b.classList.add(mode);
 }
 function exchange(i,j){
  busy(true);selected=-1;ctx.note('');paint();
  swap(a,i,j);
  const hit=matches(a);
  const mode=hit.size?'pv-swap':'pv-return';
  move(i,col(j),row(j),mode);move(j,col(i),row(i),mode);
  if(!hit.size)swap(a,i,j);
  after(hit.size?210:340,()=>{
   paint();
   if(hit.size)react(hit,1);
   else{busy(false);ctx.note('Ряд не сложился. Попробуй другую пару.')}
  });
 }
 // Curved trails cross the seam between the physical case and the perfume.
 function trail(x,y,kind){
  if(!sky||!vessel||!sky.animate)return;
  const rect=sky.getBoundingClientRect(),box=board.getBoundingClientRect(),to=vessel.getBoundingClientRect();
  const x0=box.left-rect.left+(x+.5)*box.width/6,y0=box.top-rect.top+(y+.5)*box.height/6;
  const endX=to.left-rect.left+to.width*.5,endY=to.top-rect.top+to.height*.65;
  const vertical=to.top>=box.bottom;
  const flight=add(sky,'pv-trail');flight.dataset.kind=kind;
  for(let i=0;i<11;i++){
   const dot=add(flight,'pv-drop','i');
   const scale=1-i*.077;
   const frames=Array.from({length:19},(_,k)=>{
    const t=k/18,arc=Math.sin(t*Math.PI)*box.width;
    const px=x0+(endX-x0)*t+arc*(vertical ? .23 : .035)*Math.cos(i*.32);
    const py=y0+(endY-y0)*t-arc*(vertical ? .05 : .28+.04*Math.sin(i));
    return {transform:'translate('+px+'px,'+py+'px) scale('+scale+')',opacity:Math.min(1,9*t,9*(1-t))};
   });
   dot.animate(frames,{duration:405,delay:12*i,easing:'ease-in-out'});
  }
  after(540,()=>flight.remove());
 }
 function react(hit,chain){
  const clusters=groups(a,hit).map(group=>{
   const avg=fn=>group.reduce((sum,id)=>sum+fn(id),0)/group.length;
   const x=avg(col),y=avg(row),kind=a[group[0]];
   for(const i of group)move(i,x,y,'pv-join');
   return {x,y,kind,count:group.length};
  });
  after(235,()=>{
   for(const {x,y,kind,count} of clusters){
    if(reduced)break;
    const flare=add(board,'pv-bloom');
    flare.dataset.kind=kind;flare.setAttribute('aria-hidden','true');
    flare.style.left=100*x/6+'%';flare.style.top=100*y/6+'%';
    sparkles(flare,12);
    add(flare,'pv-plus','b').textContent='+'+count;
    trail(x,y,kind);
    after(660,()=>flare.remove());
   }
  });
  after(360,()=>{
   const falls=settle(a,hit);paint();
   falls.forEach((n,i)=>{if(n)move(i,col(i),row(i)-n,'pv-fall')});
   after(312,()=>{
    paint();score=Math.min(goal,score+hit.size);track();
    if(vessel&&!reduced&&vessel.animate)vessel.animate([{filter:'brightness(1.95)',transform:'scale(1.12)'},{filter:'brightness(1)',transform:'scale(1)'}],{duration:380});
    if(score===goal){
     board.setAttribute('aria-busy','false');
     ctx.note('Духи готовы!');board.classList.add('pv-complete');ctx.win();return;
    }
    const next=matches(a);
    if(next.size){
     ctx.note('Цепная реакция ×'+(chain+1));react(next,chain+1);return;
    }
    if(!playable(a)){
     a=fresh();paint();ctx.note('Ходов не осталось. Флаконы перемешаны.');
    }else if(chain===1)ctx.note('');
    busy(false);
   });
  });
 }
 paint();track();
}

function showPerfume(visual){
 const won=!!visual.querySelector('.pv-complete');
 visual.classList.remove('magnified');visual.replaceChildren();
 const box=add(visual,'play-field pv-finale'+(won?' pv-reveal':''));
 box.setAttribute('role','img');box.setAttribute('aria-label','Духи «Первое свидание» в бархатном футляре');
 const perfume=add(box,'pv-essence');
 sparkles(perfume,18);
 add(box,'pv-caption').textContent='«Первое свидание»';
}

return {vialsLabel,vials,showPerfume};})();
mods["sweets.js"]=(()=>{
const animals=['','Мышка','Лягушка','Заяц','Сова','Единорог'];
const customers=[
 ['Первокурсница','Можно мне {заказ}? Поделюсь с соседками!','Дайте мне {заказ}. Только в школе ни слова!'],
 ['Почтальон','Заверните {заказ}. Мне ещё лететь до Лондона!','Мне {заказ}. Кулёк перевяжите бечёвкой!'],
 ['Ловец','Мне {заказ}. Это на счастье перед матчем!','Дайте {заказ}. Пока капитан не видит!'],
 ['Зельеварка','Мне {заказ}. Обещаю, в котёл никто не попадёт!','Отложите {заказ}. Заеду после полнолуния!'],
 ['Кондитер','Дайте мне {заказ}. Украшу свадебный торт!','Заверните {заказ}. В пекарне сегодня праздник!']
];
const total=customers.length;
const singular=['','мышку','лягушку','зайца','сову','единорога'];
const plural=['','мышек','лягушек','зайцев','сов','единорогов'];
function describe(items){
 const names=items.map(([kind,n])=>n===1?singular[kind]:(n===2?'двух ':'трёх ')+plural[kind]);
 return names.slice(0,-1).join(', ')+' и '+names.at(-1);
}
function shuffle(values){
 for(let i=values.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [values[i],values[j]]=[values[j],values[i]];
 }
 return values;
}

// Each ticket is uniquely identified by its five quantities, independent of
// the order of the icons. Keep two kinds in rounds 1–2 and three in 3–5.
function menu(round){
 const choices=[];
 function add(key,left,kinds){
  if(left<kinds||left>3*kinds||kinds>5-key.length)return;
  if(key.length===5){choices.push(key);return}
  for(let n=0;n<=Math.min(left,3);n++)add(key+n,left-n,kinds-(n?1:0));
 }
 add('',round+3,round<2?2:3);
 return choices;
}
const menus=customers.map((_,round)=>menu(round));
const memory=new Map();
function drawTicket(round){
 const key='ss-floo-sweets-v1-'+round,pool=menus[round];
 let seen=memory.get(key);
 if(!seen){
  try{seen=JSON.parse(localStorage.getItem(key))}catch{}
 }
 if(!Array.isArray(seen))seen=[];
 let options=pool.filter(ticket=>!seen.includes(ticket));
 if(!options.length){
  // On reshuffle, don't start the next cycle with the ticket just served.
  options=pool.filter(ticket=>ticket!==seen.at(-1));
  seen=[];
 }
 const ticket=options[Math.floor(Math.random()*options.length)];
 seen.push(ticket);
 try{localStorage.setItem(key,JSON.stringify(seen))}
 catch{memory.set(key,seen)}
 return ticket;
}

// Previewing the shop must not use up a ticket.
function makeBox(){
 const box=Array.from({length:15},(_,i)=>1+i%5);
 box.push(1+Math.floor(Math.random()*5));
 return shuffle(box);
}
function createOrder(index,customer=customers[index]){
 const [buyer,...lines]=customer;
 const need=[0,...Array.from(drawTicket(index),Number)];
 const items=[];
 need.forEach((n,kind)=>{if(n)items.push([kind,n])});
 shuffle(items);
 const line=lines[Math.floor(Math.random()*lines.length)];
 const quote='«'+line.replace('{заказ}',describe(items))+'»';
 return {buyer,quote,items,box:makeBox(),need};
}

// Reserve both the slot and the requested quantity before starting the flight.
function take(order,i){
 if(!Number.isInteger(i)||i<0||i>=order.box.length)return 0;
 const kind=order.box[i];
 if(!kind||!order.need[kind])return 0;
 order.box[i]=0;
 order.need[kind]--;
 return kind;
}

const W=1402,H=1122;
const pctX=x=>x/W*100+'%',pctY=y=>y/H*100+'%';
// Raymond on the right, Orla on the left. Each paper cone takes up to
// four bonbons. Coordinates follow the lip and the folds in the artwork.
const pockets=[
 [[1191,386,56,-8],[1173,364,47,10],[1210,360,51,-8],[1191,339,51,7]],
 [[209,418,56,8],[228,401,48,-10],[190,397,50,9],[210,373,51,-7]]
];
const mouth=[
 [[1145,366],[1149,378],[1157,387],[1168,395],[1185,404],[1203,397],[1221,388],[1234,379],[1242,365]],
 [[158,401],[162,411],[171,418],[185,425],[199,431],[214,436],[234,428],[249,420],[257,410],[259,402]]
];
function make(parent,tag,cls){
 const node=document.createElement(tag);
 node.className=cls;
 parent.append(node);return node;
}
function candy(parent,kind){
 const el=make(parent,'i','sw-candy sw-animal-'+kind);
 el.setAttribute('aria-hidden','true');return el;
}
function scene(host){
 const shop=make(host,'div','sw-shop');
 const art=make(shop,'img','sw-art');
 art.alt='Орла Флинн Булстроуд и Раймонд Пиритс держат два бумажных кулька над коробкой с сахарными зверьками.';
 art.draggable=false;
 art.src='art/sugar-shop.webp';
 const board=make(shop,'div','sw-box');
 board.setAttribute('role','group');
 board.setAttribute('aria-label','Коробка с конфетами');
 const fill=make(shop,'div','sw-fill');
 fill.setAttribute('aria-hidden','true');
 // Let pieces drop behind the front edges of the paper without covering hands.
 const contour=[[0,0],[W,0],[W,H]];
 for(const edge of mouth){
  contour.push([edge.at(-1)[0],H],...edge.slice().reverse(),[edge[0][0],H]);
 }
 contour.push([0,H]);
 fill.style.clipPath='polygon('+contour.map(([x,y])=>pctX(x)+' '+pctY(y)).join(',')+')';
 return {shop,board,fill};
}
function stock(board,box,choose){
 board.replaceChildren();
 box.forEach((v,i)=>{
  const cell=make(board,choose?'button':'div','sw-cell');
  if(choose){
   cell.type='button';
   cell.onclick=()=>choose(i,cell);
  }else cell.setAttribute('role','img');
  cell.setAttribute('aria-label',(animals[v]||'Пусто')+', ряд '+(1+Math.floor(i/4))+', место '+(i%4+1));
  if(v)candy(cell,v);
 });
}
function position(x,y,size,angle){
 return {left:pctX(x),top:pctY(y),width:pctX(size),transform:'translate(-50%,-50%) rotate('+angle+'deg)'};
}
function packed(fill,kind,n){
 const piece=candy(fill,kind);
 piece.classList.add('sw-packed');
 const spot=pockets[n%2][Math.floor(n/2)];
 Object.assign(piece.style,position(...spot));
 return piece;
}
const curve=(a,b,c,d,t)=>a*(1-t)**3+3*b*t*(1-t)**2+3*c*t*t*(1-t)+d*t**3;
function arc(i,n){
 const x0=415.5+(i%4+.5)*146.25,y0=462+(Math.floor(i/4)+.5)*136.25;
 const [x,y,size,angle]=pockets[n%2][Math.floor(n/2)];
 const dx=x-x0,dy=y-y0,sign=Math.sign(dx);
 // Lift out of the velvet, arc over the opening, then fall almost vertically.
 return Array.from({length:33},(_,j)=>{
  const t=j/32;
  const px=curve(x0,x0+dx*.54,x+dx*.06,x,t);
  const py=curve(y0,y0+dy*.46,y+dy*.34-169,y,t);
  const scale=curve(121,132,size+14,size,t);
  return {...position(px,py,scale,sign*27*Math.sin(t*2*Math.PI)+angle*t),offset:t};
 });
}
async function fly(fill,i,kind,n,animate){
 const piece=packed(fill,kind,n);
 if(!animate||!piece.animate)return;
 const path=arc(i,n);
 const duration=660+Math.floor(i/4)*34;
 piece.classList.add('sw-moving');
 const flight=piece.animate(path,{duration,easing:'cubic-bezier(.27,.12,.58,1)'});
 for(let j=3;j<=27;j+=3){
  const spark=make(fill,'i','sw-glint');
  const {left,top}=path[j];
  spark.style.left=left;spark.style.top=top;
  const shimmer=spark.animate([
   {opacity:0,transform:'scale(.1)'},
   {opacity:1,transform:'scale(1)',offset:.27},
   {opacity:0,transform:'translateY(120%) scale(.12) rotate(65deg)'}
  ],{delay:duration*(.06+j*.026),duration:270,fill:'both'});
  shimmer.finished.then(()=>spark.remove(),()=>spark.remove());
 }
 try{await flight.finished}catch{return}
 piece.classList.remove('sw-moving');
}

function displayCandy(visual){
 const board=make(visual,'div','sw-box');
 stock(board,[1,2,3,4,5,4,3,1,2,3,5,4,4,1,2,5]);
}
function showSweets(visual,saved){
 visual.replaceChildren();
 const {board,fill}=scene(visual);
 const valid=saved&&Array.isArray(saved.box)&&saved.box.length===16&&
  saved.box.every(n=>Number.isInteger(n)&&n>=0&&n<=5)&&Array.isArray(saved.packed)&&
  saved.packed.length===7&&saved.packed.every(n=>Number.isInteger(n)&&n>=1&&n<=5);
 if(valid){
  stock(board,saved.box);
  saved.packed.forEach((v,i)=>packed(fill,v,i));
 }else stock(board,makeBox());
 const grant=visual.parentElement.querySelector('.grant');
 const star=make(grant,'div','sw-trophy');
 star.setAttribute('role','img');star.setAttribute('aria-label','Все пять заказов собраны!');
 candy(star,6);
 grant.querySelector('.copy').before(star);
}

function sweets(ctx){
 const {field,actions,progress,note,cleanup,win}=ctx;
 const {shop,board,fill}=scene(field);
 const guide=actions.parentNode;
 const reset=guide.querySelector('.reset-game');
 const tracker=guide.querySelector('.game-tracker');
 tracker.querySelector('span').setAttribute('aria-live','polite');
 guide.querySelector('.guide-label').textContent='Хогсмид';
 const ticket=make(guide,'div','sw-ticket');
 const name=make(ticket,'p','sw-buyer');
 const quote=make(ticket,'p','sw-quote');
 const list=make(ticket,'div','sw-list');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const received=[];
 const badges=new Map();
 const duration=10000;
 let queue,order,round=0,pending=0,closed=false,transition=true,timer,deadline,clock;
 const label=()=>'Заказ '+(round+1)+' из '+total;
 const remaining=()=>order.need.reduce((s,n)=>s+n,0);
 const count=()=>received.length+' из '+(received.length+remaining());
 function promptOrder(retry){
  board.inert=true;
  ticket.style.display='none';
  if(reset)reset.style.display='none';
  progress(label()+(retry?' · 0 с':''),round/total);
  note(retry?'Время вышло! В новой попытке заказы изменятся.':'');
  const b=make(actions,'button','primary');
  b.type='button';
  b.textContent=retry?'Начать с первого заказа':'Начать';
  b.onclick=()=>{
   if(closed||!transition)return;
   b.remove();
   if(reset)reset.style.display='';
   round=0;
   queue=shuffle(customers.slice());
   start();
  };
 }
 function expire(){
  transition=true;
  clearTimeout(clock);
  promptOrder(true);
 }
 function tick(){
  if(closed||transition)return;
  const ms=deadline-performance.now();
  if(ms<=0){expire();return}
  const seconds=Math.ceil(ms/1000);
  progress(label()+' · '+seconds+' с',round/total);
  clock=setTimeout(tick,Math.max(1,Math.ceil(ms-(seconds-1)*1000)));
 }
 function display(kind){
  const {badge,value,quantity}=badges.get(kind),done=quantity-order.need[kind];
  value.textContent=done===quantity?'✓':done+' / '+quantity;
  badge.classList.toggle('sw-ready',done===quantity);
  badge.setAttribute('aria-label',animals[kind]+', собрано '+done+' из '+quantity);
 }
 function start(){
  if(closed)return;
  order=createOrder(round,queue[round]);
  received.length=0;
  pending=0;
  transition=false;
  ticket.style.display='';
  fill.replaceChildren();
  board.inert=false;
  const current=order;
  stock(board,order.box,(i,cell)=>{if(current===order)choose(i,cell)});
  name.textContent=order.buyer;
  quote.textContent=order.quote;
  list.replaceChildren();
  badges.clear();
  for(const [kind,quantity] of order.items){
   const badge=make(list,'div','sw-badge');
   badge.setAttribute('role','img');
   candy(badge,kind);
   const value=make(badge,'b','sw-amount');
   badges.set(kind,{badge,value,quantity});
   display(kind);
  }
  note('Собрано '+count());
  deadline=performance.now()+duration;
  tick();
 }
 function arrived(current){
  if(closed||current!==order)return;
  pending--;
  if(pending||remaining())return;
  note('Заказ собран!');
  progress(label(),(round+1)/total);
  if(round===total-1){
   win({box:order.box.slice(),packed:received.slice()});
   return;
  }
  timer=setTimeout(()=>{round++;start()},950);
 }
 function choose(i,cell){
  if(closed||transition||!order.box[i])return;
  if(performance.now()>=deadline){expire();return}
  const kind=take(order,i);
  if(!kind){
   note(badges.has(order.box[i])?'Таких уже достаточно!':'Этой конфеты в заказе нет.');
   if(!reduced.matches&&cell.animate)cell.animate([
    {transform:'translateX(0)'},{transform:'translateX(-5%)'},
    {transform:'translateX(5%)'},{transform:'translateX(0)'}
   ],{duration:225});
   return;
  }
  const n=received.length;
  received.push(kind);
  cell.disabled=true;cell.replaceChildren();
  cell.setAttribute('aria-label','Пусто');
  display(kind);
  note('Собрано '+count());
  // The last choice fixes the result, even if its flight ends after the deadline.
  if(!remaining()){
   transition=true;board.inert=true;clearTimeout(clock);
   progress(label(),(round+1)/total);
  }
  pending++;
  const current=order;
  fly(fill,i,kind,n,!reduced.matches).then(()=>arrived(current));
 }
 cleanup(()=>{
  closed=true;
  clearTimeout(timer);
  clearTimeout(clock);
  shop.getAnimations?.({subtree:true}).forEach(a=>a.cancel());
 });
 stock(board,makeBox());
 promptOrder(false);
}

return {createOrder,take,displayCandy,showSweets,sweets};})();
mods["shack.js"]=(()=>{
const title='Ремус Люпин, Сириус Блэк, Марлин МакКиннон и Питер Петтигрю сравнивают два рисунка Визжащей хижины.';
const goal=7;
const different=value=>value===1||value===2;

// Drawing coordinates use a 1000 × 1000 square. The source rectangles
// select individual little watercolours from the transparent sheet.
const cutouts={
 raven:[11,48,358,300],clock:[412,10,288,356],lamp:[814,0,162,362],
 books:[1074,60,355,289],candle:[89,366,213,352],plant:[339,367,410,349],
 bottle:[783,365,251,355],boot:[1100,372,298,326],cat:[9,771,365,267],
 hat:[374,732,356,324],skull:[751,750,288,285]
};
const props=[
 {asset:'lamp',   x:264,y:204,w:80,h:187, note:'На балке появился фонарь.'},
 {asset:'clock',  x:495,y:241,w:130,h:163,note:'Над камином висят часы.'},
 {asset:'raven',  x:793,y:187,w:151,h:126,note:'На шкафу сидит ворон.'},
 {asset:'candle', x:337,y:317,w:83,h:137, note:'На каминной полке горит свеча.'},
 {asset:'bottle', x:647,y:329,w:82,h:116, note:'На полке стоит флакон с зельем.'},
 {asset:'hat',    x:115,y:596,w:161,h:135,note:'На стуле лежит шляпа.'},
 {asset:'plant',  x:647,y:611,w:174,h:147,note:'У камина вырос папоротник.'},
 {asset:'skull',  x:850,y:549,w:131,h:128,note:'На сундуке появился череп.'},
 {asset:'cat',    x:456,y:746,w:208,h:150,note:'На ковре спит рыжий кот.'},
 {asset:'books',  x:254,y:869,w:166,h:132,note:'На полу лежит стопка книг.'},
 {asset:'boot',   x:783,y:853,w:142,h:160,note:'Перед сундуком стоит одинокий ботинок.'}
];

// Each bit records visibility on one of the two pages. Three differences
// are on one side and four on the other. The remaining items always match.
function newPuzzle(){
 const order=props.map((_,i)=>i);
 for(let i=order.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [order[i],order[j]]=[order[j],order[i]];
 }
 const first=Math.random()<.5?1:2;
 const result=Array(props.length).fill(0);
 order.forEach((index,n)=>{
  result[index]=n<goal?(n%2?3-first:first):n%2?3:0;
 });
 return result;
}
function make(parent,tag,cls){
 const node=document.createElement(tag);
 node.className=cls;
 if(tag==='button')node.type='button';
 parent.append(node);
 return node;
}
function locate(node,{x,y,w,h}){
 Object.assign(node.style,{left:x/10+'%',top:y/10+'%',width:w/10+'%',height:h/10+'%'});
}
function detail(page,prop){
 const [x,y,w,h]=cutouts[prop.asset];
 const ink=make(page,'span','sh-ink');
 locate(ink,prop);
 ink.style.backgroundSize=1448/w*100+'% '+1086/h*100+'%';
 ink.style.backgroundPosition=x/(1448-w)*100+'% '+y/(1086-h)*100+'%';
}
function mark(page,prop){
 const ring=make(page,'span','sh-mark');
 locate(ring,{...prop,w:Math.max(prop.w+23,97),h:Math.max(prop.h+22,90)});
}
function drawings(parent,masks,check){
 return [0,1].map(side=>{
  const label=side?'Правый рисунок':'Левый рисунок';
  const page=make(parent,check?'button':'div','sh-page');
  const paper=make(page,'img','sh-room');
  paper.alt='';paper.draggable=false;paper.src='art/shack-room.webp';
  props.forEach((p,i)=>{if(masks[i]&(1<<side))detail(page,p)});
  if(check){
   page.setAttribute('aria-label',label+'. Двигай лупу стрелками и нажимай Enter, чтобы отметить отличие.');
   const pointer=make(page,'span','sh-pointer');
   let x=500,y=500;
   function move(dx,dy){
    x=Math.max(0,Math.min(1000,x+dx));y=Math.max(0,Math.min(1000,y+dy));
    pointer.style.left=x/10+'%';pointer.style.top=y/10+'%';
   }
   page.onkeydown=e=>{
    const d=e.shiftKey?10:35;
    const delta={ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowDown:[0,d],ArrowUp:[0,-d]}[e.key];
    if(delta){e.preventDefault();move(...delta)}
   };
   page.onclick=e=>{
    const r=page.getBoundingClientRect();
    const u=e.detail===0?x:(e.clientX-r.left)*1000/r.width;
    const v=e.detail===0?y:(e.clientY-r.top)*1000/r.height;
    check(u,v,page,r.width);
   };
  }else masks.forEach((m,i)=>{if(different(m))mark(page,props[i])});
  return page;
 });
}
function scene(parent,masks,check){
 const room=make(parent,'div','sh-scene');
 const group=make(room,'img','sh-group');
 group.alt=title;group.draggable=false;group.src='art/shack-group.webp';
 return drawings(room,masks,check);
}
function showShack(visual,saved){
 const valid=Array.isArray(saved)&&saved.length===props.length&&
  saved.every(n=>Number.isInteger(n)&&n>=0&&n<=3)&&saved.filter(different).length===goal;
 visual.innerHTML='';
 scene(visual,valid?saved:newPuzzle());
}

// Give small screens extra tapping room. Use the closest painted object
// even when several expanded touch regions overlap.
function locateHit(u,v,width){
 const margin=Math.min(65,13*1000/width);
 let nearest=-1,distance=Infinity;
 props.forEach(({x,y,w,h},i)=>{
  const dx=Math.abs(u-x),dy=Math.abs(v-y);
  const d=Math.hypot(Math.max(0,dx-w*.38),Math.max(0,dy-h*.38));
  if(d<distance&&d<margin+13){nearest=i;distance=d}
 });
 return nearest;
}
function changes(ctx){
 const {field,actions,note,progress,win,cleanup}=ctx;
 const guide=actions.parentNode;
 guide.querySelector('.guide-label').textContent='Хогсмид';
 const tracker=guide.querySelector('.game-tracker');
 tracker.querySelector('span').setAttribute('aria-live','polite');
 const tally=make(tracker,'div','sh-tally');
 tally.setAttribute('aria-hidden','true');
 const dots=Array.from({length:goal},()=>make(tally,'i','sh-dot'));
 const masks=newPuzzle(),found=new Set();
 const pages=scene(field,masks,check);
 const zoom=make(actions,'button','primary sh-zoom');
 zoom.innerHTML='<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M10 7v6M7 10h6"/></svg>Увеличить рисунки';
 const modal=make(field.closest('dialog'),'dialog','sh-reader');
 modal.setAttribute('aria-label','Разворот альбома Сириуса');
 const bar=make(modal,'div','sh-bar');
 const count=make(bar,'span','sh-count');
 count.setAttribute('role','status');
 const close=make(bar,'button','sh-close');
 close.textContent='К хижине';
 const spread=make(modal,'div','sh-spread');
 let inactive=false;
 zoom.onclick=()=>{
  if(inactive||found.size===goal||modal.open)return;
  if(pages.length===2){
   const enlarged=drawings(spread,masks,check);
   found.forEach(i=>enlarged.forEach(p=>mark(p,props[i])));
   pages.push(...enlarged);
  }
  modal.showModal();
 };
 close.onclick=()=>modal.close();
 modal.addEventListener('cancel',e=>e.stopPropagation());
 cleanup(()=>{inactive=true;if(modal.open)modal.close();modal.remove()});
 function update(){
  const label='Найдено '+found.size+' из '+goal;
  progress(label,found.size/goal);
  count.textContent=label;
 }
 function check(u,v,page,width){
  if(inactive||found.size===goal)return;
  const i=locateHit(u,v,width);
  if(found.has(i))return;
  if(i<0||!different(masks[i])){
   note('Здесь рисунки совпадают.');
   if(modal.open)count.textContent='Здесь одинаково · '+found.size+' из '+goal;
   return;
  }
  dots[found.size].classList.add('filled');
  found.add(i);
  pages.forEach(p=>mark(p,props[i]));
  update();
  note(props[i].note);
  if(found.size===goal){
   if(modal.open)modal.close();
   win(masks);
  }
 }
 update();
 note('— Я тут каждую мелочь помню, — уверяет Сириус.\n— За исключением семи, — уточняет Ремус.');
}

return {showShack,changes};})();
mods["hut.js"]=(()=>{
const roomURL='art/rose-hut.webp';
const propsURL='art/hut-thief.webp';
const intro='С саквояжа Роуз пропала серебряная застёжка. Ипполит заглянул в сахарницу. Оттуда на него посмотрели два блестящих глаза.';
const description='Ипполит Скамандер, Роуз Харланд, Вальдес и Тильда Фоули за чайным столом в хижине Хагрида. Роуз держит золотую монетку.';
const hutW=1402,hutH=1122;
// Bottom contours run left to right in native painting coordinates.
// The outer wrapper scales with the painting, including on narrow screens.
const places=[
 ['в сахарнице',834,413,239,238,[[834,610],[858,614],[903,618],[966,620],[1006,619],[1048,617],[1073,615]],'side'],
 ['за книгами',7,382,183,186,[[7,541],[56,541],[125,544],[190,548]],'look-right'],
 ['за корзиной',85,536,239,242,[[85,741],[149,735],[185,736],[248,741],[290,750],[324,760]],'front'],
 ['за чашкой',427,647,180,185,[[427,806],[440,802],[474,797],[522,796],[563,797],[597,802],[607,807]],'side'],
 ['в саквояже',454,492,222,228,[[454,698],[510,696],[548,697],[611,692],[649,690],[676,688]],'look-right'],
 ['за тарелкой с кексами',715,593,236,236,[[715,839],[746,829],[763,798],[784,785],[807,778],[837,774],[861,779],[879,779],[916,791],[929,816],[937,831],[951,829]],'side'],
 ['за медным чайником',1205,316,189,193,[[1205,508],[1237,504],[1237,498],[1248,494],[1259,475],[1280,461],[1318,454],[1322,444],[1310,434],[1311,425],[1329,419],[1344,420],[1356,429],[1351,441],[1346,453],[1375,457],[1394,463]],'side'],
 ['за тыквами',1174,555,218,220,[[1174,775],[1202,775],[1214,761],[1237,748],[1261,743],[1296,738],[1301,719],[1327,701],[1351,704],[1356,713],[1344,720],[1338,742],[1366,748],[1392,751]],'front'],
 ['у края стола',642,895,263,226,[[642,1121],[905,1121]],'front near']
];
const nap=['в корзинке',27,524,317,304,[[27,789],[70,786],[111,793],[158,800],[213,808],[249,797],[289,779],[318,784],[344,795]],'asleep'];
const startPlace=0;
function element(parent,cls,tag='div'){
 const node=document.createElement(tag);node.className=cls;parent.append(node);return node;
}
function paint(field,won=false){
 const room=new Image();
 room.alt=description+(won?' Нюхлер свернулся клубочком и задремал.':'');
 room.className='hut-room';room.draggable=false;room.src=roomURL;field.append(room);
 return room;
}
// Each region ends along the contour of a painted foreground object.
// Mask the character, not the button, to keep a forgiving touch target.
function position(node,place){
 const [label,x,y,w,h,edge,pose]=place;
 Object.assign(node.style,{left:x/hutW*100+'%',top:y/hutH*100+'%',width:w/hutW*100+'%',height:h/hutH*100+'%'});
 const mask=element(node,'hut-mask','span');
 mask.setAttribute('aria-hidden','true');
 const rim=edge.map(([px,py])=>(px-x)*100/w+'% '+(py-y)*100/h+'%');
 mask.style.clipPath='polygon(0 0,100% 0,'+rim.reverse().join(',')+')';
 element(mask,'hut-sprite hut-animal '+pose,'span');
 return label;
}
function showHut(visual){
 visual.innerHTML='';
 const f=element(visual,'ac-field ac-burrow hut-end');
 paint(f,true);
 position(element(f,'hut-portrait'),nap);
}
function setupHut(ctx,f,onHit){
 const {actions,note,progress,cleanup}=ctx,guide=actions.parentNode;
 const room=paint(f),sheet=new Image();sheet.src=propsURL;
 guide.querySelector('.guide-label').textContent='Хогвартс';
 const tracker=guide.querySelector('.game-tracker');
 tracker.querySelector('span').setAttribute('aria-live','polite');
 const row=element(tracker,'hut-coins');row.setAttribute('aria-hidden','true');
 const slots=Array.from({length:7},()=>{
  const slot=element(row,'hut-slot','span');
  return element(slot,'hut-sprite hut-gold','i');
 });
 const buttons=places.map((place,i)=>{
  const b=element(f,'ac-hole','button');
  b.type='button';b.disabled=true;
  b.setAttribute('aria-label','Поймать нюхлера '+position(b,place));
  b.onclick=()=>onHit(i);
  return b;
 });
 const portrait=element(f,'hut-portrait');
 position(portrait,places[startPlace]);
 guide.classList.add('hut-welcome');
 progress('Монеты · 0 из 7',0);note(intro);
 function begin(){
  guide.classList.remove('hut-welcome');
  const dialog=f.closest('dialog');
  if(dialog)dialog.scrollTop=0;
  portrait.remove();
  f.classList.add('hut-playing');
  note('«Ну отдай, я же вижу, что у тебя в лапках!»');
 }
 function hide(i){
  const b=buttons[i];
  b.disabled=true;b.classList.remove('up');
 }
 function show(i){
  const b=buttons[i];
  b.disabled=false;b.classList.add('up');
 }
 const motions=new Set();
 cleanup(()=>{for(const m of motions)m.cancel();motions.clear()});
 function hit(i,n,slow){
  const coin=slots[n-1];
  coin.parentNode.classList.add('hut-found');
  progress('Монеты · '+n+' из 7',n/7);
  if(n===3)note('«Хагрид уверял, что он ручной…»');
  if(n===6)note('«Осталась одна. Смотри, как он её прячет!»');
  if(!slow&&coin.animate){
   const b=buttons[i].getBoundingClientRect(),c=coin.getBoundingClientRect();
   const dx=b.left+b.width*.5-c.left-c.width*.5,dy=b.top+b.height*.64-c.top-c.height*.5;
   const movement=coin.animate([
    {transform:'translate('+dx+'px,'+dy+'px) scale(.8) rotate(-210deg)'},
    {transform:'translate('+dx*.54+'px,'+(dy*.54-55)+'px) scale(1.23) rotate(-80deg)',offset:.43},
    {transform:'translate(0,0) scale(1) rotate(0)'}
   ],{duration:380,easing:'ease-in-out'});
   motions.add(movement);movement.onfinish=()=>motions.delete(movement);
  }
 }
 return {buttons,begin,show,hide,hit,assets:[room,sheet],intro};
}

return {showHut,setupHut};})();
mods["laundry.js"]=(()=>{
// The pegs are fixed points on the painted line, in percent of the yard.
const pegs=[[9.2,68],[29.3,71.2],[50.3,72],[73,70.5],[91,68.3]];
const fabrics=['sock','jumper','wool'];
const yard='art/laundry.webp',props='art/laundry-props.webp';
const alt='Во дворе «Норы» Гидеон Пруэтт, Молли Уизли, Артур Уизли и Чарити Бербидж. Молли пытается отцепить заколдованную прищепку от галстука Артура.';
const slots=[[45,39,26],[69,38,-27],[27,37,44],[55,32,12],[74,28,30],[36,25,-20],[21,20,19],[58,20,-28],[42,13,16],[70,10,28]];
const cloth=type=>'<i class="wash-sprite '+fabrics[type]+'"></i>';
function add(parent,cls,body=''){
 const e=document.createElement('div');
 e.className=cls;e.innerHTML=body;
 parent.append(e);return e;
}
function position(e,x,y){
 e.style.left=x+'%';e.style.top=y+'%';
}
function yardScene(field){
 const back=new Image();back.alt=alt;back.src=yard;back.className='wash-yard';
 field.append(back);
 const basket=add(field,'ac-basket','<i class="wash-sprite wicker"></i><div class="wash-load"></div><i class="wash-sprite wicker rim"></i>');
 basket.setAttribute('aria-hidden','true');
 position(basket,50,88.8);
 return {back,basket};
}
function pack(basket,slot,type,dx=0,dy=0){
 const [x,y,a]=slots[slot],e=add(basket.querySelector('.wash-load'),'wash-packed type'+type,cloth(type));
 position(e,x,y);e.style.rotate=a+'deg';
 // Starting offset relative to the moving basket; the front braid hides the landing.
 e.style.setProperty('--from-x',(dx+(50-x)*.30)+'cqw');
 e.style.setProperty('--from-y',(dy+(50-y)*.166)+'cqh');
}
function showLaundry(visual,load){
 visual.innerHTML='';
 const field=add(visual,'ac-field ac-laundry wash-done');
 const {basket}=yardScene(field);
 // Already completed games from the earlier map have no recorded contents.
 const saved=Array.isArray(load)&&load.length===10&&load.every(n=>[0,1,2].includes(n));
 const pile=saved?load:[1,0,2,0,1,2,0,1,0,2];
 pile.forEach((type,i)=>pack(basket,i,type));
}
function laundryScene(ctx,field){
 const {basket,back}=yardScene(field),parts=new Image();
 parts.src=props;
 const idle=add(field,'wash-idle');
 [[0,16,56,28],[1,51,62,-8],[2,84,59,15]].forEach(([type,x,y,a])=>{
  const e=add(idle,'wash-flying type'+type,cloth(type));
  position(e,x,y);e.style.rotate=a+'deg';
 });
 const intro='Артур усовершенствовал прищепки. Одна вцепилась в его галстук, а остальные отпустили бельё!';
 const guide=ctx.actions.parentNode;
 guide.querySelector('.guide-label').textContent='Западная Англия';
 guide.querySelector('.game-tracker span').setAttribute('aria-live','polite');
 ctx.note(intro);ctx.progress('В корзине 0 из 10',0);
 function begin(){
  field.classList.add('wash-playing');idle.remove();
  guide.classList.add('wash-active');
  ctx.note('');
 }
 let lanes=[],bag=[],last=-1;
 function spawn(t,slow,caught){
  if(!lanes.length)lanes=[0,1,2,3,4];
  // Draw without replacement. Never launch from the same peg twice in a row.
  const next=lanes.filter(l=>l!==last);
  last=next[Math.floor(Math.random()*next.length)];
  lanes.splice(lanes.indexOf(last),1);
  if(!bag.length)bag=[0,1,2];
  const type=bag.splice(Math.floor(Math.random()*bag.length),1)[0];
  const [x,y]=pegs[last],wind=slow?0:(Math.random()-.5)*8;
  const e=add(field,'ac-fall wash-flying type'+type,cloth(type));
  return {e,x,y,type,t,wind,duration:slow?3.25:2.55-.055*caught};
 }
 function fly(item,t,slow){
  const u=(t-item.t)/item.duration;
  // A short updraft releases each knitted piece, then gravity brings it to the table.
  const wave=Math.sin(Math.PI*u);
  const x=Math.min(91,Math.max(9,item.x+item.wind*(wave+.42*u)));
  const y=slow?55+29*u:item.y+(84-item.y)*u-4*(item.y-47)*u*(1-u);
  if(!slow){
   item.e.style.rotate=(item.type===2?u*168:19*Math.sin(u*7.5+item.x))+'deg';
   item.e.style.scale=Math.min(1,.15+u*5.7);
  }
  position(item.e,x,y);return {x,y};
 }
 function catchItem(item,n,x,y){
  item.e.remove();
  pack(basket,n-1,item.type,x,y);
  ctx.progress('В корзине '+n+' из 10',n/10);
 }
 return {basket,assets:[back,parts],intro,begin,spawn,fly,catchItem};
}

return {showLaundry,laundryScene};})();
mods["cauldron.js"]=(()=>{
// Source pixels in the original 1402 x 1122 painting. The same outlines
// light up the glasses on the bar and illustrate the order on the right.
const scene='art/cauldron.webp';
const cast='Карадок Дирборн и Ноа Лангарм сверяют заказ. Джон Долиш поднимает руку, рядом с ним Виктор Шерборн. На стойке чай, морс, эль и какао.';
const cauldronStill='<img class="lc-still" draggable="false" alt="'+cast+'" src="'+scene+'">';
const drinks=[
 {name:'Чай',box:[22,776,368,245],path:`
  M82 825 C76 777 317 764 327 817 L326 825 Q339 800 369 812 C392 808 397 880 351 889 L331 903
  C437 939 355 982 292 994 C269 1022 141 1022 106 996 C4 974 -1 923 100 899 Z
  M316 895 L308 896 Q316 875 321 853 Q333 854 339 833 C349 817 377 828 368 861
  Q364 873 343 876 Q339 885 328 893 Z`},
 {name:'Морс',box:[407,613,221,402],path:`
  M413 665 Q416 654 470 648 Q476 637 462 624 Q486 614 502 648 Q529 632 543 646
  Q624 649 623 662 L604 747 L601 762 L591 801 Q585 828 552 834 Q547 844 534 850
  L535 858 Q555 865 537 882 Q526 940 541 949 Q595 954 598 980 C602 1017 428 1018 430 981
  Q431 959 491 949 Q509 933 494 882 Q477 864 497 860 L498 851 Q485 847 481 835
  Q453 831 446 809 L431 751 Z`},
 {name:'Эль',box:[667,639,344,379],path:`
  M683 706 Q684 678 717 672 Q729 659 754 658 Q771 644 794 648 Q807 641 824 650
  Q848 638 869 657 Q888 658 892 672 Q917 677 914 696 L918 719
  C1036 700 1028 918 927 944 L922 948 Q930 972 925 987 C902 1020 701 1021 673 982
  L682 933 688 802 Q680 791 687 764 Q677 747 685 732 Z
  M917 773 C989 685 1002 912 920 900 L913 887 916 835 913 828 Z`},
 {name:'Какао',box:[1033,663,359,352],path:`
  M1049 756 Q1052 730 1096 727 Q1105 714 1125 723 Q1128 710 1145 718 Q1165 690 1187 713
  Q1201 709 1208 722 Q1224 716 1242 732 L1265 670 L1289 676 L1265 739 Q1300 745 1291 779
  L1294 790 C1368 721 1424 844 1349 897 Q1299 915 1283 950 L1271 957 1251 979
  C1270 1021 1065 1015 1085 976 Q1016 901 1052 770 Z
  M1293 838 Q1302 837 1312 805 C1332 775 1372 791 1354 847 Q1344 879 1291 900 Z`}
];

function glassArt(id){
 const box=drinks[id].box;
 return '<svg class="lc-glass" viewBox="'+box.join(' ')+'" aria-hidden="true" focusable="false">'+
  '<image href="'+scene+'" width="1402" height="1122" clip-path="url(#lc-glass-'+id+')"/></svg>';
}

function paintBar(field){
 field.innerHTML=cauldronStill+
  '<svg class="lc-defs" width="0" height="0" aria-hidden="true"><defs>'+
   drinks.map(({path},i)=>'<clipPath id="lc-glass-'+i+'"><path clip-rule="evenodd" d="'+path+'"/></clipPath>').join('')+
  '</defs></svg>';
}

return {cauldronStill,drinks,glassArt,paintBar};})();
mods["brooms.js"]=(()=>{
// The tray is cut out of the scene itself. The four inner contours leave the
// glass handles open so that the embroidery can be seen as the tray tilts.
const picture='art/three-broomsticks.webp';
const table='art/broom-table.webp';
const description='Итан Синклер, Габриэль Лавгуд, Уиспер Уисп и Эван Розье за столиком у окна. Перед ними парит поднос с четырьмя кружками сливочного пива.';
const silhouette=`
 M267 858 Q267 846 322 837
 C286 814 292 732 325 728 Q337 727 346 729
 L348 704 Q344 698 355 694 Q369 672 399 678 Q414 660 436 676 Q449 678 456 685 Q463 685 468 692
 Q484 693 476 706 L484 828 518 828
 C480 796 495 720 523 718 Q534 717 549 719 L553 704
 Q540 711 550 689 Q549 681 566 670 Q574 646 601 659 Q612 658 620 663 Q635 650 651 664
 Q658 663 664 673 Q673 673 680 684 Q690 693 681 698 L681 739 677 834 719 837
 C685 808 689 720 728 725 L747 728 751 710 Q743 707 756 695 L761 694 Q767 681 781 680
 Q795 668 811 675 Q828 661 847 680 Q863 681 871 693 Q889 703 887 716 L884 720 875 851 937 858
 C880 836 891 719 940 733 L957 737 965 713 Q960 704 969 696 Q972 688 993 687
 Q1005 675 1023 686 Q1036 684 1046 694 Q1058 692 1064 703 Q1076 706 1084 712
 Q1106 721 1098 745 L1069 875 Q1122 893 1113 906 L1103 914 1081 946
 C1026 993 349 951 289 905 L275 874 Q267 868 267 858 Z
 M348 754 C314 723 301 825 343 824 Q351 824 352 817 L350 794 350 767 Z
 M550 745 C512 719 500 813 539 816 Q544 816 546 811 L547 792 548 771 Z
 M748 754 C712 724 700 822 737 820 L742 790 Z
 M954 764 C924 734 903 827 936 832 L943 826 949 798 Z`;
const pubStill='<img class="broom-still" src="'+picture+'" alt="'+description+'" draggable="false">';
function paintPub(field){
 // Only the small area behind the moving object is replaced. Both plates
 // are aligned by width at the top, as the working plate has a taller crop.
 field.innerHTML=pubStill+`
 <div class="broom-layers" aria-hidden="true">
   <div class="broom-table"></div>
   <div class="broom-lift">
     <div class="broom-cargo">
       <svg viewBox="0 0 1501 1048" preserveAspectRatio="none">
         <defs><clipPath id="broom-outline"><path clip-rule="evenodd" d="${silhouette}"/></clipPath></defs>
         <image href="${picture}" width="1501" height="1048" clip-path="url(#broom-outline)"/>
       </svg>
     </div>
   </div>
 </div>`;
 const assets=[picture,table].map(src=>{
  const img=new Image();
  img.src=src;
  return img;
 });
 return {cargo:field.querySelector('.broom-cargo'),assets};
}

return {pubStill,paintPub};})();
mods["mulciber.js"]=(()=>{
const raceLabel=['Фотофиниш','Восстанови порядок финиша четырёх мётел по трём записям судей.'];
const racers=[
 ['Комета','Комету','Кометой','#1b7484','<path d="M37 5C35 18 32 30 23 35Q13 42 7 32Q1 23 12 16Q17 14 22 17ZM14 13 27 5M29 27 38 12"/><circle cx="16" cy="26" r="6"/>'],
 ['Молния','Молнию','Молнией','#89304a','<path d="M23 3 6 25H19L15 39 36 15H23L30 3Z" fill="currentColor"/>'],
 ['Искра','Искру','Искрой','#65408d','<path d="M21 2 25 16 39 21 25 25 21 40 17 25 3 21 17 16Z" fill="currentColor"/><path d="m8 7 4 5m18 18 4 5M34 7l-4 5M12 30l-4 5"/>'],
 ['Стрела','Стрелу','Стрелой','#387140','<path d="M5 37 32 10M17 25 8 26 3 31 12 30 11 39 16 34ZM21 10 38 4 32 21 30 12Z" stroke-width="2.6" fill="currentColor"/>']
];
const ids=racers.map((_,i)=>i);
const allOrders=a=>a.length?a.flatMap(x=>allOrders(a.filter(y=>y!==x)).map(rest=>[x,...rest])):[[]];
const orders=allOrders(ids);
const take=a=>a[Math.floor(Math.random()*a.length)];
const name=(id,form=0)=>'«'+racers[id][form]+'»';
const slot=['первой','второй','третьей','четвёртой'];
// Use indices in finish order. Keep only irredundant sets of three statements.
const templates=[
 {pair:[0,1],ok:p=>p[0]<p[1],text:a=>name(a[0])+' опередила '+name(a[1],1)+'.'},
 {pair:[0,2],ok:p=>p[0]<p[2],text:a=>name(a[0])+' опередила '+name(a[2],1)+'.'},
 {pair:[1,2],ok:p=>p[1]<p[2],text:a=>name(a[1])+' опередила '+name(a[2],1)+'.'},
 {pair:[1,3],ok:p=>p[1]<p[3],text:a=>name(a[1])+' опередила '+name(a[3],1)+'.'},
 {pair:[2,3],ok:p=>p[2]<p[3],text:a=>name(a[2])+' опередила '+name(a[3],1)+'.'},
 ...[0,1,2].map(i=>({pair:[i,i+1],ok:p=>p[i+1]===p[i]+1,
  text:a=>name(a[i+1])+' финишировала сразу за '+name(a[i],2)+'.'})),
 ...[0,1].map(i=>({pair:[i,i+2],ok:p=>Math.abs(p[i+2]-p[i])===2,
  text:a=>'Между '+name(a[i],2)+' и '+name(a[i+2],2)+' ровно одна метла.'})),
 ...[1,2].map(i=>({pair:[i],ok:p=>p[i]===i,
  text:a=>name(a[i])+' пришла '+slot[i]+'.'})),
 ...[1,2].map(i=>({pair:[i],ok:p=>p[i]!==0&&p[i]!==3,
  text:a=>name(a[i])+' не была ни первой, ни последней.'}))
];
const positions=orders.map(o=>ids.map(id=>o.indexOf(id)));
const count=rules=>positions.filter(p=>rules.every(rule=>rule.ok(p))).length;
const protocols=[];
for(let i=0;i<templates.length;i++)for(let j=i+1;j<templates.length;j++)for(let k=j+1;k<templates.length;k++){
 const t=[templates[i],templates[j],templates[k]];
 if(new Set(t.flatMap(r=>r.pair)).size===4&&count(t)===1&&t.every(r=>count(t.filter(other=>other!==r))>1))protocols.push(t);
}
let last='';
function nextRace(){
 const finish=take(orders.filter(a=>a.join('')!==last));
 last=finish.join('');
 const order=take(orders.filter(a=>a.every((id,i)=>finish[i]!==id))).slice();
 const notes=take(protocols).map(rule=>rule.text(finish));
 return {finish:finish.slice(),order,notes:take(allOrders(notes))};
}
function raceBoard(visual,choose){
 visual.innerHTML='<div class="race-room"><div class="race-heading" aria-hidden="true"><i></i>Порядок финиша<i></i></div>'+
  '<div class="race-board" role="group" aria-label="Гонки на мётлах. Порядок финиша"></div>'+
  (choose?'<button type="button" class="race-bell" aria-label="Позвонить в звонок и проверить порядок" title="Проверить порядок"><span></span></button>':'')+'</div>';
 const board=visual.querySelector('.race-board');
 const buttons=ids.map(i=>{
  const b=document.createElement(choose?'button':'div');
  b.className='race-lane';
  b.innerHTML='<span class="race-rank" aria-hidden="true">'+(i+1)+'</span><span class="race-card"></span>';
  if(choose)b.type='button';
  board.append(b);
  return b;
 });
 return (order,selected=-1)=>{
  buttons.forEach((b,i)=>{
   const [label,,,tint,icon]=racers[order[i]];
   const panel=b.lastElementChild;
   if(panel.dataset.key!==String(order[i])){
    panel.dataset.key=String(order[i]);
    panel.style.setProperty('--tint',tint);
    panel.innerHTML='<span class="race-broom" aria-hidden="true"></span><span class="race-plate">'+
     '<svg aria-hidden="true" viewBox="0 0 42 42">'+icon+'</svg><span>'+label+'</span></span>';
   }
   if(choose){
    b.setAttribute('aria-label',(i+1)+' место · '+label);
    b.setAttribute('aria-pressed',String(i===selected));
   }
  });
 };
}
function showRace(visual,result){
 const valid=Array.isArray(result)&&result.length===4&&ids.every(id=>result.includes(id));
 raceBoard(visual)(valid?result:ids);
 visual.firstChild.classList.add('race-won');
}
function mountRace(visual,host,win,restart){
 const {order,notes,finish}=nextRace();
 let selected=-1,done=false,timer;
 const draw=raceBoard(visual,choose);
 host.innerHTML=`<section class="race-guide">
 <div class="race-caption">Мальсибер и сыновья</div>
 <h3>Фотофиниш</h3>
 <p class="race-intro">Расставь мётлы от первой до последней по записям судей.</p>
 <ul>${notes.map(note=>'<li>'+note+'</li>').join('')}</ul>
 <div class="race-prompt" role="status" aria-live="polite"></div>
 <div class="actions"><button type="button" class="primary"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 22a11 11 0 0 1 22 0ZM3 26h26M16 11V7M13 6h6M10 19q1-4 5-4"/></svg>Проверить</button>
 <button type="button" class="race-again">Новая гонка</button></div>
 </section>`;
 const room=visual.querySelector('.race-room'),bell=room.querySelector('.race-bell');
 const cards=[...visual.querySelectorAll('.race-card')];
 const msg=host.querySelector('.race-prompt');
 const verify=host.querySelector('.primary');
 const again=host.querySelector('.race-again');
 const explain='Нажми на две метлы, чтобы поменять их местами.';
 const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
 function swap(a,b,fromDrag=false){
  selected=-1;
  msg.classList.remove('err');
  msg.textContent=a===b?explain:'Когда расставишь мётлы, нажми на звонок на стойке.';
  [order[a],order[b]]=[order[b],order[a]];
  draw(order);
  if(a===b||!motion())return;
  const distance=lanes[a].offsetTop-lanes[b].offsetTop;
  for(const [index,sign] of [[a,-1],[b,1]]){
   const card=cards[index];
   card.getAnimations().forEach(anim=>anim.cancel());
   if(fromDrag&&index===b)continue;
   card.animate([
    {transform:'translateY('+distance*sign+'px)'},
    {transform:'translate('+sign*4+'%, '+distance*sign/2+'px) rotate('+sign*3+'deg) scale('+(sign>0?1.06:.93)+')',filter:'brightness(1.38)'},
    {transform:'none'}
   ],{duration:420,easing:'cubic-bezier(.33,.05,.22,1)'});
  }
 }
 function choose(i){
  if(done)return;
  msg.classList.remove('err');
  if(selected!==-1)return swap(selected,i);
  selected=i;
  msg.textContent='С какой метлой поменять '+name(order[i],1)+'?';
  draw(order,selected);
 }
 draw(order);
 // A tap selects, a vertical drag exchanges two lanes. The fixed rank never moves.
 const lanes=cards.map(card=>card.parentElement);
 let drag=null;
 function release(){
  if(!drag)return;
  const {index}=drag;
  drag=null;
  cards[index].style.removeProperty('translate');
  lanes[index].classList.remove('lifting');
  for(const other of lanes)other.classList.remove('landing');
 }
 lanes.forEach((lane,index)=>{
  let dragged=false;
  lane.onpointerdown=e=>{
   if(done||drag||!e.isPrimary||e.button!==0)return;
   dragged=false;
   drag={index,y:e.clientY,id:e.pointerId,to:-1};
   lane.setPointerCapture(e.pointerId);
  };
  lane.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId||drag.index!==index||done)return;
   const delta=e.clientY-drag.y;
   if(!dragged&&Math.abs(delta)<7)return;
   dragged=true;
   lane.classList.add('lifting');
   const top=lanes[0].getBoundingClientRect().top,bottom=lanes[3].getBoundingClientRect().bottom;
   const height=(bottom-top)/4;
   drag.to=e.clientY>=top&&e.clientY<bottom?Math.floor((e.clientY-top)/height):-1;
   cards[index].style.translate='0 '+Math.max(-index*height,Math.min((3-index)*height,delta))+'px';
   lanes.forEach((node,j)=>node.classList.toggle('landing',drag.to===j&&index!==j));
  };
  lane.onpointerup=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const {to}=drag;
   release();
   if(dragged&&!done&&to>=0&&to<4&&index!==to)swap(index,to,true);
  };
  lane.onlostpointercapture=lane.onpointercancel=e=>{if(drag?.id===e.pointerId)release()};
  lane.onclick=e=>{if(!dragged||!e?.detail)choose(index);dragged=false};
 });
 msg.textContent=explain;
 again.onclick=restart;
 bell.onclick=verify.onclick=()=>{
  if(done)return;
  release();
  if(motion())bell.querySelector('span').animate([
   {transform:'scale(1)'},{transform:'scale(.96) translateY(3%)',filter:'brightness(1.65)'},
   {transform:'rotate(-4deg)'},{transform:'rotate(3deg)'},{transform:'none'}
  ],{duration:460});
  selected=-1;
  draw(order);
  if(!order.every((x,i)=>x===finish[i])){
   msg.textContent='Судьи не согласны. Проверь порядок ещё раз.';
   if(motion())room.querySelector('.race-board').animate([{transform:'none'},{transform:'translateX(-1.1%)'},{transform:'translateX(1%)'},{transform:'none'}],{duration:300});
   msg.classList.add('err');return;
  }
  done=true;
  msg.classList.remove('err');
  msg.classList.add('correct');
  msg.textContent='Верно! '+name(order[0])+' выиграла гонку.';
  room.classList.add('race-won','at-finish');
  room.inert=true;
  verify.disabled=again.disabled=true;
  timer=setTimeout(()=>win(order.slice()),motion()?1400:850);
 };
 return ()=>{done=true;release();clearTimeout(timer)};
}

return {raceLabel,protocols,nextRace,showRace,mountRace};})();
mods["elm.js"]=(()=>{
const elmLabel=['Свечи памяти','Зажги все семь свечей. При нажатии на свечу чары действуют и на неё, и на ближайшие свечи по бокам. Горящие гаснут, а погасшие загораются.'];

// Wick tips and the bottom of each candlestick in the original illustration.
const width=1402,height=1122;
const candles=[[152,565,910],[336,532,910],[516,502,910],[702,451,910],[887,502,910],[1069,533,910],[1254,565,910]];
// Each layout takes four or five presses with the adjacent-candle rule.
const puzzles=['0101010','1100110','0001010','1011001','0110110','0100010','1001100','0101101']
 .map(row=>Array.from(row,Number));
const pct=(n,total)=>100*n/total+'%';
const fire=`<span class="elm-light" aria-hidden="true">
 <svg viewBox="0 0 42 100" class="elm-fire">
  <path fill="url(#elm-gold)" d="M22 1C19 27 3 49 4 73Q4 94 21 98C49 94 37 64 31 48Q24 29 22 1Z"/>
  <path fill="#fffbc9" d="M22 19C21 40 9 53 9 75Q9 90 21 94C42 88 30 61 26 49Q22 35 22 19Z"/>
  <path fill="#fffff8" d="M21 39C20 52 6 76 21 90Q32 86 26 62Z"/>
  <path fill="#ffb238" d="M21 77C18 85 11 89 21 97Q29 94 21 77Z"/>
 </svg>
</span>`;
function parlour(visual,choose){
 const tag=choose?'button':'span';
 visual.innerHTML=`<div class="elm-scene" role="${choose?'group':'img'}" aria-label="${choose?'Семь зачарованных свечей на столе в бюро E.L.M.':'В бюро E.L.M. горят все семь свечей памяти.'}">
  <svg width="0" height="0" aria-hidden="true" class="symbols"><defs>
   <linearGradient id="elm-gold" x2="0" y2="1">
    <stop stop-color="#ff721c"/><stop offset=".27" stop-color="#ffcd52"/>
    <stop offset=".67" stop-color="#fff47f"/><stop offset=".87" stop-color="#ffc74b"/>
    <stop offset="1" stop-color="#f78d32"/>
   </linearGradient>
  </defs></svg>
 </div>`;
 const scene=visual.firstChild;
 const wicks=candles.map(([x,y,base],i)=>{
  const candle=document.createElement(tag);
  candle.className='elm-candle';
  const space=Math.min(x-(candles[i-1]?.[0]??-x),(candles[i+1]?.[0]??2*width-x)-x);
  candle.style.cssText='left:'+pct(x,width)+';top:'+pct(y,height)+';width:'+pct(space*.98,width)+
   ';height:'+pct(base-y,height)+';--delay:-'+i*.47+'s';
  candle.innerHTML=fire;
  if(choose){
   candle.type='button';
   candle.setAttribute('aria-label','Свеча '+(i+1));
   candle.onclick=()=>choose(i);
  }
  scene.append(candle);
  return candle;
 });
 return lights=>wicks.forEach((wick,i)=>{
  wick.classList.toggle('elm-lit',!!lights[i]);
  if(choose)wick.setAttribute('aria-pressed',String(!!lights[i]));
 });
}
function showElm(visual){
 parlour(visual)(candles.map(()=>1));
}
function mountElm(visual,host,win){
 const start=puzzles[Math.floor(Math.random()*puzzles.length)];
 let lights=start.slice(),finished=false,timer;
 const paint=parlour(visual,toggle);
 host.innerHTML=`<section class="elm-guide">
  <div class="guide-label">Морвран Эйвери</div>
  <h3>${elmLabel[0]}</h3>
  <p class="elm-request">«Зажги все семь свечей. К приходу семьи здесь должно быть светло».</p>
  <div class="elm-rule">Нажми на свечу. Чары подействуют и на неё, и на соседние свечи слева и справа. Горящие погаснут, а погасшие загорятся.</div>
  <div class="elm-progress">
   <div aria-hidden="true" class="elm-trace">${'<i></i>'.repeat(candles.length)}</div>
   <div role="status" aria-atomic="true"></div>
  </div>
  <button type="button" class="reset-game"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/></svg>Начать заново</button>
 </section>`;
 const dots=host.querySelectorAll('.elm-trace i');
 const count=host.querySelector('[role=status]'),reset=host.querySelector('.reset-game');
 function draw(){
  paint(lights);
  const lit=lights.filter(Boolean).length;
  dots.forEach((dot,i)=>dot.classList.toggle('elm-lit',!!lights[i]));
  count.textContent='Зажжено свечей · '+lit+' из '+candles.length;
  if(lit===candles.length){
   finished=true;
   count.textContent='Все семь свечей горят!';
   visual.firstChild.inert=true;
   reset.disabled=true;
   timer=setTimeout(win,850);
  }
 }
 function toggle(i){
  if(finished)return;
  lights=lights.map((on,j)=>Math.abs(i-j)<=1?1-on:on);
  draw();
 }
 reset.onclick=()=>{if(!finished){lights=start.slice();draw()}};
 draw();
 return ()=>{finished=true;clearTimeout(timer)};
}

return {elmLabel,showElm,mountElm};})();
mods["relics.js"]=(()=>{
const cabinetLabel=['Тёмные реликвии','Открывай по две ячейки шкафа за ход. Найди восемь пар одинаковых артефактов.'];
const names=['Золотой ключ','Всевидящее око','Серебряная луна','Рубиновая чаша',
 'Песочные часы','Кинжал','Изумрудный перстень','Зелье'];
const set=names.flatMap((_,kind)=>[kind,kind]);

// Each door has its own hinges and frame in the 1402 × 1122 illustration.
const cols=[[454,577],[582,704],[709,832],[837,956]];
const rows=[[484,607],[616,740],[748,872],[880,1005]];
const pct=(n,d)=>100*n/d+'%';
// Each artefact must be at least two columns or two rows away from its twin.
function separated(deck){
 return names.every((_,kind)=>{
  const a=deck.indexOf(kind),b=deck.lastIndexOf(kind);
  return a>=0 && (Math.abs(a%4-b%4)>1 || Math.abs(Math.floor(a/4)-Math.floor(b/4))>1);
 });
}
function cabinetOrder(order){
 // Leave previously won layouts intact when they already obey the spacing rule.
 if(Array.isArray(order)&&order.length===set.length&&separated(order))return order;
 const deck=set.slice();
 // Rejection sampling keeps all legal layouts equally likely.
 for(let attempt=0;attempt<512;attempt++){
  for(let i=deck.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [deck[i],deck[j]]=[deck[j],deck[i]];
  }
  if(separated(deck))return deck;
 }
 // Bounded fallback for a stuck random source: place each twin two rows below.
 const half=[...new Set(deck)];
 return half.concat(half);
}
function jewel(kind){
 const icon=document.createElement('span');
 icon.className='bb-jewel';
 icon.setAttribute('aria-hidden','true');
 icon.style.backgroundPosition=pct(kind%4,3)+' '+pct(Math.floor(kind/4),1);
 return icon;
}
function cabinet(visual,deck,choose){
 visual.innerHTML='<div class="bb-shop" role="group" aria-label="Пятеро волшебников у шкафа с шестнадцатью ячейками."></div>';
 const scene=visual.firstChild;
 const cells=deck.map((kind,i)=>{
  const [x,right]=cols[i%4],[y,bottom]=rows[Math.floor(i/4)],w=right-x,h=bottom-y;
  const cell=document.createElement(choose?'button':'div');
  cell.className='bb-cell';
  cell.style.cssText='left:'+pct(x,1402)+';top:'+pct(y,1122)+';width:'+pct(w,1402)+';height:'+pct(h,1122);
  cell.innerHTML='<span class="bb-velvet" aria-hidden="true"></span><span class="bb-door" aria-hidden="true"></span>';
  const door=cell.lastChild;
  door.style.backgroundSize=pct(1402,w)+' '+pct(1122,h);
  door.style.backgroundPosition=pct(x,1402-w)+' '+pct(y,1122-h);
  if(choose){
   cell.type='button';
   cell.onclick=()=>choose(i);
  }else cell.setAttribute('role','img');
  scene.append(cell);
  return cell;
 });
 function view(i,state){
  const cell=cells[i],open=state!=='closed',found=state==='found';
  cell.dataset.state=state;
  // Only reveal a compartment’s name and artwork once it has been opened.
  if(open&&!cell.firstChild.firstChild)cell.firstChild.append(jewel(deck[i]));
  const hint=open?names[deck[i]]+(found?' · пара найдена':''):'закрыта';
  cell.setAttribute('aria-label','Ячейка '+(i+1)+' · '+hint);
  if(choose){
   cell.setAttribute('aria-expanded',String(open));
   cell.disabled=found;
  }
 }
 cells.forEach((_,i)=>view(i,choose?'closed':'found'));
 return {scene,view,cells};
}

function showCabinet(visual,order){
 if(visual.querySelector('.bb-complete'))return;
 cabinet(visual,cabinetOrder(order));
}

function mountCabinet(visual,host,win,restart){
 const deck=cabinetOrder();
 // Start loading the velvet sheet before the first door opens on slow connections.
 const sheet=new Image();sheet.src='art/relics.webp';
 let first=null,waiting=false,found=0,timer;
 const {scene,view,cells}=cabinet(visual,deck,choose);
 host.innerHTML='<section class="bb-guide">'+
  '<div class="guide-label">Лютный переулок</div><h3>'+cabinetLabel[0]+'</h3>'+
  '<div class="bb-ornament" aria-hidden="true"><svg viewBox="0 0 100 48">'+
   '<g id="bb-wing"><path d="M47 21Q21 1 2 9Q7 26 34 27Q16 29 27 41Q39 43 47 26M5 10Q18 19 45 23M9 9Q33 12 46 22M46 25Q23 25 14 21M46 25Q32 30 27 40M47 25Q38 38 32 40M48 15Q47 8 40 5"/>'+
   '<circle cx="39" cy="5" r="1.3"/><path d="M50 12Q40 16 50 44" fill="currentColor"/></g>'+
   '<use href="#bb-wing" transform="translate(100 0) scale(-1 1)"/></svg></div>'+
  '<p class="bb-rule">'+cabinetLabel[1]+'</p>'+
  '<div class="bb-score"><div class="bb-seals" aria-hidden="true">'+
    '<span class="bb-seal"></span>'.repeat(names.length)+'</div><div class="bb-count"></div></div>'+
  '<div class="bb-message" role="status" aria-atomic="true"></div>'+
  '<div class="bb-controls">'+
  '<button type="button" class="reset-game bb-zoom" aria-pressed="false"><svg class="icon" aria-hidden="true"><use href="#expand"/></svg><span>Приблизить шкаф</span></button>'+
  '<button type="button" class="reset-game bb-reset"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/></svg>Начать заново</button></div>'+
 '</section>';
 const status=host.querySelector('.bb-message'),count=host.querySelector('.bb-count');
 const seals=host.querySelectorAll('.bb-seal'),reset=host.querySelector('.bb-reset');
 const zoom=host.querySelector('.bb-zoom');
 reset.onclick=restart;
 zoom.onclick=()=>{
  const large=visual.classList.toggle('bb-closeup');
  zoom.setAttribute('aria-pressed',String(large));
  zoom.lastChild.textContent=large?'Вся лавка':'Приблизить шкаф';
  visual.closest('dialog').scrollTop=0;
 };
 const updateScore=()=>{count.textContent='Найдено пар · '+found+' из '+names.length};
 const note=s=>{status.textContent=s};
 updateScore();
 note('Открой любую ячейку.');
 function choose(i){
  if(waiting||i===first||cells[i].disabled)return;
  view(i,'open');
  const name=names[deck[i]];
  if(first===null){
   first=i;
   note(name+'. Открой вторую ячейку.');
   return;
  }
  const a=first;
  first=null;
  if(deck[a]!==deck[i]){
   waiting=true;
   note(names[deck[a]]+' и '+name.toLowerCase()+'. Артефакты разные.');
   timer=setTimeout(()=>{
    view(a,'closed');view(i,'closed');
    note('Запомни, где они лежат. Попробуй ещё.');
    waiting=false;
   },1350);
   return;
  }
  const keyboard=cells[i].matches(':focus-visible');
  view(a,'found');view(i,'found');
  seals[found++].append(jewel(deck[i]));
  updateScore();
  if(found===names.length){
   waiting=true;
   scene.classList.add('bb-complete');
   reset.disabled=zoom.disabled=true;
   note('Все восемь пар найдены!');
   timer=setTimeout(()=>win(deck),800);
  }else{
   note(name+'. Пара найдена!');
   if(keyboard)[...cells.slice(i+1),...cells.slice(0,i)].find(b=>!b.disabled)?.focus({preventScroll:true});
  }
 }
 return ()=>{
  waiting=true;
  clearTimeout(timer);
  visual.classList.remove('bb-closeup');
 };
}

return {cabinetLabel,cabinetOrder,showCabinet,mountCabinet};})();
mods["wyvern.js"]=(()=>{
const wyvernLabel=['Напёрстки','Трижды найди монету под напёрстком. С каждым раундом бармен ускоряется.'];
// Shorter exchanges after every attempt. Keep even long games trackable.
function swapDuration(round,reduced){
 return reduced?700+440*.66**(round-1):320+485*.63**(round-1);
}
// Leave the bartender’s hands visible between the first two thimbles.
const position=[278,705,1132],width=1402,rest=908,lift=170,cupScale=.86;
const slot=['Левый напёрсток','Средний напёрсток','Правый напёрсток'];
const random=n=>Math.floor(Math.random()*n);
const pct=(x,size)=>100*x/size+'%';
const ease=t=>(1-Math.cos(Math.PI*t))/2;
const coin='<span class="wy-gold" aria-hidden="true"></span>';

// Outline of the actual central thimble in the original 1402 × 1122 painting.
// All three use this same detail so that the engraving cannot give the answer away.
const edge=[[553,988],[556,983],[562,978],[568,965],[571,946],[580,874],[588,817],[594,789],[600,768],[609,750],[616,740],[625,734],[639,729],[657,726],[678,724],[709,724],[733,726],[752,729],[768,733],[779,740],[785,748],[793,766],[801,795],[807,827],[824,954],[828,971],[832,979],[838,986],[839,993],[836,999],[831,1003],[818,1009],[794,1015],[760,1020],[721,1023],[672,1023],[626,1020],[596,1016],[576,1011],[561,1005],[555,999],[553,994]];
const outline='polygon('+edge.map(([x,y])=>pct(x-552,288)+' '+pct(y-722,303)).join(',')+')';
function tavern(visual,choose){
 const tag=choose?'button':'div';
 visual.innerHTML='<div class="wy-stage" role="group" aria-label="Бармен у стойки. За его спиной второй бармен протирает стакан. На стойке три напёрстка.">'+
   '<span class="wy-treasure">'+coin+'</span>'+
   position.map((x,i)=>'<'+tag+' class="wy-cup" '+(choose?'type="button" disabled':'role="img"')+' aria-label="'+slot[i]+'">'+
    '<span class="wy-shadow"></span><span class="wy-reflection"></span><span class="wy-shell"></span></'+tag+'>').join('')+'</div>';
 const stage=visual.firstChild,token=stage.firstChild;
 const shells=[...stage.querySelectorAll('.wy-cup')];
 stage.style.setProperty('--outline',outline);
 function place(id,x,y=rest,scale=1,raise=0){
  const cup=shells[id];
  // Move each complete shell, shadow and reflection together without reflow.
  cup.style.transform='translate3d('+pct(x-144,288)+','+pct(y-151.5,303)+',0) scale('+(cupScale*scale)+')';
  cup.style.zIndex=y<rest?'2':y>rest?'4':'3';
  if(raise||cup.style.getPropertyValue('--rise')){
   if(raise){
    cup.style.setProperty('--rise',pct(raise,303));
    cup.style.setProperty('--air',raise/lift);
   }else{
    cup.style.removeProperty('--rise');
    cup.style.removeProperty('--air');
   }
  }
 }
 function reveal(i){
  token.style.left=pct(position[i],width);
  token.setAttribute('aria-label','Монета с белой виверной. '+slot[i]);
  token.setAttribute('role','img');
  token.hidden=false;
 }
 shells.forEach((cup,i)=>{
   place(i,position[i]);
   if(choose)cup.onclick=()=>choose(i);
 });
 return {shells,token,place,reveal,stage};
}

function showWyvern(visual){
 // Keep the winning arrangement when transitioning to the BB-code panel.
 if(visual.querySelector('.wy-finished'))return;
 const scene=tavern(visual);
 scene.reveal(1);
 scene.place(1,position[1],rest,1,lift);
}
function mountWyvern(visual,host,win,restart){
 let order=[0,1,2],target=random(3),found=0,round=1,phase='ready',frame=0,delay=0,closed=false;
 const scene=tavern(visual,choose);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 host.innerHTML='<section class="wy-guide">'+
   '<div class="guide-label">Игра с барменом</div><h3>'+wyvernLabel[0]+'</h3>'+
   '<p class="wy-brief">'+wyvernLabel[1]+'</p>'+
   '<div class="wy-score"><div class="wy-medals" aria-hidden="true">'+coin.repeat(3)+'</div>'+
   '<div class="wy-count"></div></div>'+
   '<div class="wy-message" role="status" aria-live="polite"></div>'+
   '<div class="wy-action"><button type="button" class="action"></button></div>'+
   '<button type="button" class="reset-game"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/></svg>Начать заново</button>'+
  '</section>';
 const action=host.querySelector('.action'),note=host.querySelector('.wy-message'),count=host.querySelector('.wy-count');
 const medals=host.querySelectorAll('.wy-medals .wy-gold'),reset=host.querySelector('.reset-game');
 reset.onclick=restart;
 function progress(){
  count.textContent='Раунд '+round+' · Найдено '+found+' из 3';
  medals.forEach((el,i)=>el.classList.toggle('earned',i<found));
 }
 function message(text,label){
  note.textContent=text;
  action.hidden=!label;
  action.textContent=label||'';
 }
 function settle(){
  order.forEach((id,i)=>{
   scene.place(id,position[i]);
   scene.shells[id].setAttribute('aria-label',slot[i]);
   scene.shells[id].disabled=phase!=='guess';
  });
 }
 function ready(){
  phase='ready';
  settle();
  const index=order.indexOf(target);
  scene.reveal(index);
  scene.place(target,position[index],rest,1,lift);
  message('Следи за напёрстком с монетой.','Перемешать');
 }
 // Freeze when the tab is hidden, so returning players never miss an exchange.
 function animate(ms,paint,finish){
  let previous=performance.now(),elapsed=0;
  const tick=now=>{
   if(closed)return;
   if(!document.hidden)elapsed+=Math.max(0,Math.min(250,now-previous));
   previous=now;
   const t=Math.min(1,elapsed/ms);
   paint(t);
   if(t===1)finish();else frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);
 }
 function shuffle(){
  phase='moving';
  message('Следи за движением напёрстков.');
  const startIndex=order.indexOf(target);
  let left=4+found,last=-1,repeat=0;
  const duration=swapDuration(round,reduced.matches);
  function swap(){
   if(!left){
    phase='guess';settle();
    message('Под каким напёрстком монета?');
    return;
   }
   // Exchange neighbouring places along opposing arcs, never through a third cup.
   let pair=last<0?(startIndex===1?random(2):startIndex/2):random(2);
   if(pair===last&&repeat)pair=1-pair;
   repeat=pair===last?repeat+1:0;last=pair;left--;
   const first=pair+random(2),second=pair+(first===pair?1:0);
   const far=order[first],near=order[second],x=position[first],z=position[second];
   animate(duration,t=>{
    const p=ease(t),h=1-Math.pow(Math.cos(Math.PI*t),4);
    scene.place(far,x+(z-x)*p,rest-177*h,1-.11*h);
    scene.place(near,z+(x-z)*p,rest+64*h,1+.035*h);
   },()=>{
    [order[first],order[second]]=[near,far];
    settle();
    swap();
   });
  }
  animate(570,t=>{
   const p=ease(Math.min(1,t/.68));
   scene.place(target,position[startIndex],rest,1,lift*(1-p));
   if(p>=.97)scene.token.hidden=true;
  },swap);
 }
 function choose(id){
  if(phase!=='guess'||closed)return;
  phase='reveal';settle();
  const index=order.indexOf(target),chosen=order.indexOf(id),hit=id===target;
  scene.reveal(index);
  message('Проверяем…');
  animate(reduced.matches?140:390,t=>{
    scene.place(id,position[chosen],rest,1,lift*ease(t));
    if(!hit)scene.place(target,position[index],rest,1,lift*ease(Math.max(0,(t-.25)/.75)));
  },()=>{
    if(hit){found++;progress()}
    if(found===3){
     phase='won';scene.stage.classList.add('wy-finished');
     message('Все три монеты твои!');
     reset.disabled=true;
     delay=setTimeout(()=>{if(!closed)win()},800);
    }else{
     phase='result';
     message(hit?'Верно! Монета твоя.':'Мимо! Монета была '+['слева.','посередине.','справа.'][index],'Ещё раунд');
    }
  });
 }
 action.onclick=()=>{
   if(phase==='ready')shuffle();
   else if(phase==='result'){round++;progress();target=random(3);ready()}
 };
 progress();ready();
 return ()=>{closed=true;cancelAnimationFrame(frame);clearTimeout(delay)};
}

return {wyvernLabel,swapDuration,showWyvern,mountWyvern};})();
mods["tailor.js"]=(()=>{
const tailorLabel=['На примерке','Запомни наряд на манекене. Затем собери такой же из вещей на столе.'];

const names=[
 ['Рубиновая шляпа','Синяя шляпа','Зелёная шляпа','Золотая шляпа'],
 ['Рубиновый шарф','Синий шарф','Зелёный шарф','Золотой шарф'],
 ['Рубиновая мантия','Синяя мантия','Зелёная мантия','Золотая мантия'],
 ['Рубиновые ботинки','Синие ботинки','Зелёные ботинки','Золотые ботинки']
];
const parts=['hat','scarf','coat','boots'];
const example=[1,3,1,0];
const rounds=3;
const customers=['Ванессы','Лары'];
let nextCustomer=0;
// The centres, rotations and scales follow the folds of the velvet on each side.
const places=[
 [9.3,56.9,-17,1.04],[20.8,56.2,11,.99],[32.7,54.2,-9,1.07],
 [14.3,69.2,16,1.11],[27,68.2,-19,1.09],
 [8.2,81.7,-13,1.03],[19.4,85.2,-5,1.07],[31.4,81,18,1.04],
 [67.3,55.7,8,1.08],[78.9,53.8,-15,1.05],[90.7,59,15,1.03],
 [72.8,67.2,20,1.11],[85.6,69.8,-14,1.1],
 [67.5,82.1,-9,1.04],[78.7,81.7,14,1.08],[90.8,84,-10,1.03]
];
function mix(array){
 const a=array.slice();
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [a[i],a[j]]=[a[j],a[i]];
 }
 return a;
}
const shades=[0,1,2,3];
// Two shades of each item on each side. Each new order changes at least two pieces.
function layout(){
 const left=[],right=[];
 for(const type of shades){
  const colors=mix(shades);
  for(let i=0;i<4;i++)(i<2?left:right).push([type,colors[i]]);
 }
 return [...mix(left),...mix(right)];
}
function newOrder(previous){
 const order=shades.map(()=>Math.floor(Math.random()*4));
 if(previous){
  const same=shades.filter(i=>order[i]===previous[i]);
  for(const i of mix(same).slice(2))order[i]=(order[i]+1)%4;
 }
 if(new Set(order).size<2)order[2]=mix(shades).find(c=>c!==order[0]&&c!==previous?.[2]);
 return order;
}
function make(parent,tag,cls){
 const item=document.createElement(tag);item.className=cls;parent.append(item);
 if(tag==='button')item.type='button';
 return item;
}
function renderTable(field,live){
 const form=make(field,'div','ml-form');
 form.setAttribute('role','img');
 const layers=parts.map(part=>make(form,'span','ml-worn ml-'+part));
 const table=make(field,'div','ml-table');
 const garments=Array.from({length:16},(_,i)=>{
  const [x,y,angle,scale]=places[i];
  const b=make(table,live?'button':'span','ml-item');
  b.style.cssText='left:'+x+'%;top:'+y+'%;--tilt:'+angle+'deg;--size:'+scale;
  make(b,'span','ml-fold');
  return b;
 });
 function arrange(items){
  items.forEach(([type,color],pos)=>{
   const b=garments[pos];
   b.dataset.type=type;b.dataset.color=color;
   b.firstChild.style.backgroundPosition=color*100/3+'% '+type*100/3+'%';
   b.setAttribute('aria-label',names[type][color]);
  });
 }
 function dress(outfit,preview){
  const worn=[];
  layers.forEach((layer,i)=>{
   const color=outfit[i];
   layer.hidden=color<0;
   if(layer.hidden)return;
   worn.push(names[i][color]);
   layer.style.backgroundPosition=i===2?color%2*100+'% '+Math.floor(color/2)*100+'%':color*100/3+'% center';
  });
  form.setAttribute('aria-label',worn.length?'На манекене — '+worn.join(', ').toLowerCase():'Манекен без наряда');
  for(const b of garments){
   const on=outfit[b.dataset.type]===Number(b.dataset.color);
   b.hidden=on&&!preview;
   if(live)b.disabled=preview||on;
  }
 }
 return {form,layers,garments,arrange,dress};
}

function showTailor(visual,saved){
 visual.innerHTML='<div class="play-field" aria-hidden="true" inert></div>';
 const table=renderTable(visual.firstChild,false);
 const valid=Array.isArray(saved)&&saved.length===4&&saved.every(x=>shades.includes(x));
 table.arrange(layout());
 table.dress(valid?saved:example,false);
}

function mountTailor({field,actions,progress,note,win,cleanup}){
 const live=field.isConnected;
 const {form,layers,garments,arrange,dress}=renderTable(field,live);
 if(!live){arrange(layout());dress(example,true);return}

 const guide=actions.parentNode;
 const label=guide.querySelector('.guide-label');
 const hint=guide.querySelector('.game-rule');
 const orderLine=make(guide,'div','ml-slip');
 guide.insertBefore(orderLine,guide.querySelector('.game-tracker'));
 const caption=make(orderLine,'div','ml-caption');
 const list=make(orderLine,'p','ml-order');
 const go=make(actions,'button','primary');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const instruction='Нажми на вещь или перетащи её на манекен. Для замены выбери другую вещь.';
 let round=0,target,chosen,customer,preview=true,drag=null,done=false;
 function update(){
  const outfit=preview?target:chosen;
  dress(outfit,preview);
  const items=outfit.flatMap((v,i)=>v<0?[]:[names[i][v]]);
  label.textContent='Примерка '+(round+1)+' из '+rounds;
  hint.textContent=preview?tailorLabel[1]:instruction;
  caption.textContent=preview?'Заказ '+customer:'На манекене';
  list.replaceChildren();
  for(const name of items)make(list,'span','ml-line').textContent=name;
  if(!items.length)list.textContent='Пока ничего';
  progress('Готово нарядов · '+round+' из '+rounds,round/rounds);
  go.textContent=preview?'Одеть манекен':'Проверить наряд';
  go.disabled=!preview&&chosen.includes(-1);
 }
 function sample(retry=false){
  preview=true;
  if(!retry){
   customer=customers[nextCustomer];
   nextCustomer=(nextCustomer+1)%customers.length;
   target=newOrder(target);arrange(layout());
  }
  update();
  note(retry?'Наряд не совпал. Посмотри на образец ещё раз.':round?'Точно по заказу! Запомни следующий наряд.':'Собери три наряда для Ванессы и Лары.');
 }
 function play(){
  preview=false;chosen=[-1,-1,-1,-1];update();
  note('Собери заказ '+customer+' из четырёх вещей.');
 }
 function equip(b){
  if(done||preview||b.hidden||b.disabled)return;
  const type=Number(b.dataset.type),color=Number(b.dataset.color);
  const keyboard=b.matches(':focus-visible');
  chosen[type]=color;
  update();
  const remaining=chosen.filter(x=>x<0).length;
  note(remaining?'Выбрано вещей · '+(4-remaining)+' из 4':'Все вещи на месте. Проверь наряд.');
  if(!reduced.matches){
   const layer=layers[type];
   layer.getAnimations().forEach(a=>a.cancel());
   layer.animate([{opacity:.25,transform:'translateY(-8%) scale(1.09)',filter:'brightness(1.7)'},{opacity:1,transform:'none'}],{duration:270,easing:'ease-out'});
  }
  if(keyboard)(remaining?garments.find(x=>!x.disabled&&chosen[x.dataset.type]===-1):go)?.focus({preventScroll:true});
 }
 function cancelDrag(){
  if(!drag)return;
  const {b,ghost,id}=drag;
  drag=null;
  ghost?.remove();b.classList.remove('ml-lifting');form.classList.remove('ml-target');
  if(b.hasPointerCapture(id))b.releasePointerCapture(id);
 }
 cleanup(cancelDrag);
 function nearForm(e){
  const r=form.getBoundingClientRect();
  return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
 }
 for(const b of garments){
  b.onpointerdown=e=>{
   if(preview||done||drag||!e.isPrimary||e.button!==0)return;
   b.setPointerCapture(e.pointerId);
   drag={b,id:e.pointerId,x:e.clientX,y:e.clientY};
  };
  b.onpointermove=e=>{
   if(drag?.id!==e.pointerId||drag.b!==b)return;
   if(!drag.ghost){
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
    const ghost=drag.ghost=b.firstChild.cloneNode(true);
    ghost.classList.add('ml-drag');ghost.setAttribute('aria-hidden','true');
    field.append(ghost);b.classList.add('ml-lifting');
   }
   const rect=field.getBoundingClientRect();
   drag.ghost.style.left=e.clientX-rect.left+'px';
   drag.ghost.style.top=e.clientY-rect.top+'px';
   form.classList.toggle('ml-target',nearForm(e));
  };
  b.onpointerup=e=>{
   if(drag?.id!==e.pointerId||drag.b!==b)return;
   const accept=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<10||(drag.ghost&&nearForm(e));
   cancelDrag();
   if(accept)equip(b);
  };
  b.onlostpointercapture=b.onpointercancel=e=>{if(drag?.id===e.pointerId)cancelDrag()};
  b.onclick=e=>{if(e.detail===0)equip(b)};
  b.oncontextmenu=e=>e.preventDefault();
 }
 go.onclick=()=>{
  if(done||drag)return;
  if(preview){play();return}
  if(chosen.includes(-1))return;
  if(chosen.some((v,i)=>v!==target[i])){sample(true);return}
  round++;
  if(round===rounds){done=true;go.disabled=true;win(chosen.slice())}
  else sample();
 };
 sample();
}

return {tailorLabel,showTailor,mountTailor};})();
mods["dictionary.js"]=(()=>{
const chapters=[
 ['Бестиарий','ДРАКОН ЕДИНОРОГ ГИППОГРИФ ВАСИЛИСК ФЕСТРАЛ ДЕМЕНТОР БОГГАРТ КЕНТАВР РУСАЛКА ОБОРОТЕНЬ ГРИФОН ХИМЕРА ФЕНИКС ЛЕПРЕКОН ВЕЛИКАН ВАМПИР НЮХЛЕР КЕЛЬПИ ГОБЛИН ГИППОКАМП СФИНКС ДОМОВИК ВИВЕРНА КРАКЕН'],
 ['Зельеварение','АЛХИМИЯ ЭЛИКСИР НАСТОЙ СНАДОБЬЕ МИКСТУРА СЫВОРОТКА АНТИДОТ ПРОБИРКА ФЛАКОН СТУПКА ПЕСТИК РЕТОРТА БЕЗОАР ЭКСТРАКТ ЗЕЛЬЕВАР ПРИВОРОТ БАЛЬЗАМ ПИЯВКА МЕНЗУРКА ЧЕШУЙКА ПАНЦИРЬ ПОРОШОК КОРЕНЬ ЛЕПЕСТОК'],
 ['Травология','ВАЛЕРИАНА АСФОДЕЛЬ АКОНИТ КРАСАВКА БЕЛЕНА БОЛИГОЛОВ ЯСЕНЕЦ ЗВЕРОБОЙ КРАПИВА МОРОЗНИК ДУРМАН ПОЛЫНЬ ЛАВАНДА ТЕПЛИЦА РОСЯНКА КЛЕВЕР ШИПОВНИК БУЗИНА МЕЛИССА БАДЬЯН МОЛОЧАЙ КОРНЕВИЩЕ ШАЛФЕЙ ЭХИНАЦЕЯ'],
 ['Астрономия','КОМЕТА ПЛАНЕТА АСТЕРОИД МЕТЕОР ГАЛАКТИКА СПУТНИК ОРБИТА СОЗВЕЗДИЕ ЗАТМЕНИЕ ТЕЛЕСКОП НОВОЛУНИЕ ЗВЕЗДА ЭКЛИПТИКА ПАРСЕК НЕБОСВОД ПУЛЬСАР КВАЗАР КРАТЕР ЗОДИАК АСТРОНОМ АПОГЕЙ ПЕРИГЕЙ САТУРН НЕПТУН']
].map(([title,text])=>({title,words:text.split(' ')}));

const size=10;
const axes=[1,size,size+1,size-1];
const letters='АБВГДЕЖЗИКЛМНОПРСТУФХЦЧШЩЭЮЯААЕЕИИООННРРССКЛТ';
const choose=list=>list[Math.floor(Math.random()*list.length)];
function shuffle(list){
 const result=list.slice();
 for(let i=result.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [result[i],result[j]]=[result[j],result[i]];
 }
 return result;
}

// A chapter appears once per four spreads. Within it, use all 24 words before reusing any.
const historyKey='ss-floo-books-v1';
let memory;
function nextWords(){
 let history=memory;
 if(!history)try{history=JSON.parse(localStorage.getItem(historyKey))}catch{}
 const seen=Array.isArray(history?.chapters)?history.chapters:[];
 const ids=chapters.map((_,i)=>i);
 const available=ids.filter(i=>!seen.includes(i));
 const chapter=choose(available.length?available:ids.filter(i=>i!==seen.at(-1)));
 const used=chapters.map((_,i)=>Array.isArray(history?.used?.[i])?history.used[i]:[]);
 const pool=chapters[chapter].words;
 const remaining=pool.filter(word=>!used[chapter].includes(word));
 const fresh=remaining.length<8;
 const recent=used[chapter].slice(-8);
 const words=shuffle(fresh?pool.filter(word=>!recent.includes(word)):remaining).slice(0,8);
 used[chapter]=(fresh?[]:used[chapter]).concat(words);
 const next={chapters:(available.length?seen:[]).concat(chapter),used};
 try{localStorage.setItem(historyKey,JSON.stringify(next))}
 catch{memory=next}
 return {chapter,words};
}

function trace(a,b){
 const dx=b%size-a%size,dy=Math.floor(b/size)-Math.floor(a/size);
 if(dx&&dy&&Math.abs(dx)!==Math.abs(dy))return [];
 const step=Math.sign(dx)+size*Math.sign(dy);
 return Array.from({length:Math.max(Math.abs(dx),Math.abs(dy))+1},(_,i)=>a+i*step);
}
const paths=new Map();
function lines(length){
 if(paths.has(length))return paths.get(length);
 const result=[];
 for(const step of axes){
  for(let a=0;a<size*size;a++){
   const end=a+(length-1)*step;
   if(end>=size*size)break;
   const line=trace(a,end);
   if(line.length!==length||line[1]-a!==step)continue;
   result.push({step,line},{step:-step,line:line.slice().reverse()});
  }
 }
 paths.set(length,result);return result;
}
function fit(words){
 const cells=new Array(size*size),routes=[],used=new Set();
 const ordered=shuffle(words).sort((a,b)=>b.length-a.length);
 let crossings=0;
 for(const word of ordered){
  let pick,best=-1,overlap=0;
  for(const candidate of lines(word.length)){
   const {step,line}=candidate;
   let shared=0,j=0;
   for(;j<line.length;j++){
    const c=cells[line[j]];
    if(!c)continue;
    if(c!==word[j])break;
    shared++;
   }
   if(j!==word.length)continue;
   const score=(!used.has(step)?5:0)+(!used.has(-step)?2:0)+Math.min(shared,2)*2+Math.random()*2;
   if(score>best){pick=candidate;best=score;overlap=shared}
  }
  if(!pick)return;
  used.add(pick.step);
  crossings+=overlap;
  pick.line.forEach((cell,j)=>cells[cell]=word[j]);
  routes.push(pick);
 }
 if(crossings<2||used.size<6||!axes.every(step=>used.has(step)||used.has(-step)))return;
 const reverse=routes.filter(r=>r.step<0).length;
 if(reverse<3||reverse>5)return;
 return {cells,paths:words.map(word=>routes[ordered.indexOf(word)].line)};
}
function generateBoard(words){
 let layout;
 for(let attempt=0;!layout&&attempt<60;attempt++)layout=fit(words);
 if(!layout){
  // Even an adversarial draw can always fit on eight distinct lines.
  const cells=new Array(size*size),rows=shuffle(Array.from({length:size},(_,i)=>i));
  const vertical=Math.random()<.5;
  const paths=words.map((word,i)=>{
   const base=rows[i]*(vertical?1:size)+(i%2?size-1:0)*(vertical?size:1);
   const path=trace(base,base+(word.length-1)*(i%2?-1:1)*(vertical?size:1));
   path.forEach((cell,j)=>cells[cell]=word[j]);
   return path;
  });
  layout={cells,paths};
 }
 const grid=Array.from(layout.cells,c=>c||choose(letters));
 return {letters:grid.join(''),paths:layout.paths};
}
function newSpread(preview=false){
 const choice=preview?{chapter:0,words:chapters[0].words.slice(0,8)}:nextWords();
 return {...choice,...generateBoard(choice.words)};
}

return {chapters,size,trace,generateBoard,newSpread};})();
mods["books.js"]=(()=>{
const {chapters,newSpread,size,trace}=mods["dictionary.js"];

const booksLabel=['Тайный словарь','Найди восемь слов на правой странице. Читай по прямой в любую сторону, в том числе по диагонали.'];
const ns='http://www.w3.org/2000/svg';
const roman=['I','II','III','IV'];
const tones=['#168d75','#bb5733','#315c9e','#935295','#75902e','#b57c13','#157287','#b43453'];
const instruction='Проведи по слову или нажми его первую и последнюю буквы.';
function ink(parent){
 const stroke=document.createElementNS(ns,'path');
 parent.append(stroke);
 return stroke;
}
function draw(stroke,from,to){
 const x=i=>i%size+.5,y=i=>Math.floor(i/size)+.5;
 stroke.setAttribute('d','M'+x(from)+' '+y(from)+'L'+x(to)+' '+y(to));
}
function circle(svg,path,index){
 const mark=ink(svg);
 mark.setAttribute('stroke',tones[index]);
 mark.setAttribute('pathLength','1');
 draw(mark,path[0],path.at(-1));
}
function printSpread(field,{chapter,letters},play){
 field.innerHTML=`<div class="fb-plate" aria-hidden="true">
   <div class="fb-number">Глава ${roman[chapter]}</div>
   <div class="fb-heading">${chapters[chapter].title}</div>
   <div class="fb-etching" style="background-position:${chapter%2*100}% ${Math.floor(chapter/2)*100}%"></div>
   <svg class="fb-flourish" viewBox="0 0 220 22" fill="none" stroke="currentColor">
    <g id="fb-left"><path d="M4 13Q13 7 37 10T76 10Q98 5 102 13M89 9C78 1 77 17 89 16C98 15 98 3 89 4C83 4 83 11 89 12M69 12Q58 21 47 13"/><path fill="currentColor" d="M13 11Q28 1 39 10Q27 7 13 11M52 14Q68 19 75 10Q68 14 52 14"/></g>
    <use href="#fb-left" transform="translate(220 0) scale(-1 1)"/>
    <path d="M110 2L112 9L119 11L112 13L110 20L108 13L101 11L108 9Z" fill="currentColor"/>
   </svg>
  </div>
  <div class="fb-grid" role="group" aria-label="Поле поиска слов, 10 на 10">
   <svg class="fb-strokes" viewBox="0 0 10 10" preserveAspectRatio="none" aria-hidden="true"></svg>
  </div>`;
 const grid=field.lastElementChild,svg=grid.firstElementChild;
 const cells=Array.from(letters,(letter,i)=>{
  const cell=document.createElement(play?'button':'span');
  cell.className='fb-letter';cell.textContent=letter;
  if(play){
   cell.type='button';cell.tabIndex=i===0?0:-1;
   cell.setAttribute('aria-label',letter+', ряд '+(Math.floor(i/size)+1)+', место '+(i%size+1));
  }
  grid.append(cell);
  return cell;
 });
 return {grid,svg,cells};
}

function mountBooks({field,actions,progress,note,win}){
 const live=field.isConnected;
 const spread=newSpread(!live),{chapter,words,letters}=spread;
 const {grid,svg,cells}=printSpread(field,spread,live);
 if(!live)return;
 const guide=actions.parentNode;
 guide.querySelector('.guide-label').textContent=chapters[chapter].title;
 guide.querySelector('.reset-game').lastChild.textContent='Новый разворот';
 const list=document.createElement('ul');
 list.className='fb-index';list.setAttribute('aria-label','Слова для поиска');
 const names=words.map((word,i)=>{
  const name=document.createElement('li');
  name.textContent=word[0]+word.slice(1).toLowerCase();
  name.style.setProperty('--swatch',tones[i]);
  list.append(name);return name;
 });
 actions.append(list);
 const selected=ink(svg);
 selected.setAttribute('class','fb-pencil');
 const found=new Set();
 let start=null,drag=null,focus=0;
 function preview(a,b=a){
  selected.removeAttribute('d');
  if(a===null||b===null||!trace(a,b).length)return;
  draw(selected,a,b);
 }
 function report(){progress('Найдено слов · '+found.size+' из '+words.length,found.size/words.length)}
 function match(a,b){
  start=null;preview(null);
  const path=trace(a,b);
  if(!path.length){note('Выбери буквы на одной прямой или диагонали.');return}
  const text=path.map(i=>letters[i]).join(''),reverse=[...text].reverse().join('');
  const n=words.findIndex(w=>w===text||w===reverse);
  if(n<0){note('Такого слова в списке нет. Попробуй ещё раз.');return}
  if(found.has(n)){note('Это слово уже найдено.');return}
  found.add(n);
  spread.paths[n]=path;
  circle(svg,path,n);
  names[n].classList.add('fb-found');
  names[n].setAttribute('aria-label',words[n]+' — найдено');
  report();note('Найдено слово «'+words[n]+'».');
  if(found.size===words.length)win(spread);
 }
 function tap(i){
  if(start===null){start=i;preview(i);note('Теперь нажми последнюю букву слова.')}
  else if(i===start){start=null;preview(null);note(instruction)}
  else match(start,i);
 }
 function point(e){
  const r=grid.getBoundingClientRect();
  const col=Math.floor((e.clientX-r.left)*size/r.width),row=Math.floor((e.clientY-r.top)*size/r.height);
  return Math.min(col,row)>=0&&Math.max(col,row)<size?row*size+col:null;
 }
 function tabStop(i){
  cells[focus].tabIndex=-1;focus=i;cells[i].tabIndex=0;
 }
 grid.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary||drag)return;
  const i=point(e);if(i===null)return;
  drag={id:e.pointerId,i};grid.setPointerCapture(e.pointerId);
  tabStop(i);preview(start??i,i);
 };
 grid.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  const i=point(e);
  preview(i===drag.i?start??drag.i:drag.i,i);
 };
 grid.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return;
  const a=drag.i,b=point(e);drag=null;
  if(b===null)preview(start);
  else if(a===b)tap(b);
  else match(a,b);
 };
 grid.onlostpointercapture=grid.onpointercancel=e=>{
  if(drag?.id===e.pointerId){drag=null;preview(start)}
 };
 grid.onclick=e=>{
  if(!e.detail&&cells.includes(e.target))tap(cells.indexOf(e.target));
 };
 grid.onkeydown=e=>{
  const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-size,ArrowDown:size}[e.key];
  if(!delta||e.ctrlKey||e.altKey||e.metaKey)return;
  e.preventDefault();
  const i=cells.indexOf(e.target),j=i+delta;
  if(i<0||j<0||j>=cells.length||Math.abs(j%size-i%size)>1)return;
  tabStop(j);cells[j].focus({preventScroll:true});
  if(start!==null)preview(start,j);
 };
 report();note(instruction);
}

function showBooks(visual,saved){
 visual.classList.remove('magnified');
 visual.innerHTML='<div class="play-field" role="img"></div>';
 const field=visual.firstChild;
 const data=saved&&chapters[saved.chapter]&&/^[А-ЯЁ]{100}$/.test(saved.letters)&&Array.isArray(saved.paths)?saved:newSpread(true);
 const {svg}=printSpread(field,data,false);
 field.setAttribute('aria-label',chapters[data.chapter].title+'. Все слова найдены.');
 data.paths.forEach((path,i)=>circle(svg,path,i));
}

return {booksLabel,mountBooks,showBooks};})();
mods["ink.js"]=(()=>{
// One continuous wetting field for the two leaves. Its values are arrival times,
// so rewinding the clock also rewinds every capillary and satellite droplet.
const W=704,H=452,M=W/2,N=W*H,levels=4096,fade=36;
let paper;
function makePaper(){
 let seed=68464;
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const values=()=>new Float32Array(N);
 const rough=values(),warp=values(),flow=values(),field=values();
 function layer(out,step,amp){
  const nx=Math.ceil(W/step)+1,ny=Math.ceil(H/step)+1;
  const knots=Float32Array.from({length:nx*ny},()=>amp*(rnd()*2-1));
  for(let y=0;y<H;y++){
   const j=Math.floor(y/step),ty=y/step-j,t=ty*ty*(3-2*ty);
   for(let x=0;x<W;x++){
    const i=Math.floor(x/step),tx=x/step-i,s=tx*tx*(3-2*tx),k=j*nx+i;
    out[y*W+x]+=(1-t)*((1-s)*knots[k]+s*knots[k+1])+t*((1-s)*knots[k+nx]+s*knots[k+nx+1]);
   }
  }
 }
 for(const a of [warp,flow]){
  layer(a,93,30);layer(a,43,14);layer(a,15,5);layer(a,6,2.1);
 }
 for(const [period,strength] of [[62,19],[27,8],[12,4],[5,2.6],[2,1.3]])layer(rough,period,strength);
 for(let y=0,k=0;y<H;y++)for(let x=0;x<W;x++,k++){
  const u=x%M,edge=Math.min(u,M-1-u),v=Math.min(y,H-1-y);
  const a=edge+.64*warp[k]+(Math.abs(x-M)<M/2?10:0);
  const b=.82*v+.74*flow[k];
  field[k]=Math.max(Math.min(a,b)-Math.max(0,51-Math.max(a,b))*.65,Math.min(edge,v)*.38-14);
 }
 // Deposit a local pool. The radial delay gives droplets their own menisci.
 function dab(cx,cy,r,time,slope){
  const y0=Math.max(0,Math.floor(cy-r)),y1=Math.min(H-1,Math.ceil(cy+r));
  const x0=Math.max(0,Math.floor(cx-r)),x1=Math.min(W-1,Math.ceil(cx+r));
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   const k=y*W+x,dx=x-cx,dy=y-cy,d=dx*dx+dy*dy;
   if(d<r*r)field[k]=Math.min(field[k],time+Math.sqrt(d)*slope-rough[k]*.88);
  }
 }
 function splat(x,y,r,time){
  dab(x,y,r*1.65,time-r*3,3);
  for(let i=0;i<16;i++){
   const a=rnd()*Math.PI*2,d=(.6+rnd()**2*4)*r,sz=(.08+.36*rnd()**3)*r+.45;
   dab(x+Math.cos(a)*d,y+Math.sin(a)*d,sz*1.8,time-7+rnd()*14,8/sz);
  }
 }
 function creep(x,y,angle,len,size,start,end,depth){
  let drift=angle,split=0;
  for(let n=0;n<len;n++){
   const p=n/len,t=start+(end-start)*p;
   drift=drift*.85+angle*.15+(rnd()-.5)*.51;
   const w=.43+size*(1-p)*(.72+rnd()*.43);
   dab(x,y,w+4,t-8,8/w);
   x+=Math.cos(drift);y+=Math.sin(drift);
   if(x<0||x>=W||y<0||y>=H)break;
   if(depth&&++split>8&&rnd()<.105){
    split=0;
    creep(x,y,drift+(rnd()<.5?-1:1)*(.35+rnd()*.86),(len-n)*(.2+.42*rnd()),w*.64,t,t+3+13*rnd(),depth-1);
   }
   if(n>len*.4&&rnd()<.018)dab(x,y,w*1.6+1,t-6,5/w);
  }
 }
 for(let page=0;page<2;page++){
  for(let i=0;i<28;i++){
   const a=(i%4)*Math.PI/2,d=rnd()*17-3;
   const x=M*page+[d,M*rnd(),M-d,M*rnd()][i%4],y=[H*rnd(),d,H*rnd(),H-d][i%4];
   const start=rnd()*47-25;
   creep(x,y,a+(rnd()-.5)*1.3,40+rnd()*111,1+rnd()*4,start,start+12+rnd()*50,2);
  }
  for(let i=0;i<27;i++){
   const x=rnd()*M,y=rnd()*H;
   const edge=Math.min(x,M-x,y*.8,(H-y)*.8);
   splat(page*M+x,y,2+rnd()**2*10,Math.max(-19,edge*.61-22+rnd()*22));
  }
 }
 // Rank the field once so the visible coverage is independent of the pattern.
 const bin=new Uint16Array(N),counts=new Uint32Array(levels),pixels=new Uint32Array(N);
 const color=new Uint8ClampedArray(N*4);
 for(let k=0;k<N;k++){
  const f=field[k]+rough[k]+(rnd()-.5)*2;
  bin[k]=Math.min(levels-1,Math.max(0,Math.floor((f+100)*12)));
  counts[bin[k]]++;
  const grain=Math.max(0,Math.min(7,Math.round(2+rough[k]*.09+3*rnd())));
  color[k*4]=3+grain;color[k*4+1]=3+grain;color[k*4+2]=5+grain;
 }
 const cuts=new Uint32Array(levels+1);
 for(let i=0;i<levels;i++)cuts[i+1]=cuts[i]+counts[i];
 for(let k=0;k<N;k++)pixels[cuts[bin[k]+1]-counts[bin[k]]--]=4*k+3;
 return {color,cuts,pixels};
}
function makeInk(canvas){
 canvas.width=W;canvas.height=H;
 const ctx=canvas.getContext('2d');
 const {color,cuts,pixels}=paper??=makePaper();
 const image=ctx.createImageData(W,H),data=image.data;
 data.set(color);
 let prev=-1;
 return progress=>{
  const p=Math.max(0,Math.min(1,progress));
  const area=.063+.414*p+.148*p*p+.375*Math.max(0,(p-.85)/.15)**2;
  let lo=0,hi=levels;
  while(lo<hi){const m=(lo+hi)>>1;if(cuts[m]<N*area)lo=m+1;else hi=m}
  const front=p>=1?levels+fade:lo+fade/2;
  if(front===prev)return;
  // Only ink touched by this advance or retreat needs a new alpha.
  for(let b=Math.max(0,Math.min(front,prev)-fade);b<Math.min(levels,Math.max(front,prev));b++){
   const t=Math.max(0,Math.min(1,(front-b)/fade));
   const alpha=Math.round(255*(1-(1-t)**2));
   for(let j=cuts[b];j<cuts[b+1];j++)data[pixels[j]]=alpha;
  }
  ctx.putImageData(image,0,0);
  prev=front;
 };
}

return {makeInk};})();
mods["diary.js"]=(()=>{
const {makeInk}=mods["ink.js"];

const diaryLabel=['Проклятый дневник','Води свечой по страницам и нажимай на имена из списка. Вычеркни все три, пока дневник не почернел.'];
const duration=30,penalty=3;
const names=['Агата','Агнес','Адела','Беата','Виола','Веста','Грета','Гвен','Дафна','Дора','Ирма','Клара',
 'Лидия','Лилия','Линда','Марта','Мира','Нора','Нелли','Одри','Розалин','Селия','Флора','Эдит','Элиза','Элла',
 'Алан','Артур','Берт','Виктор','Гарет','Дилан','Дориан','Итан','Леон','Льюис','Майлз','Малькольм','Оливер','Оуэн','Роберт','Роланд','Томас','Хьюго','Эдвард','Эдгар'];
function shuffled(list){
 const out=list.slice();
 for(let i=out.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [out[i],out[j]]=[out[j],out[i]];
 }
 return out;
}
function dealDiary(){
 const rows=shuffled(names).slice(0,12);
 const left=rows.slice(0,6),right=rows.slice(6);
 const other=shuffled(left.slice(1).concat(right.slice(1)))[0];
 return {targets:shuffled([left[0],right[0],other]),pages:shuffled(left).concat(shuffled(right))};
}
const eye=`<svg class="diary-eye" aria-hidden="true" viewBox="0 0 240 180" fill="none" stroke="currentColor">
 <circle cx="120" cy="90" r="77" stroke-dasharray="1 6" stroke-width="4"/>
 <circle cx="120" cy="90" r="71"/><circle cx="120" cy="90" r="67"/>
 <path d="M120 2L180 129H60ZM120 178L180 51H60ZM3 90H237"/>
 <path d="M15 90Q115 4 225 90Q120 174 15 90Z" fill="#ad8861" stroke-width="3"/>
 <path d="M19 90Q114 25 221 90Q120 164 19 90ZM18 90Q120 -13 222 90" stroke-width="2"/>
 <circle cx="120" cy="90" r="32" fill="#72533d" stroke-width="3"/>
 <circle cx="120" cy="90" r="24" stroke-dasharray="1 4" stroke-width="13"/>
 <path d="M120 56Q101 91 120 124Q139 91 120 56Z" fill="currentColor"/>
 <path d="M120 14V40M107 27H133M120 140V166M107 153H133" stroke-width="2"/>
 </svg>`;
function book(field,ink=true){
 field.innerHTML=`<div class="diary-book" data-state="ready" style="--dx:50%;--dy:48%">
   <div class="diary-veil"></div>
   ${ink?'<canvas class="diary-ink" aria-hidden="true"></canvas>':''}
   <div class="diary-flare" aria-hidden="true"></div>
   <div class="diary-front" aria-hidden="true"><div>${eye}</div><div class="diary-verse">Чернила помнят<br>каждое имя.</div></div>
   <div class="diary-rows"></div>
   <span class="diary-candle" aria-hidden="true"></span>
  </div>`;
 return field.firstChild;
}
function putLight(root,x,y){
 root.style.setProperty('--dx',x+'%');
 root.style.setProperty('--dy',y+'%');
}
function showDiary(visual,saved){
 visual.classList.remove('magnified');
 visual.innerHTML='<div class="play-field" role="img" aria-label="Старинный дневник при свете свечи"></div>';
 const root=book(visual.firstChild,false);
 if(Array.isArray(saved)&&saved.length===3&&saved.every(n=>names.includes(n))){
  root.dataset.state='saved';
  const page=root.querySelector('.diary-verse');
  page.replaceChildren();
  for(const name of saved){
   const line=document.createElement('s');line.textContent=name;page.append(line);
  }
  visual.firstChild.setAttribute('aria-label','Проклятие снято. Три имени вычеркнуты.');
 }
}
function mountDiary({field,actions,progress,note,win,cleanup}){
 const root=book(field),rows=root.querySelector('.diary-rows'),verse=root.querySelector('.diary-verse');
 const guide=actions.parentElement;
 guide.querySelector('.guide-label').textContent='Тайная комната';
 const rule=guide.querySelector('.game-rule');
 actions.innerHTML='<ul class="diary-list" aria-label="Проклятые имена"></ul><button type="button" class="primary diary-start">Начать</button>';
 const list=actions.firstChild,start=actions.lastChild,reset=guide.querySelector('.reset-game');
 const drawInk=makeInk(root.querySelector('canvas'));
 const tracker=guide.querySelector('.game-tracker');
 const {pages,targets}=dealDiary(),found=new Set();
 const marks=targets.map(name=>{
  const mark=document.createElement('li');mark.textContent=name;list.append(mark);return mark;
 });
 const lines=pages.map((name,i)=>{
  const button=document.createElement('button');button.type='button';
  button.className='diary-name';button.disabled=true;
  const word=document.createElement('span');word.textContent=name;word.setAttribute('aria-hidden','true');
  word.style.transform='rotate('+[1,-2,2,-1,-3,1,-1,2,-3,1,-2,2][i]+'deg)';
  button.append(word);
  button.onfocus=()=>{if(button.matches(':focus-visible'))focusLine(i)};
  button.onclick=e=>{if(e.detail===0)cross(i)};
  rows.append(button);return button;
 });
 let phase='ready',current=-1,spent=0,last=0,frame,stamp=-1,held,feedbackTimer;
 function state(next){
  phase=next;root.dataset.state=next;
  guide.dataset.diary=next;
 }
 function status(){
  const left=Math.max(0,duration-spent);
  progress('Осталось '+Math.ceil(left)+' с  ·  Найдено '+found.size+' из 3',left/duration);
  tracker.classList.toggle('diary-danger',left<=8);
 }
 function tick(now){
  if(phase!=='playing')return;
  if(!document.hidden){
   spent+=Math.max(0,now-last)/1000;
   if(spent>=duration){fail();return}
   if(now-stamp>=65){drawInk(spent/duration);status();stamp=now}
  }
  last=now;frame=requestAnimationFrame(tick);
 }
 function visibility(){last=performance.now()}
 document.addEventListener('visibilitychange',visibility);
 function begin(e){
  if(phase==='playing'||phase==='won')return;
  state('playing');start.hidden=true;found.clear();spent=0;current=-1;held=null;
  marks.forEach(tag=>tag.classList.remove('crossed'));
  lines.forEach((b,i)=>{
   b.disabled=false;b.className='diary-name';b.setAttribute('aria-label',place(i));
  });
  rule.textContent='Веди свет мышью или пальцем. Нажми на найденное имя или проведи по нему черту.';
  note('За ошибку дневник отнимает 3 секунды.');
  drawInk(0);status();focusLine(0);
  if(e.detail===0)lines[0].focus({preventScroll:true});
  last=performance.now();stamp=last;
  frame=requestAnimationFrame(tick);
 }
 function place(i){return (i<6?'Левая':'Правая')+' страница, строка '+(i%6+1)}
 function focusLine(i){
  if(phase!=='playing')return;
  if(current!==i){
   if(current>=0&&!found.has(pages[current])){
    lines[current].classList.remove('lit');
    lines[current].setAttribute('aria-label',place(current));
   }
   current=i;
   root.style.setProperty('--line-x',i<6?'26%':'74%');
   root.style.setProperty('--line-y',(15+(i%6)*14)+'%');
   lines[i].classList.add('lit');
   if(!found.has(pages[i]))lines[i].setAttribute('aria-label',pages[i]);
  }
  putLight(root,i<6?26:74,15+(i%6)*14);
 }
 function fail(){
  state('lost');cancelAnimationFrame(frame);clearTimeout(feedbackTimer);
  held=null;
  lines.forEach(b=>b.disabled=true);
  drawInk(1);spent=duration;status();
  verse.innerHTML='Слишком поздно.<br>Я их запомнил.';
  note('Чернила поглотили страницы. Попробуй ещё раз.');
  start.textContent='Попробовать снова';start.hidden=false;
 }
 function cross(i){
  if(phase!=='playing'||found.has(pages[i]))return;
  if(spent+(performance.now()-last)/1000>=duration){fail();return}
  focusLine(i);
  const name=pages[i],index=targets.indexOf(name);
  clearTimeout(feedbackTimer);
  root.querySelector('.mistake')?.classList.remove('mistake');
  if(index<0){
   spent+=penalty;
   if(spent>=duration){fail();return}
   status();drawInk(spent/duration);
   note('Чужое имя! Минус 3 секунды.');
   lines[i].classList.add('mistake');
   feedbackTimer=setTimeout(()=>{
    lines[i].classList.remove('mistake');
    if(phase==='playing')note('За ошибку дневник отнимает 3 секунды.');
   },1250);
   return;
  }
  found.add(name);marks[index].classList.add('crossed');
  const b=lines[i];
  b.classList.add('crossed');b.disabled=true;b.setAttribute('aria-label',name+' — вычеркнуто');
  status();note('Вычеркнуто · '+name);
  if(found.size===3){
   cancelAnimationFrame(frame);state('won');reset.disabled=true;
   lines.forEach(btn=>btn.disabled=true);
   note('Проклятие снято.');progress('Все три имени вычеркнуты',1);
   feedbackTimer=setTimeout(()=>win(targets),620);
  }
 }
 // Scanning vertically never selects text. A stroke must span the centre of one lit name.
 function track(e){
  const area=root.getBoundingClientRect();
  const x=(e.clientX-area.left)*100/area.width,y=(e.clientY-area.top)*100/area.height;
  const i=(x<50?0:6)+Math.max(0,Math.min(5,Math.floor((y-8)/14)));
  focusLine(i);
  putLight(root,Math.min(92,Math.max(8,x)),Math.min(89,Math.max(9,y)));
  return x>=0&&x<=100&&y>=8&&y<=92?i:-1;
 }
 root.onpointerdown=e=>{
  if(phase!=='playing'||!e.isPrimary||e.button!==0)return;
  const was=current,i=track(e);
  held={x:e.clientX,y:e.clientY,i,id:e.pointerId,ready:e.pointerType!=='touch'||was===i,
   tap:true,stroke:was===i};
  root.setPointerCapture(e.pointerId);
 };
 root.onpointermove=e=>{
  if(phase!=='playing'||!e.isPrimary)return;
  const i=track(e);
  if(held){
   if(Math.hypot(e.clientX-held.x,e.clientY-held.y)>9)held.tap=false;
   if(held.i!==i)held.stroke=false;
  }
 };
 root.onpointerup=e=>{
  if(phase!=='playing'||held?.id!==e.pointerId)return;
  const press=held;held=null;
  const i=track(e);
  const rect=lines[i]?.getBoundingClientRect();
  const stroke=rect&&press.stroke&&
   Math.min(press.x,e.clientX)<rect.left+rect.width*.36&&
   Math.max(press.x,e.clientX)>rect.left+rect.width*.64;
  if(i>=0&&i===press.i&&press.ready&&(press.tap||stroke))cross(i);
  else if(i>=0&&e.pointerType==='touch')note('Коснись подсвеченного имени, чтобы вычеркнуть его.');
 };
 root.onpointercancel=()=>{held=null};
 start.onclick=begin;
 state('ready');drawInk(0);
 progress('30 секунд  ·  3 имени',1);
 note('За ошибку дневник отнимает 3 секунды.');
 cleanup(()=>{
  phase='closed';cancelAnimationFrame(frame);clearTimeout(feedbackTimer);
  document.removeEventListener('visibilitychange',visibility);
 });
}

return {diaryLabel,dealDiary,showDiary,mountDiary};})();
mods["grids.js"]=(()=>{
const {sweets}=mods["sweets.js"];
const gridLabels={
 portrait:['Пятнашки','Расположи плитки от 1 до 15 по рядам. Нажимай на плитку рядом с пустой клеткой.'],
 vault:['Хранилище гоблинов','Открой все безопасные пластины на двери. Цифра показывает, сколько ловушек рядом, в том числе по диагонали.'],
 pipes:['Живой эликсир','Нажимай на трубки, чтобы поворачивать их. Проведи зелёный эликсир от капли слева до красного креста справа.'],
 sweets:['Собери заказ','Нажимай на нужные конфеты. Собери пять заказов подряд, по 10 секунд на каждый. Не успеешь — начнёшь с первого заказа.']
};
const seq=n=>Array.from({length:n},(_,i)=>i);
const rand=n=>Math.floor(Math.random()*n);
const near=(a,b,n)=>Math.abs(a%n-b%n)+Math.abs(Math.floor(a/n)-Math.floor(b/n))===1;
const labels=['Вверх','Вправо','Вниз','Влево'];
const steps=n=>[-n,1,n,-1];
const swap=(a,i,j)=>{[a[i],a[j]]=[a[j],a[i]]};
function table(ctx,n,kind,handle){
 const {field,actions,cleanup}=ctx;
 const board=document.createElement('div');
 board.className='gd-board gd-'+kind;
 board.style.setProperty('--cols',n);
 field.append(board);
 let done=false;
 const cells=seq(n*n).map(i=>{
  const b=document.createElement(handle?'button':'div');
  if(handle){b.type='button';b.onclick=()=>{if(!done)handle(i)}}
  board.append(b);return b;
 });
 function paint(i,html='',cls='',label=''){
  const b=cells[i];
  b.className='gd-cell '+cls;
  if(b.innerHTML!==html)b.innerHTML=html;
  b.setAttribute('aria-label',(Math.floor(i/n)+1)+', '+(i%n+1)+' — '+(label||'пусто'));
 }
 function action(s,fn){
  const b=document.createElement('button');
  b.type='button';b.textContent=s;
  b.onclick=()=>{if(!done)fn()};
  actions.append(b);return b;
 }
 cleanup(()=>{done=true});
 return {cells,paint,board,action,finish(){if(!done){done=true;ctx.win()}}};
}

function portrait(ctx){
 const a=seq(16),{paint,finish}=table(ctx,4,'portrait',push);
 let blank=15;
 function slide(i){swap(a,blank,i);blank=i}
 // Random legal moves retain solvability. Don't immediately reverse the preceding move.
 let previous=-1;
 for(let n=0;n<14;n++){
  const choices=seq(16).filter(i=>i!==previous&&near(i,blank,4));
  previous=blank;slide(choices[rand(choices.length)]);
 }
 if(a.every((v,i)=>i===v))slide(14);
 function push(i){if(near(i,blank,4)){slide(i);draw()}}
 function draw(){
  let correct=0;
  a.forEach((v,i)=>{
   if(v===15)return paint(i,'','gd-gap');
   if(v===i)correct++;
   paint(i,'<span class="tapestry" style="background-position:'+((v%4)*100/3)+'% '+(Math.floor(v/4)*100/3)+'%"></span><b>'+(v+1)+'</b>','gd-panel','Плитка '+(v+1));
  });
  ctx.progress('На месте '+correct+' из 15',correct/15);
  if(correct===15)finish();
 }
 draw();
}

function vault(ctx){
 const ids=seq(36),{cells,board,paint,action,finish}=table(ctx,6,'vault',i=>open(i,flag));
 cells.forEach((b,i)=>{
  b.style.setProperty('--facet',i%6*20+'% '+Math.floor(i/6)*20+'%');
 });
 if(ctx.field.isConnected)ctx.field.classList.add('vault-interior');
 const adj=ids.map(i=>ids.filter(j=>i!==j&&Math.abs(i%6-j%6)<=1&&Math.abs(Math.floor(i/6)-Math.floor(j/6))<=1));
 let traps,numbers,flag=false,locked=false;
 const visible=new Set(),flags=new Set();
 function reveal(i,seen){
  if(seen.has(i))return;
  seen.add(i);
  if(!numbers[i])for(const j of adj[i])reveal(j,seen);
 }
 // Only use fields which can be deduced from the initial clearing.
 function place(i){
  const pool=ids.filter(j=>j!==i&&!adj[i].includes(j));
  for(let attempt=0;attempt<200;attempt++){
   const list=pool.slice();traps=new Set();
   while(traps.size<6)traps.add(list.splice(rand(list.length),1)[0]);
   numbers=adj.map(row=>row.filter(x=>traps.has(x)).length);
   const seen=new Set(),known=new Set();reveal(i,seen);
   let count=-1;
   while(seen.size+known.size!==count){
    count=seen.size+known.size;
    for(const x of seen){
     const free=adj[x].filter(j=>!seen.has(j)&&!known.has(j));
     const n=numbers[x]-adj[x].filter(j=>known.has(j)).length;
     if(!n)free.forEach(j=>reveal(j,seen));
     else if(n===free.length)free.forEach(j=>known.add(j));
    }
   }
   if(seen.size===30)return;
  }
 }
 const mode=action('Ставить метки',()=>{
  flag=!flag;draw();
  ctx.note(flag?'Нажми на пластину, чтобы поставить или снять флажок.':'Теперь можно открывать пластины.');
 });
 mode.className='vault-mark';
 const again=action('Новая попытка',()=>{
  traps=numbers=null;visible.clear();flags.clear();locked=flag=false;
  ctx.note('В замке 6 ловушек. Первый ход безопасен.');draw();
 });
 function open(i,mark){
  if(locked||visible.has(i))return;
  if(mark&&traps){
   if(flags.has(i))flags.delete(i);else flags.add(i);
   ctx.note('Метки на двери · '+flags.size+'   /   Ловушки · 6');
  }else if(!flags.has(i)){
   if(!traps)place(i);
   if(traps.has(i)){locked=true;ctx.note('Сработала ловушка! Замок заблокирован.')}
   else{
    const previous=new Set(visible);
    reveal(i,visible);
    for(const k of visible){
     flags.delete(k);
     if(!previous.has(k))cells[k].style.setProperty('--wait',Math.round(23*Math.hypot(i%6-k%6,Math.floor(i/6)-Math.floor(k/6)))+'ms');
    }
    ctx.note('Метки на двери · '+flags.size+'   /   Ловушки · 6');
   }
  }
  draw();
 }
 function draw(){
  board.classList.toggle('vault-locked',locked);
  board.classList.toggle('vault-marking',flag&&!locked);
  mode.disabled=!traps;mode.hidden=locked;again.hidden=!locked;
  mode.setAttribute('aria-pressed',String(flag));
  mode.textContent=flag?'Метки включены':'Ставить метки';
  ids.forEach(i=>{
   if(locked&&traps.has(i))paint(i,'','gd-trap','Ловушка');
   else if(visible.has(i))paint(i,'<span class="vault-dial">'+(numbers[i]||'')+'</span>','gd-open gd-n'+numbers[i],'Открыто, ловушек '+numbers[i]);
   else if(flags.has(i))paint(i,'','gd-flag','Метка');
   else paint(i,'','','Закрыто');
  });
  ctx.progress('Открыто '+visible.size+' из 30',visible.size/30);
  if(visible.size===30)finish();
 }
 cells.forEach((b,i)=>b.oncontextmenu=e=>{e.preventDefault();open(i,true)});
 ctx.note('В замке 6 ловушек. Первый ход безопасен.');draw();
}

// Keep the last move visible on the two hinged halves as the safe opens.
function showVault(visual){
 visual.classList.remove('magnified');
 visual.querySelector('.prop-lens')?.remove();
 const field=visual.querySelector('.play-field')||document.createElement('div');
 if(!field.parentNode)visual.append(field);
 field.className='play-field vault-interior vault-unsealed';
 field.inert=true;field.setAttribute('aria-hidden','true');
 const board=field.querySelector('.gd-vault');
 if(!board)return;
 field.replaceChildren();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const doors=document.createElement('div');
 doors.className='vault-doors';
 for(const side of ['left','right']){
  const wing=document.createElement('div');
  wing.className='vault-wing vault-'+side;
  wing.append(side==='left'?board:board.cloneNode(true));
  doors.append(wing);
 }
 doors.addEventListener('animationend',e=>{if(e.animationName==='vault-swing')doors.remove()});
 field.append(doors);
}


// Artwork faces west/east (straight) or north/east (elbow). Use the same
// 100-unit square for both the glass and the elixir, also when zoomed in.
function glassTube(bend,i){
 const path=bend?'M50 -1 V31 Q50 50 69 50 H101':'M-1 50 H101';
 const tube=bend?'bend':'straight';
 const jewel=i===10?'<b class="gd-from" aria-hidden="true"></b>':i===14?'<b class="gd-to" aria-hidden="true"></b>':'';
 return '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+
   '<g class="pipe-turn"><image href="art/elixir-'+tube+'.webp" width="100" height="'+(bend?103.2:106.8)+'" preserveAspectRatio="none"/>'+
   '<g class="pipe-liquid">'+['bloom','base','shine','flecks'].map(cls=>
    '<path d="'+path+'" pathLength="100" class="elixir-'+cls+'"/>').join('')+
   '</g></g></svg>'+jewel;
}
const elixirRoute=[10,11,6,1,2,3,8,13,12,17,22,23,24,19,14];
function pipes(ctx,still=false){
 const dirs=steps(5),path=elixirRoute;
 const {board,cells,finish}=table(ctx,5,'pipes',still?null:turn);
 const fast=still||matchMedia('(prefers-reduced-motion: reduce)').matches;
 let complete=false,timer;
 ctx.cleanup(()=>clearTimeout(timer));
 const tubes=cells.map((cell,i)=>{
  const k=path.indexOf(i);
  const a=k<0?0:k===0?3:dirs.indexOf(path[k-1]-i);
  const b=k<0?(still?i%2+1:rand(2)+1):k===path.length-1?1:dirs.indexOf(path[k+1]-i);
  const bend=Math.abs(b-a)!==2;
  const aligned=bend?((a+1)%4===b?a:b):a%2===0?1:0;
  // Prime the first glass with elixir, keeping the rest of the board shuffled.
  const turns=aligned+(still||i===10?0:i===11?1+rand(2):rand(4));
  cell.className='gd-cell';
  cell.innerHTML=glassTube(bend,i);
  return {cell,rotor:cell.querySelector('.pipe-turn'),turns,bend,wet:false};
 });
 function orient(i){
  const t=tubes[i],r=t.turns%4;
  t.ports=[(r+(t.bend?0:3))%4,(r+1)%4];
  t.rotor.style.transform='rotate('+t.turns*90+'deg)';
 }
 function turn(i){
  if(complete)return;
  tubes[i].turns++;
  orient(i);draw(i);
 }
 function draw(changed){
  // Follow the single, unbranched path from the green drop. Keep its flow
  // direction so even a reversed elbow fills from the correct end.
  const wet=new Map();
  let i=10,entry=3;
  while(tubes[i]&&!wet.has(i)&&tubes[i].ports.includes(entry)){
   const [a,b]=tubes[i].ports,exit=a===entry?b:a;
   wet.set(i,a===entry?1:-1);
   const next=i+dirs[exit];
   if(!near(i,next,5))break;
   i=next;entry=(exit+2)%4;
  }
  complete=wet.has(14)&&tubes[14].ports.includes(1);
  let delay=changed==null||fast?0:155;
  for(const [id,direction] of wet){
   const t=tubes[id];
   t.cell.style.setProperty('--flow',direction);
   if(!t.wet){
    t.cell.style.setProperty('--arrival',delay+'ms');
    if(!fast&&changed!=null)delay+=80;
   }
  }
  tubes.forEach((t,id)=>{
   const {cell,ports}=t;
   t.wet=wet.has(id);
   cell.classList.toggle('gd-wet',t.wet);
   const label=(id===10?'Вход. ':id===14?'Пациент. ':'')+ports.map(d=>labels[d]).join(', ');
   cell.setAttribute('aria-label',(Math.floor(id/5)+1)+', '+(id%5+1)+' — '+label+(t.wet?'. Есть эликсир':''));
  });
  board.classList.toggle('has-source',wet.has(10));
  if(complete){
   board.classList.add('delivered');
   board.style.setProperty('--delivered',delay+'ms');
  }
  if(still)return;
  ctx.progress(complete?'Эликсир доставлен':'Заполнено труб · '+wet.size,complete?1:Math.min(.95,wet.size/path.length));
  if(complete){
   board.inert=true;
   ctx.note('Зелье достигло пациента!');
   timer=setTimeout(finish,delay+(fast?0:260));
  }
 }
 tubes.forEach((_,i)=>orient(i));
 draw();
}
function showElixir(visual){
 if(visual.querySelector('.gd-pipes.delivered'))return;
 const field=document.createElement('div');
 field.className='play-field';field.inert=true;
 field.setAttribute('aria-hidden','true');
 visual.replaceChildren(field);
 pipes({field,cleanup:()=>{}},true);
}

const grids={portrait,vault,pipes,sweets};

return {gridLabels,showVault,showElixir,grids};})();
mods["action.js"]=(()=>{
const {snitchArt,flightAt,skyContour}=mods["snitch.js"];
const {changes}=mods["shack.js"];
const {setupHut}=mods["hut.js"];
const {laundryScene}=mods["laundry.js"];
const {paintPub}=mods["brooms.js"];
const actionLabels={
 burrow:['Поймай нюхлера','Нажимай на нюхлера, как только он выглянет из укрытия. Собери 7 монет.'],
 snitch:['Поймай снитч','Поймай снитч 3 раза за 30 секунд. Нажимай на него в полёте, пока он не скрылся за спинами ведьм.'],
 laundry:['Летучая стирка','Поймай в корзинку 10 вещей. Двигай её мышью, пальцем или стрелками.'],
 tray:['Полный поднос','Удержи поднос 12 секунд. Нажимай на приподнятый край или стрелку с той же стороны. К концу раунда поднос раскачивается сильнее.'],
 bubbles:['Лопни пузырь','Лопни 12 цветных пузырей, которые вылетают из латунного кольца. Чёрный пузырь с фитилём отнимает одно очко.'],
 radio:['Магическая волна','Поверни три ручки на приёмнике так, чтобы все три лампочки загорелись зелёным.'],
 changes:['Семь отличий','Сравни два рисунка хижины. Нажимай на отличия на любой странице альбома.']
};
const pick=n=>Math.floor(Math.random()*n);
const clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x));
const motion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function make(parent,cls,html='',tag='div'){
 const e=document.createElement(tag);
 if(tag==='button')e.type='button';
 e.className=cls;e.innerHTML=html;parent.append(e);return e;
}
function button(p,cls,title,html,fn){
 const e=make(p,cls,html,'button');
 e.setAttribute('aria-label',title);
 e.onclick=fn;return e;
}
function start(ctx,fn,title='Начать'){
 const b=button(ctx.actions,'primary',title,title,()=>{b.remove();fn()});
 return b;
}
function arena(ctx,cls){
 const e=make(ctx.field,'ac-field ac-'+cls);
 ctx.cleanup(()=>e.remove());return e;
}
function ticker(ctx,fn,maxFrame=.08){
 let last=performance.now(),t=0,id;
 const resetClock=()=>{last=performance.now()};
 if(maxFrame>.08)document.addEventListener("visibilitychange",resetClock);
 const stop=()=>{cancelAnimationFrame(id);document.removeEventListener("visibilitychange",resetClock)};
 const step=now=>{
  const dt=document.hidden?0:clamp((now-last)/1000,0,maxFrame);
  last=now;t+=dt;
  if(fn(t,dt)!==false)id=requestAnimationFrame(step);else stop();
 };
 id=requestAnimationFrame(step);ctx.cleanup(stop);
 return stop;
}
function place(el,x,y){el.style.left=x+'%';el.style.top=y+'%'}
const svg=(s,box='0 0 100 100')=>'<svg aria-hidden="true" viewBox="'+box+'" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linejoin="round" stroke-linecap="round">'+s+'</svg>';
function burrow(ctx){
 const f=arena(ctx,'burrow'),slow=motion();
 let closed=false,active=-1,hits=0,now=0,next=0,last=-1,bag=[];
 ctx.cleanup(()=>{closed=true});
 const scene=setupHut(ctx,f,i=>{
  if(closed||i!==active||hits>=7)return;
  scene.hide(i);active=-1;next=now+.34;
  scene.hit(i,++hits,slow);
  if(hits===7)ctx.win();
 });
 function begin(){
  scene.begin();
  ticker(ctx,(t,dt)=>{
   if(hits===7||closed)return false;
   now=t;
   if(!dt||t<next)return;
   if(active!==-1){
    scene.hide(active);active=-1;next=t+.17;return;
   }
   // A pass visits each hiding spot once. Avoid a repeat between passes.
   if(!bag.length)bag=scene.buttons.map((_,i)=>i);
   const options=bag.filter(i=>i!==last);
   active=last=options[pick(options.length)];
   bag.splice(bag.indexOf(active),1);scene.show(active);
   next=t+(slow?2:1.36-.064*hits);
  });
 }
 function prepare(){
  const b=start(ctx,begin);
  if(scene.assets.every(img=>img.complete&&img.naturalWidth))return;
  b.disabled=true;b.textContent='Накрываем на стол…';
  Promise.all(scene.assets.map(img=>img.decode())).then(()=>{
   if(!closed){b.disabled=false;b.textContent='Начать'}
  }).catch(()=>{
   if(closed)return;
   b.remove();ctx.note('Не удалось загрузить иллюстрацию.');
   start(ctx,()=>{scene.assets.forEach(img=>{img.src=img.src});ctx.note(scene.intro);prepare()},'Загрузить ещё раз');
  });
 }
 prepare();
}
function snitch(ctx){
 const f=arena(ctx,'snitch'),{note,progress,win}=ctx,slow=motion();
 const goal=3,duration=30;
 let active=false,visible=true,behind=false,hits=0,clock=0,releaseAt=0;
 const b=button(f,'ac-snitch-ball','Поймать снитч',snitchArt,e=>{if(!e.detail)catchIt()});
 const body=b.firstElementChild;
 const score=()=>progress('Поймано '+hits+' из '+goal+' · '+Math.max(0,Math.ceil(duration-clock))+' с',hits/goal);
 function release(){
  releaseAt=0;
  b.classList.remove('sn-caught');
  body.style.opacity='';
  b.disabled=!active;
 }
 function fly(t){
  const {x,y,scale,bank,rear,visible:canSee}=flightAt(t);
  if(behind!==rear){f.style.clipPath=rear?skyContour:'none';behind=rear}
  visible=canSee;
  place(b,x,y);
  body.style.transform='rotate('+(slow?0:bank)+'deg) scale('+scale+')';
  b.classList.toggle('sn-far',rear);
 }
 function catchIt(){
  if(!active||!visible||releaseAt)return;
  hits++;
  score();
  b.classList.add('sn-caught');
  if(slow)body.style.opacity='0';
  if(hits===goal){
   active=false;b.disabled=true;win();return;
  }
  // Finish the grab before resuming the flight. The round clock keeps running.
  releaseAt=clock+.5;
  note(hits===1?'Есть! Ещё две поимки.':'Поймай ещё раз!');
 }
 // Catch on contact. By pointer-up the ball may have travelled several widths.
 b.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return;
  e.preventDefault();catchIt();
 };
 b.onkeydown=e=>{if(e.repeat&&(e.key==='Enter'||e.key===' '))e.preventDefault()};
 b.disabled=true;
 fly(0);
 function begin(){
  active=true;hits=0;clock=0;
  release();fly(0);score();
  note('Лови!');
  ticker(ctx,t=>{
   if(!active)return false;
   const last=Math.floor(clock);
   clock=t;
   if(Math.floor(t)!==last)score();
   if(t>=duration){
    active=false;release();fly(0);
    note('Снитч ускользнул. Попробуй ещё раз.');
    start(ctx,begin,'Повторить');return false;
   }
   if(releaseAt){
    if(t<releaseAt)return;
    release();
   }
   fly(t*(slow ? .41 : 1.1));
  },.25);
 }
 score();start(ctx,begin);
}
function controls(ctx,f,fn){
 const bind=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)&&!e.altKey&&!e.ctrlKey&&!e.metaKey){e.preventDefault();fn(e.key==='ArrowLeft'?-1:1)}};
 document.addEventListener('keydown',bind);ctx.cleanup(()=>document.removeEventListener('keydown',bind));
 return [-1,1].map(dir=>button(ctx.actions,'ac-control',dir<0?'Влево':'Вправо',dir<0?'Влево':'Вправо',()=>fn(dir)));
}
function laundry(ctx){
 const f=arena(ctx,'laundry'),scene=laundryScene(ctx,f);
 let closed=false;
 ctx.cleanup(()=>{closed=true;f.onpointerdown=f.onpointermove=null});
 function begin(){
  scene.begin();
  const slow=motion(),items=[],contents=[];
  let x=50,goal=50,caught=0,nxt=0;
  const move=value=>{goal=clamp(value,15,85)};
  controls(ctx,f,d=>move(goal+17.5*d));
  f.onpointerdown=f.onpointermove=e=>{
   if(e.type==='pointermove'&&e.pointerType!=='mouse'&&!e.buttons)return;
   if(e.type==='pointerdown'&&e.pointerType==='touch')f.setPointerCapture(e.pointerId);
   const r=f.getBoundingClientRect();
   move((e.clientX-r.left)*100/r.width);
  };
  ticker(ctx,(t,dt)=>{
   if(!dt)return;
   x+=clamp(goal-x,-dt*124,dt*124);place(scene.basket,x,88.8);
   if(t>=nxt){
    items.push(scene.spawn(t,slow,caught));
    nxt=t+(slow?1.95:1.45-.023*caught);
   }
   for(const item of [...items]){
    const p=scene.fly(item,t,slow);
    if(p.y>=80.5&&p.y<87&&Math.abs(p.x-x)<14.6){
     items.splice(items.indexOf(item),1);
     contents.push(item.type);
     scene.catchItem(item,++caught,p.x-x,p.y-88.8);
     if(caught===10){
      items.forEach(i=>i.e.remove());ctx.win(contents);return false;
     }
    }else if(p.y>110){item.e.remove();items.splice(items.indexOf(item),1)}
   }
  });
 }
 function prepare(){
  const b=start(ctx,begin);
  if(scene.assets.every(img=>img.complete&&img.naturalWidth))return;
  b.disabled=true;b.textContent='Развешиваем бельё…';
  Promise.all(scene.assets.map(img=>img.decode())).then(()=>{
   if(!closed){b.disabled=false;b.textContent='Начать'}
  }).catch(()=>{
   if(closed)return;
   b.remove();ctx.note('Не удалось загрузить иллюстрацию.');
   start(ctx,()=>{scene.assets.forEach(img=>{img.src=img.src});ctx.note(scene.intro);prepare()},'Загрузить ещё раз');
  });
 }
 prepare();
}
function tray(ctx){
 const {actions,note,progress,cleanup,win}=ctx;
 const field=arena(ctx,'tray'),{cargo,assets}=paintPub(field);
 const guide=actions.parentNode;
 guide.querySelector('.guide-label').textContent='Хогсмид';
 const level=make(actions,'broom-level','<i></i>');
 level.setAttribute('aria-hidden','true');
 const bead=level.firstChild,limit=22;
 let active=false,angle=0,impulse=0,closed=false;
 const nudge=dir=>{if(active)impulse=clamp(impulse+5*dir,-23,23)};
 field.onpointerdown=e=>{
  if(!active||e.button!==0)return;
  const box=field.getBoundingClientRect();
  nudge(e.clientX<box.left+box.width/2?-1:1);
 };
 const arrows=controls(ctx,field,nudge);
 function setActive(on){
  active=on;
  level.hidden=!on;
  arrows.forEach(b=>b.hidden=!on);
  field.classList.toggle('steering',on);
  guide.classList.toggle('steering',on);
 }
 function draw(){
  cargo.style.transform='rotate('+(angle*.94).toFixed(3)+'deg)';
  bead.style.left=(50+angle*47/limit)+'%';
  level.classList.toggle('danger',Math.abs(angle)>limit*.63);
 }
 function begin(){
  angle=impulse=0;draw();
  field.classList.add('lifted');
  setActive(true);
  let last=-1;
  const sign=pick(2)?1:-1;
  note('');
  progress('0 из 12 с',0);
  ticker(ctx,(t,dt)=>{
   // Keep the 12-second clock in real time even on slower displays.
   // Split long frames into small steps for stable, smooth steering.
   const end=Math.min(t,12);
   for(let at=t-dt;at<end&&Math.abs(angle)<limit;){
    const h=Math.min(.04,end-at);
    at+=h;
    const step=impulse*(1-Math.exp(-14*h));
    impulse-=step;
    // Stronger sway as the mugs cross the room, with the same correction per tap.
    const sway=(10+.46*at)*Math.sin(2*at)+5.5*Math.cos(3*at)+2;
    angle=clamp(angle+step+h*(.62*angle+sign*sway),-limit,limit);
   }
   draw();
   if(Math.floor(t*10)!==last){
    last=Math.floor(t*10);
    progress(Math.min(12,Math.floor(t))+' из 12 с',clamp(t/12));
   }
   if(Math.abs(angle)>=limit){
    setActive(false);
    note('Поднос накренился слишком сильно. Попробуешь ещё раз?');
    start(ctx,begin,'Повторить');
    return false;
   }
   if(t>=12){
    setActive(false);angle=0;draw();
    field.classList.remove('lifted');
    win();return false;
   }
  },12);
 }
 cleanup(()=>{closed=true;active=false});
 setActive(false);
 note('Итан и Габриэль только со смены в Мунго. Уиспер и Эван заняли столик у окна. А поднос уже качается…');
 function prepare(){
  const b=start(ctx,begin);
  if(assets.every(img=>img.complete&&img.naturalWidth))return;
  b.disabled=true;b.textContent='Подносим кружки…';
  Promise.all(assets.map(img=>img.decode())).then(()=>{
   if(!closed){b.disabled=false;b.textContent='Начать'}
  }).catch(()=>{
   if(closed)return;
   b.remove();note('Не удалось загрузить иллюстрацию.');
   start(ctx,()=>{assets.forEach(img=>{img.src=img.src});prepare()},'Загрузить ещё раз');
  });
 }
 prepare();
}
// The nozzle is at the centre of the brass hoop in scene 23. The two
// outer currents sweep along the sleeves, the third rises between the faces.
const soapGlints=svg(
 '<path d="M7 43A44 44 0 0 1 61 7M94 41A45 45 0 0 1 40 94" stroke="#fff9de" stroke-opacity=".56" stroke-width="1.15"/>'+
 '<path d="M15 33 Q26 8 54 12 Q31 15 23 32Z" fill="#ffffec" opacity=".8"/>'+
 '<path d="M10 56A42 42 0 0 0 32 86Q15 72 10 56M59 90Q82 87 90 60Q77 83 59 90" fill="#fffefa" opacity=".62"/>'+
 '<ellipse cx="30" cy="21" rx="8.5" ry="3" transform="rotate(-32 30 21)" fill="white"/>'+
 '<circle cx="18" cy="36" r="2" fill="white"/><circle cx="75" cy="75" r="2.1" fill="#fff5c3"/>'+
 '<path d="M72 12Q87 19 90 36L83 31Q81 22 72 12" fill="#ffdb95" opacity=".7"/>'
);
const fuse=svg(
 '<path d="M64 5Q64 -13 77 -11T94 -18" stroke="#54270f" stroke-width="6"/>'+
 '<path d="M64 5Q64 -13 77 -11T94 -18" stroke="#d18136" stroke-width="4"/>'+
 '<path d="M64 5Q64 -13 77 -11T94 -18" stroke="#ffedb6" stroke-dasharray="2 4" stroke-width="3"/>'+
 '<path d="M52 5L55 -3L75 3L73 11Z" fill="#994e21" stroke="#ffbd5b" stroke-width="1.6"/>'+
 '<path d="M57 0L71 4" stroke="#ffe8be" stroke-width="1.8"/>'+
 '<path class="ac-spark" d="M94 -35L96 -22L105 -27L98 -19L111 -15L97 -15L100 -4L94 -13L87 -6L91 -17L81 -23L92 -21Z" fill="#fff8b6"/>'
);
function showBubbleMachine(visual){
 const field=make(visual,'play-field');
 field.inert=true;field.setAttribute('aria-hidden','true');
 bubbles({field,progress:()=>{},cleanup:()=>{}});
}
function bubbles(ctx){
 const f=arena(ctx,'bubbles'),{note,progress,win}=ctx,slow=motion();
 const life=slow?7:4.7,interval=.2;
 const colors=['#ffc14b','#ec7bc1','#73e2ff','#ff8a6e','#4dfed9','#a58aff'];
 const items=new Set();
 let count=0,batch=0,ended=false,bombAt=1;
 const ringX=48.35,ringY=51.55;
 progress('Счёт · 0 из 12',0);
 const remove=item=>{items.delete(item);item.e.remove()};
 function draw(item){
  const {e,u,lane,sway}=item;
  const drift=Math.max(0,u-.04);
  const x=ringX+(lane?lane*drift*61:4*drift+sway*5.7*Math.sin(6.7*drift));
  const y=ringY-(lane?29*drift**3-3*Math.sin(drift*6)-11*Math.sin(Math.PI*drift)**2:51*drift+128*Math.max(0,drift-.82)**1.35);
  if(x < -6.2||x > 106.2){remove(item);return}
  place(e,x,y);
  e.style.scale=String(.13+.87*clamp(u/.115));
  e.style.opacity=String(clamp((1-u)*7));
 }
 function pop(item){
  if(ended||!items.has(item))return;
  const {e,bomb}=item;
  if(!slow){
   const splash=make(f,'ac-splash');
   splash.style.cssText=e.style.cssText;
   splash.setAttribute('aria-hidden','true');
   for(let i=0;i<12;i++){
    const dot=make(splash,'','','i');
    dot.style.rotate=i*30+'deg';
    dot.style.setProperty('--reach',-(70+pick(50))+'%');
   }
   splash.onanimationend=ev=>{if(ev.target===splash)splash.remove()};
  }
  remove(item);
  count=Math.max(0,count+(bomb?-1:1));
  progress('Счёт · '+count+' из 12',count/12);
  note(bomb?'Бах! Осторожнее с фитилём.':'Лопнул!');
  if(count===12){ended=true;win()}
 }
 function spawn(u,preview=false){
  const n=batch++;
  if(!preview&&n%4===0)bombAt=pick(4);
  const bomb=n%4===bombAt;
  const item={u,bomb,lane:[0,-1,0,1][n%4],sway:n%4===0?-1:1};
  const e=item.e=button(f,'ac-pop'+(bomb?' bomb':''),bomb?'Взрывной пузырь':'Цветной пузырь',
   soapGlints+(bomb?fuse:''),()=>pop(item));
  e.style.setProperty('--b',bomb?'#ff8b38':colors[preview?n:pick(colors.length)]);
  e.style.width=(bomb?10.3:preview?[10.3,0,12.1,11,11.6][n]:10.6+Math.random()*1.8)+'%';
  e.disabled=preview;
  items.add(item);
  draw(item);
 }
 // The album takes its still from the same five bubbles that start the game.
 for(let i=4;i>=0;i--)spawn(.076+i*interval,true);
 if(!ctx.actions)return;
 start(ctx,()=>{
  for(const item of items)item.e.disabled=false;
  note('Берегись чёрных пузырей!');
  let phase=.076;
  ticker(ctx,(_,dt)=>{
   if(ended)return false;
   phase+=dt/life;
   for(const item of items){
    item.u+=dt/life;
    if(item.u>=1)remove(item);
    else draw(item);
   }
   if(phase>=interval){phase-=interval;spawn(phase)}
  });
 });
}

// The dial artwork spans 248 degrees. Tap the scale to seek, or use the
// centre as a fine control, including when a thumb obscures the pointer.
function tuneDial(dial,input,update){
 let drag=null;
 const degrees=(x,y)=>Math.atan2(x,-y)*180/Math.PI;
 function set(n){
  const next=clamp(Math.round(n),0,16);
  if(next!==input.valueAsNumber){input.value=next;update()}
 }
 input.oninput=update;
 dial.onpointerdown=e=>{
  if(drag||e.button!==0)return;
  e.preventDefault();
  input.focus({preventScroll:true});
  const rect=dial.getBoundingClientRect();
  const x=e.clientX-rect.left-rect.width/2,y=e.clientY-rect.top-rect.height/2;
  const angle=degrees(x,y),outer=Math.hypot(x,y)>rect.width*.31;
  dial.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x,y,width:rect.width,startX:e.clientX,startY:e.clientY,
   value:input.valueAsNumber,outer,angle,moved:false};
  if(outer)set(8+angle/15.5);
 };
 dial.onpointermove=e=>{
  if(drag?.id!==e.pointerId)return;
  const dx=e.clientX-drag.startX,dy=e.clientY-drag.startY;
  if(!drag.moved&&Math.hypot(dx,dy)<3)return;
  drag.moved=true;
  if(!drag.outer){
   drag.axis??=Math.abs(dy)>Math.abs(dx)?"y":"x";
   set(drag.value+(drag.axis==="y"?-dy:dx)*12/Math.max(92,drag.width));
   return;
  }
  const x=drag.x+dx,y=drag.y+dy;
  if(Math.hypot(x,y)<drag.width*.14)return;
  let angle=degrees(x,y);
  if(angle-drag.angle>180)angle-=360;
  if(angle-drag.angle< -180)angle+=360;
  drag.angle=clamp(angle,-180,180);
  set(8+drag.angle/15.5);
 };
 dial.onpointerup=e=>{
  if(drag?.id!==e.pointerId)return;
  if(!drag.moved&&!drag.outer)set(drag.value+(drag.x<0?-1:1));
  drag=null;
 };
 dial.onlostpointercapture=dial.onpointercancel=()=>{drag=null};
}

function receiver(panel,values,targets,ctx){
 const scope=make(panel,'ac-signal','<svg aria-hidden="true" viewBox="0 0 640 64" preserveAspectRatio="none"><path fill="none" stroke="currentColor" stroke-width="2.9" stroke-linejoin="round"/></svg>');
 const trace=scope.querySelector('path');
 const needle=make(panel,'ac-needle');
 const knobs=['Волна','Тон','Фаза'].map((name,i)=>{
  const dial=make(panel,'ac-tuner',svg('<path pathLength="100" d="M22.07 152.56 A94 94 0 1 1 177.93 152.56"/>','0 0 200 200')+
   '<i class="ac-index"></i><i class="ac-lamp"></i>');
  place(dial,[19.16,50,80.8][i],61.45);
  if(!ctx)return {dial};
  const input=make(dial,'ac-dial-input','','input');
  input.type='range';input.min=0;input.max=16;input.value=values[i];
  input.setAttribute('aria-label',name);
  tuneDial(dial,input,update);
  return {dial,input};
 });
 let noise=0,done=false;
 function wave(t){
  let d='';
  for(let x=0;x<=640;x+=2){
   const phase=x*.048-t*2.7;
   const signal=Math.sin(phase)*(21-9*noise);
   const fuzz=Math.sin(x*.89+t*11)*Math.cos(.22*x-t*8)*noise*17;
   d+=(x?'L':'M')+x+' '+(32+signal+fuzz).toFixed(1);
  }
  trace.setAttribute('d',d);
 }
 function update(){
  if(done)return;
  let total=0,right=0;
  knobs.forEach(({dial,input},i)=>{
   if(input)values[i]=input.valueAsNumber;
   const off=Math.abs(targets[i]-values[i]);
   total+=off;
   if(!off)right++;
   dial.style.setProperty('--ac-deg',(values[i]-8)*15.5+'deg');
   dial.style.setProperty('--ac-gap',off*6.25);
   dial.classList.toggle('locked',!off);
   input?.setAttribute('aria-valuetext',values[i]+' из 16, '+(off?'сигнал '+Math.round(100-off*6.25)+'%':'настроено'));
  });
  needle.style.left=(9+values[0]*5.125)+'%';
  noise=Math.min(1,total/15);
  done=right===3;
  wave(0);
  if(!ctx)return;
  const strength=Math.round(100*(1-total/48));
  ctx.progress('Сигнал '+strength+'% · Настроено '+right+' из 3',strength/100);
  if(done)ctx.win(values.slice());
 }
 update();
 if(ctx&&!motion()){
  let last=0;
  ticker(ctx,t=>{
   if(done)return false;
   if(t-last>.05){wave(t);last=t}
  });
 }
}
function radio(ctx){
 const targets=Array.from({length:3},()=>pick(8)+(pick(2)?9:0));
 ctx.note('Чем длиннее светящаяся дуга, тем ближе нужная настройка. Чтобы сдвинуть указатель на одно деление, нажми на левую или правую половину ручки.');
 receiver(arena(ctx,'radio'),[8,8,8],targets,ctx);
}
function showRadio(visual,values){
 const tuned=Array.isArray(values)&&values.length===3&&values.every(v=>Number.isInteger(v)&&v>=0&&v<=16)?values:[4,10,13];
 visual.classList.remove('magnified');
 visual.replaceChildren();
 const field=make(visual,'play-field');
 field.inert=true;field.setAttribute('aria-hidden','true');
 receiver(make(field,'ac-field ac-radio'),tuned,tuned);
}
const action={burrow,snitch,laundry,tray,bubbles,radio,changes};

return {actionLabels,showBubbleMachine,showRadio,action};})();
mods["manor.js"]=(()=>{
const manorLabel=['Галерея предков','Нажми на два портрета по очереди, чтобы поменять их местами.'];
const places=['сверху слева','сверху справа','снизу слева','снизу справа'];
const rules=[
 ['Дориан должен быть прямо над Алисой.',a=>a.indexOf('Дориан')+2===a.indexOf('Алиса')],
 ['Клара и Дориан занимают противоположные углы.',a=>a.indexOf('Клара')+a.indexOf('Дориан')===3],
 ['Место Бертрана — в одной из двух левых рам.',a=>a.indexOf('Бертран')%2===0]
];
const solution=['Бертран','Дориан','Клара','Алиса'];
function scramble(){
 const a=solution.slice();
 do{
  for(let i=a.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [a[i],a[j]]=[a[j],a[i]];
  }
 }while(a.filter((name,i)=>name===solution[i]).length>1||rules.some(([,test])=>test(a)));
 return a;
}

function solvedGallery(visual){
 const paint=gallery(visual);
 paint(solution);
}

function mountManor(visual,host,win,restart){
 const order=scramble();
 let selected=null,timer,finished=false;
 const paint=gallery(visual,select);
 host.innerHTML='<section class="manor-guide">'+
  '<div class="guide-label">Поручение Люциуса</div><h3>'+manorLabel[0]+'</h3>'+
  '<p class="manor-quote">«Мои предки опять поменялись местами. Будьте добры, верните их в свои рамы».</p>'+
  '<ol>'+rules.map(([text],i)=>'<li><span class="seal" aria-hidden="true">'+'I'.repeat(i+1)+'</span><span>'+text+'</span></li>').join('')+'</ol>'+
  '<p class="manor-note" role="status" aria-live="polite"></p>'+
  '<button type="button" class="reset-game"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/></svg>Начать заново</button></section>';
 const lines=host.querySelectorAll('li'),status=host.querySelector('.manor-note'),reset=host.querySelector('.reset-game');
 reset.onclick=restart;
 function render(){
  let count=0;
  rules.forEach(([,test],i)=>{
   const correct=test(order);
   lines[i].classList.toggle('met',correct);
   lines[i].firstElementChild.textContent=correct?'✓':'I'.repeat(i+1);
   if(correct)count++;
  });
  finished=count===rules.length;
  paint(order,selected,finished);
  if(finished){
   status.textContent='Все портреты на своих местах!';
   reset.disabled=true;
   timer=setTimeout(win,650);
  }else if(selected!==null){
   status.textContent=order[selected]+'. Выбери второй портрет или нажми ещё раз, чтобы снять выбор.';
  }else status.textContent=manorLabel[1];
 }
 function select(i){
  if(finished)return;
  if(selected===null)selected=i;
  else{
   if(selected!==i)[order[selected],order[i]]=[order[i],order[selected]];
   selected=null;
  }
  render();
 }
 render();
 return ()=>clearTimeout(timer);
}

// Coordinates on the 1402 × 1122 wall, including each brass plaque's centre.
const portraits={
 'Клара':[545,142,288,329,491],
 'Бертран':[943,143,294,329,491],
 'Дориан':[545,570,289,334,924],
 'Алиса':[944,571,295,335,926]
};
function gallery(visual,select){
 const width=1402,height=1122;
 const pct=(part,total)=>100*part/total+'%';
 visual.innerHTML='<div class="manor-wall" role="group" aria-label="Люциус Малфой встречает вас в галерее. За ним четыре семейных портрета."></div>';
 const wall=visual.firstChild;
 const anchors=[[816,184,218,250,450],[1111,184,220,250,450],[818,507,218,253,774],[1111,507,220,253,774]];
 const frames=anchors.map(([x,y,w,h,plate],i)=>{
  const frame=document.createElement(select?'button':'div');
  frame.className='ancestor';
  if(select){
   frame.type='button';
   frame.onclick=()=>select(i);
  }else frame.setAttribute('role','img');
  // Keep the frames, candles and host fixed. Only swap the canvases inside the gilt edges.
  const left=x-36,top=y-36,fw=w+72,fh=h+76;
  Object.assign(frame.style,{left:pct(left,width),top:pct(top,height),width:pct(fw,width),height:pct(fh,height)});
  frame.innerHTML='<span class="manor-canvas"></span><span class="manor-plate"></span>';
  const canvas=frame.firstChild;
  Object.assign(canvas.style,{left:pct(x-left,fw),top:pct(y-top,fh),width:pct(w,fw),height:pct(h,fh)});
  frame.lastChild.style.top=pct(plate-top,fh);
  wall.append(frame);
  return frame;
 });
 return (order,selected,finished)=>frames.forEach((frame,i)=>{
  const name=order[i];
  frame.setAttribute('aria-label',name+', '+places[i]);
  if(select){
   frame.setAttribute('aria-pressed',String(selected===i));
   frame.disabled=finished;
  }
  if(frame.lastChild.textContent===name)return;
  const [x,y,w,h]=portraits[name];
  const sw=w-6,sh=h-6;
  Object.assign(frame.firstChild.style,{
   backgroundSize:pct(width,sw)+' '+pct(height,sh),
   backgroundPosition:pct(x+3,width-sw)+' '+pct(y+3,height-sh)
  });
  frame.lastChild.textContent=name;
 });
}

return {manorLabel,solvedGallery,mountManor};})();
mods["correspondence.js"]=(()=>{
// Each desk corresponds to one level in the forum employment directory (topic 28).
// Memo, receiving service for the receipt, most plausible alternative desk (zero-based).
const offices=["Кабинет министра","Правопорядок","Происшествия","Магические существа","Международные связи","Магический транспорт","Игры и спорт","Атриум","Отдел тайн"];
const correspondence=[
 // 1 · Кабинет министра
 [
  ["Скримджер просит десять минут у Бэгнольд. Есть окошко до обеда?","Личный секретарь министра",1],
  ["Бэгнольд слегла с простудой. Кто вместо неё откроет новое крыло больницы Святого Мунго?","Первый заместитель министра",7],
  ["В сводке за ночь один и тот же пожар учли дважды. Замените лист в папке министра.","Управление Министерством магии",2],
  ["«Пророк» уже верстает номер. Будем опровергать слух об отставке министра?","Кабинет министра",4],
  ["Грамоты для авроров готовы. На двух не хватает подписи Бэгнольд.","Личный секретарь министра",1],
  ["Три департамента спорят, кому платить за ремонт. Пусть первый заместитель их рассудит.","Первый заместитель министра",1],
  ["В запечатанном конверте кандидатуры на пост главы Аврората. Вручите лично Бэгнольд.","Кабинет министра",1],
  ["В протоколе совещания у Бэгнольд клякса. Кому она поручила проверить сметы?","Личный секретарь министра",1],
  ["Соберите к шести всех глав департаментов. Министр хочет выслушать каждого.","Управление Министерством магии",7],
  ["Для радио нужен окончательный текст обращения министра. У нас два разных финала.","Кабинет министра",4]
 ],
 // 2 · Правопорядок
 [
  ["Далия, на слушании по делу о поддельных портключах сменился судья. Обнови повестку.","Административные службы Визенгамота",5],
  ["Палочку изъяли на матче. Установите, из неё ли выпустили Чёрную метку.","Аврорат",6],
  ["Дочь обвиняют в колдовстве вне школы. Проверьте, где она была в день нарушения!","Сектор борьбы с неправомерным использованием магии",2],
  ["Магловские утюги выжигают на рубашках ругательства. Найдите того, кто зачаровал партию.","Сектор борьбы с незаконным использованием изобретений маглов",2],
  ["Скримджер, смените дозор у ювелирной лавки. Подозреваемый уже узнаёт обоих стажёров.","Аврорат",7],
  ["Судья ждёт заключения Калпепер. Умер ли курьер до того, как его сбросили с метлы?","Судмедэксперты группы правопорядка",5],
  ["Вправе ли судья заставить свидетеля выпить сыворотку правды? Пришлите выдержку из закона.","Административные службы Визенгамота",8],
  ["У камина в трактире замечен беглый узник. Берите живым, у него есть сообщники.","Аврорат",7],
  ["Альдо, исправь протокол голосования. За оправдание высказались двенадцать судей.","Административные службы Визенгамота",0],
  ["Арбитр сознался, что наложил на ловца «Империус». Пора предъявить обвинение.","Аврорат",6]
 ],
 // 3 · Происшествия
 [
  ["Дракона увезли. Что скажем маглам из местной газеты насчёт оплавленных флюгеров?","Комитет по выработке объяснений для маглов",3],
  ["Малыш чихнул, и кухня стала вдвое шире дома. Верните стену на место до ужина!","Группа аннулирования случайного волшебства",8],
  ["Рабастан, шофёр до сих пор помнит, как мы пролетели сквозь мост. Сотри этот эпизод.","Штаб-квартира стирателей памяти",5],
  ["Отбой с версией об утечке газа. В деревне нет газа! Что теперь говорить маглам?","Комитет по выработке объяснений для маглов",1],
  ["Магл, стороживший парк, видел весь матч. Сотрите у него только эти два часа.","Штаб-квартира стирателей памяти",6],
  ["Дочка испугалась грома, и вся мебель прилипла к потолку. Снимите чары, пока она спит.","Группа аннулирования случайного волшебства",1],
  ["Полицейские ищут исчезнувшую платформу. Эллен, придумай для них правдоподобный ответ.","Комитет по выработке объяснений для маглов",5],
  ["Мы пропустили одного магла в будке киномеханика. Он всё ещё помнит, как ожил экран.","Штаб-квартира стирателей памяти",8],
  ["Ученик перепутал заклинания. Помогите вернуть реке прежнее русло до прилива.","Группа аннулирования случайного волшебства",3],
  ["После взрыва зелья маглы оцепили стройку. Уговорите прораба впустить нас ночью.","Управление по связям с маглами",0]
 ],
 // 4 · Магические существа
 [
  ["Кентавры вернули наши межевые колья. Кто обсудит с ними границы заповедника?","Управление по связям с кентаврами",1],
  ["Я оборотень. Где мне безопасно переждать полнолуние? В деревне полно детей.","Управление поддержки оборотней",7],
  ["На стадионе нашли кладку. Одно яйцо уже дымится. Нужен вольер для драконят.","Бюро исследования и изолирования драконов",6],
  ["Ферма сменила владельца. Подскажите, в какой дом пристроить трёх оставшихся эльфов.","Бюро распределения домашних эльфов",0],
  ["Старый барон умер в мае, но всё ещё ведёт собрания. Как внести его в список привидений?","Подразделение духов",8],
  ["Дирк, гоблины вернут чашу, если мы встретимся со старейшинами. Устрой переговоры.","Управление по связям с гоблинами",1],
  ["Вместе с мукой в пекарню завезли докси. Чем вывести их из мешков, не испортив запас?","Подразделение по борьбе с вредителями",2],
  ["В озере у стадиона завёлся келпи. Гидеон, оцени, опасно ли подпускать к воде зрителей.","Комиссия по обезвреживанию опасных существ",6],
  ["Наш упырь по ночам лязгает трубами. Нельзя ли переселить его на другой чердак?","Группа борьбы с упырями",2],
  ["В реестре оборотней я всё ещё числюсь под девичьей фамилией. Как внести изменения?","Канцелярия по регистрации оборотней",1]
 ],
 // 5 · Международные связи
 [
  ["В Лондоне наш котёл годится, в Лионе стенки тонковаты. Согласуйте общую норму.","Совет по выработке торговых стандартов",1],
  ["На флаконе из Праги нет состава. Обязателен ли он по условиям ввоза зелий?","Совет по выработке торговых стандартов",2],
  ["Лавиния, из Рима вернули договор о выдаче беглецов. Сверь обе версии третьей статьи.","Международное бюро магического законодательства",1],
  ["Где судить британца за дуэль в Осло? Что говорит наше соглашение с норвежцами?","Международное бюро магического законодательства",1],
  ["Регулус, в протоколе Конфедерации наш голос засчитали Португалии. Добейся исправления.","Британский филиал Конфедерации магов",0],
  ["Вместо посланника прибыл его брат. Уточните в Вене, вправе ли он подписать договор.","Департамент международного сотрудничества",7],
  ["Школы хотят обменяться учениками. Кто возьмёт на себя переговоры с французскими коллегами?","Департамент международного сотрудничества",0],
  ["Симона, зельевары Каира ищут партнёров в Британии. Познакомишь глав обеих гильдий?","Департамент международного сотрудничества",3],
  ["В Лондоне порошок взвешивают в унциях, а в Брюсселе в граммах. Введите общую меру.","Совет по выработке торговых стандартов",1],
  ["В каких странах признают британский диплом целителя? Нужна выписка из конвенции.","Международное бюро магического законодательства",0]
 ],
 // 6 · Магический транспорт
 [
  ["Уже второй раз вместо лавки попадаю домой к хозяину. Сверьте адреса в каминной сети.","Руководящий центр Сети летучего пороха",2],
  ["У трёх мётел одной модели на спуске отказывает тормоз. Нужна проверка всей серии.","Сектор контроля за мётлами",6],
  ["На финал лиги ждём двести гостей. Разрешите превратить старый сапог в портключ.","Портальное управление",6],
  ["На экзамене я оставил в круге одну бровь. Когда можно пересдать трансгрессию?","Аппарационный испытательный центр",7],
  ["Два пассажира «Ночного рыцаря» едут до Уэльса стоя. Сколько коек положено на рейс?","Департамент магического транспорта",1],
  ["Из музея вывезли последнюю картину. Отключите оба камина от сети до конца ремонта.","Руководящий центр Сети летучего пороха",7],
  ["По ошибке мы продали на ярмарке чайник, который переносит к морю. Аннулируйте маршрут.","Портальное управление",2],
  ["Фабрика хочет возить почту на грузовых мётлах. Утвердите предельный вес для полёта.","Сектор контроля за мётлами",4],
  ["Удостоверение на право трансгрессии сгорело вместе с мантией. Пришлите дубликат.","Аппарационный испытательный центр",1],
  ["Делегация из Рима задерживается. Перенесите время срабатывания портключа на полночь.","Портальное управление",4]
 ],
 // 7 · Игры и спорт
 [
  ["Снитч сам залетел в карман ловца во время перерыва. Положены ли команде очки?","Британско-ирландская лига квиддича",3],
  ["Можно запатентовать конфету для розыгрышей? Съешь одну — и на час вырастают усы.","Сектор патентов на волшебные шутки",1],
  ["Чемпион по плюй-камням выступал под псевдонимом. Объедините его очки в таблице.","Официальный клуб игроков в плюй-камни",0],
  ["Ловца увезли в Мунго. Внесите запасного в заявку до первого свистка.","Британско-ирландская лига квиддича",7],
  ["Наши хлопушки мяукают в точности как новинка «Зонко». Кто первым подал заявку на патент?","Сектор патентов на волшебные шутки",1],
  ["Бладжер пробил трибуны. Зрители уже в безопасности. Когда доиграем встречу?","Британско-ирландская лига квиддича",2],
  ["Допускают ли к турниру по плюй-камням игроков в защитных очках? Соперник подал протест.","Официальный клуб игроков в плюй-камни",1],
  ["Два клуба делят одну площадку. Разведите их домашние матчи по разным субботам.","Британско-ирландская лига квиддича",0],
  ["Французы оспаривают штрафной бросок. Созовите судейскую коллегию до вручения кубка.","Департамент магических игр и спорта",4],
  ["Близнецы финишировали на одной метле. По правилам гонки можно лететь вдвоём?","Департамент магических игр и спорта",5]
 ],
 // 8 · Атриум
 [
  ["На моём гостевом значке чужое имя. Можно сменить значок до начала слушания?","Приём посетителей",1],
  ["На досмотре мне вернули чужую палочку. Моя из вяза, с насечкой у рукояти.","Охрана Атриума",1],
  ["Фотограф «Пророка» проскользнул за аврорами без пропуска. Остановите его у лифтов.","Охрана Атриума",1],
  ["Бабушка идёт в суд впервые. Встретьте её у каминов и покажите, в какой лифт сесть.","Приём посетителей",5],
  ["Заседание перенесли. Поправьте указатель у входа, иначе свидетели опять уйдут в подвал.","Приём посетителей",1],
  ["Мастера по ремонту каминов пришли на час раньше. Впускайте только тех, кто в списке.","Охрана Атриума",5],
  ["У фонтана потерялся мальчик в синей мантии. Объявите, что он ждёт родителей у стойки.","Приём посетителей",1],
  ["Я забыл трость на столе досмотра. Отдайте её моей дочери, она опишет набалдашник.","Охрана Атриума",1],
  ["После матча болельщики запрудили вестибюль. Расчистите проход от каминов к лифтам.","Охрана Атриума",6],
  ["Двое гостей не сдали пропуска на выходе. Уточните у ночной смены, видели ли их у лифтов.","Охрана Атриума",0]
 ],
 // 9 · Отдел тайн
 [
  ["Крус просит повторить опыт. На этот раз отделите собственные мысли испытуемого от чужих.","Комната ума",2],
  ["Шар с пророчеством зазвучал в руках постороннего. Проверьте, кому адресовано предсказание.","Невыразимцы",1],
  ["Для опыта Трэверса нужны двое, способные видеть фестралов. Изучаем голоса за аркой.","Невыразимцы",3],
  ["Сегодня часы под колпаком пошли вспять. Сравните скорость старения обоих образцов.","Отдел тайн",2],
  ["В запертой комнате треснула колба. Замерьте радиус действия чистой любви.","Отдел тайн",2],
  ["Пока испытуемый спал, его мозг выучил латынь. Крус, повторим опыт с древнегреческим?","Комната ума",2],
  ["Модель Юпитера снова притягивает наши перья. Повторите замеры силы тяжести без Сатурна.","Невыразимцы",5],
  ["Джудит, запечатай отчёт об опыте с маховиком. Вчера в нём появились завтрашние данные.","Отдел тайн",0],
  ["Уиспер, в резервуаре появилась новая нить мысли. Проверь, какому мозгу она принадлежит.","Комната ума",3],
  ["Энтони, проверь, исчезнет ли отражение души из зеркала в момент смерти.","Невыразимцы",3]
 ]
];

return {offices,correspondence};})();
mods["post.js"]=(()=>{
// Coordinates are measured on the full ministry scene, not on the blotter.
// The plane can pass behind the staff on the far side of the atrium.
const skyline=new Path2D('M0 0 L0 314 18 267 31 248 42 242 105 237 120 230 77 171 70 153 79 128 87 90 106 68 136 48 155 45 184 55 217 87 228 125 252 164 248 190 231 217 237 248 224 254 235 272 259 284 275 265 289 258 315 254 305 191 295 161 298 130 312 92 330 77 351 67 385 65 410 74 432 90 451 116 461 175 458 225 481 292 490 273 552 238 576 209 554 168 521 105 522 79 537 59 568 41 589 34 614 33 634 46 651 48 668 63 680 103 677 148 666 158 669 206 690 236 713 252 755 269 765 278 777 313 790 302 767 267 748 228 750 190 769 151 798 115 824 98 854 93 883 103 906 119 919 144 934 217 912 251 924 278 967 273 986 276 1000 289 1000 0Z');
const pi=Math.PI;
const mix=(a,b,t)=>a+(b-a)*t;
const unit=v=>Math.min(1,Math.max(0,v));
const ease=v=>{const t=unit(v);return t*t*(3-2*t)};
const step=(t,a,b)=>ease((t-a)/(b-a));
const texture=new Image();
texture.src=new URL('./art/despatch.webp',document.baseURI).href;

// Use the actual line breaks of the current notice, even at mobile widths.
function letterTexture(sheet){
 const tile=document.createElement('canvas'),g=tile.getContext('2d');
 tile.width=960;tile.height=506;
 if(texture.naturalWidth)g.drawImage(texture,0,0,tile.width,tile.height);
 else {g.fillStyle='#f6ddb1';g.fillRect(0,0,960,506)}
 const box=sheet.getBoundingClientRect(),size=sheet.offsetWidth;
 const title=sheet.firstElementChild,body=sheet.lastElementChild;
 g.textAlign='center';g.textBaseline='middle';g.fillStyle='#792717';
 g.font='bold 38px Georgia,serif';g.fillText(title.textContent.toUpperCase(),539,95);
 g.fillStyle='#99542e';g.fillRect(224,130,625,2);
 const range=document.createRange(),lines=[];
 for(const m of body.textContent.matchAll(/\S+/g)){
  range.setStart(body.firstChild,m.index);range.setEnd(body.firstChild,m.index+m[0].length);
  const r=range.getBoundingClientRect();
  const y=r.top-box.top+(r.left-box.left)*.028;
  if(!lines.length||Math.abs(lines.at(-1).y-y)>r.height*.5)lines.push({y,words:[]});
  lines.at(-1).words.push(m[0]);
 }
 const font=parseFloat(getComputedStyle(body).fontSize)*960/size;
 g.fillStyle='#331509';g.font=font+'px Georgia,serif';
 lines.forEach(({words},i)=>g.fillText(words.join(' '),480,310+(i-(lines.length-1)/2)*font*1.1));
 return tile;
}

// The nose is the origin. Fold two corners about the 45-degree diagonals,
// then bisect those angles. Raise the keel and fold the wings back out.
function hinge([u,v,z=0],angle,turn){
 const c=Math.cos(angle),s=Math.sin(angle);
 const a=u*c+v*s,b=v*c-u*s;
 const r=b*Math.cos(turn)-z*Math.sin(turn);
 return [a*c-r*s,a*s+r*c,b*Math.sin(turn)+z*Math.cos(turn)];
}
function origami(g,p,tile){
 const {x,y,w,angle,roll,t}=p;
 const first=step(t,.13,.51),second=step(t,.49,.83),finish=step(t,.8,1.14);
 const h=mix(p.aspect||.263,.263,step(t,0,.48)),tip=[0,0],edge=[1,h],root=[1,0],a=[h,h],b=[h/Math.tan(pi/8),h],rib=[1,.085];
 const c=Math.cos(roll),s=Math.sin(roll);
 g.save();g.translate(x,y);g.rotate(angle);g.scale(w,w);
 function polygon(side,points,ink,alpha=1){
  const poly=new Path2D();
  for(const [u,v,z=0] of points)poly.lineTo(.5-u,side*v*c-z*s);
  poly.closePath();g.save();
  if(ink==='paper'){
   g.clip(poly);g.drawImage(tile,-.5,-h,1,h*2);
  }else{
   const grad=g.createLinearGradient(-.52,-side*.12,.3,side*.18);
   grad.addColorStop(0,ink[0]);grad.addColorStop(.64,ink[1]);grad.addColorStop(1,ink[2]);
   g.globalAlpha=alpha;g.fillStyle=grad;g.fill(poly);
   g.strokeStyle='rgba(87,47,19,.45)';g.lineWidth=.002;g.stroke(poly);
  }
  g.restore();
 }
 const light=['#fff5d5','#fcdfac','#c68f58'],dark=['#af7140','#653820','#dea76a'];
 const wings=[['#f5cb92','#fff6db','#ffe2af'],['#be854f','#e3ac68','#fff2c6']];
 for(const side of [-1,1]){
  if(first===0){
   polygon(side,[tip,root,edge,[0,h]],'paper');
  }else if(second===0){
   polygon(side,[tip,root,edge,a],'paper');
   polygon(side,[tip,a,hinge([0,h],pi/4,first*pi)],side<0?light:wings[1]);
  }else if(finish===0){
   polygon(side,[tip,root,edge,b],'paper');
   polygon(side,[tip,root,edge,b],light,second);
   polygon(side,[tip,b,hinge(a,pi/8,second*pi)],side>0?wings[0]:wings[1]);
  }else{
   const crease=q=>hinge(q,0,-finish*1.26);
   const wing=q=>crease(hinge(q,Math.atan(.085),finish*1.47));
   polygon(side,[tip,crease(root),crease(rib)],side<0?dark:light);
   polygon(side,[tip,crease(rib),wing(edge),wing(b)],wings[side>0?1:0]);
   // The turned-over edge of the paper catches a narrow strip of light.
   polygon(side,[tip,wing(b),wing([b[0]+.018,h])],light,.64);
  }
 }
 g.restore();
}

// Cubic flight paths keep the point of the plane tangent to each turn.
function arc(a,b,c,d,r){
 const v=1-r;
 return [0,1].map(i=>a[i]*v*v*v+3*b[i]*r*v*v+3*c[i]*r*r*v+d[i]*r*r*r);
}
function pose(t,origin,good,office){
 if(t<=1.12){
  const k=step(t,0,1.12);
  return {aspect:origin.aspect,x:mix(origin.x,407,k),y:mix(origin.y,451,step(t,0,1.18)),w:mix(origin.w,216,k),
   angle:mix(-.028,-.57,k),roll:.19*Math.sin(k*pi),t};
 }
 let path,r,w,roll,behind=false;
 if(t<1.78){
  r=(t-1.12)/.66;
  const u=r*r*(2-r);
  path=[[407,452],[544,363],[762,341],[721,145]];
  w=mix(216,86,u);roll=.88*Math.sin(pi*u);r=u;
 }else if(t<2.31){
  r=(t-1.78)/.53;
  path=[[721,145],[693,11],[475,142],[269,89]];
  behind=r>.08;
  w=mix(86,62,r);roll=-.74*Math.sin(pi*r);
 }else if(good){
  r=unit((t-2.31)/.36);
  path=[[269,89],[173,65],[126,30+17*office],[-50,18+21*office]];
  behind=true;w=mix(62,35,r);roll=r*.5;
 }else{
  r=unit((t-2.31)/.64);
  path=[[269,89],[155,60],[314,372],[500,400]];
  r=1-(1-r)**1.55;behind=r<.31;
  w=mix(62,226,r);roll=1.03*Math.sin(pi*r);
 }
 const [x,y]=arc(...path,r),[x1,y1]=arc(...path,r+.001);
 const angle=Math.atan2(y1-y,x1-x);
 return {x,y,w,angle,roll,behind,t};
}
function glow(g,x,y,w,h,core,rim){
 g.save();g.translate(x,y);g.scale(w,h);
 const grad=g.createRadialGradient(0,0,0,0,0,1);
 grad.addColorStop(0,core);grad.addColorStop(.52,rim);grad.addColorStop(1,'#ff440000');
 g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore();
}
function burn(g,t){
 // A ragged advancing char line, with a bright edge and a rising column of embers.
 const front=x=>370+280*unit(t/.91)+7*Math.sin(x*.17+t*4)+3*Math.sin(x*.62)+8*Math.sin(x*.057);
 const ash=step(t,0,.08)*(1-step(t,.76,.98));
 g.save();g.beginPath();g.moveTo(348,240);
 for(let y=240;y<552;y+=2)g.lineTo(front(y),y);
 g.lineTo(348,552);g.closePath();g.clip();g.clearRect(340,225,370,350);g.restore();
 g.save();g.globalCompositeOperation='source-atop';
 for(let y=328;y<474;y+=2){
  const x=front(y);
  g.fillStyle='#54230e';g.fillRect(x-1,y,8,2);
  g.fillStyle='#ee4908';g.fillRect(x-1,y,4,2);
  g.fillStyle='#fff7a4';g.fillRect(x,y,1.8,2);
 }
 g.restore();
 g.save();g.globalAlpha=ash;g.globalCompositeOperation='lighter';
 const x=Math.min(608,front(400));
 glow(g,x,399,98,97,'#ff7800ad','#ec4c002f');
 for(let i=0;i<27;i++){
  const a=i*11.37+t*22,dy=Math.sin(a*1.1)*21;
  const u=x+Math.sin(a)*24,y=405+dy+Math.min(16,(x-450)*.09);
  const h=32+54*(.5+.5*Math.sin(i*9.4+38*t));
  g.beginPath();g.moveTo(u-10,y);
  g.bezierCurveTo(u-17,y-h*.42,u+18,y-h*.7,u+10*Math.sin(a),y-h);
  g.quadraticCurveTo(u+14,y-h*.42,u+11,y);
  const flame=g.createLinearGradient(u,y,u,y-h);
  flame.addColorStop(0,'#ffb62900');flame.addColorStop(.14,'#ffbf3692');flame.addColorStop(.5,'#ff54002f');flame.addColorStop(1,'#ec270000');
  g.fillStyle=flame;g.fill();
 }
 g.restore();
 for(let i=0;i<92;i++){
  const k=unit((t-(i%13)*.045)*2.1);
  if(!k||k===1)continue;
  const xx=392+i%13*17+Math.sin(i*26+6*k)*k*55,yy=402+20*Math.sin(i*7)-k*(40+i%11*10);
  g.save();g.translate(xx,yy);g.rotate(i+9*k);g.globalAlpha=1-k;
  g.fillStyle=k>.53?'#332624':i%3?'#ffc455':'#ff7514';g.fillRect(-1,-2,2+i%3,4+i%4);g.restore();
 }
}

// This layer belongs to a single round. Never let a discarded flight award a letter.
function flyMemo(visual,sheet,good,office,done){
 const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const zoom=visual.classList.contains('magnified');
 const frame=visual.getBoundingClientRect(),box=sheet.getBoundingClientRect();
 const artHeight=Math.round(1000*frame.height/frame.width);
 const origin={x:1000*(box.x+box.width/2-frame.x)/frame.width,y:artHeight*(box.y+box.height/2-frame.y)/frame.height,
  w:1000*sheet.offsetWidth/frame.width,aspect:sheet.offsetHeight/(2*sheet.offsetWidth)};
 const tile=letterTexture(sheet);
 const factor=Math.min(1.7,Math.max(1,frame.width*devicePixelRatio/1000));
 canvas.width=Math.round(1000*factor);canvas.height=Math.round(artHeight*factor);
 canvas.className='mail-flight';canvas.setAttribute('aria-hidden','true');
 visual.append(canvas);visual.classList.add('sending');
 sheet.style.visibility='hidden';
 let id,last,elapsed=0;
 function stop(){
  cancelAnimationFrame(id);canvas.remove();sheet.style.visibility='';
  visual.classList.remove('sending');visual.classList.toggle('magnified',zoom);
 }
 const end=reduced ? (good ? .34 : .69) : (good ? 2.68 : 3.72);
 function render(now){
  if(last&&!document.hidden)elapsed+=Math.max(0,Math.min(.075,(now-last)/1000));
  last=now;
  if(elapsed>=end){stop();done();return}
  const t=elapsed;
  if(zoom&&t>.24&&!reduced)visual.classList.remove('magnified');
  g.setTransform(canvas.width/1000,0,0,canvas.height/artHeight,0,0);
  g.clearRect(0,0,1000,artHeight);
  const p=reduced?{x:500,y:400,w:225,angle:-.22,roll:0,t:1.2}:pose(t,origin,good,office);
  g.save();
  if(p.behind)g.clip(skyline);
  if(t>1.16&&t<2.94&&!reduced){
   for(let j=1;j<=16;j++){
    const prev=pose(Math.max(1.12,t-.008*j),origin,good,office);
    const x=prev.x-Math.cos(prev.angle)*prev.w*.44;
    const y=prev.y-Math.sin(prev.angle)*prev.w*.44;
    g.globalAlpha=(1-j/17)*.72;
    g.fillStyle='#ffe2a0';g.beginPath();g.arc(x,y+3*Math.sin(j*51),2.1-j*.1,0,pi*2);g.fill();
   }
   g.globalAlpha=1;
  }
  g.save();
  if(t<1.42&&!reduced){
   g.shadowColor='#22080078';g.shadowBlur=14*factor;g.shadowOffsetY=9*factor;
  }
  origami(g,p,tile);g.restore();
  if(!good && t>(reduced ? .16 : 2.91))burn(g,unit(reduced ? (t-.16)/.53 : (t-2.91)/.81));
  g.restore();
  id=requestAnimationFrame(render);
 }
 render(performance.now());
 return stop;
}

return {flyMemo};})();
mods["ministry.js"]=(()=>{
const {correspondence,offices}=mods["correspondence.js"];
const {flyMemo}=mods["post.js"];

const shiftLength=10;
const key='ss-floo-ministry-inbox-v1';
const levels=offices.map((_,i)=>i);
const letters=correspondence.flatMap((rows,level)=>
 rows.map(([body,service,alternative])=>({body,service,level,alternative})));
const ids=letters.map((_,i)=>i);
const pick=items=>items[Math.floor(Math.random()*items.length)];
function shuffle(items){
 const a=items.slice();
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];
 }
 return a;
}

// Nine shifts per cycle. Rotate the extra delivery, and keep two consecutive
// addresses different. Avoid the preceding shift's letters across the seam.
function cycle(recent){
 const piles=levels.map(level=>shuffle(ids.filter(i=>letters[i].level===level)));
 const stack=[];
 let previous=letters[recent.at(-1)]?.level;
 for(const extra of shuffle(levels)){
  const order=shuffle(levels);
  if(order[0]===previous)order.push(order.shift());
  const slots=levels.filter(i=>order[i]!==extra&&order[i+1]!==extra);
  order.splice(pick(slots)+1,0,extra);
  for(const level of order){
   const pile=piles[level];
   const i=stack.length<shiftLength?pile.findIndex(id=>!recent.includes(id)):0;
   stack.push(pile.splice(i,1)[0]);
  }
  previous=order.at(-1);
 }
 return stack;
}
let memory,lastWritten;
function inbox(){
 let state=memory;
 if(!state)try{state=JSON.parse(localStorage.getItem(key))}catch{state=lastWritten}
 const valid=(list,max)=>Array.isArray(list)&&list.length<=max&&new Set(list).size===list.length&&list.every(id=>Number.isInteger(id)&&id>=0&&id<letters.length);
 if(!valid(state?.pending,letters.length)||!valid(state?.recent,shiftLength))return {pending:[],recent:[]};
 return state;
}
function draw(){
 const state=inbox();
 if(!state.pending.length)state.pending=cycle(state.recent);
 const id=state.pending.shift();
 state.recent=[...state.recent,id].slice(-shiftLength);
 try{localStorage.setItem(key,JSON.stringify(state));lastWritten=state;memory=null}catch{memory=state}
 return id;
}
// A retry retains both the letter and the order of its five plaques.
// The album only renders a sample and never consumes someone's mail.
function nextMemo(preview=false){
 const id=preview?82:draw();
 const {level,alternative,...memo}=letters[id];
 const others=levels.filter(k=>k!==level&&k!==alternative);
 const choices=preview?[1,alternative,level,2,7]:shuffle([level,alternative,...shuffle(others).slice(0,3)]);
 return {...memo,id,level,choices,number:101+(id*47+29)%90};
}
function add(parent,cls,tag='div'){
 const node=document.createElement(tag);node.className=cls;
 parent.append(node);return node;
}
function files({field,progress,note,win,cleanup}){
 const visual=field.parentElement,preview=!field.isConnected;
 const host=add(field,'rd rd-files'),stack=add(host,'mail-stack');
 const sheets=[[-1.4,2.3],[1.3,-4.5],[-1.2,2.1],[1,3.8],[-.6,-1]].map(([x,rotation],i)=>{
  const page=add(stack,'mail-under');
  page.style.transform='translate('+x+'%,'+(6-i)+'%) rotate('+rotation+'deg)';
  return page;
 });
 const card=add(stack,'mail-letter');
 card.setAttribute('aria-live','polite');card.setAttribute('aria-atomic','true');
 const num=add(card,'mail-num'),message=add(card,'mail-body');
 const menu=add(host,'rd-offices');
 menu.setAttribute('role','group');menu.setAttribute('aria-label','Выбери адресата');
 let n=0,flying=false,cancel,memo;
 const rejected=new Set();
 const buttons=Array.from({length:5},(_,i)=>{
  const b=add(menu,'rd-office','button');b.type='button';b.onclick=()=>dispatch(i);return b;
 });
 cleanup(()=>{cancel?.()});
 function read(){
  progress('Доставлено '+n+' из '+shiftLength,n/shiftLength);
  if(n===shiftLength){
   stack.remove();menu.remove();
   add(host,'mail-done').textContent='Почта доставлена';
   win();return;
  }
  memo=nextMemo(preview);
  rejected.clear();
  num.textContent='Входящее № '+memo.number;
  message.textContent=memo.body;
  message.classList.toggle('mail-short',memo.body.length<73);
  buttons.forEach((b,i)=>{
   b.textContent=offices[memo.choices[i]];
   b.classList.remove('mail-rejected');
   b.removeAttribute('aria-disabled');
  });
  for(const [i,page] of sheets.entries())page.hidden=i>=shiftLength-n-1;
 }
 function dispatch(i){
  if(flying||n>=shiftLength||rejected.has(i))return;
  flying=true;
  const correct=memo.choices[i]===memo.level;
  menu.setAttribute('aria-busy','true');
  buttons.forEach(b=>b.setAttribute('aria-disabled','true'));
  buttons[i].classList.add('mail-chosen');
  note('Письмо в пути…');
  cancel=flyMemo(visual,card,correct,i,()=>{
   cancel=null;
   menu.removeAttribute('aria-busy');
   buttons[i].classList.remove('mail-chosen');
   if(correct){
    note('Письмо № '+memo.number+' доставлено.\n'+memo.service);
    n++;read();
   }else{
    rejected.add(i);
    buttons[i].classList.add('mail-rejected');
    buttons.forEach((b,j)=>{if(!rejected.has(j))b.removeAttribute('aria-disabled')});
    num.textContent='Копия № '+memo.number;
    note('Самолётик сгорел. Отправь копию в другую службу.');
   }
   flying=false;
  });
 }
 read();note('Далия и Джудит оставили тебе стопку писем.');
}

return {shiftLength,letters,nextMemo,files};})();
mods["headlines.js"]=(()=>{
// Each round has its own vocabulary. Gallery previews never consume a headline.
const headlines=[
 [
  ['Скачки в Аскоте','записался и конём, и жокеем','КЕНТАВР'],
  ['Новые паспорта','просят второе фото в зверином облике','АНИМАГИ'],
  ['Налёт на ювелирную лавку','набили карманы блестящими кольцами','НЮХЛЕРЫ'],
  ['Визит к стоматологу','просят точить клыки только после заката','ВАМПИРЫ'],
  ['Завтрак в Большом зале','отказались кипеть без заварки','ЧАЙНИКИ'],
  ['Курс волшебной валюты','упал в цене и укатился под прилавок','ГАЛЛЕОН'],
  ['Страх перед экзаменом','вылез из шкафа в облике экзаменатора','БОГГАРТ'],
  ['Автографы у Чёрного озера','подписал восемь открыток разом','КАЛЬМАР'],
  ['Утро перед балом','показало хозяйке три новых отражения','ЗЕРКАЛО'],
  ['Рекорд школьной почты','приняла сотню пернатых за ночь','СОВЯТНЯ'],
  ['Финал по квиддичу','выбил биту из рук загонщика','БЛАДЖЕР'],
  ['Забастовка в Гринготтсе','закрыли все хранилища до обеда','ГОБЛИНЫ'],
  ['Конкурс красоты на озере','запутали хвосты в лентах победительниц','РУСАЛКИ'],
  ['Пожар в питомнике','выдохнули пламя на праздничный торт','ДРАКОНЫ'],
  ['Финиш на ипподроме','победил, но лишь двое видели его крылья','ФЕСТРАЛ']
 ],
 [
  ['Новинка для двоечников','исправляют ошибки прямо на кончике пера','ЧЕРНИЛА'],
  ['Семейный скандал','ушёл на волю в подаренном носке','ДОМОВИК'],
  ['Запретная секция','укусил читателя на главе о проклятиях','ГРИМУАР'],
  ['Пожар в птичнике','восстали из пепла как раз к завтраку','ФЕНИКСЫ'],
  ['Разгром на поле','не уберёг ни одно из трёх колец','ВРАТАРЬ'],
  ['Вор на Косой аллее','сам захлопнулся на пальцах карманника','КОШЕЛЁК'],
  ['Возвращение с каникул','забили багажную полку и требуют купе','СУНДУКИ'],
  ['Защита от сглаза','раскуплены в лавке оберегов за час','АМУЛЕТЫ'],
  ['В лавке Олливандера','отказались выбирать хозяев по очереди','ПАЛОЧКИ'],
  ['Забег в Хогсмиде','прибежали к финишу без хозяина','БОТИНКИ'],
  ['Праздник на площади','забили горячим какао вместо воды','ФОНТАНЫ'],
  ['Бунт в кондитерской','сбежали из фантиков до взвешивания','КОНФЕТЫ'],
  ['Рейс «Ночного рыцаря»','подобрал пассажира на третьем этаже','АВТОБУС'],
  ['Путаница на часовой башне','разбежались по циферблату','СТРЕЛКИ'],
  ['После встречи с дементором','поднял настроение за две дольки','ШОКОЛАД']
 ],
 [
  ['Спор о наследстве','покинули рамы в знак протеста','ПОРТРЕТЫ'],
  ['Дело о вечной аренде','ходят сквозь стены, но платят за двери','ПРИЗРАКИ'],
  ['Срыв опознания','за минуту трижды сменил форму носа','МЕТАМОРФ'],
  ['Вход в кабинет директора','не приняла пароль и закрыла проход','ГОРГУЛЬЯ'],
  ['Тайна серебряного оленя','отогнал дементора от школьного поезда','ПАТРОНУС'],
  ['Кухня вместо лаборатории','сварил противоядие в суповой кастрюле','ЗЕЛЬЕВАР'],
  ['Радуга над рынком','расплатился золотом, исчезнувшим к утру','ЛЕПРЕКОН'],
  ['Свадьба у Запретного леса','подцепил фату невесты кончиком рога','ЕДИНОРОГ'],
  ['Опоздание на урок','увезла весь класс на другой этаж','ЛЕСТНИЦА'],
  ['Старый ботинок на площади','перенёс троих прохожих в Уэльс','ПОРТКЛЮЧ'],
  ['Дежурство в Мунго','сняли сглаз с пациента и его койки','ЦЕЛИТЕЛИ'],
  ['Выбор даты свадьбы','сверился со звёздами и отменил помолвку','АСТРОЛОГ'],
  ['Землетрясение в горах','репетируют чечётку перед концертом','ВЕЛИКАНЫ'],
  ['Смертельный взгляд','согласился позировать только со спины','ВАСИЛИСК'],
  ['Скандал на первой полосе','снял свою статью за минуту до печати','РЕДАКТОР']
 ],
 [
  ['Шпаргалки не нужны','сами открылись на нужной странице','УЧЕБНИКИ'],
  ['Поиски философского камня','превратили свинцовые гири в золото','АЛХИМИКИ'],
  ['Очередь за зельями','перепутали ценники на всех флаконах','АПТЕКАРИ'],
  ['Кубок факультетов','потерял змею с зелёного герба','СЛИЗЕРИН'],
  ['Первое сентября','встречает учеников в Большом зале','ХОГВАРТС'],
  ['Заплутавшие чемпионы','сменил выход за минуту до финиша','ЛАБИРИНТ'],
  ['Новость с места событий','взял интервью у собственной тени','РЕПОРТЁР'],
  ['Два одинаковых лица','сдали друг за друга экзамены','БЛИЗНЕЦЫ'],
  ['Дуэль в коридоре','отскочило от щита и попало в портрет','ЗАКЛЯТИЕ'],
  ['Школа закрыта до осени','начались на неделю раньше срока','КАНИКУЛЫ'],
  ['Вести из школы','назначил себя старостой учительской','ДИРЕКТОР'],
  ['Проделки со временем','вернули опоздавших на начало урока','МАХОВИКИ'],
  ['Спасение оранжереи','заманили беглые кактусы в горшки','БОТАНИКИ'],
  ['Репетиция оркестра','взмахом палочек заставили ноты плясать','ДИРИЖЁРЫ'],
  ['Аншлаг у целителей','открыла новое крыло для жертв сглаза','БОЛЬНИЦА']
 ],
 [
  ['Наушники в теплице','пересадили сотню мандрагор без обмороков','ТРАВОЛОГИ'],
  ['Ночь полной луны','попросил выходной и намордник','ОБОРОТЕНЬ'],
  ['Провал комедии','высосали всю радость из зрительного зала','ДЕМЕНТОРЫ'],
  ['Невежливый гость','клюнул посла, забывшего поклониться','ГИППОГРИФ'],
  ['Тренировка у школы','выбили бладжерами все окна в теплице','ЗАГОНЩИКИ'],
  ['Роковое наследство','перешло на сыновей вместе с домом','ПРОКЛЯТИЕ'],
  ['Ко Дню влюблённых','запретили продавать без согласия жертвы','ПРИВОРОТЫ'],
  ['Прогноз по чайной гуще','назвала счёт матча за неделю до игры','ПРОВИДИЦА'],
  ['Шоу с исчезновением','забыли вернуть зрителей в зал','ФОКУСНИКИ'],
  ['Договор с характером','свернулся в свиток прямо под пером','ПЕРГАМЕНТ'],
  ['Допрос в Министерстве','заставила лжеца сказать правду','СЫВОРОТКА'],
  ['Побег из музея магии','сами сняли чары с витрин и исчезли','АРТЕФАКТЫ'],
  ['Репортаж из редакции','допросил перо о выдуманных цитатах','ЖУРНАЛИСТ'],
  ['Полоса поражений','на удачу подвели сборную в финале','ТАЛИСМАНЫ'],
  ['Ошибка в расписании','потерял два понедельника подряд','КАЛЕНДАРЬ']
 ],
 [
  ['Странный вклад','открыл хранилище для одного кната','ГРИНГОТТС'],
  ['Осмотр багажа на границе','нашли в чемодане целое поместье','ТАМОЖНИКИ'],
  ['Парящие парты','сорвала урок из-за низкого потолка','ЛЕВИТАЦИЯ'],
  ['Новый телескоп в башне','открыли три луны у соседней планеты','АСТРОНОМЫ'],
  ['Поездка с ночлегом','выдал пассажиру сдачу и пижаму','КОНДУКТОР'],
  ['Снег в июле','потребовали вернуть носы из морковки','СНЕГОВИКИ'],
  ['Сбой на Биг-Бене','перевели стрелки на вчерашний день','ЧАСОВЩИКИ'],
  ['Кража в толпе','вытащил кошелёк у самого себя','КАРМАННИК'],
  ['Салют в Большом зале','расцвёл под потолком на сутки раньше','ФЕЙЕРВЕРК'],
  ['Доставка по воздуху','зацепился гондолой за шпиль башни','ДИРИЖАБЛЬ'],
  ['Дело о побеге','сами защёлкнулись на запястьях аврора','НАРУЧНИКИ'],
  ['Гость детской палаты','усыпил весь этаж рассказом о драконе','СКАЗОЧНИК'],
  ['На экзамене по чарам','сама выползла из рукава ученика','ШПАРГАЛКА'],
  ['В типографии «Пророка»','выпустили весь тираж вверх ногами','ПЕЧАТНИКИ'],
  ['Карта ночного неба','обнаружил пропажу Большой Медведицы','ЗВЕЗДОЧЁТ']
 ],
 [
  ['Шум на трибунах','заглушили свисток судьи кричалками','БОЛЕЛЬЩИКИ'],
  ['Конкурс хоров в теплице','лишили жюри чувств на первой ноте','МАНДРАГОРЫ'],
  ['Свадебный альбом','опустела при крике «К столу!»','ФОТОГРАФИЯ'],
  ['Магазин без выручки','не подошёл ни одной волшебной палочке','ПОКУПАТЕЛЬ'],
  ['После матча по квиддичу','не выпустила игроков в чужой форме','РАЗДЕВАЛКА'],
  ['Вести из Хогвартса','ищет льва, сбежавшего с герба','ГРИФФИНДОР'],
  ['Приворот в столовой','принесла повару семь невест за обед','АМОРТЕНЦИЯ'],
  ['ЧП в заповеднике','винит в пожаре чих венгерской хвостороги','ДРАКОНОЛОГ'],
  ['Переговоры с русалками','попросил для работы ванну с водой','ПЕРЕВОДЧИК'],
  ['Этикет для умерших','впервые вошло в класс через дверь','ПРИВИДЕНИЕ'],
  ['Контрольная для учителей','не сдали С.О.В. по своим же предметам','ПРОФЕССОРА'],
  ['Опыт в Мунго','усыпило зельевара ещё до розлива','СНОТВОРНОЕ'],
  ['Забег в деревне','финишировал на секунду раньше бегунов','СЕКУНДОМЕР'],
  ['Забастовка у совятни','просят за письма монеты вместо мышей','ПОЧТАЛЬОНЫ'],
  ['Пропал попугай','слетело со столба и выкрикнуло кличку','ОБЪЯВЛЕНИЕ']
 ]
];

const inMemory=new Map();
function drawHeadline(round,preview=false){
 const pool=headlines[round];
 if(preview)return pool[0];
 const key='ss-floo-press-v2-'+round;
 let seen=inMemory.get(key);
 if(!seen){
  try{seen=JSON.parse(localStorage.getItem(key))}catch{}
 }
 if(!Array.isArray(seen))seen=[];
 let choices=pool.filter(row=>!seen.includes(row[2]));
 if(!choices.length){
  choices=pool.filter(row=>row[2]!==seen[seen.length-1]);
  seen=[];
 }
 const story=choices[Math.floor(Math.random()*choices.length)];
 seen.push(story[2]);
 try{localStorage.setItem(key,JSON.stringify(seen))}
 catch{inMemory.set(key,seen)}
 return story;
}

return {headlines,drawHeadline};})();
mods["riddles.js"]=(()=>{
const {files}=mods["ministry.js"];
const {drawHeadline,headlines}=mods["headlines.js"];
const {drinks,glassArt,paintBar}=mods["cauldron.js"];
const riddleLabels={
 barman:['За стойкой','Запомни порядок напитков слева направо. Прими заказ и выбери их на стойке в той же последовательности.'],
 files:['Срочная почта','Доставь 10 писем. Для каждого выбери одну из пяти табличек. Если самолётик вернулся и сгорел, отправь копию по другому адресу.'],
 press:['Срочно в печать','Собери пропущенное слово в каждом из 7 заголовков. На всю игру есть 3 подсказки. Каждая открывает и закрепляет случайную букву.'],
 letter:['Секретное письмо','Собери послание из девяти обрывков. Нажми на два фрагмента, чтобы поменять их местами.'],
 tiles:['Рунный пасьянс','Снимай пары одинаковых рун. Плитка свободна, если слева или справа от неё нет соседней плитки.']
};
const pick=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(source){
 const a=Array.from(source);
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
function scrambled(arr){
 let out;
 do{out=shuffle(arr)}while(out.every((n,i)=>n===arr[i]));
 return out;
}
const range=n=>Array.from({length:n},(_,i)=>i);
function el(parent,tag,cls,html=''){
 const item=document.createElement(tag);
 item.className=cls;item.innerHTML=html;
 parent.append(item);return item;
}
function btn(parent,label,fn,cls=''){
 const item=el(parent,'button',cls,label);
 item.type='button';item.onclick=fn;return item;
}
function board(field,cls){
 const host=el(field,'div','rd rd-'+cls);
 return host;
}
function svg(path,color='currentColor'){
 return '<svg viewBox="0 0 40 40" fill="none" stroke="'+color+'" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
}
function barman({field,actions,progress,note,win}){
 const guide=actions.parentNode;
 guide.querySelector('.guide-label').textContent='Косой переулок';
 paintBar(field);
 let stage=0,order,served=[],preview=true;
 const row=el(actions,'div','lc-order');
 row.setAttribute('role','list');
 row.setAttribute('aria-live','polite');
 const options=drinks.map(({name,box:[x,y,w,h]},i)=>{
  const b=btn(field,glassArt(i),()=>{
   if(preview||stage===3)return;
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
    b.firstChild.animate([
     {filter:'brightness(1.35) drop-shadow(0 0 7px #ffe699)',transform:'scale(1.03)'},
     {filter:'brightness(1)',transform:'scale(1)'}
    ],{duration:320,easing:'ease-out'});
   }
   served.push(i);
   if(served.length===order.length){
    if(!served.every((id,j)=>id===order[j])){
     sample('Напитки перепутаны. Запомни этот заказ ещё раз.');
     start.focus({preventScroll:true});return;
    }
    if(++stage===3){draw();win();return}
    next(stage===1?'Первый заказ подан. Ноа разворачивает вторую записку.':'Ещё один заказ! Один и тот же напиток попросили дважды.');
    start.focus({preventScroll:true});return;
   }
   draw();
  },'lc-drink');
  b.setAttribute('aria-label',name);
  b.style.cssText='left:'+x/1402*100+'%;top:'+y/1122*100+'%;width:'+w/1402*100+'%;height:'+h/1122*100+'%';
  return b;
 });
 const start=btn(actions,'Принять заказ',()=>{
  preview=false;
  note('Повтори заказ по памяти. Чтобы подать напиток дважды, нажми на него ещё раз.');
  draw();
  options[0].focus({preventScroll:true});
 },'primary');
 const undo=btn(actions,'Убрать последний',()=>{
  served.pop();draw();
  if(!served.length)options[0].focus({preventScroll:true});
 },'lc-undo');
 function draw(){
  row.replaceChildren();
  const current=preview?order:served;
  row.setAttribute('aria-label',preview?'Заказ':'Поданные напитки');
  guide.classList.toggle('lc-serving',!preview);
  guide.querySelector('.game-rule').textContent=preview?riddleLabels.barman[1]:'Нажимай на чашки и бокалы прямо на картинке.';
  order.forEach((_,i)=>{
   const id=current[i],name=drinks[id]?.name;
   const slot=el(row,'span','lc-slot',name?
    glassArt(id)+'<span>'+name+'</span>':'<i>'+(i+1)+'</i>');
   if(!preview&&i===served.length)slot.classList.add('lc-next');
   slot.setAttribute('role','listitem');
   slot.setAttribute('aria-label',name||'Место '+(i+1));
  });
  options.forEach(b=>b.disabled=preview||stage===3);
  start.hidden=!preview;undo.hidden=preview;undo.disabled=!served.length||stage===3;
  progress('Заказ '+Math.min(stage+1,3)+' из 3',stage/3);
 }
 function sample(t){preview=true;served=[];draw();note(t)}
 function next(t){
  order=shuffle([0,1,2,3]).slice(0,3+stage);
  if(stage===2)order.splice(2,0,pick([order[0],order[3]]));
  sample(t);
 }
 next('Карадок и Ноа сверяют заказы. Виктор пододвигает Джону эль. «Я вообще-то просил чай!»');
}
function press({field,actions,progress,note,win}){
 const host=board(field,'press');
 const preview=!field.isConnected;
 let n=0,hints=3,answer,keys,used,cells;
 const fixed=new Set();
 const paper=el(host,'div','rd-paper');
 el(paper,'div','rd-masthead','Ежедневный пророк');
 const lead=el(paper,'div','rd-lead');
 const slot=el(paper,'div','rd-slot');
 slot.setAttribute('role','group');
 const tail=el(paper,'div','rd-end');
 const pool=el(host,'div','rd-pool');
 const erase=btn(actions,'Убрать букву',()=>{
  for(let i=used.length-1;i>=0;i--){
   if(used[i]!==null&&!fixed.has(i)){used[i]=null;break}
  }
  draw();
 });
 const unresolved=()=>range(answer.length).filter(i=>used[i]===null||keys[used[i]]!==answer[i]);
 const hint=btn(actions,'Открыть букву · 3',()=>{
  const choices=unresolved();
  if(!hints||!choices.length)return;
  const pos=pick(choices);
  // Each key is a physical tile. If all copies are taken, swap with a misplaced copy.
  const key=keys.findIndex((c,k)=>c===answer[pos]&&!used.includes(k));
  if(key>=0)used[pos]=key;
  else{
   const from=used.findIndex((k,i)=>k!==null&&keys[k]===answer[pos]&&keys[k]!==answer[i]);
   [used[from],used[pos]]=[used[pos],used[from]];
  }
  fixed.add(pos);hints--;draw();
  note('Буква «'+answer[pos]+'» закреплена. Осталось подсказок — '+hints+'.');
 },'rd-hint');
 hint.title='Подсказки на все семь заголовков';
 const check=btn(actions,'В печать',()=>{
  if(used.includes(null)||n===headlines.length)return;
  if(unresolved().length){
   used=used.map((k,i)=>fixed.has(i)?k:null);
   draw();note(fixed.size?'Опечатка! Закреплённые буквы остались на месте.':'Опечатка! Попробуй собрать слово ещё раз.');
   return;
  }
  ++n;next();
 },'primary');
 function draw(){
  cells.forEach((cell,i)=>{
   cell.textContent=used[i]===null?'·':keys[used[i]];
   cell.classList.toggle('rd-fixed',fixed.has(i));
  });
  slot.setAttribute('aria-label',cells.map(c=>c.textContent==='·'?'пропуск':c.textContent).join(' '));
  [...pool.children].forEach((k,i)=>k.disabled=used.includes(i));
  erase.disabled=!used.some((k,i)=>k!==null&&!fixed.has(i));
  hint.textContent='Открыть букву · '+hints;
  hint.disabled=hints===0||!unresolved().length;
  check.disabled=used.includes(null);
 }
 function next(){
  progress('Заголовки · '+n+' из '+headlines.length,n/headlines.length);
  if(n===headlines.length){check.disabled=erase.disabled=hint.disabled=true;win();return}
  [lead.textContent,tail.textContent,answer]=drawHeadline(n,preview);
  keys=shuffle(answer);
  if(keys.join('')===answer)keys.push(keys.shift());
  used=Array(answer.length).fill(null);fixed.clear();
  slot.replaceChildren();pool.replaceChildren();
  cells=range(answer.length).map(()=>el(slot,'span','rd-cell'));
  pool.style.setProperty('--letters',answer.length);
  keys.forEach((c,i)=>btn(pool,c,()=>{
   const pos=used.indexOf(null);
   if(pos<0||used.includes(i))return;
   used[pos]=i;draw();
  },'rd-type'));
  draw();note(n?'В печать! На очереди следующий заголовок.':'У Эммы рассыпались литеры. Нажимай на буквы по порядку.');
 }
 next();
}
function exchange(row,size,cls,show,update,note){
 const label=["Теперь выбери вторую часть.","Выбери ещё два фрагмента."];
 const a=scrambled(range(size));let sel=null,buttons=[];
 function paint(){
  buttons.forEach((b,i)=>{
   b.innerHTML=show(a[i],i);
   b.setAttribute('aria-pressed',sel===i?'true':'false');
  });
  if(a.every((v,i)=>v===i))buttons.forEach(b=>b.disabled=true);
  update(a);
 }
 buttons=a.map((_,i)=>btn(row,'',()=>{
  if(sel===null){sel=i;note(label[0])}
  else{
   [a[sel],a[i]]=[a[i],a[sel]];sel=null;
   note(label[1]);
  }
  paint();
 },cls));
 paint();
}
function letter({field,note,progress,win}){
 const host=board(field,'letter');
 const grid=el(host,'div','rd-scraps');
 const body='<rect width="300" height="300" fill="#f1dbb0"/><rect x="7" y="8" width="286" height="284" stroke="#79502b" fill="none"/><rect x="11" y="12" width="278" height="276" stroke-width=".5" stroke="#79502b" fill="none"/><path d="M25 35L31 26L37 35L31 44ZM263 35L269 26L275 35L269 44Z" fill="#8d3122"/><path fill="none" stroke="#875722" stroke-opacity=".19" stroke-width="1.8" d="M94 82H206V151Q193 191 150 215Q107 191 94 151ZM105 93H195V148Q181 182 150 201Q119 182 105 148ZM120 171V111L150 145L180 111V171M114 167H186M150 91V192"/>'+
 '<g font-family="Georgia,serif" text-anchor="middle" fill="#482812">'+
 '<text x="150" y="44" font-size="26" letter-spacing="3" fill="#8a2924">СЕКРЕТНО</text><path d="M26 55H274" stroke="#a07144"/>'+
 ['Господин премьер,','сегодня в полночь','не покидайте кабинет.','Наш посланник прибудет','через камин.'].map((s,i)=>'<text x="150" y="'+(85+i*32)+'" font-size="20">'+s+'</text>').join('')+
 '<text x="131" y="256" font-size="18" font-style="italic">Министр магии</text></g><path d="M58 266Q129 258 196 264Q154 265 172 270" stroke="#432b18" fill="none"/>'+
 '<path d="M217 226Q219 215 231 216Q247 204 259 215Q278 215 277 232Q289 254 276 263Q272 282 252 278Q225 287 220 270Q203 262 212 242Q205 230 217 226Z" fill="#761b15" stroke="#62180e" stroke-width="1.6"/><circle cx="245" cy="245" r="30" fill="#932518" stroke="#b04026" stroke-width="2.7"/><circle cx="245" cy="245" r="24" stroke="#df935d" fill="none"/><path d="M231 257v-23l14 18 14-18v23" stroke="#f4ce91" fill="none" stroke-width="3"/>';
 exchange(grid,9,'rd-piece',(i,k)=>'<svg role="img" aria-label="Фрагмент на месте '+(k+1)+'" viewBox="'+(i%3*100)+' '+(Math.floor(i/3)*100)+' 100 100">'+body+'</svg>',a=>{
  const good=a.filter((x,i)=>x===i).length;
  progress('На месте '+good+' из 9',good/9);
  if(good===9)win();
 },note);
 note('Эллен нашла в камине обрывки письма Миллисент.');
}
const stones=[
 'M11 36V5l17 8M11 17l16 8',
 'M9 35V5l21 11v19',
 'M12 36V4m0 5 17 11-17 11',
 'M10 36V5l19 9-19 9m7-3 13 15',
 'M7 7l26 26M7 33 33 7M20 16v8',
 'M11 36V5l18 10-18 9',
 'M9 5v30m22-30v30M9 13l22 14',
 'M28 5 16 15l7 7M12 35l12-10-7-7',
 'M12 5h9v30h9',
 'M8 35V5l24 21M32 35V5L8 26',
 'M7 35l25-20L20 4 8 15l25 20',
 'M8 5v30L32 5v30Z'
];
function tiles({field,progress,note,win}){
 const host=board(field,'tiles');
 const grid=el(host,'div','rd-runes');
 const a=shuffle(stones.concat(stones));let sel=null;
 const free=i=>a[i]&&(i%6===0||i%6===5||!a[i-1]||!a[i+1]);
 const moves=()=>a.some((v,i)=>free(i)&&a.some((w,j)=>j!==i&&free(j)&&v===w));
 function reflow(){
  // Install one pair at the perimeter so that deadlocks never end a game.
  const available=a.map((v,i)=>v?i:-1).filter(i=>i>=0);
  const [first,second]=available.filter(free);
  const values=shuffle(available.map(i=>a[i]));
  const chosen=values.pop();values.splice(values.indexOf(chosen),1);
  available.forEach(i=>a[i]=i===first||i===second?chosen:values.pop());
 }
 function draw(){
  const left=a.filter(Boolean).length/2;
  progress('Снято пар · '+(12-left)+' из 12',1-left/12);
  if(left&&!moves()){reflow();note('Ходов не осталось. Рунные камни перемешались.')}
  buttons.forEach((b,i)=>{
   b.style.visibility=a[i]?'visible':'hidden';
   b.innerHTML=a[i]?svg(a[i]):'';
   b.style.color=['#702b2d','#264039','#3d305d'][stones.indexOf(a[i])%3];
   b.setAttribute('aria-pressed',String(sel===i));
   b.setAttribute('aria-label','Руна '+(stones.indexOf(a[i])+1)+', ряд '+(Math.floor(i/6)+1)+', место '+(i%6+1));
   b.disabled=!free(i);
  });
  if(!left)win();
 }
 const buttons=a.map((_,i)=>btn(grid,'',()=>{
  if(sel===null){sel=i;note('Выбери такую же свободную руну.')}
  else if(i===sel){sel=null;note('Выбор снят.')}
  else if(a[i]!==a[sel]){sel=i;note('Руны разные. Выбрана вторая.')}
  else{a[i]=a[sel]=null;sel=null;note('Пара снята.')}
  draw();
 },'rd-stone'));
 if(!moves())reflow();
 note('Лили и Джеймс разглядывают руны на калитке.');draw();
}
const riddles={barman,files,press,letter,tiles};

return {riddleLabels,riddles};})();
mods["arcade.js"]=(()=>{
const {mountOwls,deliveredOwls,owlLabel}=mods["owls.js"];
const {mountZoom, finishScene}=mods["scenes.js"];
const {mountSeal,showPassage,sealLabel}=mods["seal.js"];
const {showSnitch}=mods["snitch.js"];
const {vials,vialsLabel,showPerfume}=mods["vials.js"];
const {showSweets}=mods["sweets.js"];
const {showShack}=mods["shack.js"];
const {showHut}=mods["hut.js"];
const {showLaundry}=mods["laundry.js"];
const {cauldronStill}=mods["cauldron.js"];
const {pubStill}=mods["brooms.js"];
const {mountRace,showRace,raceLabel}=mods["mulciber.js"];
const {mountElm,showElm,elmLabel}=mods["elm.js"];
const {mountCabinet,showCabinet,cabinetLabel}=mods["relics.js"];
const {mountWyvern,showWyvern,wyvernLabel}=mods["wyvern.js"];
const {mountTailor,showTailor,tailorLabel}=mods["tailor.js"];
const {mountBooks,showBooks,booksLabel}=mods["books.js"];
const {mountDiary,showDiary,diaryLabel}=mods["diary.js"];
const {grids,gridLabels,showElixir,showVault}=mods["grids.js"];
const {action,actionLabels,showBubbleMachine,showRadio}=mods["action.js"];
const {mountManor,solvedGallery,manorLabel}=mods["manor.js"];
const {riddles,riddleLabels}=mods["riddles.js"];

const mounts={owls:mountOwls,vials,...grids,...action,...riddles,robes:mountTailor,books:mountBooks,maze:mountDiary,escape:mountSeal,family:mountManor,cups:mountWyvern,relics:mountCabinet,elm:mountElm,mulciber:mountRace};
const labels={owls:owlLabel,vials:vialsLabel,...gridLabels,...actionLabels,...riddleLabels,robes:tailorLabel,books:booksLabel,maze:diaryLabel,escape:sealLabel,family:manorLabel,cups:wyvernLabel,relics:cabinetLabel,elm:elmLabel,mulciber:raceLabel};
const isArcade=id=>Object.hasOwn(mounts,id);
function trim(){
 return '<div class="wood-trim" aria-hidden="true">'+
   '<svg><use href="#corner"/></svg>'.repeat(4)+'</div>';
}
function mountArcade(id,visual,host,win,restart){
 if(id==='family'||id==='cups'||id==='relics'||id==='elm'||id==='mulciber')return mounts[id](visual,host,win,restart);
 const [title,rule]=labels[id];
 const disposers=[];
 let disposed=false,finished=false,delay;
 visual.innerHTML=(id==='tray'||id==='barman'||id==='laundry'||id==='burrow'||id==='changes'||id==='sweets'?'':trim())+'<div class="play-field" role="group" aria-label="'+title+'"></div>';
 const field=visual.querySelector('.play-field');
 host.innerHTML='<div class="game-guide">'+
  '<div class="guide-label">Правила игры</div><h3>'+title+'</h3>'+
  '<p class="game-rule">'+rule+'</p>'+
  '<div class="game-tracker"><span></span><div class="game-line"><i></i></div></div>'+
  '<div class="game-message" role="status"></div><div class="actions"></div>'+
  '<button type="button" class="reset-game"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/></svg>Начать заново</button></div>';
 const actions=host.querySelector('.actions');
 const feedback=host.querySelector('.game-message'),track=host.querySelector('.game-tracker');
 const note=text=>{if(!disposed&&!finished)feedback.textContent=text||''};
 const progress=(text,part)=>{
  if(disposed||finished)return;
  track.querySelector('span').textContent=text||'';
  track.querySelector('i').style.width=Math.max(0,Math.min(1,Number(part)||0))*100+'%';
 };
 const cleanup=fn=>disposers.push(fn);
 host.querySelector('.reset-game').onclick=restart;
 function complete(result){
  if(finished||disposed)return;
  progress('Игра пройдена!',1);
  note('');
  finished=true;field.inert=true;actions.inert=true;
  delay=setTimeout(()=>{if(!disposed)win(result)},450);
 }
 mounts[id]({field,actions,progress,note,win:complete,cleanup});
 mountZoom(visual,id);
 return ()=>{
  disposed=true;clearTimeout(delay);
  for(const stop of disposers.splice(0))stop();
 };
}
function victoryPanel(visual,id,name,region,saved){
 const {relicCabinet:cabinet,raceOrder:race,laundryLoad:load,sketches,sweetOrders}=saved;
 if(id==='owls')return deliveredOwls(visual,saved.owlPost);
 if(id==='sweets')return showSweets(visual,sweetOrders);
 if(id==='changes')return showShack(visual,sketches);
 if(id==='burrow')return showHut(visual);
 if(id==='laundry')return showLaundry(visual,load);
 if(id==='tray'){visual.innerHTML=pubStill;return}
 if(id==='barman'){visual.innerHTML=cauldronStill;return}
 if(id==='mulciber')return showRace(visual,race);
 if(id==='elm')return showElm(visual);
 if(id==='relics')return showCabinet(visual,cabinet);
 if(id==='family')return solvedGallery(visual);
 if(id==='cups')return showWyvern(visual);
 if(id==='bubbles'){visual.replaceChildren();return showBubbleMachine(visual)}
 if(id==='escape')return showPassage(visual);
 if(id==='vault')return showVault(visual);
 if(id==='snitch')return showSnitch(visual);
 if(id==='vials')return showPerfume(visual);
 if(id==='robes')return showTailor(visual,saved.outfit);
 if(id==='books')return showBooks(visual,saved.bookSpread);
 if(id==='maze')return showDiary(visual,saved.diaryNames);
 if(id==='radio')return showRadio(visual,saved.radioTuning);
 if(id==='pipes'){visual.querySelector('.prop-lens')?.remove();visual.classList.remove('magnified');return showElixir(visual)}
 if(finishScene(visual,id))return;
 visual.innerHTML=trim()+'<div class="victory"><span class="guide-label">'+region+'</span>'+
 '<svg class="icon victory-mark" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="49"/><circle cx="60" cy="60" r="43" stroke-dasharray="1 5"/><path d="M37 59 54 77 85 43" stroke-width="5"/><path d="M60 0 63 8 71 11 63 14 60 22 57 14 49 11 57 8Z M60 98 63 106 71 109 63 112 60 120 57 112 49 109 57 106Z" fill="#ffdc91"/></svg>'+
 '<h3>'+labels[id][0]+'</h3><p>'+name+'</p></div>';
}

return {labels,isArcade,trim,mountArcade,victoryPanel};})();
mods["potions.js"]=(()=>{
// Layers in each tube are listed from the bottom up.
const initial = ['0123','3201','2310','1032','',''];
const palette = [
  ['рубиновый','#740333','#e2194a','#ff7171'],
  ['лазурный','#113cac','#077de8','#72f5ff'],
  ['янтарный','#b44608','#ffae0c','#fff083'],
  ['изумрудный','#006036','#09b95d','#7dfb9b']
];

const complete = tube => tube.length===4 && tube===tube[0].repeat(4);
const ready = tubes => tubes.every(t=>!t||complete(t));
const end = s=>s.slice(-1);

function moveSize(from,to){
  if(!from || to.length===4 || (to && end(from)!==end(to))) return 0;
  let n=1;
  while(n<4-to.length && n<from.length && from[from.length-1-n]===end(from)) ++n;
  return n;
}
// The glass, its stand and the people are all in the illustration.
// The centres and widths below describe only the transparent insides of the tubes.
const width=1402,height=1122,base=891,unit=95;
const sockets=[[235,123],[425,121],[613,123],[800,123],[987,122],[1173,122]];
const percent=(n,d)=>n/d*100+'%';
const colors=c=>'--tone:'+palette[c][2]+';--light:'+palette[c][3]+';--shade:'+palette[c][1]+';--tx:'+(c%2?98:2)+'%;--ty:'+(c>1?98:2)+'%';
function stand(area,onPress){
  const tag=onPress?'button':'div';
  area.innerHTML='<div class="po-stand" role="group" aria-label="Шесть пробирок на столе в кабинете Слагхорна">'+
    sockets.map(([x,w],i)=>{
      const left=percent(x-92,width);
      const mask='width:'+percent(w,184)+';--glass-size:'+percent(width,w)+' '+percent(height,401)+';--glass-pos:'+percent(x-w/2,width-w)+' '+percent(base-401,height-401);
      return '<'+tag+' class="po-vial" '+(onPress?'type="button"':'role="img"')+' style="left:'+left+'">'+
       '<span class="po-bowl" style="'+mask+'"><span class="po-fill"></span></span>'+
       '<span class="po-mark" aria-hidden="true"></span></'+tag+'>';
    }).join('')+
    '<svg class="po-stream" viewBox="0 0 1402 1122" preserveAspectRatio="none" aria-hidden="true" hidden>'+
     '<path pathLength="1" stroke="var(--tone)" stroke-width="13"/><path pathLength="1" stroke="var(--light)" stroke-width="5"/>'+
     '<path pathLength="1" stroke="#fff8df" stroke-width="2.4"/>'+
    '</svg></div>';
  const vials=Array.from(area.querySelectorAll('.po-vial'));
  if(onPress)vials.forEach((el,i)=>el.onclick=()=>onPress(i));
  // A contiguous run of the same colour is one pool with a single curved surface.
  function paint(i,tube){
    const button=vials[i], fill=button.querySelector('.po-fill');
    const desc=tube?[...tube].reverse().map(c=>palette[c][0]).join(', '):'пусто';
    button.setAttribute('aria-label','Пробирка '+(i+1)+', '+(tube?'сверху вниз ':'')+desc);
    button.classList.toggle('po-done',complete(tube));
    if(fill.dataset.tube===tube)return;
    fill.dataset.tube=tube;
    const groups=[];
    for(const c of tube){
      if(groups.at(-1)?.color===c)groups.at(-1).size++;
      else groups.push({color:c,size:1});
    }
    let level=0;
    fill.innerHTML=groups.map(({color,size},j)=>{
      const bottom=percent(level*unit,401);
      level+=size;
      return '<span class="po-layer" style="'+colors(color)+';z-index:'+(5-j)+';bottom:'+bottom+';height:'+percent(size*unit,401)+
        ';--angle:'+((i+j)%2?-1:1)+';--delay:-'+((i+2*j)%5)*.52+'s">'+
        '<i class="po-swirls"></i><i class="po-bubbles"></i><i class="po-surface"></i></span>';
    }).join('');
    fill.style.setProperty('--amount',percent(tube.length*unit+9,401));
  }
  function show(tubes,selected=-1){
    vials.forEach((el,i)=>{
      paint(i,tubes[i]);
      if(!onPress)return;
      el.setAttribute('aria-pressed',String(i===selected));
      el.classList.toggle('po-target',selected>=0&&selected!==i&&!!moveSize(tubes[selected],tubes[i]));
    });
  }
  return {show,paint,vials,stream:area.querySelector('.po-stream')};
}
function showPotions(visual,saved){
  const valid=Array.isArray(saved)&&saved.length===6&&saved.every(t=>typeof t==='string'&&/^[0-3]*$/.test(t))&&ready(saved)&&saved.join('').split('').sort().join('')==='0000111122223333';
  stand(visual).show(valid?saved:['0000','1111','2222','3333','','']);
}

function mountPotions(visual,host,win){
  const game=stand(visual,select);
  const instruction='Нажми на пробирку с зельем, затем выбери, куда его перелить.';
  host.innerHTML='<section class="po-guide">'+
    '<div class="guide-label">Задание Слагхорна</div>'+
    '<h3>Урок зельеварения</h3>'+
    '<p class="po-brief">Собери четыре полные пробирки. В каждой должно остаться зелье только одного цвета.</p>'+
    '<div class="po-score"><div class="po-drops">'+palette.map(([name],i)=>'<span style="'+colors(i)+'" role="img" aria-label="'+name+'"></span>').join('')+'</div>'+
    '<span class="po-count"></span></div>'+
    '<p class="po-rule">Верхний слой можно перелить в пустую пробирку или на зелье того же цвета.</p>'+
    '<p class="po-message" role="status" aria-live="polite"></p>'+
    '<div class="po-controls">'+
     '<button type="button" data-undo><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="m8 4-6 6 6 6 M3 10h10q8 0 8 10"/></svg>Отменить ход</button>'+
     '<button type="button" data-reset><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M4 10a8 8 0 1 1 1.1 7M4 3v7h7"/></svg>Заново</button>'+
    '</div></section>';
  const status=host.querySelector('.po-message'),count=host.querySelector('.po-count');
  const drops=host.querySelectorAll('.po-drops span');
  const undo=host.querySelector('[data-undo]'),reset=host.querySelector('[data-reset]');
  let board=initial.slice(),selected=-1,frame=0,busy=false,finished=false;
  const history=[];
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  function sync(message){
    undo.disabled=busy||!history.length;
    reset.disabled=busy;
    game.show(board,selected);
    count.textContent='Готово '+board.filter(complete).length+' из 4';
    drops.forEach((drop,i)=>{
      const filled=board.includes(String(i).repeat(4));
      drop.classList.toggle('collected',filled);
      drop.setAttribute('aria-label',palette[i][0]+(filled?', собрано':', в работе'));
    });
    status.textContent=message||(selected===-1?instruction:'Выбери вторую пробирку или нажми ещё раз, чтобы снять выбор.');
  }
  function select(i){
    if(busy||finished)return;
    if(selected===i){selected=-1;sync();return}
    if(selected===-1){
      if(!board[i]){status.textContent='Сначала выбери пробирку с зельем.';return}
      selected=i;sync();return;
    }
    const n=moveSize(board[selected],board[i]);
    if(n){transfer(selected,i,n);return}
    selected=i;
    sync('Выбрана другая пробирка. Теперь выбери, куда перелить зелье.');
  }
  function transfer(src,dest,n){
    busy=true;
    history.push(board.slice());
    const a=board[src],b=board[dest],color=end(a);
    selected=-1;
    sync('Зелье переливается…');
    function done(){
      game.stream.setAttribute('hidden','');
      delete game.vials[dest].querySelector('.po-fill').dataset.tube;
      board[src]=a.slice(0,-n);board[dest]=b+a.slice(-n);
      busy=false;
      finished=ready(board);
      const stuck=!finished&&!board.some((s,i)=>board.some((t,j)=>i!==j&&moveSize(s,t)));
      sync(finished?'Все четыре зелья готовы!':stuck?'Ходов больше нет. Отмени ход или начни заново.':null);
      if(finished)win(board.slice());
    }
    if(reduced.matches){done();return}
    // The enchanted liquid moves in an arc. The vessels stay in their sockets.
    const x=sockets[src][0],z=sockets[dest][0],apex=340-Math.abs(z-x)*.068;
    const stream=game.stream;
    stream.setAttribute('style',colors(color));
    stream.removeAttribute('hidden');
    const outgoing=game.vials[src].querySelector('.po-layer:last-child');
    const startSize=parseFloat(outgoing.style.height);
    game.paint(dest,b+color.repeat(n));
    const incoming=game.vials[dest].querySelector('.po-layer:last-child');
    const endSize=parseFloat(incoming.style.height);
    const delta=100*n*unit/401;
    const start=performance.now();
    function motion(now){
      const t=Math.min(1,Math.max(0,(now-start)/(550+n*80)));
      if(t>=1){done();return}
      const out=Math.min(1,t/.63),into=Math.max(0,(t-.37)/.63);
      outgoing.style.height=(startSize-delta*out)+'%';
      incoming.style.height=(endSize-delta*(1-into))+'%';
      incoming.style.visibility=into?'visible':'hidden';
      outgoing.style.visibility=(startSize-delta*out<.1)?'hidden':'visible';
      outgoing.parentNode.style.setProperty('--amount',percent((a.length-out*n)*unit+9,401));
      incoming.parentNode.style.setProperty('--amount',percent((b.length+into*n)*unit+9,401));
      const top1=base-(a.length-out*n)*unit,top2=base-(b.length+into*n)*unit;
      const path='M'+x+' '+top1+' V465 C'+x+' '+apex+' '+z+' '+apex+' '+z+' 465 V'+top2;
      const head=Math.min(1,t/.37),tail=Math.max(0,(t-.63)/.37);
      for(const line of stream.children){
        line.setAttribute('d',path);
        line.setAttribute('stroke-dasharray',(head-tail)+' 2');
        line.setAttribute('stroke-dashoffset',-tail);
      }
      frame=requestAnimationFrame(motion);
    }
    motion(start);
  }
  undo.onclick=()=>{if(!busy&&!finished&&history.length){board=history.pop();selected=-1;sync()}};
  reset.onclick=()=>{if(!busy&&!finished){board=initial.slice();history.length=0;selected=-1;sync()}};
  sync();
  return ()=>cancelAnimationFrame(frame);
}

return {showPotions,mountPotions};})();
mods["cafe.js"]=(()=>{
// The same cut-outs are used on the saucers, the order slip and the finished dessert.
// [name, source left, top, width, height, rendered height, visible depth of layer]
const layers=[
 ['Ванильный корж',23,73,721,263,244,118],
 ['Шоколадный корж',788,72,726,263,244,118],
 ['Сливочный крем',18,400,732,248,217,94],
 ['Розовый крем',784,397,736,252,217,94],
 ['Клубника',21,718,722,248,224,103],
 ['Черника',787,717,730,249,224,103]
];
// S = sponge, C = cream, B = berries. The base is always sponge.
// Each position has two flavours and is chosen independently, even on a repeat.
const shapes=[
 ['SCSB','SCBC','SBSC','SBCB'],
 ['SCSCB','SCSBC','SCBSC','SCBSB','SBSCB','SBSBC','SBCSC','SBCSB'],
 ['SCSBCB','SCBSCB','SCBSBC','SCBCSB','SBSCBC','SBCSCB','SBCSBC','SBCBSC']
];
const baseLayer={S:0,C:2,B:4};
const menus=shapes.map(patterns=>patterns.flatMap(pattern=>
 Array.from({length:2**pattern.length},(_,bits)=>
  Array.from(pattern,(type,i)=>baseLayer[type]+((bits>>i)&1)).join('')
 )
));
const specials=[
 ['Первое свидание','Кристофер прячет букет под столом. Вирсавия делает вид, что не заметила.'],
 ['Письмо с совой','«А к торту можно приложить записку?» — спрашивает Вирсавия.'],
 ['Тайный поклонник','На салфетке две буквы и сердечко. Кристофер узнаёт почерк.'],
 ['Чай на двоих','Вирсавия заказывает две чашки чая и почему-то одну вилку.'],
 ['Снежный бал','За окном кружит снег. Кристофер приглашает Вирсавию на вальс.'],
 ['Сладкое перемирие','«Мир?» — Кристофер подвигает к Вирсавии тарелку побольше.'],
 ['Столик у окна','Вирсавия рисует на запотевшем стекле сердце. Кристофер дорисовывает стрелу.'],
 ['Маленький секрет','«Если спросят, мы здесь только пили чай», — шепчет Кристофер.'],
 ['Поцелуй под омелой','Вирсавия поднимает глаза. Кто-то снова заколдовал потолок!'],
 ['Минута до полуночи','Мадам Паддифут уже гасит свечи. Кристофер успевает сделать заказ.'],
 ['Приворотные чары','«Ни капли амортенции!» — смеётся Вирсавия, заглядывая в меню.'],
 ['Второе желание','Кристофер задувает свечку. Вирсавия тут же зажигает её снова.']
];
const memory=new Map();
function draw(key,pool,prefer){
 const id='ss-floo-cafe-v1-'+key;
 let seen=memory.get(id);
 if(!seen){
  try{seen=JSON.parse(localStorage.getItem(id))}catch{}
 }
 if(!Array.isArray(seen))seen=[];
 const used=new Set(seen),last=seen.at(-1);
 let options=pool.filter(x=>!used.has(x));
 if(!options.length){
  options=pool.filter(x=>x!==last);
  seen=[];
 }
 if(prefer&&pool.includes(last)){
  const varied=options.filter(x=>prefer(x,last));
  if(varied.length)options=varied;
 }
 const value=options[Math.floor(Math.random()*options.length)];
 seen.push(value);
 try{localStorage.setItem(id,JSON.stringify(seen))}
 catch{memory.set(id,seen)}
 return value;
}
function nextOrder(round){
 // Prefer changing both the structure and the ingredients, not just one flavour.
 const code=draw(round,menus[round],(a,b)=>
  a.slice(-1)!==b.slice(-1)&&[...a].some((n,i)=>(n>>1)!==(b[i]>>1))&&
  [...a].sort().join('')!==[...b].sort().join(''));
 const [title,story]=specials[draw('special',specials.map((_,i)=>i))];
 return {recipe:Array.from(code,Number),title,story};
}

// All animation positions are in the original 1402 × 1122 photo, including after a resize.
const saucers=[136,365,590,816,1043,1269];
const stand={x:695,base:758,width:409};
const flight=570;
function slice(index){
 const [,x,y,w,h]=layers[index];
 const style='aspect-ratio:'+w+'/'+h+';background-size:'+153600/w+'% '+102400/h+'%;background-position:'+100*x/(1536-w)+'% '+100*y/(1024-h)+'%';
 return '<span class="slice" aria-hidden="true" style="'+style+'"></span>';
}
function ingredient([name],i){
 return '<button type="button" class="ingredient" data-index="'+i+'" disabled aria-label="'+name+'" title="'+name+'" style="left:'+100*saucers[i]/1402+'%">'+slice(i)+'</button>';
}
let images;
function loadPictures(){
 if(!images){
  images=Promise.all(['cake','cake-roses','tearoom'].map(name=>new Promise((resolve,reject)=>{
   const img=new Image();
   img.onload=()=>resolve(img);
   img.onerror=reject;
   img.src='art/'+name+'.webp';
  }))).catch(e=>{images=null;throw e});
 }
 return images;
}
function sparkle(g,x,y,r){
 g.beginPath();
 g.moveTo(x,y-r);
 g.quadraticCurveTo(x,y,x+r*.66,y);
 g.quadraticCurveTo(x,y,x,y+r);
 g.quadraticCurveTo(x,y,x-r*.66,y);
 g.quadraticCurveTo(x,y,x,y-r);
 g.fill();
}
function drawCake(g,[sheet,roses],items,complete,motion=[],time=0){
 const {x,base,width}=stand,scale=width/720;
 g.clearRect(0,0,g.canvas.width,g.canvas.height);
 if(!items.length)return;
 let offset=0;
 items.forEach((n,i)=>{
  const [,sx,sy,sw,sh,height,step]=layers[n];
  const p=motion[i]==null?1:Math.max(0,Math.min(1,(time-motion[i])/flight));
  const size=width-(width-166)*(1-p*p*(3-2*p));
  const h=height*size/720,cy=base-(offset+height/2)*scale;
  const cx=x+(saucers[n]-x)*(1-p)**3;
  const y=cy+(985-cy)*(1-p)**2.3-(90+8*i)*Math.sin(Math.PI*p)**2;
  offset+=step;
  if(p===0)return;
  if(i===0){
   g.save();
   g.translate(x,base-23);
   g.scale(width*.55,33);
   const shade=g.createRadialGradient(0,0,.4,0,0,1);
   shade.addColorStop(0,'#2f1007b0');shade.addColorStop(.8,'#50200880');shade.addColorStop(1,'#48180800');
   g.fillStyle=shade;g.globalAlpha=p*p;g.fillRect(-1,-1,2,2);
   g.restore();
  }
  g.drawImage(sheet,sx,sy,sw,sh,cx-size/2,y-h/2,size,h);
  if(p<1){
   g.save();
   g.fillStyle='#ffedb5';g.shadowBlur=10;g.shadowColor='#efa235';
   g.globalAlpha=Math.sin(Math.PI*p);
   for(let j=0;j<10;j++){
    const a=2*Math.PI*(p*.34+j/10);
    sparkle(g,cx+Math.cos(a)*size*.57,y+Math.sin(a)*(h*.65+13),5+(j%3)*3);
   }
   g.restore();
  }else if(complete&&i===items.length-1){
   g.drawImage(roses,x-220*scale,base-(offset+260)*scale,440*scale,220*scale);
  }
 });
}
function scene(visual){
 visual.innerHTML='<canvas class="dessert" width="1402" height="1122" role="img"></canvas>'+
  '<div class="tea-saucers" role="group" aria-label="Ингредиенты на блюдцах">'+layers.map(ingredient).join('')+'</div>'+
  '<div class="tea-load" role="status">Накрываем на стол…</div>';
 const canvas=visual.querySelector('canvas'),text=visual.querySelector('.tea-load');
 const g=canvas.getContext('2d');
 const choices=Array.from(visual.querySelectorAll('.ingredient'));
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 g.imageSmoothingQuality='high';
 let frame=0,disposed=false,motion=[],afterLanding=null;
 function paint(pictures,items,complete,caption,add=false){
  cancelAnimationFrame(frame);frame=0;
  canvas.setAttribute('aria-label','Вирсавия Макнейр и Кристофер Торн за столиком. '+caption+
   (items.length?'. Слои снизу вверх — '+items.map(i=>layers[i][0]).join(', '):''));
  const start=performance.now();
  if(add&&!reduced.matches){
   const last=motion.at(-1);
   motion[items.length-1]=last==null?start:Math.max(start,last+100);
  }else motion=[];
  function draw(t){
   if(disposed)return;
   drawCake(g,pictures,items,complete,motion,t);
   if(motion.length&&t<motion.at(-1)+flight)frame=requestAnimationFrame(draw);
   else{
    frame=0;motion=[];
    const done=afterLanding;afterLanding=null;
    done?.();
   }
  }
  draw(start);
 }
 function settle(fn){
  if(frame)afterLanding=fn;
  else fn();
 }
 function connect(fn){
  loadPictures().then(pictures=>{
   if(disposed)return;
   text.hidden=true;fn(pictures);
  }).catch(()=>{
   if(disposed)return;
   text.hidden=false;
   text.innerHTML='<button type="button">Загрузить картинки ещё раз</button>';
   text.firstChild.onclick=()=>{text.textContent='Накрываем на стол…';connect(fn)};
  });
 }
 return {choices,paint,connect,settle,close(){disposed=true;cancelAnimationFrame(frame);afterLanding=null}};
}
function slip(recipe,chosen){
 return recipe.map((_,i)=>{
  const n=chosen[i];
  return '<li'+(n==null?' class="waiting"':'')+'><i aria-hidden="true">'+(i+1)+'</i>'+
   (n==null?'<span class="tea-empty" aria-label="Пока пусто"></span>':'<span>'+layers[n][0]+'</span><b></b>'+slice(n))+'</li>';
 }).join('');
}
function mountCafe(visual,host,win){
 const plate=scene(visual);
 const dialog=visual.closest('dialog');
 let round=0,phase='sample',stack=[],pictures,order=nextOrder(0);
 host.innerHTML='<section class="patisserie">'+
  '<div class="order-count"></div><h3 class="order-title"></h3><p class="tea-story"></p>'+
  '<ol class="tea-slip" aria-label="Слои снизу вверх"></ol>'+
  '<p class="order-note" role="status"></p>'+
  '<div class="serve"><button class="remove-layer" type="button" hidden>Убрать слой</button><button type="button" class="action bake" disabled>Собрать торт</button></div></section>';
 const $=s=>host.querySelector(s);
 const count=$('.order-count'),title=$('.order-title'),note=$('.order-note'),story=$('.tea-story'),list=$('.tea-slip');
 const remove=$('.remove-layer'),button=$('.bake');
 function render(add=false){
  const {recipe}=order,n=recipe.length;
  const building=phase==='build',won=phase==='served',miss=phase==='miss';
  const full=stack.length===n,shown=building||won?stack:recipe;
  count.textContent='Заказ '+(round+1)+' из '+menus.length;
  title.textContent=order.title;
  story.textContent=order.story;
  list.innerHTML=slip(recipe,shown);
  note.textContent=won?'Заказ принят! Кристофер просит ещё кусочек.':
   miss?'Слои перепутались! Запомни новый торт снизу вверх.':
   building?full?'Торт собран. Можно подавать!':
    'Собрано '+stack.length+' из '+n+'. Нажимай на блюдца под тортом. Слои можно повторять.':
   'Запомни слои снизу вверх. Когда начнёшь сборку, образец исчезнет.';
  if(pictures)plate.paint(pictures,shown,!building||full,building?stack.length?'Твой торт':'Пустая подставка':won?'Заказ принят':'Образец',add);
  host.dataset.phase=phase;
  visual.classList.toggle('served',won);
  plate.choices.forEach(el=>el.disabled=!building||full);
  remove.hidden=!building;
  remove.disabled=!stack.length;
  button.textContent=building?'Подать торт':won?'Следующий заказ':miss?'Попробовать снова':'Собрать торт';
  button.disabled=!pictures||(building&&!full);
 }
 plate.choices.forEach((el,i)=>{
  el.onclick=event=>{
   if(phase!=='build'||stack.length>=order.recipe.length)return;
   stack.push(i);
   render(true);
   if(event.detail===0&&!button.disabled)button.focus({preventScroll:true});
  };
 });
 remove.onclick=event=>{
  if(phase!=='build'||!stack.length)return;
  const last=stack.pop();render();
  if(event.detail===0)plate.choices[last].focus({preventScroll:true});
 };
 button.onclick=event=>{
  if(button.disabled)return;
  if(phase==='served'){
   round++;order=nextOrder(round);phase='sample';stack=[];render();dialog.scrollTop=0;return;
  }
  if(phase==='build'){
   phase='serving';button.disabled=remove.disabled=true;
   plate.settle(()=>{
    if(!order.recipe.every((n,i)=>stack[i]===n)){
     order=nextOrder(round);stack=[];phase='miss';render();dialog.scrollTop=0;
    }else if(round===menus.length-1){
     win([...stack]);
    }else{
     phase='served';render();
    }
    if(event.detail===0&&button.isConnected)button.focus({preventScroll:true});
   });
   return;
  }
  phase='build';stack=[];render();dialog.scrollTop=0;
  if(event.detail===0)plate.choices[0].focus({preventScroll:true});
 };
 render();
 plate.connect(imgs=>{pictures=imgs;render()});
 return plate.close;
}

function displayCake(visual){
 const plate=scene(visual);
 plate.connect(pictures=>plate.paint(pictures,[0,3,5,1,2,4],true,'Сердце Хогсмида'));
}
function showCakeGift(visual,order){
 const plate=scene(visual);
 const items=Array.isArray(order)&&order.length===6&&order.every(n=>Number.isInteger(n)&&layers[n])?order:[0,2,4,1,3,5];
 visual.closest('dialog').scrollTop=0;
 visual.classList.add('served');
 plate.connect(pictures=>{
  plate.paint(pictures,items,true,'Сердце Хогсмида');
 });
 return plate.close;
}

return {mountCafe,displayCake,showCakeGift};})();
mods["album.js"]=(()=>{
const {people}=mods["people.js"];
const {labelPortraits}=mods["portraits.js"];
const {setScene, surfaces, sceneImage}=mods["scenes.js"];
const {mountArcade}=mods["arcade.js"];
const {showDiary}=mods["diary.js"];
const {showRace}=mods["mulciber.js"];
const {showShack}=mods["shack.js"];
const {showPotions}=mods["potions.js"];
const {showWyvern}=mods["wyvern.js"];
const {displayCandy}=mods["sweets.js"];
const {displayCake}=mods["cafe.js"];
// In the album only, show a non-interactive first look at each physical puzzle.
// Dispose the live panel before placing its inert copy on the page.
const snapshots=new Map();
function prop(photo,game){
  photo.querySelector('.al-render')?.remove();
  photo.classList.remove('has-table');
  if(!surfaces[game]&&!['mulciber','sweets','changes','classroom','puddifoot','cups'].includes(game))return;
  photo.classList.add('has-table');
  if(game==='puddifoot'){
    const example=document.createElement('div');
    example.className='al-render puddifoot';example.inert=true;example.setAttribute('aria-hidden','true');
    photo.append(example);
    displayCake(example);
    return;
  }
  if(!snapshots.has(game)){
    const demo=document.createElement('div'),guide=document.createElement('div');
    if(game==='mulciber')showRace(demo,[1,3,2,0]);
    else if(game==='sweets')displayCandy(demo);
    else if(game==='changes')showShack(demo);
    else if(game==='classroom')showPotions(demo);
    else if(game==='cups')showWyvern(demo);
    else if(game==='maze')showDiary(demo);
    else {
      const stop=mountArcade(game,demo,guide,()=>{},()=>{});
      const field=demo.querySelector('.play-field').cloneNode(true);
      stop();
      demo.replaceChildren(field);
    }
    demo.className='al-render '+game;
    setScene(demo,game);
    demo.inert=true;
    demo.setAttribute('aria-hidden','true');
    snapshots.set(game,demo);
  }
  photo.append(snapshots.get(game).cloneNode(true));
}
const {network,areas,number}=mods["network.js"];

// The place names, regions and routes come from the same registry as the map.
const company=Object.fromEntries(Object.entries(people).map(([id,cast])=>[id,cast.map(row=>row[0])]));
const originals={
  1:'cauldron',5:'sugar-shop',11:'shack-group',13:'laundry',14:'rose-hut',
  17:'three-broomsticks',19:'classroom',24:'apothecary',29:'tearoom'
};
const artFor=n=>originals[n]?'art/'+originals[n]+'.webp':sceneImage(n);
const icon=id=>'<svg aria-hidden="true" class="icon"><use href="#'+id+'"/></svg>';
const photoIcon='<svg class="icon" aria-hidden="true" viewBox="0 0 32 32"><rect x="3" y="6" width="26" height="20" rx="1"/><circle cx="10" cy="12" r="2"/><path d="M3 23l8-6 4 3 6-7 8 8M6 3h20"/></svg>';
const arrow='<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 12h17M14 5l7 7-7 7"/></svg>';
const lens='<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>';
const toAlbum='<a href="#scenes" class="atlas-link al-open">'+photoIcon+'Галерея</a>';
const mapLink='<a href="#britain" class="atlas-link">'+icon('map')+'Карта Британии</a>';
const atlasLink='<a href="#atlas" class="atlas-link">'+icon('book')+'Атлас каминов</a>';

function routeAlbum(page){
  const world=document.getElementById('world');
  if(page==='scenes'){showAlbum(world);return}
  const header=world.querySelector('.country-bar, .gallery-bar')||document.querySelector('.jumpbar');
  if(!header||header.querySelector('.al-open'))return;
  if(header.classList.contains('country-bar')){
    const atlas=header.querySelector('.atlas-open');
    atlas.insertAdjacentHTML('beforebegin','<nav class="al-links" aria-label="Обзор">'+toAlbum+'</nav>');
    header.querySelector('.al-links').append(atlas);
  }else if(header.classList.contains('gallery-bar')){
    header.firstElementChild.insertAdjacentHTML('afterend',toAlbum);
  }else header.insertAdjacentHTML('beforeend',toAlbum);
}

const normalize=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]/g,'');
const namesFor=n=>company[n].map(person=>'<span>'+person+'</span>').join(', ');
const playLink=pt=>'<a class="al-play" href="#'+pt.game+'" aria-label="Играть — '+pt.name+'">Играть '+arrow+'</a>';
function card(pt){
  const {name,n,region}=pt;
  return '<article class="al-card">'+
    '<button type="button" class="al-photo" aria-haspopup="dialog" aria-label="Рассмотреть — '+name+'">'+
      '<img loading="lazy" decoding="async" alt="" src="'+artFor(n).replace('art/','art/thumb/')+'">'+
      '<span class="al-number" aria-hidden="true">'+number(n)+'</span><span class="al-enlarge">'+icon('expand')+'</span>'+
    '</button>'+
    '<div class="al-info"><span class="al-area">'+areas[region].title+'</span>'+playLink(pt)+'</div>'+
    '<h2>'+name+'</h2><p class="al-names">'+namesFor(n)+'</p>'+
  '</article>';
}

function showAlbum(world){
  const options=Object.entries(areas).map(([id,area])=>'<option value="'+id+'">'+area.title+'</option>').join('');
  world.innerHTML=
    '<nav class="gallery-bar al-nav" aria-label="Каминная сеть">'+mapLink+atlasLink+'</nav>'+
    '<section class="al-book" aria-label="Галерея локаций">'+
      '<header class="al-heading"><div class="year">Магическая Британия • Каминная сеть</div>'+
      '<h1>Все '+network.length+' локации</h1></header>'+
      '<div class="al-tools" role="search">'+
        '<label class="al-search">'+lens+'<input autocomplete="off" type="search" aria-label="Поиск по персонажам и локациям" placeholder="Имя или локация"></label>'+
        '<label class="filter"><select aria-label="Регион"><option value="">Все регионы</option>'+options+'</select></label>'+
        '<output aria-live="polite"></output>'+
      '</div>'+
      '<div class="al-cards">'+network.map(card).join('')+'</div>'+
      '<div class="al-empty" hidden><p>Таких совпадений нет.</p><button type="button">Показать все локации</button></div>'+
      '<footer class="al-foot">'+mapLink+'<button type="button">Наверх ↑</button></footer>'+
    '</section>'+
    '<dialog class="al-preview" aria-labelledby="al-title">'+
      '<div class="al-layout">'+
       '<div class="al-stage"><div class="al-composition"><img alt=""></div></div>'+
       '<div class="al-panel">'+
         '<div class="al-controls">'+
          '<button class="al-prev" type="button" aria-label="Предыдущая локация">'+arrow+'</button>'+
          '<span></span><button class="al-next" type="button" aria-label="Следующая локация">'+arrow+'</button>'+
          '<button class="al-close" type="button" aria-label="Закрыть просмотр" autofocus>'+icon('close')+'</button>'+
         '</div>'+
         '<div class="al-blurb" aria-live="polite" aria-atomic="true"></div>'+
         '<div class="al-actions"><a class="al-full" target="_blank" rel="noopener" aria-label="Открыть оригинал в новой вкладке">'+icon('expand')+'Оригинал</a>'+
           '<a class="al-play">Играть '+arrow+'</a></div>'+
       '</div>'+
      '</div>'+
    '</dialog>';

  const q=selector=>world.querySelector(selector);
  const input=q('.al-search input'),region=q('.al-tools select'),result=q('.al-tools output');
  const dialog=q('.al-preview'),stage=q('.al-stage'),picture=q('.al-stage img');
  const cards=[...world.querySelectorAll('.al-card')];
  let visible=[],current;
  const rows=network.map((pt,i)=>{
    const text=[number(pt.n),pt.name,areas[pt.region].title,...company[pt.n],pt.n===31?'элм елм':pt.n===30?'эддион абботт эддион эбботт':''].map(normalize).join(' ');
    const thumb=cards[i].querySelector('.al-photo img');
    labelPortraits(thumb.parentElement,pt.n);
    const decorate=()=>{if(thumb.isConnected)prop(thumb.parentElement,pt.game)};
    if(thumb.complete)decorate();else thumb.onload=decorate;
    cards[i].querySelector('.al-photo').onclick=()=>{
      current=pt;
      preview();
      dialog.showModal();
    };
    return {pt,text,card:cards[i]};
  });
  function filter(){
    const terms=input.value.split(/\s+/).map(normalize).filter(Boolean);
    visible=[];
    for(const row of rows){
      const {pt,text,card}=row;
      card.hidden=!!(region.value&&pt.region!==region.value)||!terms.every(t=>text.includes(t));
      if(!card.hidden){
        visible.push(pt);
        for(const span of card.querySelectorAll('.al-names span')){
          const person=normalize(span.textContent);
          span.classList.toggle('al-hit',terms.some(term=>person.includes(term)));
        }
      }
    }
    result.textContent=visible.length+' из '+network.length;
    q('.al-empty').hidden=visible.length!==0;
  }
  input.oninput=region.onchange=filter;
  q('.al-empty button').onclick=()=>{input.value=region.value='';filter();input.focus()};
  q('.al-foot button').onclick=()=>{window.scrollTo(0,0);world.focus({preventScroll:true})};
  filter();

  function preview(){
    const {name,n,region,game}=current;
    const src=artFor(n);
    picture.src=src;picture.alt=name;
    prop(picture.parentElement,game);
    labelPortraits(picture.parentElement,n);
    q('.al-full').href=src;
    q('.al-actions .al-play').href='#'+game;
    q('.al-blurb').innerHTML='<div class="al-area">№ '+number(n)+' · '+areas[region].title+'</div>'+
      '<h2 id="al-title">'+name+'</h2><p class="al-names">'+namesFor(n)+'</p>';
    q('.al-controls span').textContent=(visible.indexOf(current)+1)+' / '+visible.length;
    q('.al-next').disabled=q('.al-prev').disabled=visible.length<2;
    dialog.scrollTop=0;
  }
  function step(delta){
    if(visible.length<2)return;
    const index=visible.indexOf(current);
    current=visible[(index+delta+visible.length)%visible.length];
    preview();
  }
  q('.al-next').onclick=()=>step(1);
  q('.al-prev').onclick=()=>step(-1);
  q('.al-close').onclick=q('.al-actions .al-play').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
  dialog.onkeydown=e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();step(e.key==='ArrowRight'?1:-1);
    }
  };
  dialog.onclose=()=>{
    if(!dialog.isConnected)return;
    const target=cards[network.indexOf(current)].querySelector('.al-photo');
    if(!document.querySelector('dialog[open]'))target.focus({preventScroll:true});
    const {top,bottom}=target.getBoundingClientRect();
    if(top<0||bottom>innerHeight)target.scrollIntoView({block:'center'});
  };
  let start;
  stage.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null};
  stage.ontouchend=e=>{
    if(start&&e.changedTouches.length===1){
      const dx=e.changedTouches[0].clientX-start.clientX;
      const dy=e.changedTouches[0].clientY-start.clientY;
      if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1);
    }
    start=null;
  };
}

return {routeAlbum};})();
mods["dice.js"]=(()=>{
const pips=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
const dotArt=n=>'<span class="pips" aria-hidden="true">'+pips[n].map(i=>'<i style="grid-area:'+(1+Math.floor(i/3))+'/'+(i%3+1)+'"></i>').join('')+'</span>';
const lock='<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/></svg>';
const seal='<svg viewBox="0 0 80 80" aria-hidden="true"><g stroke="#734519" stroke-width="1.5" fill="none"><circle cx="40" cy="40" r="23"/><circle cx="40" cy="40" r="26" stroke-dasharray="1 4"/><path d="M16 16 40 30 64 16 50 40 64 64 40 50 16 64 30 40Z" fill="#b89149"/><path d="M40 4 47 33 76 40 47 47 40 76 33 47 4 40 33 33Z" fill="#6a361e"/><circle cx="40" cy="40" r="6" fill="#066754"/></g></svg>';
const face=()=>1+Math.floor(6*Math.random());
function combination(){
 const a=face(),b=face();
 let c=face();
 if(a===b&&b===c)c=c%6+1;
 return [a,b,c].sort((x,y)=>x-y);
}
function matchDice(target,roll){
 // One die cannot fill two slots, including when the order asks for a pair.
 const available=[...roll];
 return target.map(n=>{
  const i=available.indexOf(n);
  if(i<0)return -1;
  available[i]=0;
  return i;
 });
}
function rollDice(current,pinned,random=face){
 return current.map((v,i)=>pinned[i]?v:random());
}
const orientations=[[0,2,3],[1,2,3],[2,6,3],[3,2,6],[4,2,1],[5,1,3],[6,5,3]];
function cube(n){
 const [front,bottom,right]=orientations[n];
 return '<span class="ivory-cube">'+[front,bottom,right,7-(front||1),7-bottom,7-right].map((f,i)=>
  '<span class="die-side side'+i+'" data-value="'+f+'">'+(f?dotArt(f):seal)+'</span>').join('')+'</span>';
}
function putDice(visual,roll,pinned,active,marked=[]){
 const buttons=visual.querySelectorAll('.die');
 roll.forEach((value,i)=>{
  const btn=buttons[i];
  btn.disabled=!active;
  btn.setAttribute('aria-label','Кость '+(i+1)+(value?' · '+value:''));
  btn.setAttribute('aria-pressed',String(pinned[i]));
  btn.title=active?(pinned[i]?'Освободить кость':'Закрепить кость'):'';
  btn.classList.toggle('picked',marked.includes(i));
  if(btn.dataset.number!==String(value)){
   btn.dataset.number=value;
   btn.innerHTML=cube(value)+'<span class="kept">'+lock+'</span>';
  }
 });
}
function table(visual){
 visual.innerHTML='<div role="group" class="tavern-table" aria-label="Игральные кости">'+
  [-6,4,-3,6,-4].map((v,i)=>'<button class="die" type="button" style="--turn:'+v+'deg;--delay:'+i*33+'ms;--travel:'+(2-i)*4+'cqw"></button>').join('')+
  '</div><div class="table-sign"></div>';
}
function showDiceGift(visual,last){
 table(visual);
 if(last?.roll?.length===5&&last.roll.every(n=>Number.isInteger(n)&&n>=1&&n<=6)&&Array.isArray(last.target)){
  putDice(visual,last.roll,[],false,matchDice(last.target,last.roll));
 }else putDice(visual,[1,2,3,4,5],[],false);
 visual.querySelector('.table-sign').textContent='Комбинация собрана!';
}
function mountDice(visual,host,win){
 table(visual);
 host.innerHTML='<div class="dice-game">'+
  '<div class="dice-label">Хогсмид</div><h3>Игральные кости</h3>'+
  '<p class="dice-rules">Собери эти три числа за три броска. Порядок костей не важен.</p>'+
  '<div class="dice-pattern" role="img"></div>'+
  '<p class="dice-status" role="status" aria-live="polite"></p>'+
  '<div class="roll-meter"></div><div><button class="action dice-roll" type="button"></button></div></div>';
 const buttons=[...visual.querySelectorAll('.die')],sign=visual.querySelector('.table-sign');
 const goal=host.querySelector('.dice-pattern'),info=host.querySelector('.dice-status');
 const meter=host.querySelector('.roll-meter'),btn=host.querySelector('.dice-roll');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let target,roll,pinned,left,mode,timer;
 function round(){
  left=3;roll=Array(5).fill(0);pinned=Array(5).fill(false);
  mode='ready';target=combination();
  goal.innerHTML=target.map(n=>'<span class="target-die">'+dotArt(n)+'</span>').join('');
  goal.setAttribute('aria-label','Цель — '+target.join(', '));
  render();
 }
 function render(){
  const matches=matchDice(target,roll),count=matches.filter(i=>i>=0).length;
  const won=mode==='won',lost=mode==='lost',first=mode==='ready',held=pinned.filter(Boolean).length;
  putDice(visual,roll,pinned,mode==='play',won?matches:[]);
  matches.forEach((idx,i)=>goal.children[i].classList.toggle('filled',idx>=0));
  sign.textContent=won?'Комбинация собрана!':lost?'Броски закончились':first?'Пять костей на столе':'Закреплено '+held+' из 5';
  info.textContent=won?'Все три числа совпали!':lost?'Не повезло. Попробуешь снова?':first?'После броска нажми на кости, которые хочешь оставить.':
    held===5?'Освободи хотя бы одну кость для броска.':held?'Закреплённые кости останутся на столе. Нажми ещё раз, чтобы их освободить.':'Нажми на нужные кости, чтобы не перебрасывать их.';
  meter.innerHTML='<span>'+ (won?'Победа':lost?'Совпало '+count+' из 3':left===1?'Остался 1 бросок':'Осталось '+left+' броска')+'</span>'+
   '<span class="roll-gems" aria-hidden="true">'+[0,1,2].map(i=>'<i class="'+(i<left?'on':'')+'"></i>').join('')+'</span>';
  btn.disabled=won||held===5;
  btn.textContent=won?'Победа!':lost?'Новая партия':first?'Бросить кости':held?'Перебросить остальные':'Бросить ещё раз';
 }
 buttons.forEach((button,i)=>button.onclick=()=>{
  if(mode!=='play')return;
  pinned[i]=!pinned[i];render();
 });
 btn.onclick=()=>{
  if(mode==='lost'){round();return}
  if(!['ready','play'].includes(mode)||!left||pinned.every(Boolean))return;
  mode='rolling';left--;btn.disabled=true;
  roll=rollDice(roll,pinned);
  putDice(visual,roll,pinned,false);
  buttons.forEach((el,i)=>el.classList.toggle('toss',!pinned[i]));
  sign.textContent='Бросок '+(3-left)+' из 3';
  timer=setTimeout(()=>{
   buttons.forEach(el=>el.classList.remove('toss'));
   mode=matchDice(target,roll).every(i=>i!==-1)?'won':left?'play':'lost';
   if(mode!=='play')pinned.fill(false);
   render();
   if(mode==='won')timer=setTimeout(()=>win({target,roll}),reduce.matches?200:900);
   else if(document.activeElement===document.body)btn.focus({preventScroll:true});
  },reduce.matches?50:840);
 };
 round();
 return ()=>clearTimeout(timer);
}

return {combination,matchDice,rollDice,showDiceGift,mountDice};})();
mods["find.js"]=(()=>{
// The inventory uses source pixel bounds on the square painting. The list
// is deliberately in a different order from the shelves, and is read-only.
const size=1254;
const objects = [
  ['amethyst', 'Аметист',          185, 923, 412,1097],
  ['garlic',   'Чеснок',           364,  65, 464, 284],
  ['feather',  'Перо феникса',    1159, 352,1254, 551],
  ['rose',     'Роза',              53, 448, 172, 568],
  ['star',     'Морская звезда',   713, 404, 801, 490],
  ['orange',   'Апельсин',         774,  89, 887, 209],
  ['cinnamon', 'Корица',           450,1015, 650,1120],
  ['butterfly','Бабочка',          114,  82, 220, 183],
  ['frog',     'Лягушка',         1068, 283,1173, 380],
  ['horn',     'Рог единорога',     58, 277, 156, 425],
  ['rowan',    'Рябина',          1030,  74,1186, 174],
  ['shell',    'Ракушка',          913, 987,1075,1116],
  ['lavender', 'Лаванда',          660,  15, 773, 239],
  ['mushroom', 'Мухомор',          681, 981, 850,1117],
  ['mandrake', 'Мандрагора',       992, 731,1225, 926]
];

// Small ink drawings for the apothecary's ledger.
const ink = {
 amethyst:'<path d="M22 51 20 18 31 4 41 16 39 52M21 18 31 23 41 16M31 23V55M32 6 31 22M20 31 8 21 4 34 14 51M5 34 14 33 21 47M40 30 55 18 59 32 46 53M58 31 49 32 39 50M5 54 14 49 27 54 42 51 53 46 60 55 50 59H13Z"/>',
 garlic:'<path d="M28 5Q33 21 19 24C1 28 3 55 20 54Q31 59 41 54C59 59 65 29 45 24Q34 20 35 6M28 12 35 11M24 23C11 34 13 55 25 55M40 23C52 35 50 55 39 55M31 23C22 30 21 53 31 55C42 56 41 32 31 23ZM24 59l4-3m4 0v4m4-4 4 3"/>',
 feather:'<path d="M7 59Q27 33 49 15M18 45Q14 36 23 24L24 32Q28 19 37 15L33 22Q39 13 59 5L53 24 48 26 51 28Q45 37 33 38L38 40Q29 46 18 45ZM27 39 37 32M39 26 47 23"/>',
 rose:'<path d="M30 37 26 60M28 49Q19 37 6 40Q13 53 28 49ZM28 54Q42 36 56 40Q49 52 28 54ZM13 16Q12 8 26 10Q38 2 45 13Q53 12 55 20L47 28Q41 38 29 37Q15 36 13 25L6 15Q20 14 31 29Q37 17 53 18M16 17Q21 10 34 16Q38 21 27 22L20 16M43 14 39 21M30 29 29 37"/>',
 star:'<path d="M30 7Q32 0 35 8L40 23 57 23Q63 23 58 28L44 39 50 55Q51 61 46 58L32 48 18 58Q13 61 14 55L20 39 5 28Q0 23 7 23H24Z"/><path stroke-dasharray="1 5" d="M32 33V11M32 33 54 27M32 33 46 53M32 33 18 53M32 33 10 27"/>',
 orange:'<circle cx="32" cy="32" r="27"/><circle cx="32" cy="32" r="22"/><circle cx="32" cy="32" r="3"/><path d="M32 10V29M10 32H29M32 35V54M35 32H54M16 16 30 30M34 34 48 48M48 16 34 30M30 34 16 48"/>',
 cinnamon:'<g transform="rotate(-24 32 32)"><path d="M11 20H52Q58 20 58 27T52 34M13 34H54Q60 34 60 41T54 48H10M21 19Q20 14 29 14L47 14Q52 14 53 20M29 20 35 48M36 20 30 48M40 24H50M21 39H27M41 43H54"/><ellipse cx="11" cy="27" rx="6" ry="7"/><ellipse cx="11" cy="41" rx="6" ry="7"/><path d="M12 24Q6 26 12 30M11 38Q7 42 12 43"/></g>',
 butterfly:'<path d="M29 27Q14 6 5 10Q3 30 15 34Q7 44 14 52Q22 57 30 40M35 27Q50 6 59 10Q61 30 49 34Q57 44 50 52Q42 57 34 40M26 10Q32 16 32 23Q32 16 38 10M16 34 30 33 10 18M48 34 34 33 54 18M18 46 28 36M46 46 36 36"/><ellipse cx="32" cy="33" rx="2.8" ry="12" fill="currentColor"/>',
 frog:'<path d="M16 19C13 8 25 5 28 14H36C39 5 51 8 48 19Q57 24 48 34Q42 41 32 41T16 34Q7 25 16 19ZM18 30Q32 37 46 30M15 35Q3 29 5 42L14 50 5 54H22M49 35Q61 29 59 42L50 50 59 54H42M20 39 24 51 19 56M24 51 28 56M44 39 40 51 45 56M40 51 36 56M25 47Q32 52 39 47"/><circle cx="22" cy="17" r="2" fill="currentColor"/><circle cx="42" cy="17" r="2" fill="currentColor"/>',
 horn:'<path d="M7 48Q24 22 54 5Q33 31 30 57Q14 59 7 48ZM12 41Q21 39 32 48M18 34Q28 32 35 40M25 26Q33 25 39 31M34 19 43 23M42 13 47 15M8 48Q24 46 30 57"/>',
 rowan:'<path d="M29 29Q29 13 41 5M30 20Q20 11 8 15Q18 25 30 20ZM34 14Q49 6 59 16Q48 23 34 14ZM17 29Q19 24 30 22L46 28"/><circle cx="14" cy="34" r="7"/><circle cx="30" cy="33" r="7"/><circle cx="46" cy="34" r="7"/><circle cx="22" cy="46" r="7"/><circle cx="38" cy="46" r="7"/><path d="M28 51A7 7 0 1 0 38 53M12 36h1m17-1h1m15 1h1M20 48h1m16 0h1"/>',
 shell:'<path d="M58 53C62 20 43 6 26 9C-1 14-1 52 23 55C44 59 44 28 27 28C13 28 15 47 26 44C34 42 29 36 25 37M36 48 58 53M39 42Q46 37 58 38M38 34Q43 26 54 24M34 29Q34 19 42 12M26 28Q21 18 25 10M20 31Q15 25 9 25M18 39 6 40M22 44 15 52"/>',
 lavender:'<path d="M25 59 34 17M33 59 20 26M31 52 48 28M31 53Q26 38 11 32Q14 43 31 53ZM29 57Q38 42 56 41Q48 52 29 57Z"/><g fill="currentColor" stroke-width="1"><path d="M35 5Q40 11 34 15Q30 9 35 5M32 21Q24 18 27 12Q33 14 32 21M34 22Q34 15 42 14Q42 20 34 22M30 29Q21 27 24 21Q31 23 30 29M32 31Q33 24 40 23Q40 30 32 31M17 13Q22 16 20 23Q14 20 17 13M19 28Q10 27 11 21Q16 21 19 28M51 18Q55 24 49 27Q44 22 51 18M47 31Q53 26 59 29Q55 35 47 31M43 34Q37 28 44 26Z"/></g>',
 mushroom:'<path d="M4 31C8 18 18 7 32 7S55 19 60 31Q59 37 36 36L40 43H36Q36 52 43 57Q34 61 21 57Q28 51 28 43H24L29 36Q6 37 4 31ZM6 31Q32 25 58 31M28 43H36"/><circle cx="19" cy="22" r="3"/><circle cx="31" cy="14" r="2"/><circle cx="41" cy="22" r="2.6"/>',
 mandrake:'<path d="M33 23Q26 8 10 10Q12 23 33 23ZM34 22Q41 6 56 8Q53 23 34 22ZM32 21Q25 12 33 3Q41 8 34 21M23 33Q17 22 32 22T42 33Q48 42 40 47L47 57 38 54 32 47 24 57 16 60 22 46Q17 42 23 33ZM20 36 9 40 7 47M45 37 53 34 59 39M26 31 29 32M35 32 38 31M28 39Q32 35 36 39"/>'
};
const tick='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>';
const position=n=>(100*n/size).toFixed(4)+'%';

function mountFind(scene,panel,win){
 const inventory=document.createElement('div');
 inventory.className='find-inventory';
 inventory.innerHTML=`
  <div class="find-inner">
   <h2 class="find-title">Найди ингредиенты</h2>
   <div class="find-progress">Найдено <strong class="find-count" aria-live="polite">0 из ${objects.length}</strong></div>
   <div class="find-list" role="list"></div>
  </div>`;
 panel.replaceChildren(inventory);
 const overlay=document.createElement('div');
 overlay.className='find-scene';
 overlay.setAttribute('role','group');
 overlay.setAttribute('aria-label','Петуния Эванс и Арсениус Джиггер сверяют опись. Тихон Фролов открыл ящик с ингредиентами.');
 scene.replaceChildren(overlay);
 const list=inventory.querySelector('.find-list');
 const count=inventory.querySelector('.find-count');
 let found=0,timeout;
 for(const [id,label,x,y,right,bottom] of objects){
  const spot=document.createElement('button');
  const entry=document.createElement('div');
  spot.type='button';
  spot.dataset.find=entry.dataset.find=id;
  spot.className='find-spot';
  entry.className='find-item';
  spot.setAttribute('aria-label',label);
  entry.setAttribute('role','listitem');
  spot.style.cssText='left:'+position((x+right)/2)+';top:'+position((y+bottom)/2)+
   ';width:'+position(right-x)+';height:'+position(bottom-y);
  spot.innerHTML='<span class="find-tick">'+tick+'</span>';
  entry.innerHTML='<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+
   ink[id]+'</svg><span>'+label+'</span>';
  overlay.append(spot);
  list.append(entry);
  spot.onclick=()=>{
   if(spot.disabled)return;
   spot.disabled=true;
   entry.classList.add('is-found');
   spot.classList.add('is-found');
   entry.setAttribute('aria-label','Найдено — '+label);
   count.textContent=(++found)+' из '+objects.length;
   if(found===objects.length){
    timeout=setTimeout(()=>{if(inventory.isConnected&&overlay.isConnected)win()},620);
   }
  };
 }
 return ()=>{clearTimeout(timeout);inventory.remove();overlay.remove()};
}

return {mountFind};})();
mods["main.js"]=(()=>{
const {showShelf,attachLink,bindPrize,winGift}=mods["rewards.js"];
let redrawShelf=null;
const {mountTasks,taskBB}=mods["quests.js"];
const {labelPortraits}=mods["portraits.js"];
const {routeAlbum}=mods["album.js"];
const {setScene}=mods["scenes.js"];
const {cabinetOrder}=mods["relics.js"];
const {maps,areas,network,sprite,number}=mods["network.js"];
const {mountWands}=mods["wands.js"];
const {mountCafe,showCakeGift}=mods["cafe.js"];
const {mountDice,showDiceGift}=mods["dice.js"];
const {mountArcade,labels,isArcade,victoryPanel,trim}=mods["arcade.js"];
const {mountFind}=mods["find.js"];
const {mountPotions,showPotions}=mods["potions.js"];

const $=s=>document.querySelector(s);
const atlas=$('#atlas'), play=$('#play'), arrival=$('#arrival');
const icon=id=>'<svg class="icon" aria-hidden="true"><use href="#'+id+'"/></svg>';
const closeButton='<button class="dismiss" title="Вернуться на карту" aria-label="Вернуться на карту">'+icon('close')+'</button>';
const quests={
 apothecary:{name:network[23].name,symbol:'jar',prize:'Зелье здоровья (+3 HP)',region:'diagon'},
 ollivander:{name:'Лавка Олливандера',symbol:'rod',prize:'Волшебная палочка',region:'diagon'},
 puddifoot:{name:network[28].name,symbol:'tea',prize:'Торт «Сердце Хогсмида»',region:'hogsmeade'},
 dice:{name:network[17].name,symbol:'dice-mark',prize:'Волшебные игральные кости',region:'hogsmeade'},
 classroom:{name:network[18].name,symbol:'kettle',prize:'Уникальный подарок — котёл с бурлящим зельем',region:'hogwarts'}
};
const titles={apothecary:'Поиск предметов',ollivander:'Повтори последовательность',puddifoot:'Собери десерт',classroom:'Сортировка зелий',dice:'Игральные кости'};
for(const {game,name,region} of network){
 if(!isArcade(game))continue;
 quests[game]={name,region,prize:'',image:''};
 titles[game]=labels[game][0];
}
const dataKey='ss-floo-2026-v1';
let saved={};
try{saved=JSON.parse(localStorage.getItem(dataKey))||{}}catch{}
function persist(){try{localStorage.setItem(dataKey,JSON.stringify(saved))}catch{}}
// Older versions stored the classroom bottles under another location's game ID.
if(Array.isArray(saved.vials)){
 saved.classroomBottles=saved.vials;
 delete saved.vials;
 persist();
}
if(saved.relics&&saved.relicCabinet){
 const order=cabinetOrder(saved.relicCabinet);
 if(order!==saved.relicCabinet){saved.relicCabinet=order;persist()}
}
let active='',clean=null;
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
function sparks(btn){
 if(reduced()||!btn)return;
 const b=btn.getBoundingClientRect();
 const box=$('#flashes');box.replaceChildren();
 for(let i=0;i<23;i++){
  const t=document.createElement('i'),x=b.x+b.width*.5,y=b.y+b.height*.55;
  t.style.cssText='--x:'+x+'px;--y:'+y+'px;--dx:'+(Math.random()-.5)*145+'px;--dy:'+(-Math.random()*180+20)+'px;animation-delay:'+Math.random()*.08+'s';
  box.append(t);
  setTimeout(()=>t.remove(),675);
 }
}
function makeButton(name,html,fn,cls){
 const b=document.createElement('button');b.className=cls;
 b.setAttribute('aria-label',name);b.innerHTML=html;b.onclick=()=>fn(b);return b;
}
function showQuests(){
 const games=$('#games');games.replaceChildren();
 const count=network.filter(p=>saved[p.game]===true).length;
 for(const label of document.querySelectorAll('.finish-count'))label.textContent='Пройдено '+count+' из '+network.length;
 for(const b of document.querySelectorAll('.tile[data-n],.quick[data-n],.fire-stop[data-n]')){
  const pt=network[Number(b.dataset.n)-1],done=saved[pt.game]===true;
  b.classList.toggle('cleared',done);
  if(done)b.setAttribute('aria-label',number(pt.n)+' · '+pt.name+' · игра пройдена');
 }
 for(const [id,q] of Object.entries(quests)){
  if(q.region!==active)continue;
  const b=makeButton(q.name,icon(q.symbol||'small-fire')+'<span>'+q.name+'</span>',()=>go(id),'mission');
  if(saved[id]){b.insertAdjacentHTML('beforeend',icon('tick'));b.lastChild.classList.add('done');b.setAttribute('aria-label',q.name+' · игра пройдена')}
  b.dataset.game=id;games.append(b);
 }
}
const world=$('#world');
const countryLink='<a class="atlas-link" href="#britain">'+icon('map')+'Карта Британии</a>';
const atlasLink='<a class="atlas-link atlas-open" href="#atlas"><span aria-hidden="true">✦</span>Атлас каминов</a>';
for(const [id,m] of Object.entries(maps)){
 const name=areas[id].title;
 const b=makeButton(name,icon(m.sigil)+'<span>'+name+'</span>',()=>go(id),'route');
 b.dataset.region=id;$('#regions').append(b);
}
function go(id){
 if(location.hash!=='#'+id)location.hash=id;
 else update();
}
function countFires(n){
 return n+(n===1?' камин':n<5?' камина':' каминов');
}
function showBritain(){
 world.innerHTML='<header class="country-bar"><h1>Магическая Британия</h1>'+atlasLink+'</header>'+
 '<nav class="country-map" aria-label="Карта Магической Британии"><img src="art/britain.webp" alt="" draggable="false"></nav>'+
 '<nav class="country-list" aria-label="Локации"></nav>';
 const frame=$('.country-map'),list=$('.country-list');
 for(const [id,area] of Object.entries(areas)){
  const [x,y,w]=area.mark;
  const cls=area.gold?' gold':' silver',count=countFires(area.stops.length);
  const pin=document.createElement('a');
  pin.href='#'+id;pin.className='pin'+cls;pin.setAttribute('aria-label',area.title+' · '+count);
  pin.style.cssText='--x:'+100*(x-75)/1232+'%;--y:'+100*(y-95)/818+'%;--w:'+100*w/1232+'%';
  pin.innerHTML='<span aria-hidden="true">'+count+'</span>';
  frame.append(pin);
  list.insertAdjacentHTML('beforeend','<a class="list-place'+cls+'" href="#'+id+'">'+icon('small-fire')+'<span>'+area.title+'</span><small>'+area.stops.length+'</small></a>');
 }
}
function travel(pt,btn){
 sparks(btn);
 if(pt.game)go(pt.game);
 else showStop(pt);
}
function showGallery(id){
 const full=id==='atlas', region=areas[id],stops=full?network:region.stops;
 const head=full?'Каминная сеть':region.title;
 const filter='<div class="filter"><select aria-label="Локация"><option value="">Все локации</option>'+
 Object.entries(areas).map(([id,r])=>'<option value="'+id+'">'+r.title+'</option>').join('')+'</select></div>';
 world.innerHTML='<nav class="gallery-bar" aria-label="Каминная сеть">'+countryLink+(full?filter:atlasLink)+'</nav>'+
 '<section class="folio'+(full?' full':' district')+'"><header><div class="year">Магическая Британия • Зима 1980</div><h1>'+head+'</h1><div class="finish-count"></div></header>'+
 '<div class="grid" aria-label="Камины" role="group"></div></section>';
 const grid=$('.grid');
 function fill(key){
  const entries=key?areas[key].stops:stops;
  grid.replaceChildren();
  grid.dataset.count=entries.length;
  for(const pt of entries){
   const label=number(pt.n)+' · '+pt.name;
   const b=makeButton(label,'<span class="index">'+number(pt.n)+'</span>'+sprite(pt.n)+'<span class="tile-name">'+pt.name+'</span><span class="tile-game">'+titles[pt.game]+'</span>',btn=>travel(pt,btn),'tile');
   b.title=areas[pt.region].title+' · '+pt.name;b.dataset.n=pt.n;
   grid.append(b);
  }
  showQuests();
 }
 fill('');
 if(full)$('.filter select').onchange=e=>fill(e.target.value);
}
function showMap(id){
 const map=maps[id];
 for(const b of document.querySelectorAll('.route')){
  if(b.dataset.region===id)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
 }
 const art=new Image();art.src='art/'+id+(map.format||'.webp');art.alt=areas[id].title;art.className='map-art';art.draggable=false;
 atlas.replaceChildren(art);atlas.style.setProperty('--ratio',map.ratio);atlas.setAttribute('aria-label',areas[id].title);
 atlas.dataset.region=id;
 const mobile=$('#shortcuts');mobile.replaceChildren();
 const stops=map.order?map.order.map(n=>network[n-1]):areas[id].stops;
 for(const pt of stops){
  const [x,y,caption,sign]=map.points[pt.n];
  const label=number(pt.n)+' · '+pt.name;
  const button=makeButton(label,sprite(pt.n)+'<i class="ember" aria-hidden="true"><span></span><span></span><span></span><span></span></i>'+(caption?'<span class="caption">'+caption+'</span>':''),btn=>travel(pt,btn),'stop fire-stop');
  const q=makeButton(label,sprite(pt.n)+'<span>'+pt.name+'</span>',btn=>travel(pt,btn),'quick');
  q.dataset.n=pt.n;mobile.append(q);
  button.title=label+' · '+titles[pt.game];button.dataset.n=pt.n;
  button.style.cssText='--x:'+x+'%;--y:'+y+'%;--w:'+map.size+'%;--h:'+(map.size*map.ratio)+'%;--hot:70%';
  if(sign){
   const [sx,sy,w,h]=sign;
   const area=makeButton(label,'',()=>travel(pt,button),'stop spot-sign unmarked');
   area.style.cssText='--x:'+sx+'%;--y:'+sy+'%;--w:'+w+'%;--h:'+h+'%';area.tabIndex=-1;
   area.setAttribute('aria-hidden','true');area.title=label;
   if(pt.n===24){area.classList.add("jigger");area.innerHTML="<span>"+pt.name+"</span>"}
   atlas.append(area);
  }
  atlas.append(button);
 }
 if(id==='diagon'){
  const pass=makeButton('В Лютный переулок','',()=>go('knockturn'),'stop passage');
  pass.style.cssText='--x:91.4%;--y:78.3%;--w:11%;--h:20%';pass.title='В Лютный переулок';atlas.append(pass);
 }
 atlas.classList.remove('incoming');void atlas.offsetWidth;atlas.classList.add('incoming');
 $('.display').scrollLeft=0;
 showQuests();
}
function showStop(pt){
 const label=areas[pt.region].title, full=active==='atlas';
 const back=full?'Вернуться в атлас':maps[active]?'Вернуться на карту':'К другим локациям';
 arrival.innerHTML='<article><div class="portrait">'+sprite(pt.n)+'</div><button class="dismiss" title="Закрыть" aria-label="Закрыть">'+icon('close')+'</button><div class="place-body"><div class="regionline">'+label+' · № '+number(pt.n)+'</div><h2 id="place-title">'+pt.name+'</h2><p>'+pt.story+'</p>'+
 (full?'<a class="action" href="#'+pt.region+'">'+icon('map')+label+'</a>':'')+
 '<button class="'+(full?'simple':'action')+'">'+back+'</button></div></article>';
 $('.place-body button').onclick=()=>{arrival.close();if(!full&&!maps[active])go('britain')};
 $('#arrival .dismiss').onclick=()=>arrival.close();
 arrival.showModal();arrival.querySelector('article').scrollTop=0;
}
arrival.addEventListener('click',ev=>{if(ev.target===arrival)arrival.close()});
function showPrize(id){
 clean?.();clean=null;
 const q=quests[id],shop=id==='apothecary',cafe=id==='puddifoot',dice=id==='dice',mini=isArcade(id);
 saved[id]=true;persist();showQuests();
 const target=$('#play .game-board');
 const n=network.find(pt=>pt.game===id).n;
 const gift=winGift(n,saved);
 const message='<fieldset class="errands"></fieldset>';
 target.innerHTML='<div class="reward"><div class="grant">'+message+gift+'<button class="action copy" type="button">'+icon('copy')+'Скопировать BB-код</button><button class="rw-code" type="button" aria-expanded="false">Показать BB-код</button><textarea hidden aria-label="BB-код" readonly></textarea><div class="notice" role="status"></div><button type="button" class="again">Сыграть ещё раз</button></div></div>';
 if(play.hasAttribute('data-felt')){play.scrollTop=0;target.insertAdjacentHTML('beforeend',trim())}
 if(id==='classroom')showPotions($('#play .visual'),saved.classroomBottles);
 if(dice)showDiceGift($('#play .visual'),saved.diceResult);
 if(mini)victoryPanel($('#play .visual'),id,q.name,areas[q.region].title,saved);
 if(cafe)clean=showCakeGift($('#play .visual'),saved.cake);
 const out=target.querySelector('textarea'),notice=target.querySelector('.notice');
 const preview=target.querySelector('.rw-code'),copy=target.querySelector('.copy');
 function togglePreview(show){
  preview.textContent=show?'Скрыть BB-код':'Показать BB-код';preview.setAttribute('aria-expanded',String(show));out.hidden=!show;
 }
 preview.onclick=()=>{togglePreview(out.hidden);if(!out.hidden){out.focus();out.select()}};
 const choices=saved.chosenTasks??={};
 let taskIndex=choices[id]===1?1:0;
 const prizeBB=bindPrize(target,n,saved,refresh,persist);
 function refresh(){
  notice.textContent='';
  const prize=prizeBB();
  copy.disabled=preview.disabled=prize===null;
  if(prize===null){out.value='';return}
  out.value='[b]2 поста:[/b]\n1. \n2. \n\n[b]'+q.name+'[/b]'+(mini?'\n'+titles[id]+' — игра пройдена.':'')+
   '\n[b]Поручение № '+(taskIndex+1)+'[/b] '+taskBB(id,taskIndex)+'\n'+prize;
 }
 mountTasks(target.querySelector('.errands'),id,taskIndex,i=>{
  taskIndex=i;
  if(choices[id]!==i){choices[id]=i;persist()}
  refresh();
 });
 copy.onclick=async()=>{
  refresh();
  if(copy.disabled)return;
  const code=out.value;
  try{
   await navigator.clipboard.writeText(code);
   if(out.value!==code)return;
  }catch{
   if(out.value!==code)return;
   togglePreview(true);out.focus();out.select();
   let copied=false;
   try{copied=document.execCommand('copy')}catch{}
   if(!copied){notice.textContent='Скопируй выделенный BB-код.';return}
  }
  togglePreview(false);notice.textContent='BB-код скопирован!';
 };
 target.querySelector('.again').onclick=()=>openGame(id,true);
 if(shop&&matchMedia('(max-width:740px),(max-height:495px)').matches)target.scrollIntoView({block:'center',behavior:reduced()?'instant':'smooth'});
}
function openGame(id,replay=false){
 clean?.();clean=null;
 const q=quests[id];
 play.className=id;
 setScene(play,id);
 play.toggleAttribute('data-arcade',isArcade(id));
 play.toggleAttribute('data-felt',isArcade(id)||id==='dice'||id==='classroom');
 play.setAttribute('aria-label',q.name);
 play.innerHTML='<header class="game-head"><h2>'+q.name+'</h2>'+closeButton+'</header><div class="game-content"><div class="visual"></div><div class="game-board"><div class="inside"></div></div></div>';
 if(play.hasAttribute('data-felt'))play.querySelector('.game-board').insertAdjacentHTML('beforeend',trim());
 const dismiss=play.querySelector('.dismiss');
 labelPortraits(play.querySelector('.visual'),network.find(pt=>pt.game===id).n);
 if(active==='atlas'){dismiss.title='Вернуться в атлас';dismiss.setAttribute('aria-label',dismiss.title)}
 if(active==='rewards'){dismiss.title='Вернуться к наградам';dismiss.setAttribute('aria-label',dismiss.title)}
 if(active==='scenes'){dismiss.title='Вернуться в галерею';dismiss.setAttribute('aria-label',dismiss.title)}
 dismiss.onclick=()=>go(active);
 if(!play.open)play.showModal();
 play.scrollTop=0;
 const updated=(id==='owls'&&!saved.owlPost)||(id==='family'&&!saved.manorGallery)||(id==='cups'&&!saved.wyvernTable)||
  (id==='relics'&&!saved.relicCabinet)||(id==='changes'&&!saved.sketches)||
  (id==='sweets'&&!saved.sweetOrders);
 if(saved[id]===true&&!replay&&!updated){showPrize(id);return}
 const visual=play.querySelector('.visual'),host=play.querySelector('.inside');
 const win=result=>{
  if(!play.open||play.className!==id)return;
  if(id==='puddifoot')saved.cake=result;
  if(id==='dice')saved.diceResult=result;
  if(id==='family')saved.manorGallery=true;
  if(id==='cups')saved.wyvernTable=true;
  if(id==='relics')saved.relicCabinet=result;
  if(id==='mulciber')saved.raceOrder=result;
  if(id==='laundry')saved.laundryLoad=result;
  if(id==='robes')saved.outfit=result;
  if(id==='books')saved.bookSpread=result;
  if(id==='maze')saved.diaryNames=result;
  if(id==='radio')saved.radioTuning=result;
  if(id==='owls')saved.owlPost=result;
  if(id==='changes')saved.sketches=result;
  if(id==='sweets')saved.sweetOrders=result;
  if(id==='classroom')saved.classroomBottles=result;
  showPrize(id);
 };
 if(isArcade(id)){
  clean=mountArcade(id,visual,host,win,()=>openGame(id,true));
  if(id==='owls'&&saved.owls===true){
   host.querySelector('.game-guide').append(makeButton('К полученной награде','К полученной награде',()=>showPrize(id),'ow-previous'));
  }
 }
 else if(id==='dice')clean=mountDice(visual,host,win);
 else if(id==='ollivander')clean=mountWands(visual,host,win);
 else if(id==='puddifoot')clean=mountCafe(visual,host,win);
 else if(id==='apothecary')clean=mountFind(visual,host,win);
 else clean=mountPotions(visual,host,win);
}
play.addEventListener('cancel',e=>{e.preventDefault();go(active)});
play.addEventListener('click',e=>{
 if(e.target!==play)return;
 const r=play.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)go(active);
});
function update(){
 const id=location.hash.slice(1);
 const game=Object.hasOwn(quests,id)?quests[id]:null;
 const page=game?(['atlas','scenes','rewards'].includes(active)?active:game.region):Object.hasOwn(areas,id)||['atlas','scenes','rewards'].includes(id)?id:'britain';
 if(arrival.open)arrival.close();
 if(!game&&play.open){clean?.();clean=null;play.close();play.replaceChildren()}
 if(page!==active){
  const local=Object.hasOwn(maps,page);
  if(document.body.classList.contains('expanded')&&!local)$('#wide').click();
  document.body.dataset.view=local?'map':page==='britain'?'britain':'gallery';
  world.hidden=local;$('#shell').hidden=!local;
  active=page;
  if(local){world.replaceChildren();showMap(page)}
  else{
   atlas.replaceChildren();$('#shortcuts').replaceChildren();
   if(page==='britain')showBritain();else if(page==='rewards')redrawShelf=showShelf(world,saved);else if(page!=='scenes')showGallery(page);
  }
  if(page!=='rewards'){routeAlbum(page);attachLink(world);redrawShelf=null}
  window.scrollTo(0,0);
  if(local)atlas.focus({preventScroll:true});else world.focus({preventScroll:true});
 }
 if(page==='rewards'&&!game&&play.dataset.fromShelf){redrawShelf?.();delete play.dataset.fromShelf}
 if(page==='rewards'&&game)play.dataset.fromShelf='1';
 document.title=(game?.name||areas[page]?.title||(page==='rewards'?'На каминной полке':page==='scenes'?'Все 32 локации':page==='atlas'?'Атлас каминов':'Магическая Британия'))+' · Каминная сеть';
 if(game)openGame(id);
}
$('#wide').onclick=()=>{
 const on=document.body.classList.toggle('expanded');
 const label=on?'Свернуть карту':'Развернуть карту';
 const b=$('#wide');b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',label);b.title=label;
 b.innerHTML=icon(on?'close':'expand')+'<span>'+label+'</span>';
 if(on&&innerWidth<751)$('.display').scrollLeft=(atlas.offsetWidth-$('.display').clientWidth)*.5;
};
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!arrival.open&&!play.open&&document.body.classList.contains('expanded'))$('#wide').click()});
window.addEventListener('hashchange',update);
showQuests();update();

return {};})();
})();
