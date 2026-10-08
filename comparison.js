import { newestProducts, findProduct, sanitizeCart, priceOf, money, lineKey } from './catalog.js';
import { icon, escapeHTML as esc } from './components.js';

export const COMPARE_KEY='technomir-compare-v1';
import { sanitizeComparison, comparisonRows } from './store-data.js';
export function createComparison(notify){
  let lines=[];let differences=false;
  try{lines=sanitizeComparison(JSON.parse(localStorage.getItem(COMPARE_KEY)||'[]'));}catch{}
  const get=()=>lines;
  function button(p,variant={option:0,extra:0,color:0},current=false){
    const found=lines.find(l=>l.id===p.id),same=found&&lineKey(found)===lineKey({id:p.id,...variant});
    return `<button class="compare-button ${found?'is-selected':''}" data-action="compare-toggle" data-id="${p.id}" data-option="${variant.option}" ${current?'data-current="true"':''} aria-pressed="${!!same}">${icon('compare')}<span>${same?'В сравнении':found?'Обновить вариант':'Сравнить'}</span><span class="sr-only"> ${esc(p.name)}</span></button>`;
  }
  function sync(current){
    document.querySelectorAll('[data-action="compare-toggle"]').forEach(btn=>{
      const line={id:btn.dataset.id,option:Number(btn.dataset.option)||0,extra:0,color:0,...(btn.dataset.current?current||{}:{})};
      const found=lines.find(l=>l.id===line.id),same=found&&lineKey(found)===lineKey(line);
      btn.classList.toggle('is-selected',!!found);btn.setAttribute('aria-pressed',String(!!same));btn.querySelector('span').textContent=same?'В сравнении':found?'Обновить вариант':'Сравнить';
    });
    document.querySelector('#compare-count').textContent=lines.length;
    const tray=document.querySelector('#compare-tray'),show=lines.length>0&&!location.hash.startsWith('#/compare')&&!location.hash.startsWith('#/checkout');
    tray.hidden=!show;document.body.classList.toggle('has-compare-tray',show);
    tray.innerHTML=show?`<div class="compare-miniatures" aria-hidden="true">${lines.map(l=>`<img src="${findProduct(l.id).colors[l.color].image}" alt="">`).join('')}</div><div class="compare-tray-text"><strong>${lines.length} из 3 устройств</strong><span>${lines.map(l=>findProduct(l.id).name).join(' · ')}</span></div><a class="button primary" href="#/compare">Сравнить ${icon('arrow')}</a><button class="icon-button" data-action="compare-clear" aria-label="Очистить сравнение">${icon('close')}</button>`:'';
  }
  function save(current){try{localStorage.setItem(COMPARE_KEY,JSON.stringify(lines));}catch{}sync(current);}
  function add(id,variant={option:0,extra:0,color:0},toggle=true){
    const clean=sanitizeComparison([{id,...variant}])[0];if(!clean)return;
    const index=lines.findIndex(l=>l.id===id);
    if(index>=0){if(toggle&&lineKey(lines[index])===lineKey(clean)){lines.splice(index,1);notify('Устройство убрано из сравнения');}else{lines[index]=clean;notify('Вариант в сравнении обновлён');}}
    else {
      if(lines.length&&findProduct(lines[0].id).category!==findProduct(id).category){notify('Сравнивайте устройства одной категории. Очистите текущий список, чтобы сменить категорию.');return;}
      if(lines.length===3){notify('Можно сравнить до 3 устройств. Уберите одно, чтобы добавить другое.');return;}
      lines.push(clean);notify(`${findProduct(id).name} добавлен к сравнению`);
    }
    save(variant);
  }
  function picker(){
    const category=lines.length?findProduct(lines[0].id).category:null;
    const available=newestProducts.filter(p=>(!category||p.category===category)&&!lines.some(l=>l.id===p.id));
    if(lines.length===3)return '';
    return `<section class="compare-picker"><div><span class="eyebrow">${lines.length?'ДОБАВИТЬ К СРАВНЕНИЮ':'С ЧЕГО НАЧНЁМ?'}</span><h2>${lines.length?'Посмотрим рядом.':'Выберите первое устройство.'}</h2><p>${lines.length?'До трёх моделей одной категории.':'iPhone, Mac, iPad или AirPods — сравниваем внутри категории.'}</p></div><div class="compare-candidates">${available.length?available.map(p=>`<button data-action="compare-add" data-id="${p.id}"><img src="${p.image}" alt=""><span><strong>${p.name}</strong><small>от ${money(p.basePrice)}</small></span>${icon('plus')}</button>`).join(''):'<p>Все доступные модели этой категории уже в сравнении.</p>'}</div></section>`;
  }
  function view(){
    const rows=comparisonRows(lines).filter(r=>!differences||r.different);
    return `<section class="compare-page"><div class="page-intro"><div><span class="eyebrow">ДЕТАЛИ РЕШАЮТ</span><h1>Увидеть разницу.</h1></div><p>Всё важное — рядом.<br>Выбор остаётся за вами.</p></div>${lines.length?`<div class="compare-toolbar"><button class="switch-control" role="switch" aria-checked="${differences}" data-action="compare-differences" ${lines.length<2?'disabled':''}><span class="switch-track"><i></i></span>Только различия</button><button class="text-button" data-action="compare-clear">Очистить ${icon('close')}</button></div><div class="compare-scroll" tabindex="0" role="region" aria-label="Таблица сравнения устройств"><table class="comparison-table" style="--columns:${lines.length}"><caption class="sr-only">Характеристики выбранных устройств и конфигураций</caption><thead><tr><th scope="col" class="compare-axis"><span class="eyebrow">${findProduct(lines[0].id).category}</span><p>${lines.length<2?'Добавьте ещё одну модель ниже.':'Сравните то, что важно именно вам.'}</p><small>На узком экране<br>листайте таблицу →</small></th>${lines.map(l=>{const p=findProduct(l.id),href=`#/product/${p.id}?option=${l.option}&extra=${l.extra}&color=${l.color}`;return `<th scope="col"><div class="compare-product"><button class="icon-button compare-remove" data-action="compare-remove" data-id="${p.id}" aria-label="Убрать ${p.name} из сравнения">${icon('close')}</button><a href="${href}"><img src="${p.colors[l.color].image}" alt="${p.name}, ${p.colors[l.color].name}"></a><a class="compare-product-name" href="${href}">${p.name}</a><p>${p.options[l.option].label} · ${p.colors[l.color].name}</p><strong>${money(priceOf(p,l.option,l.extra))}</strong><button class="button primary" data-action="compare-cart" data-id="${p.id}">${icon('bag')}<span>В корзину</span></button><a class="text-button" href="${href}">Изменить вариант ${icon('arrow')}</a></div></th>`;}).join('')}</tr></thead><tbody>${rows.map(r=>`<tr class="${r.different?'is-different':''}"><th scope="row">${r.label}${r.different?'<span class="difference-dot" aria-label="Различается"></span>':''}</th>${r.values.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>${!rows.length?'<p class="comparison-empty">В выбранных характеристиках различий нет.</p>':''}</div><p class="spec-note">Цены демонстрационные. Автономность — до указанного времени по тестам Apple; фактическое время зависит от использования. Региональные функции могут отличаться.</p><div class="compare-sources">${lines.map(l=>{const p=findProduct(l.id);return `<a href="${p.specSource}" target="_blank" rel="noreferrer">Характеристики ${p.name} у Apple ↗</a>`;}).join('')}</div>`:''}${picker()}</section>`;
  }
  function remove(id){lines=lines.filter(l=>l.id!==id);if(lines.length<2)differences=false;save();}
  function clear(){lines=[];differences=false;save();}
  return {get,button,sync,add,remove,clear,view,replace(items){lines=sanitizeComparison(items);differences=false;save();},toggleDifferences(){differences=!differences;},reload(){try{lines=sanitizeComparison(JSON.parse(localStorage.getItem(COMPARE_KEY)||'[]'));}catch{lines=[];}sync();}};
}
