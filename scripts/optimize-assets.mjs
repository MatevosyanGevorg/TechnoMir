// Re-encode source product photography without cropping or changing its colours.
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const require=createRequire(import.meta.url);
const sharp=require(process.env.SHARP_PATH || 'sharp');
const root=new URL('../assets/',import.meta.url);
let before=0,after=0;
for(const file of await fs.readdir(root)){
  if(!/\.(png|jpg)$/.test(file))continue;
  const input=new URL(file,root),base=file.replace(/\.(png|jpg)$/,'');
  const data=await fs.readFile(input);
  await sharp(data).resize({width:1200,height:1200,fit:'inside',withoutEnlargement:true}).webp({quality:86,effort:6}).toFile(fileURLToPath(new URL(base+'.webp',root)));
  await sharp(data).resize({width:480,height:568,fit:'inside',withoutEnlargement:true}).webp({quality:82,effort:6}).toFile(fileURLToPath(new URL(base+'-small.webp',root)));
  await sharp(data).resize({width:160,height:160,fit:'inside',withoutEnlargement:true}).webp({quality:78}).toFile(fileURLToPath(new URL(base+'-thumb.webp',root)));
  before+=data.length;after+=(await fs.stat(new URL(base+'.webp',root))).size;
}
console.log({before,after});
