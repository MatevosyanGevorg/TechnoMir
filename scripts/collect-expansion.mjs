import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
const sharp=createRequire(import.meta.url)('C:/Users/matev/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
const read=async name=>JSON.parse(await fs.readFile('artifacts/'+name+'.json','utf8'));
const tasks=[];
const add=(id,color,p,indices=[0,1,2])=>indices.forEach((n,i)=>{let u=p.images[n];tasks.push({name:`gallery-${id}-${color}-${i+1}`,url:typeof u==='string'?u:u.src});});
add('iphone-16-pro','desert',await read('new-16pro'),[0,1,8]);
add('iphone-16-pro-max','desert',await read('new-16max'),[0,1,8]);
const p17=(await read('stock-pro17')).products;
add('iphone-17-pro','blue',p17[0],[0,1,7]);
add('iphone-17-pro-max','orange',p17[1],[0,1,7]);
const apple=await fs.readFile('artifacts/current-pro18.html','utf8');
const urls=[...new Set(apple.match(/https:\/\/store\.storeimages[^"<>\s]+/g))];
for(const [color,key] of [['burgundy','mjxq4'],['glacier','mjxr4'],['silver','mjxp4'],['black','mjxn4']]){
  const p=await read('new-'+key);add('iphone-18-pro-max',color,p,[0,1,9]);
  tasks[tasks.length-3].url=urls.find(u=>u.includes(`iphone-18-pro-max-finish-select-${color}-202609?`)&&u.includes('png-alpha'));
}
add('iphone-18-pro','glacier',(await read('stock-pro18')).products[0],[0,1,9]);
tasks[tasks.length-3].url=urls.find(u=>u.includes('iphone-18-pro-finish-select-glacier-202609?')&&u.includes('png-alpha'));
for(const [id,c,file,handle,views] of [
  ['macbook-air-m5','starlight','stock-macair','13-inch-macbook-air-mdha4zp-a',[0,1,8]],
  ['macbook-pro-m5','silver','stock-macpro','14-inch-macbook-pro-m5-pro-mgdn4zp-a',[0,1,6]],
  ['ipad-air-m4','blue','stock-ipadair','11-inch-ipad-air-wi-fi-128gb-blue-m4',[0,1,9]],
  ['ipad-pro-m5','black','stock-ipadpro','11-inch-ipad-pro-m5-mdwk4zp-a',[0,1,8]],
  ['airpods-5','white','stock-pods','airpods-5-mkfw4ze-a',[0,1,6]],
  ['airpods-pro-3','white','new-podpro','airpods-pro-3-mfhp4za-a',[0,1,7]],
]){const p=(await read(file)).products.find(p=>p.handle===handle);if(!p)throw Error(handle);add(id,c,p,views);}
add('airpods-max-2','midnight',(await read('all-products')).find(p=>p.handle==='airpods-max-2-mhwk4ze-a'),[0,1,2]);
await fs.writeFile('assets/expansion-image-sources.json',JSON.stringify(tasks,null,2));
for(let start=0;start<tasks.length;start+=5)await Promise.all(tasks.slice(start,start+5).map(async t=>{
  if(!t.url)throw Error(t.name);const url=t.url.startsWith('//')?'https:'+t.url:t.url;
  const r=await fetch(url);if(!r.ok)throw Error(r.status+' '+url);
  const b=Buffer.from(await r.arrayBuffer());
  for(const [suffix,size] of [['',1200],['-small',480],['-thumb',160]])await sharp(b).resize({width:size,height:size,fit:'inside',withoutEnlargement:true}).webp({quality:84}).toFile(`assets/${t.name}${suffix}.webp`);
  console.log(t.name);
}));
