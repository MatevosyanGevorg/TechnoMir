import test from 'node:test';
import assert from 'node:assert/strict';
import {products,newestProducts,latestByCategory,selectionTotal,findProduct,priceOf,filterProducts,sanitizeCart,lineKey,cartTotal,cartCount,galleryFor} from '../catalog.js';
import { access } from 'node:fs/promises';

test('configuration price includes storage and SIM option',()=>{
  const phone=findProduct('iphone-16');
  assert.equal(priceOf(phone,1,1),87990);
  assert.equal(priceOf(phone,2,0),101990);
});
test('category, query and price filters work together',()=>{
  assert.deepEqual(filterProducts({category:'iPhone',q:'айфон',min:'80000',max:'90000'}).map(p=>p.id),['iphone-16-plus']);
  assert.equal(filterProducts({q:'несуществующая модель'}).length,0);
  assert.equal(filterProducts({category:'AirPods',max:'20000'})[0].id,'airpods-4');
});
test('sorting and unavailable configurations are handled',()=>{
  const ordered=filterProducts({sort:'low'}).map(p=>p.basePrice);
  assert.deepEqual(ordered,[...ordered].sort((a,b)=>a-b));
  assert.deepEqual(filterProducts({category:'iPhone',memory:'512'}).map(p=>p.id),['iphone-18-pro-max','iphone-18-pro','iphone-17-pro-max','iphone-17-pro','iphone-17','iphone-16-pro-max','iphone-16-pro','iphone-16']);
});
test('price range and sorting use the matching storage configuration',()=>{
  assert.equal(filterProducts({category:'iPhone',memory:'512',max:'90000'}).length,0);
  const configured=filterProducts({memory:'512',sort:'low'}).map(p=>priceOf(p,p.options.findIndex(o=>o.label.includes('512'))));
  assert.deepEqual(configured,[...configured].sort((a,b)=>a-b));
  assert.equal(filterProducts({category:'iPhone',memory:'256',min:'84000',max:'86000'})[0].id,'iphone-16');
});
test('stored cart rejects missing products, invalid options and quantities',()=>{
  assert.deepEqual(sanitizeCart([{id:'missing',qty:1},{id:'iphone-16',option:20,qty:1},{id:'iphone-16-plus',option:2,qty:1},{id:'iphone-16',color:-1,qty:2},{id:'iphone-16',qty:-2},null]),[]);
  assert.deepEqual(sanitizeCart({}),[]);
});
test('cart combines identical variants, keeps different colors, caps quantity',()=>{
  const clean=sanitizeCart([{id:'iphone-16',qty:7},{id:'iphone-16',qty:4},{id:'iphone-16',color:1,qty:2}]);
  assert.equal(clean.length,2);assert.equal(clean[0].qty,9);assert.notEqual(lineKey(clean[0]),lineKey(clean[1]));assert.equal(cartCount(clean),11);
});
test('cart totals respect options and quantity',()=>{
  const clean=sanitizeCart([{id:'iphone-16',option:1,extra:1,color:2,qty:2},{id:'airpods-4',qty:1}]);
  assert.equal(cartTotal(clean),193970);assert.equal(cartCount(clean),3);
});
test('every product and color has an existing local image',async()=>{
  for(const p of products){for(const path of [p.image,...p.colors.flatMap((c,i)=>galleryFor(p,i))])await access(new URL('../'+path,import.meta.url));}
  assert.equal(new Set(products.map(p=>p.id)).size,products.length);
});
test('all color variants have three distinct photos and lightweight thumbnails',async()=>{
  for(const p of products){
    await access(new URL('../'+p.image.replace('.webp','-small.webp'),import.meta.url));
    for(const [i,c] of p.colors.entries()){
      const photos=galleryFor(p,i);
      assert.equal(photos.length,3,`${p.id}/${c.id}`);
      assert.equal(new Set(photos).size,3);
      assert.equal(photos[0],c.image);
      for(const src of photos)await access(new URL('../'+src.replace('.webp','-thumb.webp'),import.meta.url));
      if(p.id!=='iphone-16')assert.ok(photos.slice(1).every(src=>src.includes(`${p.id}-${c.id}-`)));
    }
  }
});
test('search handles Russian names, joined model numbers and reordered words',()=>{
  assert.deepEqual(filterProducts({q:'айфон16'}).map(p=>p.id),['iphone-16-pro-max','iphone-16-pro','iphone-16-plus','iphone-16']);
  assert.equal(filterProducts({q:'макбук'})[0].id,'macbook-pro-m5');
  assert.equal(filterProducts({q:'16 PLUS iphone'})[0].id,'iphone-16-plus');
  assert.equal(filterProducts({q:'эйрподс 4'})[0].id,'airpods-4');
});
test('iPhone galleries contain only photos of the selected color',()=>{
  const phone=findProduct('iphone-16');
  for(const [i,c] of phone.colors.entries()){
    const gallery=galleryFor(phone,i);
    assert.equal(gallery.length,3);
    assert.equal(gallery[0],c.image);
    assert.ok(gallery.every(path=>path.includes('iphone-'+c.id)));
    assert.equal(new Set(gallery).size,3);
  }
});

test('quantity totals include configuration and agree with checkout',()=>{
  const p=findProduct('iphone-18-pro-max');
  for(const qty of [1,2,9])for(const option of [0,1]){
    const selection={option,extra:0,qty};
    assert.equal(selectionTotal(p,selection),priceOf(p,option)*qty);
    assert.equal(selectionTotal(p,selection),cartTotal([{id:p.id,...selection}]));
  }
});
test('newest order covers every product and category suggestions use that order',()=>{
  assert.deepEqual(new Set(newestProducts.map(p=>p.id)),new Set(products.map(p=>p.id)));
  assert.equal(newestProducts.length,products.length);
  assert.equal(filterProducts()[0].id,'iphone-18-pro-max');
  for(const p of latestByCategory)assert.equal(filterProducts({category:p.category})[0].id,p.id);
  assert.deepEqual(latestByCategory.map(p=>p.id),['iphone-18-pro-max','macbook-pro-m5','ipad-air-m4','airpods-5']);
});
