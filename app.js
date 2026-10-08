import { products, newestProducts, selectionTotal, featuredIds, categories, money, findProduct, priceOf, matchingOption, filterProducts, sanitizeCart, lineKey, cartTotal, cartCount, galleryFor } from './catalog.js';
import { customSelect, refreshControls, setupNavigation, closePopovers, animateDisclosure } from './interactions.js';
import { icon, escapeHTML as esc, animateImage, revealElements, reducedMotion } from './components.js';

import { createComparison, COMPARE_KEY } from './comparison.js';
import { carouselView, setupStoreMotion, rearrange, flyToCart } from './store-motion.js';
import { homeSections } from './home-sections.js';
import { checkoutView, orderPreview, validateCheckout, helpView } from './checkout.js';

const $ = (selector, root=document) => root.querySelector(selector);
const main=$('#main');
const CART_KEY='tehnika-cart-v1';
let cart=[];
try{cart=sanitizeCart(JSON.parse(localStorage.getItem(CART_KEY)||'[]'));}catch{}
let selection={option:0,extra:0,color:0,qty:1};
let activeProduct=null;
let galleryIndex=0;
let filters={category:'Все устройства',q:'',min:'',max:'',memory:'',sort:'featured'};
let cleanupReveal,cleanupStoreMotion;
let density='compact';try{density=localStorage.getItem('technomir-density')==='large'?'large':'compact';}catch{}
let checkoutDraft={};
const comparison=createComparison(toast);
let toastTimer;
let lastRemoved=null;
const categoryIcons={'Все устройства':'grid',iPhone:'phone',Mac:'mac',iPad:'ipad',AirPods:'headphones'};

function saveCart(){
  try{localStorage.setItem(CART_KEY,JSON.stringify(cart));}catch{toast('Корзина сохранена только до закрытия страницы.');}
  updateCartBadge();
}
function updateCartBadge(){
  const count=cartCount(cart);$('.cart-count rolling-number').setAttribute('value',count);
  $('.cart-trigger').setAttribute('aria-label',`Открыть корзину, товаров: ${count}`);
}
const productHref = id => `#/product/${id}`;
function colorDots(p, interactive=false){
  return `<div class="color-dots ${interactive?'interactive-dots':''}" ${interactive?'role="radiogroup" aria-label="Цвет"':''}>${p.colors.map((c,i)=>interactive?`<button class="color-dot ${i===selection.color?'selected':''}" style="--swatch:${c.hex}" role="radio" aria-checked="${i===selection.color}" aria-label="${esc(c.name)}" tabindex="${i===selection.color?0:-1}" data-action="color" data-index="${i}"><span></span></button>`:`<span class="color-dot" style="--swatch:${c.hex}" title="${esc(c.name)}"><span></span></span>`).join('')}</div>`;
}
function card(p,index=0,memory=''){
  const option=Math.max(0,matchingOption(p,memory));
  const href=productHref(p.id)+(option?'?option='+option:'');
  return `<article class="product-card" data-product-id="${p.id}" data-reveal data-delay="${index%4*55}"><a class="product-card-image ${p.imageClass}" href="${href}" tabindex="-1" aria-hidden="true"><img src="${p.image.replace('.webp','-small.webp')}" alt="" loading="lazy" width="500" height="500"><span class="image-link">${icon('diagonal')}</span>${p.badge?`<span class="product-badge">${p.badge}</span>`:''}</a><div class="card-content"><div class="card-topline"><span>${p.category}</span>${colorDots(p)}</div><a class="card-title" href="${href}">${p.name}</a><p>${p.options[option].label}${p.category==='Mac'?' · '+(p.features.find(f=>f.startsWith('Чип '))||'').replace('Чип ',''):p.category==='iPhone'?' · '+p.colors[0].name:''}</p><div class="card-bottom"><span>от <strong>${money(priceOf(p,option))}</strong></span><a class="card-select" href="${href}" aria-label="Выбрать ${esc(p.name)}">${icon('plus')}</a></div>${comparison.button(p,{option,extra:0,color:0})}</div></article>`;
}
function sectionTitle(kicker,title,link){return `<div class="section-heading" data-reveal><div><span class="eyebrow">${kicker}</span><h2>${title}</h2></div>${link?`<a class="arrow-link" href="#/catalog">Все устройства ${icon('arrow')}</a>`:''}</div>`;}
function categoryNav(active='Все устройства',home=false){return `<div class="category-tabs" role="group" aria-label="Категории товаров">${categories.map(c=>`<a class="category-tab ${c===active?'active':''}" data-category="${c}" data-local-category="${home?'home':'catalog'}" href="#/catalog${c==='Все устройства'?'':'?category='+encodeURIComponent(c)}" ${c===active&&!home?'aria-current="page"':''}>${icon(categoryIcons[c])}<span>${c}</span></a>`).join('')}</div>`;}

