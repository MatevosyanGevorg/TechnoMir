import { findProduct } from './catalog.js';
import { icon, reducedMotion } from './components.js';

export function rearrange(grid,change){
  const before=new Map([...grid.children].map(el=>[el.dataset.productId,el.getBoundingClientRect()]));
  change();
  if(reducedMotion())return;
  [...grid.children].forEach((el,i)=>{
    el.removeAttribute('data-reveal');el.classList.remove('reveal-pending');
    const old=before.get(el.dataset.productId),next=el.getBoundingClientRect();
    el.animate(old?[{transform:`translate(${old.x-next.x}px,${old.y-next.y}px) scale(${old.width/next.width},${old.height/next.height})`,transformOrigin:'top left'},{transform:'none',transformOrigin:'top left'}]:[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:650,delay:old?0:i*35,easing:'cubic-bezier(.22,1,.36,1)'});
  });
}

export function flyToCart(src,origin){
  if(reducedMotion()||!origin)return;
  const target=document.querySelector('.cart-trigger'),from=origin.getBoundingClientRect(),to=target.getBoundingClientRect();
  const thumb=document.createElement('img');thumb.className='flying-product';thumb.src=src;thumb.alt='';
  const x=Math.max(12,Math.min(innerWidth-84,from.x+from.width/2-36)),y=Math.max(12,Math.min(innerHeight-84,from.y+from.height/2-36));
  Object.assign(thumb.style,{left:x+'px',top:y+'px'});document.body.append(thumb);
  const dx=to.x+to.width/2-x-36,dy=to.y+to.height/2-y-36;
  thumb.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${dx*.4}px,${Math.min(-45,dy*.6)}px) scale(.85)`,opacity:1,offset:.45},{transform:`translate(${dx}px,${dy}px) scale(.15)`,opacity:0}],{duration:850,easing:'cubic-bezier(.4,0,.2,1)'}).finished.then(()=>{thumb.remove();if(target.isConnected)target.animate([{transform:'scale(1)'},{transform:'scale(1.09)'},{transform:'scale(1)'}],{duration:360});});
}

export function carouselView(){
  const p=findProduct('iphone-18-pro-max');
  return `<section class="color-carousel section-space" aria-roledescription="карусель" aria-label="Цвета iPhone 18 Pro Max"><div class="section-heading" data-reveal><div><span class="eyebrow">ВАШ ЦВЕТ. ВАШ ХАРАКТЕР.</span><h2>Какой сегодня ваш?</h2></div><p>Один iPhone. Четыре настроения.<br>Найдите то, что ближе.</p></div><div class="carousel-window" tabindex="0" aria-label="Цвета, листайте стрелками или свайпом">${p.colors.map((c,i)=>`<button class="color-slide ${i===0?'is-active':''}" data-slide="${i}" style="--color-wash:${['#f2e6e8','#e7eff3','#f1f1f0','#e6e6e8'][i]}" aria-label="${c.name}" aria-pressed="${i===0}"><span class="slide-number">0${i+1} / 04</span><img src="${c.image.replace('.webp','-small.webp')}" alt="iPhone 18 Pro Max, ${c.name}" loading="lazy"><span class="slide-name">${c.name}</span></button>`).join('')}</div><div class="carousel-bottom"><div class="carousel-controls"><button class="icon-button carousel-prev" aria-label="Предыдущий цвет">${icon('arrow')}</button><span><rolling-number id="color-counter" plain value="1"></rolling-number> <span class="muted">/ 4</span></span><button class="icon-button carousel-next" aria-label="Следующий цвет">${icon('arrow')}</button></div><div class="carousel-choice" aria-live="polite"><span id="carousel-color">iPhone 18 Pro Max · Бордовый</span><a id="carousel-link" class="arrow-link" href="#/product/iphone-18-pro-max?color=0">Выбрать этот цвет ${icon('arrow')}</a></div></div></section>`;
}

export function setupStoreMotion(){
  if(!reducedMotion())document.querySelectorAll('.kinetic-line>span').forEach((el,i)=>el.animate([{transform:'translateY(115%)',opacity:0},{transform:'translateY(0)',opacity:1}],{duration:850,delay:70+i*100,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}));
  const view=document.querySelector('.carousel-window');if(!view)return ()=>{};
  const slides=[...view.querySelectorAll('.color-slide')];let active=0,frame;
  const go=(i,instant=false)=>{active=Math.max(0,Math.min(slides.length-1,i));const frame=view.getBoundingClientRect(),slide=slides[active].getBoundingClientRect();const delta=slide.left+slide.width/2-frame.left-view.clientWidth/2;view.scrollTo({left:view.scrollLeft+delta,behavior:instant||reducedMotion()?'instant':'smooth'});};
  const update=()=>{const middle=view.getBoundingClientRect().x+view.clientWidth/2;let closest=0,dist=Infinity;slides.forEach((el,i)=>{const r=el.getBoundingClientRect(),d=Math.abs(r.x+r.width/2-middle);if(d<dist){dist=d;closest=i;}});active=closest;slides.forEach((el,i)=>{el.classList.toggle('is-active',i===active);el.setAttribute('aria-pressed',String(i===active));});document.querySelector('#color-counter').setAttribute('value',active+1);document.querySelector('#carousel-color').textContent='iPhone 18 Pro Max · '+findProduct('iphone-18-pro-max').colors[active].name;document.querySelector('#carousel-link').href='#/product/iphone-18-pro-max?color='+active;document.querySelector('.carousel-prev').disabled=active===0;document.querySelector('.carousel-next').disabled=active===slides.length-1;};
  view.addEventListener('scroll',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(update);},{passive:true});
  view.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();go(e.key==='Home'?0:e.key==='End'?slides.length-1:active+(e.key==='ArrowRight'?1:-1));}});
  slides.forEach((el,i)=>el.addEventListener('click',()=>go(i)));
  document.querySelector('.carousel-prev').onclick=()=>go(active-1);document.querySelector('.carousel-next').onclick=()=>go(active+1);
  const resize=()=>{view.style.paddingInline=Math.max(0,(view.clientWidth-slides[0].offsetWidth)/2)+'px';go(active,true);};
  const observer=new ResizeObserver(resize);observer.observe(view);resize();update();
  return ()=>{observer.disconnect();cancelAnimationFrame(frame);};
}
