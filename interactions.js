import { latestByCategory, filterProducts, money } from './catalog.js';
import { icon, escapeHTML as esc, reducedMotion } from './components.js';

const $ = (s, root = document) => root.querySelector(s);
const animations = new WeakMap();
const ease = 'cubic-bezier(.32,0,.24,1)';
let searchSequence = 0;

export function customSelect(id, label, value, options) {
  const selected = options.find(o => o.value === value) || options[0];
  return `<div class="custom-select" data-select="${id}"><button type="button" class="select-trigger" id="${id}" aria-label="${label}: ${selected.label}" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-options"><span>${selected.label}</span>${icon('chevron')}</button><div class="select-options" id="${id}-options" role="listbox" aria-label="${label}" hidden>${options.map(o => `<button type="button" role="option" aria-selected="${o.value === value}" tabindex="-1" data-value="${o.value}">${o.label}${icon('check')}</button>`).join('')}</div></div>`;
}

function appear(element) {
  if (reducedMotion()) return;
  animations.get(element)?.cancel();
  const animation = element.animate([
    { opacity: .3, translate: '0 -6px' },
    { opacity: 1, translate: 'none' },
  ], { duration: 460, easing: ease });
  animations.set(element, animation);
  const clear = () => { if (animations.get(element) === animation) animations.delete(element); };
  animation.finished.then(clear, clear);
}

export function closePopovers(except = null) {
  document.querySelectorAll('.search-panel,.select-options,.catalog-menu').forEach(panel => {
    if (panel === except) return;
    panel.hidden = true;
    animations.get(panel)?.cancel();
    panel.closest('form')?.querySelector('input')?.setAttribute('aria-expanded', 'false');
    panel.closest('.custom-select')?.querySelector('.select-trigger')?.setAttribute('aria-expanded', 'false');
    if (panel.id === 'catalog-menu') $('.nav-catalog').setAttribute('aria-expanded', 'false');
  });
}

function updateSearch(form) {
  const input = $('input', form), panel = $('.search-panel', form);
  const term = input.value.trim();
  const matches = term ? filterProducts({ q: term }) : latestByCategory;
  const opening = panel.hidden;
  closePopovers(panel);
  panel.hidden = false;
  input.setAttribute('aria-expanded', 'true');
  input.removeAttribute('aria-activedescendant');
  form.dataset.searchIndex = '-1';
  $('.search-clear', form).hidden = !term;
  panel.innerHTML = `<div class="search-panel-heading"><strong>${term ? 'Результаты поиска' : 'Новые модели'}</strong>${term ? `<span>${matches.length}</span>` : ''}</div><div role="listbox" id="${input.getAttribute('aria-controls')}">${matches.slice(0, 5).map((p, i) => `<a class="search-result" role="option" aria-selected="false" tabindex="-1" id="${input.id}-result-${i}" href="#/product/${p.id}"><span class="search-result-image"><img src="${p.image.replace('.webp','-small.webp')}" alt=""></span><span class="search-result-name"><strong>${p.name}</strong><small>${p.options[0].label} · ${p.category}</small></span><span class="search-result-price">${money(p.basePrice)}${icon('diagonal')}</span></a>`).join('')}</div>${matches.length ? `<button class="search-all" type="submit">${term ? 'Все результаты' : 'Перейти в каталог'} ${icon('arrow')}</button>` : `<div class="search-empty">${icon('search')}<strong>Устройства не найдены</strong><p>Попробуйте указать модель, например iPhone 17.</p></div>`}<div class="search-keyboard"><span>↑ ↓ выбрать &nbsp; ↵ открыть</span><span>esc закрыть</span></div>`;
  if (opening) appear(panel);
}