function homeView(){
  return `<section class="hero"><div class="hero-copy"><h1 class="kinetic-title"><span class="kinetic-line"><span>Просто</span></span><span class="kinetic-line"><span>ваша <span class="serif-word">техника.</span></span></span></h1><p data-reveal data-delay="130">Работать. Создавать. Быть на связи.<br>Устройства Apple для всего, что важно.</p><a class="button primary hero-cta" href="#/catalog" data-reveal data-delay="180">Найти своё ${icon('arrow')}</a><div class="hero-caption" data-reveal data-delay="220"><span>Знакомые устройства.<br>Новый взгляд на выбор.</span></div></div><div class="hero-stage" data-reveal data-delay="90"><span class="hero-oversize" aria-hidden="true">18</span><img class="hero-phone" src="assets/iphone-18-hero-medium.webp" srcset="assets/gallery-iphone-18-pro-max-burgundy-1-small.webp 406w, assets/iphone-18-hero-medium.webp 640w, assets/gallery-iphone-18-pro-max-burgundy-1.webp 940w" sizes="(max-width:680px) 300px, 500px" alt="Бордовый iPhone 18 Pro Max, вид спереди и сзади" width="940" height="1112" fetchpriority="high"><div class="hero-product-label"><div><span class="eyebrow">БЛИЖЕ К КАЖДОМУ ДНЮ</span><a href="#/product/iphone-18-pro-max">iPhone 18 Pro Max ${icon('diagonal')}</a></div><span>от ${money(findProduct('iphone-18-pro-max').basePrice)}</span></div></div></section>
  <section class="home-selection section-space">${sectionTitle('ВЫБРАНО ДЛЯ ВАС','Найдётся своё.',true)}${categoryNav('Все устройства',true)}<div class="product-grid">${featuredIds.map(findProduct).map((p,i)=>card(p,i)).join('')}</div></section>
  <section class="editorial" data-reveal><div class="editorial-copy"><span class="eyebrow">МЕНЬШЕ ШУМА. БОЛЬШЕ ВАШЕГО.</span><h2>Включите<br>своё настроение.</h2><p>Музыка, которую хочется услышать заново.<br>И момент, который хочется продлить.</p><a class="button light" href="#/product/airpods-max-2">Познакомиться с AirPods Max 2 ${icon('arrow')}</a></div><div class="editorial-image"><span aria-hidden="true">звук.</span><img src="assets/gallery-airpods-max-2-midnight-1-small.webp" alt="AirPods Max 2 в цвете Тёмная ночь" loading="lazy"></div><span class="editorial-note">AirPods Max 2 / USB-C</span></section>
  ${carouselView()}
  ${homeSections()}
  <section class="quiet-section" data-reveal><span class="eyebrow">ПРОСТОЙ ПУТЬ К СВОЕМУ УСТРОЙСТВУ</span><h2>Меньше сложного.<br>Больше понятного.</h2><div class="value-grid"><div><span>01</span><h3>Выбрать своё</h3><p>Категории и короткие фильтры.<br>Нужная модель — без долгих поисков.</p></div><div><span>02</span><h3>Увидеть разницу</h3><p>Цвет, память и характеристики.<br>Все детали собраны в одном месте.</p></div><div><span>03</span><h3>Собрать вместе</h3><p>Любимые устройства в одной корзине.<br>С понятным составом и общей суммой.</p></div></div></section>`;
}

