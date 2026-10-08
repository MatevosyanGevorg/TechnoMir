import { icon } from './components.js';

export function homeSections(){return `
<section class="use-cases section-space">
  <div class="section-heading" data-reveal><div><h2>Для ваших задач.</h2></div><p>Начните с того, что вы делаете каждый день.</p></div>
  <div class="use-case-grid">
    <a class="use-case use-case-work" href="#/product/macbook-air-m5" data-reveal>
      <div><span class="use-case-type">MacBook Air</span><h3>Работа и учёба.<br>Где вам удобно.</h3><p>Документы, встречи, несколько открытых проектов.<br>Лёгкий ноутбук, который можно взять с собой.</p></div>
      <img src="assets/gallery-macbook-air-m5-starlight-1-small.webp" alt="MacBook Air M5, Сияющая звезда" loading="lazy"><span class="use-case-link">Выбрать MacBook ${icon('arrow')}</span>
    </a>
    <a class="use-case use-case-notes" href="#/product/ipad-air-m4" data-reveal data-delay="80"><div><span class="use-case-type">iPad Air</span><h3>От заметки<br>до большого рисунка.</h3><p>Читать, конспектировать и рисовать на одном экране.</p><span class="use-case-link">Посмотреть iPad ${icon('arrow')}</span></div><img src="assets/gallery-ipad-air-m4-blue-1-small.webp" alt="Голубой iPad Air" loading="lazy"></a>
    <a class="use-case use-case-audio" href="#/product/airpods-5" data-reveal data-delay="140"><div><span class="use-case-type">AirPods 5</span><h3>На прогулку.<br>С любимым плейлистом.</h3><p>Музыка, подкасты и звонки по пути.</p><span class="use-case-link">Выбрать AirPods ${icon('arrow')}</span></div><img src="assets/airpods-5-cutout.webp" alt="AirPods 5 в зарядном футляре" loading="lazy"></a>
  </div>
</section>
<section class="home-compare section-space" data-reveal>
  <div class="home-compare-copy"><span class="use-case-type">Две модели рядом</span><h2>Pro<br>или Pro Max?</h2><p>Размер экрана, камеры, автономность и цена. Сравните характеристики и решите, какие отличия важны для вас.</p><button class="button primary" data-action="compare-iphones">Сравнить эти модели ${icon('compare')}</button><a class="arrow-link" href="#/catalog?category=iPhone">Все iPhone ${icon('arrow')}</a></div>
  <div class="home-compare-devices"><div><img src="assets/gallery-iphone-18-pro-glacier-1-small.webp" alt="Ледниковый iPhone 18 Pro" loading="lazy"><h3>iPhone 18 Pro</h3><p>A20 Pro · дисплей 6,3″</p></div><span class="compare-divider" aria-hidden="true">/</span><div><img src="assets/gallery-iphone-18-pro-max-burgundy-1-small.webp" alt="Бордовый iPhone 18 Pro Max" loading="lazy"><h3>iPhone 18 Pro Max</h3><p>A20 Pro · дисплей 6,9″</p></div></div>
</section>
<section class="home-guide section-space" data-reveal><div><h2>Перед покупкой.</h2><p>Несколько деталей, с которыми<br>проще определиться заранее.</p><a class="arrow-link" href="#/help">Доставка и помощь ${icon('arrow')}</a></div><div class="home-guide-questions">
  <details class="product-details"><summary>Как выбрать объём памяти? ${icon('plus')}</summary><p>Посмотрите, сколько места занято на вашем устройстве сейчас. Добавьте запас для фотографий, видео и приложений. Если часто снимаете видео или храните файлы офлайн, сравните варианты с большим накопителем. В Mac первое число в конфигурации — оперативная память, второе — SSD.</p></details>
  <details class="product-details"><summary>В чём разница между eSIM и nano-SIM? ${icon('plus')}</summary><p>nano-SIM — физическая карта, eSIM — цифровой профиль оператора. Перед выбором eSIM проверьте поддержку у своего оператора. Доступные сочетания указаны на странице конкретного устройства и зависят от региона его поставки.</p></details>
  <details class="product-details"><summary>Как сравнить несколько устройств? ${icon('plus')}</summary><p>Нажмите «Сравнить» в каталоге или на странице товара. Можно выбрать до трёх моделей одной категории. Память, цвет, SIM-версия и цена сохраняются вместе с выбором. В сравнении включите «Только различия», чтобы скрыть совпадающие характеристики.</p></details>
</div></section>`;}