function searchForm(form) {
  if (form.dataset.searchReady) return;
  form.dataset.searchReady = 'true';
  const input = $('input', form);
  if (!input.id) input.id = `device-search-${++searchSequence}`;
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-controls', `${input.id}-list`);
  input.setAttribute('aria-expanded', 'false');
  input.setAttribute('autocomplete', 'off');
  form.insertAdjacentHTML('beforeend', `<button class="search-clear" type="button" aria-label="Очистить поле поиска" hidden>${icon('close')}</button><div class="search-panel" hidden></div>`);
  input.addEventListener('focus', () => updateSearch(form));
  input.addEventListener('input', () => updateSearch(form));
  $('.search-clear', form).addEventListener('click', () => { input.value = ''; input.focus(); updateSearch(form); });
  input.addEventListener('keydown', event => {
    const panel = $('.search-panel', form);
    if (event.key === 'Escape') { closePopovers(); event.preventDefault(); return; }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (panel.hidden) updateSearch(form);
      const options = [...panel.querySelectorAll('[role=option]')];
      if (!options.length) return;
      let i = Number(form.dataset.searchIndex ?? -1);
      i = (i + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
      form.dataset.searchIndex = i;
      options.forEach((o, index) => o.setAttribute('aria-selected', index === i));
      input.setAttribute('aria-activedescendant', options[i].id);
      options[i].scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
    if (event.key === 'Enter' && !panel.hidden && Number(form.dataset.searchIndex) >= 0) {
      event.preventDefault(); panel.querySelectorAll('[role=option]')[Number(form.dataset.searchIndex)]?.click();
    }
  });
  form.addEventListener('submit', () => closePopovers());
  // Keep the combobox focused until a suggestion's click has completed.
  $('.search-panel', form).addEventListener('pointerdown', event => { if (event.target.closest('.search-result')) event.preventDefault(); });
  form.addEventListener('focusout', event => { if (form.contains(event.relatedTarget)) return; queueMicrotask(() => { if (!form.contains(document.activeElement)) { $('.search-panel', form).hidden = true; input.setAttribute('aria-expanded', 'false'); } }); });
}

export function animateDisclosure(panel, open) {
  const from = panel.getBoundingClientRect().height;
  const opacity = panel.hidden ? 0 : Number(getComputedStyle(panel).opacity);
  animations.get(panel)?.cancel();
  panel.hidden = false;
  panel.style.height = '';
  const to = open ? panel.scrollHeight : 0;
  panel.inert = !open;
  if (reducedMotion()) { panel.hidden = !open; return; }
  const animation = panel.animate([{ height: `${from}px`, opacity }, { height: `${to}px`, opacity: open ? 1 : 0 }], { duration: 520, easing: ease });
  animations.set(panel, animation);
  animation.finished.then(() => { if (animations.get(panel) === animation) { panel.hidden = !open; animations.delete(panel); } }).catch(() => {});
}

function accordion(details, expand) {
  const start = details.getBoundingClientRect().height;
  const summary = $('summary', details), body = $('.details-body', details);
  const opacity = details.open ? Number(getComputedStyle(body).opacity) : 0;
  animations.get(details)?.cancel();
  animations.get(body)?.cancel();
  details.dataset.expanded = String(expand);
  summary.setAttribute('aria-expanded', String(expand));
  details.open = true;
  body.inert = !expand;
  const end = summary.getBoundingClientRect().height + (expand ? body.scrollHeight : 0) + 1;
  if (reducedMotion()) { details.open = expand; return; }
  const timing = { duration: 540, easing: ease };
  const animation = details.animate([{ height: `${start}px` }, { height: `${end}px` }], timing);
  const fade = body.animate([{ opacity }, { opacity: expand ? 1 : 0 }], { ...timing, fill: 'forwards' });
  animations.set(details, animation);
  animations.set(body, fade);
  animation.finished.then(() => {
    if (animations.get(details) !== animation) return;
    details.open = expand;
    fade.cancel();
    animations.delete(details);
    animations.delete(body);
  }, () => {});
}

export function refreshControls() {
  document.querySelectorAll('.header-search,.sample-search').forEach(form => { searchForm(form); $('.search-clear',form).hidden = !$('input',form).value.trim(); });
  document.querySelectorAll('.product-details:not([data-ready])').forEach((details, i) => {
    details.dataset.ready = 'true'; details.dataset.expanded = 'false';
    const summary = $('summary', details), body = document.createElement('div');
    body.className = 'details-body'; body.id = `details-panel-${i}`; body.inert = true;
    while (summary.nextSibling) body.append(summary.nextSibling);
    details.append(body); summary.setAttribute('aria-controls', body.id); summary.setAttribute('aria-expanded', 'false');
    summary.addEventListener('click', event => {
      event.preventDefault();
      const expand = details.dataset.expanded !== 'true';
      if (expand) details.parentElement.querySelectorAll('.product-details[data-expanded=true]').forEach(other => { if (other !== details) accordion(other, false); });
      accordion(details, expand);
    });
  });
}

export function setupNavigation() {
  const trigger = $('.nav-catalog');
  trigger.innerHTML = `<span>Каталог</span>${icon('chevron')}`;
  trigger.setAttribute('aria-controls', 'catalog-menu'); trigger.setAttribute('aria-expanded', 'false');
  $('.site-header').insertAdjacentHTML('beforeend', `<div class="catalog-menu" id="catalog-menu" hidden><div class="menu-intro"><h2>Категории</h2><a href="#/catalog">Все устройства ${icon('arrow')}</a></div><div class="menu-categories">${['iPhone','Mac','iPad','AirPods'].map(category => { const p = latestByCategory.find(x => x.category === category); return `<a href="#/catalog?category=${category}"><img src="${p.image.replace('.webp','-small.webp')}" alt=""><span><strong>${category}</strong><small>${p.name}</small></span>${icon('diagonal')}</a>`; }).join('')}</div></div>`);
  trigger.addEventListener('click', () => { const panel = $('#catalog-menu'), open = panel.hidden; closePopovers(); panel.hidden = !open; trigger.setAttribute('aria-expanded', open); if (open) appear(panel); });
  trigger.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { e.preventDefault(); if ($('#catalog-menu').hidden) trigger.click(); $('#catalog-menu a').focus(); } });
}