const sortOptions=[{value:'featured',label:'Наш выбор'},{value:'low',label:'Сначала дешевле'},{value:'high',label:'Сначала дороже'}];
function memoryFilter(){
  const visible=['iPhone','Mac','iPad'].includes(filters.category);
  const values=filters.category==='Mac'?['256','512','1 ТБ']:['128','256','512','1 ТБ','2 ТБ'];
  return visible?`<div class="memory-filter"><span class="filter-label">${filters.category==='Mac'?'Накопитель':'Память'}</span><div class="filter-pills" role="group" aria-label="Память в каталоге">${['',...values].map(v=>`<button type="button" data-action="filter-memory" data-value="${v}" aria-pressed="${filters.memory===v}">${v?(v.includes('ТБ')?v:v+' ГБ'):'Любая'}</button>`).join('')}</div></div>`:'';
}
function catalogView(params){
  filters={category:categories.includes(params.get('category'))?params.get('category'):'Все устройства',q:params.get('q')||'',min:params.get('min')||'',max:params.get('max')||'',memory:params.get('memory')||'',sort:params.get('sort')||'featured'};
  return `<section class="catalog-page"><div class="page-intro" data-reveal><div><span class="eyebrow">APPLE. ВАШ ВЫБОР.</span><h1>Хорошая компания.</h1></div><p>Для работы, вдохновения<br>и всего между ними.</p></div>${categoryNav(filters.category)}<div class="catalog-toolbar"><div class="toolbar-left"><button class="button filter-button" data-action="toggle-filters" aria-expanded="false" aria-controls="filter-panel">${icon('filter')}<span>Фильтры</span><span id="filter-count"></span></button><span id="results-count" role="status"></span></div><div class="toolbar-right"><div class="density-control" role="group" aria-label="Вид каталога"><button data-action="density" data-value="large" aria-pressed="${density==='large'}" aria-label="Крупные карточки"><span class="density-icon large"></span></button><button data-action="density" data-value="compact" aria-pressed="${density==='compact'}" aria-label="Компактные карточки">${icon('grid')}</button></div>${customSelect('sort','Сортировка',filters.sort,sortOptions)}</div></div><div class="filter-panel" id="filter-panel" hidden><div class="filter-content"><div class="filter-top"><span class="eyebrow">ТОЛЬКО ТО, ЧТО НУЖНО</span><button class="text-button" data-action="reset-filters">Сбросить всё ${icon('refresh')}</button></div><div class="filter-fields"><div class="price-filter"><span class="filter-label">Комфортная цена</span><div class="price-inputs"><label><span>от</span><input id="filter-min" aria-label="Цена от" type="text" inputmode="numeric" autocomplete="off" maxlength="9" placeholder="0" value="${esc(filters.min)}"><span>₽</span></label><span class="price-dash">—</span><label><span>до</span><input id="filter-max" aria-label="Цена до" type="text" inputmode="numeric" autocomplete="off" maxlength="9" placeholder="Любая" value="${esc(filters.max)}"><span>₽</span></label></div><div class="budget-presets"><button data-action="budget" data-max="30000">До 30 000</button><button data-action="budget" data-max="70000">До 70 000</button><button data-action="budget" data-max="100000">До 100 000</button></div></div><div id="memory-filter">${memoryFilter()}</div></div><p id="filter-error" class="field-error" role="status"></p></div></div><div id="active-filters" class="active-filters"></div><div id="search-summary"></div><div id="catalog-results" class="product-grid" data-density="${density}"></div><div class="catalog-footnote">Все устройства новые. Цены и доступность в этом прототипе демонстрационные.</div></section>`;
}
function updateCatalog(){
  if(!$('#catalog-results'))return;
  const grid=$('#catalog-results'); const previousHeight=grid.offsetHeight;
  const invalid=filters.min!==''&&filters.max!==''&&Number(filters.min)>Number(filters.max);
  const found=invalid?[]:filterProducts(filters);
  $('#filter-error').textContent=invalid?'Цена «от» должна быть меньше цены «до».':'';
  $('#results-count').textContent=`${found.length} ${found.length===1?'устройство':found.length>1&&found.length<5?'устройства':'устройств'}`;
  $('#filter-count').textContent=[filters.min,filters.max,filters.memory].filter(Boolean).length||'';
  rearrange(grid,()=>{grid.innerHTML=found.length?found.map((p,i)=>card(p,i,filters.memory)).join(''):`<div class="empty-state"><div class="empty-icon">${icon('search')}</div><h2>Пока ничего не нашлось</h2><p>${invalid?'Проверьте диапазон цены.':'Попробуйте другую модель или измените фильтры.'}</p><button class="button primary" data-action="reset-filters">Сбросить поиск и фильтры ${icon('arrow')}</button></div>`;});
  $('#search-summary').innerHTML=filters.q?`<div class="search-summary">По запросу «${esc(filters.q)}» <button class="icon-button" data-action="clear-search" aria-label="Очистить поиск">${icon('close')}</button></div>`:'';
  const clearSearch=$('.header-search .search-clear');if(clearSearch)clearSearch.hidden=!$('#global-search').value.trim();
  document.querySelectorAll('[data-action="filter-memory"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.value===filters.memory));
  document.querySelectorAll('[data-action="budget"]').forEach(b=>b.classList.toggle('active',filters.max===b.dataset.max&&filters.min===''));
  $('#active-filters').innerHTML=[['min',filters.min?'От '+money(Number(filters.min)):''],['max',filters.max?'До '+money(Number(filters.max)):''],['memory',filters.memory?filters.memory+' ГБ':'']].filter(([,v])=>v).map(([k,v])=>`<button data-action="remove-filter" data-key="${k}" aria-label="Убрать фильтр ${v}">${v} ${icon('close')}</button>`).join('');
  comparison.sync();
  const params=new URLSearchParams();Object.entries(filters).forEach(([k,v])=>{if(v&&v!=='Все устройства'&&v!=='featured')params.set(k,v);});
  history.replaceState(null,'',`#/catalog${params.size?'?'+params:''}`);
}
function segments(options,type,label){
  return `<div class="segment-control" role="radiogroup" aria-label="${label}" style="--segments:${options.length};--selected:${selection[type]}"><span class="segment-highlight" aria-hidden="true"></span>${options.map((o,i)=>`<button role="radio" aria-checked="${selection[type]===i}" tabindex="${selection[type]===i?0:-1}" data-action="option" data-kind="${type}" data-index="${i}" ${o.unavailable?'disabled title="Пока недоступно"':''}>${o.label}${o.unavailable?'<span class="option-unavailable">Нет в наличии</span>':''}</button>`).join('')}</div>`;
}
function productView(p,params){
  const requested=Number(params.get('option')||0);
  const option=Number.isInteger(requested)&&p.options[requested]&&!p.options[requested].unavailable?requested:0;
  const extra=Number(params.get('extra')||0),color=Number(params.get('color')||0);
  activeProduct=p;selection={option,extra:Number.isInteger(extra)&&p.extras?.[extra]?extra:0,color:Number.isInteger(color)&&p.colors[color]?color:0,qty:1};galleryIndex=0;
  return `<div class="breadcrumbs"><a href="#/catalog">Каталог</a><span>/</span><a href="#/catalog?category=${p.category}">${p.category}</a><span>/</span><span>${p.name}</span></div><section class="product-layout"><div class="product-visual" data-reveal><div class="product-stage ${p.imageClass}"><span class="stage-caption">APPLE / ${p.category.toUpperCase()}</span><button class="main-image-button" data-action="zoom" aria-label="Увеличить фото ${p.name}"><img id="product-image" src="${p.colors[selection.color].image}" alt="${p.name}, ${p.colors[selection.color].name}" width="940" height="1112"></button><button class="icon-button zoom-button" data-action="zoom" aria-label="Открыть изображение крупнее">${icon('zoom')}</button></div><div class="gallery-footer"><div class="thumbnails" role="group" aria-label="Фотографии товара">${galleryFor(p,selection.color).map((src,i)=>`<button class="thumbnail ${i===0?'active':''}" data-action="gallery" data-index="${i}" aria-label="${i===0?'Основное фото':i===1?'Фото 2':`Фото ${i+1}`}" aria-pressed="${i===0}"><img src="${src.replace('.webp','-thumb.webp')}" alt="" width="64" height="64" loading="lazy"></button>`).join('')}</div><span id="gallery-index">01 / ${String(galleryFor(p,selection.color).length).padStart(2,'0')}</span></div><div class="product-features">${p.features.map(f=>`<span>${f}</span>`).join('')}</div></div><div class="product-info" data-reveal data-delay="90"><span class="eyebrow">${p.eyebrow}</span><h1>${p.name}</h1><p class="product-description">${p.description}</p><div class="price-row" aria-live="polite" aria-atomic="true"><rolling-number id="product-price" value="${selectionTotal(p,selection)}"></rolling-number><span class="price-note" id="product-price-note">за 1 шт. · цена в прототипе</span></div><div class="option-block"><div class="option-label"><span>${p.optionLabel}</span>${p.options.length>1?`<button class="text-button help-button" data-action="option-help">Как выбрать ${icon('info')}</button>`:''}</div>${segments(p.options,'option',p.optionLabel)}</div>${p.extras?`<div class="option-block"><div class="option-label"><span>SIM-карта</span></div>${segments(p.extras,'extra','Формат SIM-карты')}</div>`:''}<div class="option-block color-block"><div class="option-label"><span>Цвет <strong id="color-label">${p.colors[selection.color].name}</strong></span></div>${colorDots(p,true)}</div><div class="purchase-row"><div class="quantity-control"><button data-action="product-qty" data-delta="-1" aria-label="Уменьшить количество" disabled>${icon('minus')}</button><rolling-number id="product-qty" plain value="1" aria-live="polite"></rolling-number><button data-action="product-qty" data-delta="1" aria-label="Увеличить количество">${icon('plus')}</button></div><button class="button primary add-to-cart" data-action="add-product">${icon('bag')}<span>В корзину</span>${icon('arrow')}</button></div>${comparison.button(p,selection,true)}<div class="product-availability"><span class="status-dot"></span> Новое устройство <span>Демонстрационное наличие</span></div><div class="delivery-note">${icon('box')}<div><strong>Доставка по России</strong><p>Способы, сроки и стоимость добавим<br>после уточнения условий магазина.</p></div></div><div class="specification-heading"><h2>Всё в деталях.</h2><span>${p.specs.length} характеристик</span></div>${p.specGroups.map(([title,rows])=>`<details class="product-details"><summary>${title} ${icon('plus')}</summary><dl>${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></details>`).join('')}<p class="spec-note">Автономность указана по тестам Apple и зависит от использования. Региональные функции могут отличаться. <a href="${p.specSource}" target="_blank" rel="noreferrer">Характеристики Apple ↗</a></p><details class="product-details"><summary>Комплектация и гарантия ${icon('plus')}</summary><p>Комплектация зависит от выбранной модели и региона поставки. Точные условия гарантии и комплект поставки будут указаны после подтверждения ассортимента.</p></details></div></section><section class="product-story" data-reveal><span class="eyebrow">${p.category.toUpperCase()} / КАЖДЫЙ ДЕНЬ</span><h2>${p.story}</h2><p>${p.storyText}</p></section><section class="related-section">${sectionTitle('ХОРОШО БЫТЬ ВМЕСТЕ','Ещё немного техники.',true)}<div class="product-grid">${newestProducts.filter(x=>x.id!==p.id).slice(0,4).map((p,i)=>card(p,i)).join('')}</div></section>`;
}

function studioView(){
  activeProduct=products[0];selection={option:1,extra:0,color:0,qty:1};
  return `<section class="studio-intro"><div><span class="eyebrow">ТЕХНОМИР / ДИЗАЙН-СИСТЕМА 01</span><h1>Всё начинается<br>с <span class="serif-word">деталей.</span></h1><p>Визуальный язык будущего магазина.<br>Шрифт, материалы и взаимодействия — в одном месте.</p></div><div class="studio-seal"><span>тм.</span><small>ПРОСТО. ТОЧНО. ВАШЕ.</small></div></section><nav class="studio-nav" aria-label="Разделы дизайн-системы">${[['foundation','01 Основа'],['type','02 Типографика'],['ui','03 Компоненты'],['motion','04 Движение']].map(([id,label])=>`<button class="pill" data-scroll="${id}">${label} ${icon('diagonal')}</button>`).join('')}<a class="button primary" href="#/">Открыть витрину ${icon('arrow')}</a></nav>
  <section class="studio-section" id="foundation"><div class="studio-section-title"><span>01 / ОСНОВА</span><h2>Тихая палитра.<br>Сильный характер.</h2><p>Белый оставляет пространство устройствам.<br>Чёрный расставляет акценты.</p></div><div class="palette">${[['#FFFFFF','Бумага','Основной фон'],['#F5F5F3','Фарфор','Поверхности'],['#E5E5E2','Контур','Разделители'],['#6B6B67','Графит','Вторичный текст'],['#111111','Чернила','Текст и действия']].map(([hex,name,role],i)=>`<div class="palette-item ${i>2?'on-dark':''}" style="background:${hex}"><span>${String(i+1).padStart(2,'0')}</span><div><strong>${name}</strong><small>${role}</small><code>${hex}</code></div></div>`).join('')}</div><div class="principle-strip"><span>Естественные цвета устройств</span><span>Предметные фотографии</span><span>Мягкое движение</span><span>Чёткая иерархия</span></div></section>
  <section class="studio-section type-section" id="type"><div class="studio-section-title"><span>02 / ТИПОГРАФИКА</span><h2>Один шрифт.<br>Много интонаций.</h2><p>Manrope · 400 / 500 / 600 / 700 / 800<br>Кириллица, латиница, аккуратные цифры.</p></div><div class="type-specimens"><div class="type-giant"><span>Aa Бб</span><small>Manrope / Геометрический гротеск</small></div><div class="type-scale"><div><span>Display / 72</span><strong>Просто ваша.</strong></div><div><span>Heading / 40</span><h3>ТехноМир на каждый день</h3></div><div><span>Body / 16</span><p>Работать, создавать и быть на связи. Всё нужное — в одном месте.</p></div><div><span>Numbers / 32</span><strong class="type-numbers">104 990 ₽</strong></div></div></div></section>
  <section class="studio-section" id="ui"><div class="studio-section-title"><span>03 / КОМПОНЕНТЫ</span><h2>Знакомые действия.<br>Продуманные детали.</h2><p>Кнопки можно нажимать.<br>Состояния — переключать.</p></div><div class="ui-specimens"><div class="specimen specimen-buttons"><span class="specimen-label">ДЕЙСТВИЯ / 48 PX</span><button class="button primary" data-action="demo-add">${icon('bag')}<span>В корзину</span>${icon('arrow')}</button><a class="button secondary" href="#/catalog">Смотреть каталог ${icon('arrow')}</a><button class="button primary" disabled>Нет в наличии</button><a class="arrow-link" href="#/product/iphone-16">Подробнее об устройстве ${icon('arrow')}</a><div class="icon-specimens">${['bag','filter','search','box','plus','check'].map(i=>`<span class="icon-button">${icon(i)}</span>`).join('')}</div></div><div class="specimen specimen-controls"><span class="specimen-label">ВЫБОР / СОСТОЯНИЯ</span><div class="studio-quantity"><span>Количество</span><div class="quantity-control"><button data-action="product-qty" data-delta="-1" aria-label="Уменьшить количество" disabled>${icon('minus')}</button><rolling-number id="product-qty" plain value="1" aria-live="polite"></rolling-number><button data-action="product-qty" data-delta="1" aria-label="Увеличить количество">${icon('plus')}</button></div></div><div class="option-label">Память</div>${segments(products[0].options,'option','Память')}<div class="option-label">Цвет <strong id="color-label">Белый</strong></div>${colorDots(products[0],true)}<label class="sample-input-label" for="sample-search">Поле поиска</label><form class="sample-search" role="search"><input id="sample-search" placeholder="Например, iPhone 16" name="q" maxlength="100"><button type="submit" aria-label="Найти устройство">${icon('search')}</button></form><span class="control-hint">Выбранное состояние заметно и без цвета.</span></div><div class="specimen-card">${card(products[0])}</div></div></section>
  <section class="studio-section" id="motion"><div class="studio-section-title"><span>04 / ДВИЖЕНИЕ</span><h2>Не просто видеть.<br>Чувствовать отклик.</h2><p>Попробуйте изменить память устройства.<br>Цена плавно перейдёт к новому значению.</p></div><div class="motion-lab"><div class="motion-preview"><span class="eyebrow">IPHONE 16 / ВЫБОР КОНФИГУРАЦИИ</span><div class="motion-price" aria-live="polite" aria-atomic="true"><rolling-number id="studio-price" value="84990"></rolling-number></div><div id="motion-segments">${segments(products[0].options,'option','Память для демонстрации анимации')}</div><p>Меняются цифры. Сохраняется ощущение целого.</p></div><div class="motion-notes"><div><span>01</span><strong>Цена с прокруткой</strong><p>Отдельные разряды движутся к новой сумме.</p></div><div><span>02</span><strong>Плавное выделение</strong><p>Подложка следует за выбранным вариантом.</p></div><div><span>03</span><strong>Мягкое появление</strong><p>Короткое движение и проявление без спешки.</p></div><button class="button secondary" data-action="replay-reveal">${icon('refresh')} Повторить появление</button></div></div><div class="reveal-demo" id="reveal-demo"><span>Меньше шума.</span><strong>Больше вашего.</strong></div><div class="motion-footer">Вдохновлено взаимодействиями <a href="https://uiarc.dev/" target="_blank" rel="noreferrer">UIArc ↗</a><span>Учитываем настройку «Уменьшение движения»</span></div></section><section class="studio-end"><span class="eyebrow">СЛЕДУЮЩИЙ ШАГ</span><h2>Посмотрим, как это<br>работает вместе?</h2><a class="button primary" href="#/">Открыть магазин ${icon('arrow')}</a></section>`;
}

function render(){
  cleanupReveal?.();cleanupStoreMotion?.();closeAllDialogs();closePopovers();clearTimeout(filterTimer);
  const raw=(location.hash.slice(1)||'/');
  const [path,query='']=raw.split('?');const params=new URLSearchParams(query);
  activeProduct=null;
  if(path==='/catalog'){main.innerHTML=catalogView(params);updateCatalog();document.title='Каталог — ТехноМир';$('#global-search').value=filters.q;}
  else if(path.startsWith('/product/')){const p=findProduct(path.split('/')[2]);main.innerHTML=p?productView(p,params):`<section class="empty-state page-empty"><h1>Устройство не найдено</h1><a class="button primary" href="#/catalog">Вернуться в каталог ${icon('arrow')}</a></section>`;document.title=p?`${p.name} — ТехноМир`:'Не найдено — ТехноМир';}
  else if(path==='/compare'){main.innerHTML=comparison.view();document.title='Сравнение — ТехноМир';}
  else if(path==='/checkout'){main.innerHTML=checkoutView(cart);document.title='Оформление — ТехноМир';restoreCheckout();}
  else if(path==='/help'){main.innerHTML=helpView();document.title='Доставка и помощь — ТехноМир';}
  else if(path==='/studio'){main.innerHTML=studioView();document.title='Дизайн-система — ТехноМир';}
  else{main.innerHTML=homeView();document.title='ТехноМир — на каждый день';}
  document.body.dataset.page=path==='/studio'?'studio':path.startsWith('/product/')?'product':path==='/catalog'?'catalog':'home';
  $('.nav-help').classList.toggle('nav-active',path==='/help');$('.nav-catalog').classList.toggle('nav-active',path==='/catalog');
  window.scrollTo({top:0,behavior:'instant'});
  refreshControls();
  main.querySelectorAll('.studio-section-title,.palette,.type-specimens,.specimen,.motion-lab,.studio-end,.category-tabs,.catalog-toolbar,.breadcrumbs,.product-features,.value-grid>div,.compare-page .page-intro,.compare-toolbar,.compare-picker,.checkout-page .page-intro,.local-notice,.checkout-layout,.help-page .page-intro,.help-layout').forEach(el=>el.setAttribute('data-reveal',''));
  main.focus({preventScroll:true});cleanupReveal=revealElements(main);cleanupStoreMotion=setupStoreMotion();comparison.sync(selection);
}
function toast(message,action=''){
  const el=$('#toast');
  const dialogs=Array.from(document.querySelectorAll('dialog[open]'));
  (dialogs.at(-1)||document.body).append(el);
  clearTimeout(toastTimer);el.innerHTML=`${icon('check')}<span>${esc(message)}</span>${action}`;el.inert=false;el.classList.add('show');
  toastTimer=setTimeout(()=>{el.classList.remove('show');el.inert=true;},4200);
}
function addLine(id,selected={option:0,extra:0,color:0,qty:1},button){
  const line={id,...selected};const p=findProduct(id);if(!p||p.options[line.option]?.unavailable)return;
  const existing=cart.find(x=>lineKey(x)===lineKey(line));
  if(existing&&existing.qty+line.qty>9){toast('В прототипе можно выбрать до 9 устройств одного варианта.');return;}
  if(existing)existing.qty+=line.qty;else cart.push(line);
  flyToCart(p.colors[line.color].image,button?.closest('.compare-product')?.querySelector('img')||$('#product-image')||button);
  saveCart();
  if(button){button.classList.add('added');const label=button.querySelector('span');if(label){label.textContent='Добавлено';setTimeout(()=>{if(button.isConnected){label.textContent='В корзину';button.classList.remove('added');}},1500);}}
  toast(`${p.name} добавлен в корзину`,`<button data-action="open-cart">Открыть ${icon('arrow')}</button>`);
}
function updateSelection(){
  const p=activeProduct;if(!p)return;
  document.querySelectorAll('.segment-control').forEach(group=>{
    const kind=group.querySelector('[data-kind]')?.dataset.kind;if(!kind)return;
    group.style.setProperty('--selected',selection[kind]);
    group.querySelectorAll('[role=radio]').forEach(btn=>{const selected=Number(btn.dataset.index)===selection[kind];btn.setAttribute('aria-checked',String(selected));btn.tabIndex=selected?0:-1;});
  });
  document.querySelectorAll('.interactive-dots button').forEach(btn=>{const checked=Number(btn.dataset.index)===selection.color;btn.classList.toggle('selected',checked);btn.setAttribute('aria-checked',String(checked));btn.tabIndex=checked?0:-1;});
  if($('#color-label'))$('#color-label').textContent=p.colors[selection.color].name;
  if(document.body.dataset.page==='product'){
    const params=new URLSearchParams();['option','extra','color'].forEach(k=>{if(selection[k])params.set(k,selection[k]);});
    history.replaceState(null,'',productHref(p.id)+(params.size?'?'+params:''));
  }
  const price=selectionTotal(p,selection);
  if($('#product-price-note'))$('#product-price-note').textContent=`за ${selection.qty} шт. · цена в прототипе`;
  $('#product-price')?.setAttribute('value',price);$('#studio-price')?.setAttribute('value',price);comparison.sync(selection);
}
function showGallery(index){
  if(!activeProduct||!$('#product-image'))return;
  const photos=galleryFor(activeProduct,selection.color);galleryIndex=Math.min(index,photos.length-1);
  const color=activeProduct.colors[selection.color];
  $('.stage-caption').textContent=activeProduct.category.toUpperCase()+' / '+color.name.toUpperCase();
  animateImage($('#product-image'),photos[galleryIndex],activeProduct.name+', '+color.name+', фото '+(galleryIndex+1));
  $('.product-stage').classList.toggle('alternate-view',galleryIndex>0);
  $('.product-stage').classList.remove('detail-view');
  document.querySelectorAll('.thumbnail').forEach((btn,i)=>{btn.classList.toggle('active',i===galleryIndex);btn.setAttribute('aria-pressed',String(i===galleryIndex));$('img',btn).src=photos[i].replace('.webp','-thumb.webp');});
  $('#gallery-index').textContent=String(galleryIndex+1).padStart(2,'0')+' / '+String(photos.length).padStart(2,'0');
}
function renderCart(){
  const previousQuantities=new Map([...document.querySelectorAll('.cart-line')].map(row=>[row.dataset.key,$('rolling-number[plain]',row)?.getAttribute('value')]));
  const previousCount=$('#drawer-count')?.getAttribute('value');
  const total=cartTotal(cart);const previousTotal=$('#cart-total')?.getAttribute('value');
  $('#cart-content').innerHTML=`<div class="drawer-heading"><div><span class="eyebrow">ВАШ ВЫБОР</span><h2 id="cart-title">Корзина <rolling-number id="drawer-count" plain value="${previousCount??cartCount(cart)}"></rolling-number></h2></div><button class="icon-button" data-action="close-cart" aria-label="Закрыть корзину">${icon('close')}</button></div>${lastRemoved?'<div class="cart-undo" role="status"><span>Товар удалён</span><button class="text-button" data-action="undo-remove">Отменить</button></div>':''}${cart.length?`<div class="cart-lines">${cart.map(line=>{
    const p=findProduct(line.id);return `<article class="cart-line" data-key="${lineKey(line)}"><a class="cart-image" href="${productHref(p.id)}?option=${line.option}&extra=${line.extra}&color=${line.color}"><img src="${p.colors[line.color].image}" alt="${p.name}"></a><div class="cart-line-details"><div class="cart-line-heading"><a href="${productHref(p.id)}?option=${line.option}&extra=${line.extra}&color=${line.color}">${p.name}</a><button class="icon-button remove-line" data-action="remove-line" data-key="${lineKey(line)}" aria-label="Удалить ${p.name}, ${p.options[line.option].label}, ${p.colors[line.color].name}">${icon('close')}</button></div><p>${p.options[line.option].label} · ${p.colors[line.color].name}${p.extras?'<br>'+p.extras[line.extra].label:''}</p><div class="cart-line-bottom"><div class="quantity-control small"><button data-action="cart-qty" data-key="${lineKey(line)}" data-delta="-1" aria-label="Уменьшить количество ${p.name}" ${line.qty===1?'disabled':''}>${icon('minus')}</button><rolling-number class="line-qty" plain value="${previousQuantities.get(lineKey(line))??line.qty}"></rolling-number><button data-action="cart-qty" data-key="${lineKey(line)}" data-delta="1" aria-label="Увеличить количество ${p.name}" ${line.qty===9?'disabled':''}>${icon('plus')}</button></div><strong>${money(priceOf(p,line.option,line.extra)*line.qty)}</strong></div></div></article>`;
  }).join('')}</div><div class="cart-summary"><div class="cart-subtotal"><span>Товары (${cartCount(cart)})</span><span>${money(total)}</span></div><div class="cart-subtotal muted"><span>Доставка</span><span>Уточняется</span></div><div class="cart-total"><span>Итого</span><rolling-number id="cart-total" value="${previousTotal??total}"></rolling-number></div><button class="button primary checkout-button" data-action="checkout">К оформлению ${icon('arrow')}</button><p class="cart-demo-note">Локальный прототип. Оплата не подключена.</p></div>`:`<div class="cart-empty"><span class="empty-icon">${icon('bag')}</span><h3>Здесь будет ваша техника</h3><p>Выберите то, что сделает<br>каждый день немного лучше.</p><a class="button primary" href="#/catalog">Найти своё ${icon('arrow')}</a></div>`}`;
  requestAnimationFrame(()=>{cart.forEach(line=>{const row=[...document.querySelectorAll('.cart-line')].find(r=>r.dataset.key===lineKey(line));$('.line-qty',row||document)?.setAttribute('value',line.qty);});$('#drawer-count')?.setAttribute('value',cartCount(cart));});
  if($('#cart-total'))requestAnimationFrame(()=>$('#cart-total')?.setAttribute('value',total));
}
function openDialog(dialog){if(!dialog.open){dialog.showModal();document.body.classList.add('modal-open');}}
function closeDialog(dialog){
  if(!dialog.open||dialog.dataset.closing)return;
  if(reducedMotion()){dialog.close();document.body.classList.toggle('modal-open',!!$('dialog[open]'));return;}
  dialog.dataset.closing='true';
  const animation=dialog.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:dialog.id==='cart-dialog'?'translateX(30px)':'translateY(12px)'}],{duration:160,easing:'ease-in',fill:'forwards'});
  animation.finished.finally(()=>{dialog.close();animation.cancel();delete dialog.dataset.closing;document.body.classList.toggle('modal-open',!!$('dialog[open]'));});
}
function closeAllDialogs(){document.querySelectorAll('dialog[open]').forEach(d=>d.close());document.body.classList.remove('modal-open');}
function infoDialog(title,text,extra=''){$('#info-content').innerHTML=`<div class="info-heading"><span class="eyebrow">ТЕХНОМИР / В ДЕТАЛЯХ</span><button class="icon-button" data-action="close-info" aria-label="Закрыть">${icon('close')}</button></div><h2 id="info-title">${title}</h2><p>${text}</p>${extra}<button class="button primary" data-action="close-info">Понятно ${icon('check')}</button>`;openDialog($('#info-dialog'));}

