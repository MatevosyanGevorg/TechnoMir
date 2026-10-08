# Материалы прототипа

Фотографии устройств взяты с публичных страниц Apple и Tradeline Stores и сохранены локально для дизайн-прототипа. Они показывают конкретную модель и цвет; не являются фотографиями фактического складского товара.

- iPhone 16, основное фото: https://www.apple.com/shop/buy-iphone/iphone-16
- iPhone 16, полные виды спереди и сзади: страницы Tradeline Stores для White, Black, Ultramarine и Pink. Восемь изображений 1600 × 1600; точные источники и связь с цветом записаны в `assets/gallery-sources.json`. Прежние обрезанные макрофото больше не используются в галерее. При смене цвета меняется весь набор снимков.
- MacBook Air 13″ M4, три цвета: https://www.apple.com/uk/newsroom/2025/03/apple-introduces-the-new-macbook-air-with-the-m4-chip-and-a-sky-blue-color/ и изображения Apple Store с датой 202503.
- iPad Air: https://www.apple.com/shop/buy-ipad/ipad-air — архивные изображения модели M2 из каталога.
- AirPods Max: сравнительный блок Apple Store на странице AirPods.
- AirPods 4: https://www.apple.com/sn/newsroom/2024/09/apple-introduces-airpods-4-and-a-hearing-health-experience-with-airpods-pro-2/ — изображение модели с футляром.
- iPhone 16 Plus: https://www.apple.com/shop/refurbished/iphone — предметные изображения корпуса той же модели. В прототипе предлагаются новые устройства; источник фото не описывает состояние будущего товара.

Точные URL изображений записаны в `assets/sources.json` и `assets/mac-sources.json`. Источник AirPods 4: https://www.apple.com/newsroom/images/2024/09/apple-introduces-airpods-4/article/Apple-AirPods-4-with-case-240909_big.jpg.large.jpg

Шрифт Manrope получен через Google Fonts. Файлы хранятся в `assets/manrope-*.ttf`; лицензия SIL Open Font License — в `assets/Manrope-LICENSE.txt`. Иконки, фавикон, вёрстка и код взаимодействий выполнены для проекта.

Источник принципов анимации: https://uiarc.dev/. Собственные реализации прокручиваемой цены, появления блоков, сегментированного выбора и выдвижной корзины используют Web Animations API и CSS. Исходники платных компонентов UIArc не использовались.
