import { icon } from './components.js';

export function homeSections(){return `
<section class="use-cases section-space">
  <div data-reveal class="section-heading"><h2>Ноутбук, планшет или наушники</h2></div>
  <div class="use-case-grid">
    <a data-reveal class="use-case use-case-work" href="#/product/macbook-air-m5">
      <div><h3>MacBook Air 13″ M5</h3><p>Ноутбук весом 1,24 кг с дисплеем 13,6″.</p></div>
      <img src="assets/gallery-macbook-air-m5-starlight-1-small.webp" alt="MacBook Air M5, Сияющая звезда" loading="lazy"><span class="use-case-link">Смотреть MacBook ${icon('arrow')}</span>
    </a>
    <a data-reveal class="use-case use-case-notes" href="#/product/ipad-air-m4"><div><h3>iPad Air 11″ M4</h3><p>Дисплей Liquid Retina, чип M4, Wi-Fi.</p><span class="use-case-link">Смотреть iPad ${icon('arrow')}</span></div><img src="assets/gallery-ipad-air-m4-blue-1-small.webp" alt="Голубой iPad Air" loading="lazy"></a>
    <a data-reveal class="use-case use-case-audio" href="#/product/airpods-5"><div><h3>AirPods 5</h3><p>Наушники с чипом H2 и активным шумоподавлением.</p><span class="use-case-link">Смотреть AirPods ${icon('arrow')}</span></div><img src="assets/airpods-5-cutout.webp" alt="AirPods 5 в зарядном футляре" loading="lazy"></a>
  </div>
</section>
<section class="home-compare section-space">
  <div data-reveal class="home-compare-copy"><h2>Pro или Pro Max?</h2><p>Сравните экран, камеры, автономность и цену двух iPhone 18.</p><button class="button primary" data-action="compare-iphones">Сравнить модели ${icon('compare')}</button><a class="arrow-link" href="#/catalog?category=iPhone">Все iPhone ${icon('arrow')}</a></div>
  <div data-reveal class="home-compare-devices"><div><img src="assets/gallery-iphone-18-pro-glacier-1-small.webp" alt="Ледниковый iPhone 18 Pro" loading="lazy"><h3>iPhone 18 Pro</h3><p>A20 Pro · дисплей 6,3″</p></div><span class="compare-divider" aria-hidden="true">/</span><div><img src="assets/gallery-iphone-18-pro-max-burgundy-1-small.webp" alt="Бордовый iPhone 18 Pro Max" loading="lazy"><h3>iPhone 18 Pro Max</h3><p>A20 Pro · дисплей 6,9″</p></div></div>
</section>
<section class="home-guide section-space"><div data-reveal><h2>Перед покупкой</h2><a class="arrow-link" href="#/help">Доставка и оплата ${icon('arrow')}</a></div><div class="home-guide-questions">
  <details data-reveal class="product-details"><summary>Как выбрать объём памяти? ${icon('plus')}</summary><p>Посмотрите, сколько места занято на вашем устройстве сейчас. Добавьте запас для фотографий, видео и приложений. Если часто снимаете видео или храните файлы офлайн, сравните варианты с большим накопителем. В Mac первое число в конфигурации — оперативная память, второе — SSD.</p></details>
  <details data-reveal class="product-details"><summary>В чём разница между eSIM и nano-SIM? ${icon('plus')}</summary><p>nano-SIM — физическая карта, eSIM — цифровой профиль оператора. Перед выбором eSIM проверьте поддержку у своего оператора. Доступные сочетания указаны на странице конкретного устройства и зависят от региона его поставки.</p></details>
  <details data-reveal class="product-details"><summary>Как сравнить несколько устройств? ${icon('plus')}</summary><p>Нажмите «Сравнить» в каталоге или на странице товара. Можно выбрать до трёх моделей одной категории. Память, цвет, SIM-версия и цена сохраняются вместе с выбором. В сравнении включите «Только различия», чтобы скрыть совпадающие характеристики.</p></details>
</div></section>`;}
