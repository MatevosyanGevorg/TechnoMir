import { specifications } from './specifications.js';
import { newProducts } from './catalog-expansion.js';
const color = (id, name, hex, image) => ({id,name,hex,image:`assets/${image}`});
const phoneColor = (id, name, hex, image) => ({...color(id,name,hex,image),gallery:[`assets/iphone-${id}-front.webp`,`assets/iphone-${id}-back.webp`]});
export const products = [
  { id:'iphone-16', name:'iPhone 16', category:'iPhone', eyebrow:'Ближе к каждому дню', description:'Для больших планов. И маленьких моментов.', basePrice:74990, image:'assets/iphone-white.webp', imageClass:'phone', badge:'В центре внимания', colors:[phoneColor('white','Белый','#f4f3ef','iphone-white.webp'),phoneColor('black','Чёрный','#353638','iphone-black.webp'),phoneColor('blue','Ультрамарин','#888ed9','iphone-blue.webp'),phoneColor('pink','Розовый','#e9b3cf','iphone-pink.webp')], optionLabel:'Память', options:[{label:'128 ГБ',add:0},{label:'256 ГБ',add:10000},{label:'512 ГБ',add:27000}], extras:[{label:'eSIM',add:0},{label:'nano-SIM + eSIM',add:3000}], features:['6,1″ Super Retina XDR','Чип A18','Камера 48 Мп'], specs:[['Дисплей','6,1″ · Super Retina XDR'],['Процессор','Apple A18'],['Основная камера','48 Мп Fusion'],['Разъём','USB-C'],['Состояние','Новое устройство']], story:'Всё нужное. Всегда рядом.', storyText:'Снять спонтанный портрет, сохранить идею, услышать близких. Устройство, которое легко становится частью дня.' },
  { id:'macbook-air-13', name:'MacBook Air 13″', category:'Mac', eyebrow:'Меньше веса. Больше свободы.', description:'Лёгкий на подъём. Готовый к вашим идеям.', basePrice:99990, image:'assets/mac-silver-large.webp', imageClass:'laptop', badge:'Для работы и идей', colors:[color('silver','Серебристый','#d4d5d7','mac-silver-large.webp'),color('midnight','Тёмная ночь','#343c47','mac-midnight-large.webp'),color('blue','Небесно-голубой','#c4d8e1','mac-skyblue-large.webp')], optionLabel:'Память и накопитель', options:[{label:'16 / 256 ГБ',add:0},{label:'16 / 512 ГБ',add:18000},{label:'24 / 512 ГБ',add:34000}], features:['13,6″ Liquid Retina','Чип M4','1,24 кг'], specs:[['Дисплей','13,6″ · Liquid Retina'],['Процессор','Apple M4'],['Память','16 или 24 ГБ'],['Накопитель','256 или 512 ГБ SSD'],['Состояние','Новое устройство']], story:'Место для большой идеи.', storyText:'Рабочий стол может быть где угодно. Возьмите с собой всё, что нужно для работы, учёбы и собственных проектов.' },
  { id:'airpods-max', name:'AirPods Max', category:'AirPods', eyebrow:'На своей волне', description:'Ваше пространство. Ваш звук.', basePrice:54990, image:'assets/airpods-max.webp', imageClass:'headphones', colors:[color('midnight','Тёмная ночь','#30383d','airpods-max.webp')], optionLabel:'Подключение', options:[{label:'USB-C',add:0}], features:['Активное шумоподавление','Пространственное аудио','USB-C'], specs:[['Формат','Полноразмерные'],['Шумоподавление','Активное'],['Управление','Digital Crown'],['Зарядка','USB-C'],['Состояние','Новое устройство']], story:'Побудьте в своём мире.', storyText:'Любимый альбом. Новое кино. Время для себя. Иногда достаточно просто надеть наушники.' },
  { id:'ipad-air-11', name:'iPad Air 11″', category:'iPad', eyebrow:'Идеи не сидят на месте', description:'Чистый лист. С большими возможностями.', basePrice:64990, image:'assets/ipad-gray.webp', imageClass:'tablet', colors:[color('gray','Серый космос','#8b8c90','ipad-gray.webp'),color('blue','Голубой','#b6c3d3','ipad-blue.webp')], optionLabel:'Память', options:[{label:'128 ГБ',add:0},{label:'256 ГБ',add:11000},{label:'512 ГБ',add:26000}], features:['11″ Liquid Retina','Чип M2','Wi-Fi'], specs:[['Дисплей','11″ · Liquid Retina'],['Процессор','Apple M2'],['Подключение','Wi-Fi'],['Разъём','USB-C'],['Состояние','Новое устройство']], story:'Думайте за пределами стола.', storyText:'Рисуйте, смотрите, читайте, собирайте идеи. В привычном кресле, в дороге или там, где придёт вдохновение.' },
  { id:'iphone-16-plus', name:'iPhone 16 Plus', category:'iPhone', eyebrow:'Больше места для любимого', description:'Большой экран для вашего большого дня.', basePrice:84990, image:'assets/gallery-iphone-16-plus-white-1.webp', imageClass:'phone plus', colors:[color('white','Белый','#f4f3ef','gallery-iphone-16-plus-white-1.webp'),color('black','Чёрный','#353638','gallery-iphone-16-plus-black-1.webp')], optionLabel:'Память', options:[{label:'128 ГБ',add:0},{label:'256 ГБ',add:12000},{label:'512 ГБ',add:28000,unavailable:true}], extras:[{label:'eSIM',add:0},{label:'nano-SIM + eSIM',add:3000}], features:['6,7″ Super Retina XDR','Чип A18','Камера 48 Мп'], specs:[['Дисплей','6,7″ · Super Retina XDR'],['Процессор','Apple A18'],['Основная камера','48 Мп Fusion'],['Разъём','USB-C'],['Состояние','Новое устройство']], story:'Чуть больше вашего мира.', storyText:'Больше пространства для снимков, переписок и любимых историй. Всё знакомое — в большем масштабе.' },
  { id:'airpods-4', name:'AirPods 4', category:'AirPods', eyebrow:'Любимая музыка с собой', description:'Маленькая деталь хорошего дня.', basePrice:17990, image:'assets/gallery-airpods-4-white-2.webp', imageClass:'earbuds', colors:[color('white','Белый','#f4f3ef','gallery-airpods-4-white-2.webp')], optionLabel:'Версия', options:[{label:'Стандартная',add:0}], features:['Чип H2','Открытая конструкция','USB-C'], specs:[['Формат','Вкладыши'],['Процессор','Apple H2'],['Футляр','Зарядка USB-C'],['Версия','Без активного шумоподавления'],['Состояние','Новое устройство']], story:'Возьмите настроение с собой.', storyText:'Музыка по дороге, подкаст на прогулке, важный звонок. Легко носить. Просто пользоваться.' }
];
products.push({id:'iphone-17',name:'iPhone 17',category:'iPhone',eyebrow:'Всё знакомое. Ещё интереснее.',description:'Плавнее каждый жест. Ярче каждый день.',basePrice:94990,image:'assets/iphone17-lavender.webp',imageClass:'phone phone17',badge:'Новое поколение',colors:[color('lavender','Лавандовый','#d4cee3','iphone17-lavender.webp'),color('white','Белый','#f4f3ef','iphone17-white.webp'),color('black','Чёрный','#353638','iphone17-black.webp')],optionLabel:'Память',options:[{label:'256 ГБ',add:0},{label:'512 ГБ',add:20000}],extras:[{label:'eSIM',add:0}],features:['6,3″ · ProMotion','Чип A19','Две камеры 48 Мп'],story:'Привычное. На новом уровне.',storyText:'Плавно листать. Легко снимать. Видеть больше деталей. Маленькие улучшения, которые чувствуются каждый день.'});
const galleryViews={
  'macbook-air-13':[2,7],
  'airpods-max':[2,3],
  'ipad-air-11':{gray:[1,4],blue:[2,3]},
  'iphone-16-plus':[2,9],
  'airpods-4':[1,3],
  'iphone-17':[2,8]
};
for(const p of products){
  p.specGroups=specifications[p.id].groups;p.specSource=specifications[p.id].source;p.specs=p.specGroups.flatMap(([,rows])=>rows);
  if(galleryViews[p.id])for(const c of p.colors){
    const views=Array.isArray(galleryViews[p.id])?galleryViews[p.id]:galleryViews[p.id][c.id];
    c.gallery=views.map(n=>`assets/gallery-${p.id}-${c.id}-${n}.webp`);
  }
}
products.push(...newProducts);
// Shared merchandising order: current families first, then previous generations.
const newestIds=['iphone-18-pro-max','iphone-18-pro','macbook-pro-m5','macbook-air-m5','ipad-air-m4','ipad-pro-m5','airpods-5','airpods-max-2','airpods-pro-3','iphone-17-pro-max','iphone-17-pro','iphone-17','iphone-16-pro-max','iphone-16-pro','iphone-16-plus','iphone-16','macbook-air-13','ipad-air-11','airpods-4','airpods-max'];
export const newestProducts=newestIds.map(id=>products.find(p=>p.id===id));
export const latestByCategory=['iPhone','Mac','iPad','AirPods'].map(category=>newestProducts.find(p=>p.category===category));
export const featuredIds=['iphone-18-pro-max','iphone-18-pro','macbook-air-m5','ipad-air-m4'];
export const categories = ['Все устройства','iPhone','Mac','iPad','AirPods'];
export const money = value => new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(value) + ' ₽';
export const findProduct = id => products.find(p=>p.id===id);
export function priceOf(product, option=0, extra=0) { return product.basePrice+(product.options[option]?.add||0)+(product.extras?.[extra]?.add||0); }
export function selectionTotal(product,{option=0,extra=0,qty=1}={}) { return priceOf(product,option,extra)*qty; }
export function normalizeQuery(query='') { return query.toLowerCase().replace(/ё/g,'е').replace(/айфон/g,'iphone').replace(/макбук/g,'macbook').replace(/айпад/g,'ipad').replace(/эйрподс|аирподс|айрподс/g,'airpods').replace(/([a-zа-я])(\d)/g,'$1 $2').replace(/[^\p{L}\p{N}]+/gu,' ').replace(/\s+/g,' ').trim(); }
export function galleryFor(product,colorIndex=0){const selected=product.colors[colorIndex]||product.colors[0];return [selected.image,...(selected.gallery||[])];}
export const matchingOption = (product,memory='') => product.options.findIndex(o=>!o.unavailable&&(!memory||o.label.includes(memory)));
export function filterProducts({category='Все устройства',q='',min='',max='',memory='',sort='featured'}={}) {
  const terms=normalizeQuery(q).split(' ').filter(Boolean);
  const listingPrice=p=>priceOf(p,matchingOption(p,memory));
  const filtered=newestProducts.filter(p=>(category==='Все устройства'||p.category===category)&&terms.every(term=>normalizeQuery(`${p.name} ${p.category}`).includes(term))&&matchingOption(p,memory)>=0&&(min===''||listingPrice(p)>=Number(min))&&(max===''||listingPrice(p)<=Number(max)));
  if(sort==='low')filtered.sort((a,b)=>listingPrice(a)-listingPrice(b));
  if(sort==='high')filtered.sort((a,b)=>listingPrice(b)-listingPrice(a));
  return filtered;
}
export const lineKey = line => [line.id,line.option,line.extra,line.color].join(':');
export function sanitizeCart(raw) {
  if(!Array.isArray(raw)) return [];
  const result=[];
  for(const line of raw.slice(0,100)) {
    if(!line||typeof line!=='object') continue;
    const p=findProduct(line.id); if(!p)continue;
    const {option=0,extra=0,color=0}=line;
    if(!Number.isInteger(option)||!p.options[option]||p.options[option].unavailable||!Number.isInteger(color)||!p.colors[color]||!Number.isInteger(extra)||(p.extras?!p.extras[extra]:extra!==0))continue;
    if(!Number.isFinite(line.qty)||line.qty<1)continue;
    const clean={id:p.id,option,extra,color,qty:Math.min(9,Math.floor(line.qty))};
    const exists=result.find(l=>lineKey(l)===lineKey(clean));
    if(exists)exists.qty=Math.min(9,exists.qty+clean.qty); else result.push(clean);
  }
  return result;
}
export const cartTotal = cart => cart.reduce((sum,line)=>sum+priceOf(findProduct(line.id),line.option,line.extra)*line.qty,0);
export const cartCount = cart => cart.reduce((sum,line)=>sum+line.qty,0);

