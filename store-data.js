import { findProduct, sanitizeCart, priceOf, money } from './catalog.js';

export function sanitizeComparison(raw){
  const clean=sanitizeCart(Array.isArray(raw)?raw.map(l=>({...l,qty:1})):[]),seen=new Set();
  const category=clean.length?findProduct(clean[0].id).category:null;
  return clean.filter(l=>{if(seen.has(l.id)||findProduct(l.id).category!==category)return false;seen.add(l.id);return true;}).slice(0,3);
}
export function comparisonRows(lines){
  const ps=lines.map(l=>findProduct(l.id));if(!ps.length)return [];
  const configuration=[['Цена',lines.map((l,i)=>money(priceOf(ps[i],l.option,l.extra)))],['Конфигурация',lines.map((l,i)=>ps[i].options[l.option].label)],['Цвет',lines.map((l,i)=>ps[i].colors[l.color].name)]];
  if(ps.some(p=>p.extras))configuration.push(['SIM-карта',lines.map((l,i)=>ps[i].extras?.[l.extra]?.label||'—')]);
  const keys=[...new Set(ps.flatMap(p=>p.specs.map(([key])=>key)))];
  return [...configuration,...keys.map(key=>[key,ps.map(p=>p.specs.find(([k])=>k===key)?.[1]||'—')])].map(([label,values])=>({label,values,different:new Set(values).size>1}));
}
export function validateCheckout(values){
  const errors={};
  if((values.name||'').trim().length<2)errors.name='Укажите имя получателя.';
  const phone=(values.phone||'').replace(/\D/g,'');
  if(!/^(?:[78]\d{10}|\d{10})$/.test(phone))errors.phone='Укажите российский номер: +7 и 10 цифр.';
  if(values.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))errors.email='Проверьте адрес электронной почты.';
  if((values.city||'').trim().length<2)errors.city='Укажите город в России.';
  if((values.address||'').trim().length<5)errors.address='Укажите улицу, дом и квартиру, если есть.';
  return errors;
}
