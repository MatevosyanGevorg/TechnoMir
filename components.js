export const icon = (name, cls='') => `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${({compare:'<path d="M12 3v18m-5 0h10M4 7h16M5 7l-3 7h6L5 7Zm14 0-3 7h6l-3-7Z"/><path d="M2 14a3 3 0 0 0 6 0m8 0a3 3 0 0 0 6 0"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',diagonal:'<path d="M6 18 18 6M6 6h12v12"/>',bag:'<path d="M3 3h2l2.5 11.5a2 2 0 0 0 2 1.5H18a2 2 0 0 0 2-1.6L21 7H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',check:'<path d="m5 12 4 4L19 6"/>',chevron:'<path d="m7 10 5 5 5-5"/>',filter:'<path d="M4 7h8m4 0h4M4 17h3m4 0h9"/><circle cx="14" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',zoom:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/>',mac:'<rect x="4" y="4" width="16" height="12" rx="1"/><path d="M2 19h20l-2-3H4Z"/>',ipad:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 19h2"/>',headphones:'<path d="M4 13V10a8 8 0 0 1 16 0v3"/><rect x="2" y="11" width="5" height="9" rx="2"/><rect x="17" y="11" width="5" height="9" rx="2"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',box:'<path d="m12 2 9 5v10l-9 5-9-5V7Z"/><path d="m3 7 9 5 9-5M12 12v10M7 4.7l10 5.6"/>',refresh:'<path d="M20 7a9 9 0 1 0 1 9M20 3v5h-5"/>',trash:'<path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/>'})[name]||''}</svg>`;
export const escapeHTML = value => String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export class RollingNumber extends HTMLElement {
  static observedAttributes=['value'];
  connectedCallback(){this.render(false);}
  attributeChangedCallback(name,oldValue,newValue){if(this.isConnected&&oldValue!==newValue)this.render(oldValue!==null);}
  render(animate){
    const value=Number(this.getAttribute('value'))||0;
    const text=new Intl.NumberFormat('ru-RU').format(value);
    const old=this.previousText||text;
    const direction=value>=(this.previousValue??value)?1:-1;
    this.setAttribute('role','img');this.setAttribute('aria-label',text+(this.hasAttribute('plain')?'':' рублей'));
    this.replaceChildren();
    [...text].forEach((char,index)=>{
      const viewport=document.createElement('span'); viewport.setAttribute('aria-hidden','true');
      viewport.className=/\d/.test(char)?'digit-window':'digit-separator';
      const previous=[...old][old.length-text.length+index];
      if(animate&&!reducedMotion()&&/\d/.test(char)&&previous!==char){
        const from=/\d/.test(previous)?Number(previous):Number(char);
        const to=Number(char);const count=direction===1?(to-from+10)%10:(from-to+10)%10;
        const values=Array.from({length:count+1},(_,i)=>(from+direction*i+20)%10);
        if(direction===-1)values.reverse();
        const reel=document.createElement('span');reel.className='digit-reel';
        values.forEach(v=>{const cell=document.createElement('span');cell.textContent=v;reel.append(cell);});viewport.append(reel);
        const start=direction===1?0:-count*100/values.length;const end=direction===1?-count*100/values.length:0;
        reel.animate([{transform:`translateY(${start}%)`},{transform:`translateY(${end}%)`}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'});
      }else viewport.textContent=char;
      this.append(viewport);
    });
    if(!this.hasAttribute('plain')){const rub=document.createElement('span');rub.className='currency';rub.setAttribute('aria-hidden','true');rub.textContent='₽';this.append(rub);}
    this.previousText=text;this.previousValue=value;
  }
}
customElements.define('rolling-number',RollingNumber);
export function animateImage(image,src,alt){
  image.src=src;image.alt=alt;
  if(!reducedMotion())image.animate([{opacity:.25,transform:'translateY(8px) scale(.98)'},{opacity:1,transform:'translateY(0) scale(1)'}],{duration:650,easing:'cubic-bezier(.22,1,.36,1)'});
}
export function createBlockReveals(){
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const registered = new WeakSet();
  const waiting = new Set();
  const playing = new Map();
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting || !waiting.has(target)) continue;
      release(target);
      if (target.isConnected && !motion.matches) play(target);
    }
  }, { rootMargin: '0px 0px 24px' });

  function release(element){
    observer.unobserve(element);
    waiting.delete(element);
    element.classList.remove('reveal-pending');
  }

  function play(element){
    playing.get(element)?.cancel();
    const animation = element.animate([
      { opacity: 0, translate: '0 12px' },
      { opacity: 1, translate: 'none' },
    ], { duration: 720, easing: 'cubic-bezier(.32,0,.24,1)' });
    playing.set(element, animation);
    const clear = () => { if (playing.get(element) === animation) playing.delete(element); };
    animation.finished.then(clear, clear);
  }

  document.addEventListener('focusin', event => {
    const block = event.target.closest('[data-reveal]');
    if (!block || !event.target.matches(':focus-visible')) return;
    if (waiting.has(block)) release(block);
    playing.get(block)?.cancel();
  });
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    waiting.forEach(release);
    playing.forEach(animation => animation.cancel());
  });

  function refresh(root = document, visibleKeys){
    waiting.forEach(element => { if (!element.isConnected) release(element); });
    playing.forEach((animation, element) => { if (!element.isConnected) animation.cancel(); });
    for (const element of root.querySelectorAll('[data-reveal]')) {
      if (registered.has(element)) continue;
      registered.add(element);
      if (motion.matches || visibleKeys?.has(element.dataset.reveal) || element.matches(':focus-within')) continue;
      waiting.add(element);
      element.classList.add('reveal-pending');
      observer.observe(element);
    }
  }

  function replay(element){
    if (waiting.has(element)) release(element);
    if (!motion.matches) play(element);
  }

  return { refresh, replay };
}