document.addEventListener('click',event=>{
  if(event.target.closest('.skip-link')){event.preventDefault();main.focus();main.scrollIntoView({block:'start'});return;}
  if(event.target.closest('dialog a[href^="#/"]'))closeAllDialogs();
  const categoryLink=event.target.closest('[data-local-category]');
  if(categoryLink&&(document.body.dataset.page==='catalog'||categoryLink.dataset.localCategory==='home'&&document.body.dataset.page==='home')){
    event.preventDefault();const category=categoryLink.dataset.category;const nav=categoryLink.closest('.category-tabs');
    nav.querySelectorAll('.category-tab').forEach(a=>{const active=a===categoryLink;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});
    if(document.body.dataset.page==='catalog'){filters.category=category;filters.memory='';$('#memory-filter').innerHTML=memoryFilter();updateCatalog();}
    else{const grid=$('.home-selection .product-grid');rearrange(grid,()=>{grid.innerHTML=(category==='Все устройства'?featuredIds.map(findProduct):newestProducts.filter(p=>p.category===category)).slice(0,4).map((p,i)=>card(p,i)).join('');});comparison.sync();}
    return;
  }
  const scrollButton=event.target.closest('[data-scroll]');if(scrollButton){$('#'+scrollButton.dataset.scroll)?.scrollIntoView({behavior:reducedMotion()?'instant':'smooth',block:'start'});return;}
  const button=event.target.closest('[data-action]');if(!button)return;
  const action=button.dataset.action;
  if(action==='density'){rearrange($('#catalog-results'),()=>{density=button.dataset.value;$('#catalog-results').dataset.density=density;});document.querySelectorAll('[data-action="density"]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.value===density));try{localStorage.setItem('technomir-density',density);}catch{}return;}
  if(action==='compare-iphones'){comparison.replace([{id:'iphone-18-pro'},{id:'iphone-18-pro-max'}]);location.hash='#/compare';return;}
  if(action.startsWith('compare-')){
    const onPage=location.hash.startsWith('#/compare');
    if(action==='compare-toggle')comparison.add(button.dataset.id,button.dataset.current?selection:{option:Number(button.dataset.option)||0,extra:0,color:0});
    else if(action==='compare-add')comparison.add(button.dataset.id,undefined,false);
    else if(action==='compare-remove')comparison.remove(button.dataset.id);
    else if(action==='compare-clear')comparison.clear();
    else if(action==='compare-differences')comparison.toggleDifferences();
    else if(action==='compare-cart'){const line=comparison.get().find(l=>l.id===button.dataset.id);if(line)addLine(line.id,{...line,qty:1},button);return;}
    if(onPage){const scroll=window.scrollY;main.innerHTML=comparison.view();comparison.sync();window.scrollTo({top:scroll,behavior:'instant'});const focusTarget=action==='compare-differences'?'[data-action="compare-differences"]':'.compare-picker button,.compare-remove';$(focusTarget,main)?.focus({preventScroll:true});}
    else comparison.sync(selection);return;
  }
  if(action==='edit-checkout'){main.innerHTML=checkoutView(cart);restoreCheckout();main.focus();window.scrollTo({top:0,behavior:'instant'});return;}
  if(action==='open-cart'){renderCart();openDialog($('#cart-dialog'));$('#toast').classList.remove('show');$('#toast').inert=true;}
  else if(action==='close-cart')closeDialog($('#cart-dialog'));
  else if(action==='close-image')closeDialog($('#image-dialog'));
  else if(action==='close-info')closeDialog($('#info-dialog'));
  else if(action==='about')infoDialog('Знакомимся с «ТехноМиром».','Это локальная версия магазина. Здесь можно выбрать устройство, сравнить модели, собрать корзину и пройти пробное оформление. Товары, цены и наличие показывают будущий сценарий; заказы не отправляются и деньги не списываются.','<a class="arrow-link info-studio-link" href="#/studio">Посмотреть дизайн-систему '+icon('arrow')+'</a>');
  else if(action==='toggle-filters'){
    const panel=$('#filter-panel');const open=button.getAttribute('aria-expanded')!=='true';animateDisclosure(panel,open);button.setAttribute('aria-expanded',String(open));button.classList.toggle('active',open);

  }
  else if(action==='reset-filters'){
    filters={...filters,q:'',min:'',max:'',memory:'',sort:'featured'};['filter-min','filter-max','filter-memory'].forEach(id=>{if($('#'+id))$('#'+id).value='';});$('#global-search').value='';$('.custom-select').outerHTML=customSelect('sort','Сортировка','featured',sortOptions);updateCatalog();
  }
  else if(action==='filter-memory'){filters.memory=button.dataset.value;updateCatalog();}
  else if(action==='budget'){filters.min='';filters.max=button.dataset.max;$('#filter-min').value='';$('#filter-max').value=filters.max;updateCatalog();}
  else if(action==='remove-filter'){filters[button.dataset.key]='';const input=$('#filter-'+button.dataset.key);if(input)input.value='';updateCatalog();}
  else if(action==='clear-search'){filters.q='';$('#global-search').value='';updateCatalog();}
  else if(action==='option'){selection[button.dataset.kind]=Number(button.dataset.index);updateSelection();}
  else if(action==='color'){selection.color=Number(button.dataset.index);updateSelection();showGallery(galleryIndex);}
  else if(action==='gallery')showGallery(Number(button.dataset.index));
  else if(action==='zoom'){
    $('#lightbox-image').src=$('#product-image').src;$('#lightbox-image').alt=$('#product-image').alt;$('.close-image').innerHTML=icon('close');openDialog($('#image-dialog'));
  }
  else if(action==='product-qty'){
    selection.qty=Math.max(1,Math.min(9,selection.qty+Number(button.dataset.delta)));$('#product-qty').setAttribute('value',selection.qty);
    document.querySelectorAll('[data-action="product-qty"]').forEach(btn=>btn.disabled=Number(btn.dataset.delta)<0?selection.qty===1:selection.qty===9);updateSelection();
  }
  else if(action==='add-product')addLine(activeProduct.id,{...selection},button);
  else if(action==='demo-add')addLine('iphone-16',{...selection,qty:1},button);
  else if(action==='cart-qty'){
    const line=cart.find(l=>lineKey(l)===button.dataset.key);if(!line)return;
    line.qty=Math.max(1,Math.min(9,line.qty+Number(button.dataset.delta)));saveCart();renderCart();
    const next=Array.from(document.querySelectorAll('[data-action="cart-qty"]')).find(b=>b.dataset.key===button.dataset.key&&b.dataset.delta===button.dataset.delta&&!b.disabled);(next||$('.drawer-heading button')).focus?.({preventScroll:true});
  }
  else if(action==='remove-line'){
    const line=cart.find(l=>lineKey(l)===button.dataset.key);if(!line)return;lastRemoved={...line};
    const row=button.closest('.cart-line');const animation=reducedMotion()?null:row.animate([{opacity:1,transform:'translateX(0)',height:row.offsetHeight+'px'},{opacity:0,transform:'translateX(20px)',height:'0px',paddingTop:0,paddingBottom:0}],{duration:240,fill:'forwards',easing:'ease-in-out'});
    const remove=()=>{cart=cart.filter(l=>lineKey(l)!==lineKey(line));saveCart();renderCart();$('.drawer-heading button')?.focus();};if(animation)animation.finished.then(remove);else remove();
  }
  else if(action==='undo-remove'){if(lastRemoved){cart=sanitizeCart([...cart,lastRemoved]);lastRemoved=null;saveCart();renderCart();$('.drawer-heading button')?.focus();}}
  else if(action==='checkout'){closeAllDialogs();if(location.hash==='#/checkout'){main.innerHTML=checkoutView(cart);restoreCheckout();}else location.hash='#/checkout';}
  else if(action==='option-help')infoDialog('Сколько памяти выбрать?',activeProduct.category==='Mac'?'Оперативная память помогает работать с несколькими приложениями, а SSD хранит файлы. В обозначении «16 / 512 ГБ» первое число — оперативная память, второе — объём накопителя.':'Больше памяти — больше места для фотографий, видео и приложений. Посмотрите, сколько места занято на вашем текущем устройстве, и оставьте запас для новых файлов.');
  else if(action==='replay-reveal'){if(!reducedMotion())$('#reveal-demo').animate([{opacity:0,transform:'translateY(20px)',filter:'blur(10px)'},{opacity:1,transform:'translateY(0)',filter:'blur(0)'}],{duration:850,easing:'cubic-bezier(.16,1,.3,1)'});}
});
function restoreCheckout(){for(const [key,value] of Object.entries(checkoutDraft)){const el=$('#order-'+key);if(el)el.value=value;}}
function refreshCheckout(){if(location.hash==='#/checkout'&&$('#checkout-form')){checkoutDraft=Object.fromEntries(new FormData($('#checkout-form')));main.innerHTML=checkoutView(cart);restoreCheckout();}}
document.addEventListener('submit',event=>{
  if(event.target.id==='checkout-form'){event.preventDefault();checkoutDraft=Object.fromEntries(new FormData(event.target));const errors=validateCheckout(checkoutDraft);event.target.querySelectorAll('input').forEach(input=>{input.setAttribute('aria-invalid',!!errors[input.name]);$('#error-'+input.name).textContent=errors[input.name]||'';});if(Object.keys(errors).length){$('#checkout-error').textContent='Проверьте отмеченные поля.';$('#order-'+Object.keys(errors)[0]).focus();return;}if(!cart.length){render();return;}main.innerHTML=orderPreview(cart,checkoutDraft);main.focus();window.scrollTo({top:0,behavior:'instant'});return;}
  if(event.target.matches('.header-search,.sample-search')){event.preventDefault();closePopovers();const q=new FormData(event.target).get('q').trim();const next='#/catalog'+(q?'?q='+encodeURIComponent(q):'');if(location.hash===next)render();else location.hash=next;}
});
let filterTimer;
document.addEventListener('input',event=>{
  if(event.target.closest('#checkout-form')){checkoutDraft[event.target.name]=event.target.value;event.target.removeAttribute('aria-invalid');const error=$('#error-'+event.target.name);if(error)error.textContent='';$('#checkout-error').textContent='';}
  if(['filter-min','filter-max'].includes(event.target.id)){const cleaned=event.target.value.replace(/\D/g,'');event.target.value=cleaned;filters[event.target.id==='filter-min'?'min':'max']=cleaned;clearTimeout(filterTimer);filterTimer=setTimeout(updateCatalog,160);}
});
document.addEventListener('filter-select',event=>{filters.sort=event.detail.value;updateCatalog();});

document.addEventListener('keydown',event=>{
  const group=event.target.closest('[role="radiogroup"]');if(!group||!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
  event.preventDefault();const buttons=Array.from(group.querySelectorAll('[role="radio"]:not(:disabled)'));let index=buttons.indexOf(event.target);
  index=event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+(['ArrowRight','ArrowDown'].includes(event.key)?1:-1)+buttons.length)%buttons.length;buttons[index].focus();buttons[index].click();
});
document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.addEventListener('close',()=>{if(dialog.id==='cart-dialog')refreshCheckout();if(dialog.contains($('#toast'))){$('#toast').classList.remove('show');$('#toast').inert=true;document.body.append($('#toast'));}});
  dialog.addEventListener('cancel',e=>{e.preventDefault();closeDialog(dialog);});
  dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog(dialog);});
});
window.addEventListener('hashchange',render);
window.addEventListener('storage',event=>{if(event.key===COMPARE_KEY){comparison.reload();if(location.hash.startsWith('#/compare')){main.innerHTML=comparison.view();comparison.sync();}}if(event.key===CART_KEY){try{cart=sanitizeCart(JSON.parse(event.newValue||'[]'));updateCartBadge();if($('#cart-dialog').open)renderCart();refreshCheckout();}catch{}}});
setupNavigation();updateCartBadge();render();

const backToTop=document.querySelector('.back-to-top');
let topFrame=0;
const syncBackToTop=()=>{const visible=window.scrollY>Math.max(600,window.innerHeight*.9);backToTop.classList.toggle('is-visible',visible);backToTop.inert=!visible;topFrame=0;};
window.addEventListener('scroll',()=>{if(!topFrame)topFrame=requestAnimationFrame(syncBackToTop);},{passive:true});
backToTop.addEventListener('click',()=>{document.querySelector('.site-header .wordmark').focus({preventScroll:true});window.scrollTo({top:0,behavior:reducedMotion()?'instant':'smooth'});});
syncBackToTop();
