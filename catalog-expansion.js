// Model specifications verified against Apple on 8 October 2026.
// Prices are demonstration values; no inventory or payment service is connected.
const variant=(id,name,hex,product)=>({id,name,hex,image:`assets/gallery-${product}-${id}-1.webp`,gallery:[2,3].map(n=>`assets/gallery-${product}-${id}-${n}.webp`)});
const storage=labels=>labels.map((label,i)=>({label,add:[0,20000,40000,65000][i]}));
const make=(p)=>{p.specGroups.at(-1)[1].push(['Состояние','Новое устройство']);return ({...p,image:p.colors[0].image,badge:p.badge||'В каталоге',eyebrow:p.eyebrow||'Больше возможностей каждый день',story:p.story||'Для того, что важно вам.',storyText:p.storyText||'Работа, общение и любимые занятия. Выберите подходящую конфигурацию и сравните её с другими устройствами.',specs:p.specGroups.flatMap(([,rows])=>rows)});};
const phoneSpecs=(generation,max)=>[
  ['Экран и производительность',[
    ['Дисплей',`${max?'6,9':'6,3'}″ · OLED Super Retina XDR`],['Разрешение',max?'2868 × 1320':'2622 × 1206'],['ProMotion','До 120 Гц'],['Always-On','Да'],['Яркость на улице',generation===16?'До 2000 нит':'До 3000 нит'],['Процессор',`Apple A${generation+2} Pro`]
  ]],
  ['Камеры',[
    ['Основная камера',generation===18?'48 Мп Fusion · переменная диафрагма':'48 Мп Fusion'],['Сверхширокоугольная','48 Мп'],['Телефото',generation===16?'12 Мп · оптический зум 5×':'48 Мп · 4× / 8× оптического качества'],['Фронтальная камера',generation===16?'12 Мп TrueDepth':'18 Мп Center Stage'],['Запись видео','До 4K Dolby Vision · 120 кадр/с'],['Сканер LiDAR','Да']
  ]],
  ['Связь и автономность',[
    ['Wi-Fi','Wi-Fi 7'],['Bluetooth',generation===16?'5.3':'6.0'],['Разъём','USB-C · USB 3'],['Воспроизведение видео',`До ${generation===16?(max?33:27):generation===17?(max?39:33):(max?45:36)} часов`],['Беспроводная зарядка','MagSafe и Qi2']
  ]],
  ['Корпус и защита',[
    ['Материал',generation===16?'Титан и стекло':'Алюминий и стекло'],['Вес',`${generation===16?(max?227:199):generation===17?(max?233:206):(max?249:211)} г`],['Влагозащита','IP68'],['Разблокировка','Face ID']
  ]]
];
const phone=(generation,max,colors)=>{
  const id=`iphone-${generation}-pro${max?'-max':''}`;
  return make({id,name:`iPhone ${generation} Pro${max?' Max':''}`,category:'iPhone',imageClass:'phone',basePrice:({16:104990,17:134990,18:164990})[generation]+(max?20000:0),badge:generation===18?'Новое поколение':'Pro. Больше возможностей.',description:max?'Большой экран. Простор для ваших планов.':'Камеры, экран и мощность. На уровне Pro.',colors:colors.map(([c,n,h])=>variant(c,n,h,id)),optionLabel:'Память',options:storage(generation===16&&!max?['128 ГБ','256 ГБ','512 ГБ','1 ТБ']:generation===18||generation===17&&max?['256 ГБ','512 ГБ','1 ТБ','2 ТБ']:['256 ГБ','512 ГБ','1 ТБ']),extras:[{label:'eSIM',add:0}],features:[`${max?'6,9':'6,3'}″ · ProMotion`,`Чип A${generation+2} Pro`,'Камера 48 Мп'],specGroups:phoneSpecs(generation,max),specSource:generation===18?'https://www.apple.com/iphone-18-pro/specs/':`https://support.apple.com/en-us/${generation===16?(max?'121032':'121031'):(max?'125091':'125090')}`});
};
const device=(id,name,category,price,c,options,features,groups,source,description)=>make({id,name,category,basePrice:price,colors:[variant(...c,id)],options:storage(options),optionLabel:category==='Mac'?'Память и накопитель':category==='iPad'?'Память':'Версия',imageClass:category==='Mac'?'laptop':category==='iPad'?'tablet':id.includes('max')?'headphones':'earbuds',features,specGroups:groups,specSource:source,description,badge:'Новое поколение'});
export const newProducts=[
  phone(16,false,[['desert','Пустынный титан','#c4aa91']]),
  phone(16,true,[['desert','Пустынный титан','#c4aa91']]),
  phone(17,false,[['blue','Глубокий синий','#3d4960']]),
  phone(17,true,[['orange','Космический оранжевый','#dc784a']]),
  phone(18,false,[['glacier','Ледниковый','#c1d5df']]),
  phone(18,true,[['burgundy','Бордовый','#743744'],['glacier','Ледниковый','#c1d5df'],['silver','Серебристый','#d6d6d6'],['black','Чёрный','#343436']]),
  device('macbook-air-m5','MacBook Air 13″ M5','Mac',119990,['starlight','Сияющая звезда','#ded6c8'],['16 / 512 ГБ','16 ГБ / 1 ТБ'],['13,6″ Liquid Retina','Чип M5','1,24 кг'],[
    ['Экран и производительность',[['Дисплей','13,6″ · Liquid Retina'],['Разрешение','2560 × 1664'],['Яркость','500 нит'],['Процессор','Apple M5 · 10 ядер CPU / 8 ядер GPU'],['Оперативная память','16 ГБ']]],
    ['Связь и автономность',[['Wi-Fi','Wi-Fi 7'],['Bluetooth','6.0'],['Разъёмы','2 × Thunderbolt 4 · MagSafe 3 · 3,5 мм'],['Воспроизведение видео','До 18 часов'],['Камера','12 Мп Center Stage']]],
    ['Корпус',[['Материал','Алюминий'],['Вес','1,24 кг'],['Разблокировка','Touch ID']]]
  ],'https://www.apple.com/macbook-air/specs/','Лёгкий корпус. Ещё больше сил для ваших идей.'),
  device('macbook-pro-m5','MacBook Pro 14″ M5 Pro','Mac',229990,['silver','Серебристый','#d4d5d7'],['24 ГБ / 1 ТБ'],['14,2″ Liquid Retina XDR','Чип M5 Pro','24 ГБ памяти'],[
    ['Экран и производительность',[['Дисплей','14,2″ · Liquid Retina XDR'],['Разрешение','3024 × 1964'],['ProMotion','До 120 Гц'],['Процессор','Apple M5 Pro · 15 ядер CPU / 16 ядер GPU'],['Оперативная память','24 ГБ'],['Накопитель','1 ТБ SSD']]],
    ['Связь и автономность',[['Wi-Fi','Wi-Fi 7'],['Bluetooth','6.0'],['Разъёмы','3 × Thunderbolt 5 · HDMI · SDXC · MagSafe 3 · 3,5 мм'],['Воспроизведение видео','До 22 часов'],['Камера','12 Мп Center Stage']]],
    ['Корпус',[['Материал','Алюминий'],['Разблокировка','Touch ID']]]
  ],'https://www.apple.com/macbook-pro/specs/','Для проектов, которым нужно больше мощности.'),
  device('ipad-air-m4','iPad Air 11″ M4','iPad',74990,['blue','Голубой','#a9bfd0'],['128 ГБ','256 ГБ','512 ГБ','1 ТБ'],['11″ Liquid Retina','Чип M4','Wi-Fi'],[
    ['Экран и производительность',[['Дисплей','11″ · Liquid Retina'],['Разрешение','2360 × 1640'],['Яркость','500 нит'],['Процессор','Apple M4'],['Оперативная память','12 ГБ']]],
    ['Камеры и связь',[['Основная камера','12 Мп'],['Фронтальная камера','12 Мп Center Stage'],['Wi-Fi','Wi-Fi 7'],['Bluetooth','6.0'],['Разъём','USB-C · USB 3']]],
    ['Возможности и корпус',[['Автономность','До 10 часов интернета по Wi-Fi или видео'],['Вес','464 г'],['Разблокировка','Touch ID'],['Стилус','Apple Pencil Pro / Apple Pencil USB-C, отдельно']]]
  ],'https://www.apple.com/ipad-air/specs/','Новый простор для заметок, рисунков и идей.'),
  device('ipad-pro-m5','iPad Pro 11″ M5','iPad',119990,['black','Чёрный космос','#3e4043'],['256 ГБ','512 ГБ'],['11″ Ultra Retina XDR','Чип M5','ProMotion'],[
    ['Экран и производительность',[['Дисплей','11″ · Tandem OLED Ultra Retina XDR'],['Разрешение','2420 × 1668'],['ProMotion','До 120 Гц'],['Яркость HDR','До 1600 нит'],['Процессор','Apple M5'],['Оперативная память','12 ГБ']]],
    ['Камеры и связь',[['Основная камера','12 Мп'],['Фронтальная камера','12 Мп Center Stage'],['Сканер LiDAR','Да'],['Wi-Fi','Wi-Fi 7'],['Bluetooth','6.0'],['Разъём','Thunderbolt / USB 4']]],
    ['Возможности и корпус',[['Автономность','До 10 часов интернета по Wi-Fi или видео'],['Вес','444 г'],['Разблокировка','Face ID'],['Стилус','Apple Pencil Pro / Apple Pencil USB-C, отдельно']]]
  ],'https://www.apple.com/ipad-pro/specs/','Тонкий корпус. Большой творческий потенциал.'),
  device('airpods-5','AirPods 5','AirPods',21990,['white','Белый','#f4f3ef'],['USB-C'],['Чип H2','Активное шумоподавление','USB-C'],[
    ['Звук и управление',[['Формат','Вкладыши'],['Процессор','Apple H2'],['Шумоподавление','Активное'],['Прозрачный режим','Да'],['Аудио','Пространственное аудио · адаптивный звук'],['Управление','Датчик нажатия'],['Изоляция голоса','Да']]],
    ['Зарядка и связь',[['Автономность','До 4 часов с ANC · до 6 часов без ANC'],['С футляром','До 20 часов с ANC'],['Зарядка','USB-C'],['Bluetooth','5.3']]],
    ['Корпус',[['Влагозащита','IP57'],['Вес наушника','4,3 г']]]
  ],'https://support.apple.com/en-euro/148759','Любимая музыка. Меньше лишнего шума.'),
  device('airpods-pro-3','AirPods Pro 3','AirPods',29990,['white','Белый','#f4f3ef'],['MagSafe · USB-C'],['Чип H2','Активное шумоподавление','Датчик пульса'],[
    ['Звук и управление',[['Формат','Внутриканальные'],['Процессор','Apple H2'],['Шумоподавление','Активное'],['Прозрачный режим','Да'],['Аудио','Пространственное аудио · адаптивный звук'],['Датчики','Пульс во время тренировок'],['Управление','Касания и свайп громкости']]],
    ['Зарядка и связь',[['Автономность','До 8 часов с ANC'],['С футляром','До 24 часов с ANC'],['Зарядка','USB-C · MagSafe · Qi · зарядка Apple Watch'],['Bluetooth','5.3']]],
    ['Корпус',[['Влагозащита','IP57'],['Амбушюры','Пять размеров']]]
  ],'https://www.apple.com/airpods-pro/specs/','Погружение в звук. В вашем ритме.'),
  device('airpods-max-2','AirPods Max 2','AirPods',64990,['midnight','Тёмная ночь','#30383d'],['USB-C'],['Чип H2','Активное шумоподавление','До 20 часов'],[
    ['Звук и управление',[['Формат','Полноразмерные'],['Процессор','Apple H2 в каждом наушнике'],['Шумоподавление','Активное'],['Прозрачный режим','Да'],['Аудио','Пространственное аудио · адаптивный звук'],['Управление','Digital Crown'],['Lossless','Через USB-C'],['Быстрая зарядка','5 минут — до 1,5 часа прослушивания']]],
    ['Зарядка и связь',[['Автономность','До 20 часов с ANC'],['Зарядка','USB-C'],['Bluetooth','5.3']]],
    ['Корпус',[['Вес','386,2 г'],['В комплекте','Smart Case · кабель USB-C']]]
  ],'https://www.apple.com/airpods-max/specs/','Ваше пространство. Новое звучание.')
];
