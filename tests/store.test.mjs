import test from 'node:test';
import assert from 'node:assert/strict';
import {sanitizeComparison,comparisonRows,validateCheckout} from '../store-data.js';
import {products} from '../catalog.js';

test('comparison rejects invalid variants, duplicates and mixed categories',()=>{
  const result=sanitizeComparison([{id:'iphone-16',option:1,color:2,extra:1},{id:'iphone-16'},{id:'missing'},{id:'iphone-16-plus',option:2},{id:'macbook-air-13'},{id:'iphone-17'}]);
  assert.deepEqual(result.map(l=>l.id),['iphone-16','iphone-17']);
  assert.deepEqual(result[0],{id:'iphone-16',option:1,color:2,extra:1,qty:1});
  assert.deepEqual(sanitizeComparison(null),[]);
});
test('comparison price and configuration reflect the selected SKU',()=>{
  const rows=comparisonRows(sanitizeComparison([{id:'iphone-16',option:1,extra:1,color:2},{id:'iphone-17',option:1}]));
  assert.deepEqual(rows.find(r=>r.label==='Цена').values,['87 990 ₽','114 990 ₽']);
  assert.deepEqual(rows.find(r=>r.label==='Конфигурация').values,['256 ГБ','512 ГБ']);
  assert.deepEqual(rows.find(r=>r.label==='SIM-карта').values,['nano-SIM + eSIM','eSIM']);
  assert.equal(rows.find(r=>r.label==='Процессор').different,true);
  assert.equal(rows.find(r=>r.label==='Основная камера').different,false);
  assert.deepEqual(comparisonRows([]),[]);
});
test('single device has no false differences and all models have unique spec keys',()=>{
  assert.ok(comparisonRows(sanitizeComparison([{id:'iphone-16'}])).every(r=>!r.different));
  for(const p of products){assert.ok(p.specs.length>=14);assert.equal(new Set(p.specs.map(([k])=>k)).size,p.specs.length);assert.match(p.specSource,/^https:\/\/(support\.apple\.com|www\.apple\.com)\//);}
});
test('checkout validates recipient data before local preview',()=>{
  assert.deepEqual(Object.keys(validateCheckout({})),['name','phone','city','address']);
  const valid={name:'Тест',phone:'+7 (999) 123-45-67',city:'Москва',address:'Тестовая, 1'};
  assert.deepEqual(validateCheckout(valid),{});
  assert.ok(validateCheckout({...valid,phone:'123'}).phone);
  assert.ok(validateCheckout({...valid,email:'test@'}).email);
  assert.deepEqual(validateCheckout({...valid,phone:'89991234567',email:'test@example.com'}),{});
});

test('new Pro comparison preserves selected color and storage and exposes useful differences',()=>{
  const lines=sanitizeComparison([{id:'iphone-18-pro',option:1},{id:'iphone-18-pro-max',option:3,color:3}]);
  assert.equal(lines.length,2);
  const rows=comparisonRows(lines);
  assert.deepEqual(rows.find(r=>r.label==='Конфигурация').values,['512 ГБ','2 ТБ']);
  assert.deepEqual(rows.find(r=>r.label==='Вес').values,['211 г','249 г']);
  assert.equal(rows.find(r=>r.label==='Дисплей').different,true);
  assert.equal(rows.find(r=>r.label==='Воспроизведение видео').different,true);
  assert.equal(rows.find(r=>r.label==='Процессор').different,false);
});
