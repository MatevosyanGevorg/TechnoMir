import { findProduct } from './catalog.js';
import { icon, reducedMotion } from './components.js';

export function rearrange(grid,change){
  if (reducedMotion()) { change(); return; }
  const before = new Map([...grid.children]
    .filter(element => element.dataset.productId && !element.classList.contains('reveal-pending'))
    .map(element => [element.dataset.productId, { element, rect: element.getBoundingClientRect() }]));
  change();
  const retained = [...grid.children].filter(element => before.has(element.dataset.productId));
  for (const element of retained) {
    if (before.get(element.dataset.productId).element !== element) element.removeAttribute('data-reveal');
    element.getAnimations().find(animation => animation.id === 'catalog-reorder')?.cancel();
  }
  const next = retained.map(element => [element, element.getBoundingClientRect()]);
  for (const [element, rect] of next) {
    const old = before.get(element.dataset.productId).rect;
    if (old.bottom < 0 || old.top > innerHeight || !rect.width || !rect.height) continue;
    if (old.x === rect.x && old.y === rect.y && old.width === rect.width && old.height === rect.height) continue;
    const animation = element.animate([
      { transform: `translate(${old.x - rect.x}px, ${old.y - rect.y}px) scale(${old.width / rect.width}, ${old.height / rect.height})`, transformOrigin: 'top left' },
      { transform: 'none', transformOrigin: 'top left' },
    ], { duration: 520, easing: 'cubic-bezier(.32,0,.24,1)' });
    animation.id = 'catalog-reorder';
  }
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
  return `<section class="color-carousel section-space" aria-roledescription="карусель" aria-label="Цвета iPhone 18 Pro Max"><div data-reveal class="section-heading"><h2>Цвета iPhone 18 Pro Max</h2></div><div data-reveal class="carousel-window" tabindex="0" aria-label="Цвета, листайте стрелками или свайпом">${p.colors.map((c,i)=>`<button class="color-slide ${i===0?'is-active':''}" data-slide="${i}" style="--color-wash:${['#f2e6e8','#e7eff3','#f1f1f0','#e6e6e8'][i]}" aria-label="${c.name}" aria-pressed="${i===0}"><img src="${c.image.replace('.webp','-small.webp')}" alt="iPhone 18 Pro Max, ${c.name}" loading="lazy"><span class="slide-name">${c.name}</span></button>`).join('')}</div><div data-reveal class="carousel-bottom"><div class="carousel-controls"><button class="icon-button carousel-prev" aria-label="Предыдущий цвет">${icon('arrow')}</button><span><rolling-number id="color-counter" plain value="1"></rolling-number> <span class="muted">/ 4</span></span><button class="icon-button carousel-next" aria-label="Следующий цвет">${icon('arrow')}</button></div><div class="carousel-choice" aria-live="polite"><span id="carousel-color">iPhone 18 Pro Max · Бордовый</span><a id="carousel-link" class="arrow-link" href="#/product/iphone-18-pro-max?color=0">Выбрать этот цвет ${icon('arrow')}</a></div></div></section>`;
}

export function setupStoreMotion(){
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
