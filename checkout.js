import { findProduct, priceOf, cartTotal, money } from './catalog.js';
import { icon, escapeHTML as esc } from './components.js';
const field=(name,label,autocomplete,placeholder='',type='text')=>`<label class="checkout-field"><span>${label}</span><input name="${name}" id="order-${name}" type="${type}" autocomplete="${autocomplete}" placeholder="${placeholder}" maxlength="${name==='address'?200:100}" aria-describedby="error-${name}"><small class="field-error" id="error-${name}"></small></label>`;
import { validateCheckout } from './store-data.js';
export { validateCheckout };
function orderLines(cart){return cart.map(l=>{const p=findProduct(l.id);return `<div class="order-line"><img src="${p.colors[l.color].image}" alt=""><div><strong>${p.name}</strong><p>${p.options[l.option].label} · ${p.colors[l.color].name}${p.extras?' · '+p.extras[l.extra].label:''}</p><span>${l.qty} шт.</span></div><strong>${money(priceOf(p,l.option,l.extra)*l.qty)}</strong></div>`;}).join('');}
export function checkoutView(cart){
  if(!cart.length)return `<section data-reveal class="empty-state page-empty"><span class="empty-icon">${icon('bag')}</span><h1>Корзина пуста</h1><p>Добавьте устройство, чтобы оформить пробный заказ.</p><a class="button primary" href="#/catalog">Открыть каталог ${icon('arrow')}</a></section>`;
  return `<section class="checkout-page">
    <a data-reveal="checkout-back" class="arrow-link checkout-back" href="#/catalog">← Вернуться в каталог</a>
    <div data-reveal="checkout-heading" class="page-intro"><h1>Оформление заказа</h1></div>
    <div data-reveal="checkout-notice" class="local-notice">${icon('info')}<p><strong>Пробное оформление.</strong> Заказ не отправляется и не оплачивается. Можно использовать вымышленные данные.</p></div>
    <div class="checkout-layout">
      <form id="checkout-form" novalidate>
        <fieldset data-reveal="checkout-recipient">
          <legend>Получатель</legend>
          <div class="checkout-fields">${field('name','Имя','given-name')}${field('phone','Телефон','tel','+7 999 123-45-67','tel')}${field('email','Почта (необязательно)','email','','email')}</div>
        </fieldset>
        <fieldset data-reveal="checkout-delivery">
          <legend>Доставка по России</legend>
          <div class="checkout-fields">${field('city','Город','address-level2')}${field('address','Адрес','street-address','Улица, дом, квартира')}</div>
        </fieldset>
        <div id="checkout-error" class="field-error" role="alert"></div>
        <button data-reveal="checkout-submit" class="button primary checkout-submit" type="submit">Предпросмотр заказа ${icon('arrow')}</button>
      </form>
      <aside data-reveal="checkout-summary" class="order-summary">
        <div class="order-summary-heading"><h2>Состав заказа</h2><button class="text-button" data-action="open-cart">Изменить ${icon('arrow')}</button></div>
        ${orderLines(cart)}
        <div class="order-total"><span>Товары</span><strong>${money(cartTotal(cart))}</strong></div>
        <div class="order-delivery"><span>Доставка</span><span>Не рассчитана</span></div>
      </aside>
    </div>
  </section>`;
}
export function orderPreview(cart,values){
  return `<section class="order-preview"><h1 data-reveal>Предпросмотр заказа</h1><p data-reveal class="preview-lead">Заказ не отправлен и не оплачен.</p><div data-reveal class="preview-card">${orderLines(cart)}<div class="order-total"><span>Товары</span><strong>${money(cartTotal(cart))}</strong></div><p class="checkout-hint">Доставка не рассчитана.</p><div class="preview-address"><strong>${esc(values.name)}</strong><p>${esc(values.phone)}${values.email?' · '+esc(values.email):''}</p><p>${esc(values.city)}, ${esc(values.address)}</p></div></div><div data-reveal class="preview-actions"><button class="button secondary" data-action="edit-checkout">Изменить данные</button><a class="button primary" href="#/">На главную ${icon('arrow')}</a></div><p data-reveal class="checkout-hint">Данные получателя сбрасываются после перезагрузки страницы.</p></section>`;
}
export function helpView(){return `<section class="help-page"><div data-reveal class="page-intro"><h1>Помощь покупателю</h1></div><div class="help-questions">${[
    ['Какие устройства представлены?','Только новая техника Apple: iPhone, Mac, iPad и AirPods. Цены, ассортимент и наличие в этой версии демонстрационные.'],
    ['Как выбрать модель?','Откройте каталог, выберите категорию и задайте бюджет или объём памяти. Нажмите «Сравнить» на карточках: до трёх моделей одной категории можно сопоставить по цене и характеристикам.'],
    ['Куда будет доставка?','Планируем доставку только по России. Служба доставки, стоимость и сроки пока не определены. В пробном оформлении доставка не включена в сумму товаров.'],
    ['Как оплатить заказ?','При запуске планируется онлайн-оплата после корзины. Сейчас платёжная система не подключена: можно посмотреть состав заказа, но отправить его или оплатить нельзя.'],
    ['Какая гарантия и комплектация?','Условия гарантии, возврата и регион поставки будут опубликованы до начала реальных продаж. Комплект зависит от модели и региона; аксессуары на фотографиях не означают, что они входят в комплект.']
  ].map(([q,a])=>`<details data-reveal class="product-details"><summary>${q} ${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div></section>`;}