document.addEventListener('click', event => {
  const trigger = event.target.closest('.select-trigger');
  if (trigger) { const panel = $('.select-options', trigger.parentElement), open = panel.hidden; closePopovers(); panel.hidden = !open; trigger.setAttribute('aria-expanded', open); if (open) { appear(panel); $('[aria-selected=true]', panel)?.focus({ preventScroll: true }); } return; }
  const option = event.target.closest('.select-options [role=option]');
  if (option) {
    const select = option.closest('.custom-select'), button = $('.select-trigger', select);
    select.querySelectorAll('[role=option]').forEach(o => o.setAttribute('aria-selected', o === option));
    $('span', button).textContent = option.textContent;
    button.setAttribute('aria-label', `Сортировка: ${option.textContent}`);
    closePopovers(); button.focus({ preventScroll: true });
    document.dispatchEvent(new CustomEvent('filter-select', { detail: { id: select.dataset.select, value: option.dataset.value } })); return;
  }
  if (event.target.closest('.catalog-menu a,.search-result')) closePopovers();
  if (!event.target.closest('.custom-select,.header-search,.sample-search,.catalog-menu,.nav-catalog')) closePopovers();
});
document.addEventListener('keydown', event => {
  const select = event.target.closest('.custom-select');
  if (select && ['ArrowDown','ArrowUp','Home','End'].includes(event.key)) {
    event.preventDefault(); const panel = $('.select-options', select); if (panel.hidden) { $('.select-trigger', select).click(); return; }
    const options = [...panel.querySelectorAll('[role=option]')]; const index = options.indexOf(document.activeElement);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? options.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
    options[next].focus();
  }
  if (event.key === 'Escape') { const menuOpen = !$('#catalog-menu')?.hidden; closePopovers(); if (select) $('.select-trigger', select).focus(); else if (menuOpen) $('.nav-catalog').focus(); }
});
