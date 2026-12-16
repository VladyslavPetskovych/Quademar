/**
 * Ukrainian Christmas basket (`/christmas`) — menu, prices, deadline, and copy.
 * The page exists in Ukrainian only, so the text lives here instead of the en/es i18n files.
 */

/** Orders are accepted up to and including 22 December 2026, hotel time (midnight CET = 23:00 UTC). */
export const CHRISTMAS_ORDERS_END_AT = Date.UTC(2026, 11, 22, 23, 0, 0)

export const CHRISTMAS_OG_IMAGE_PATH = '/og/christmas.jpg'

export const CHRISTMAS_SEO = {
  title: 'Різдвяний кошик — Hotel Guardamar',
  description:
    'Святковий кошик до Різдва на 4 особи за 160 €: кутя, вареники, голубці, домашня ковбаса, пампухи та узвар. Замовлення приймаємо до 22 грудня включно.',
  keywords:
    'різдвяний кошик, українська кухня, кутя, вареники, різдвяне меню, Guardamar del Segura, Аліканте, Hotel Guardamar',
}

/**
 * What the basket includes. `or` is the second choice for the same position.
 * Non-breaking spaces (\u00a0) keep numbers with their units.
 */
export const BASKET = {
  cold: {
    title: 'Холодні закуски та\u00a0салати',
    items: [
      { name: 'Традиційна різдвяна кутя', weight: '300\u00a0г' },
      { name: 'Оселедець під шубою', weight: '400\u00a0г' },
      { name: 'Вінегрет або салат із буряка, чорносливу та волоських горіхів', weight: '300\u00a0г' },
      { name: 'Курячий холодець', weight: '400\u00a0г' },
      { name: 'Печінковий паштет або форшмак', weight: '250\u00a0г' },
      { name: 'Домашня ковбаса', weight: '300\u00a0г' },
      { name: 'Хлібний кошик', weight: '300\u00a0г' },
    ],
  },
  hot: {
    title: 'Гарячі страви',
    items: [
      { name: 'Вареники з картоплею або капустою', weight: '600\u00a0г' },
      { name: 'Голубці з м’ясом', weight: '600\u00a0г' },
      {
        name: 'Запечене курча',
        weight: '600\u00a0г',
        or: { name: 'запечені свинячі ребра', weight: '700\u00a0г' },
      },
      { name: 'Ціла запечена скумбрія, фарширована шпинатом та сиром сулугуні', weight: '600\u00a0г' },
    ],
  },
  sweet: {
    title: 'Десерти та\u00a0напої',
    items: [
      {
        name: 'Традиційні різдвяні пампухи',
        weight: '320\u00a0г',
        or: { name: 'маковий рулет', weight: '400\u00a0г' },
      },
      { name: 'Традиційний узвар', weight: '1\u00a0л' },
    ],
  },
}

/** Dishes that can be added to the basket for an extra price. */
export const EXTRAS = [
  {
    title: 'Холодні закуски та\u00a0салати',
    items: [
      { name: 'Форшмак', weight: '250\u00a0г', price: '9,60\u00a0€' },
      { name: 'Оселедець із маринованою цибулею', weight: '250\u00a0г', price: '11,40\u00a0€' },
      { name: 'Салат «Олів’є»', weight: '400\u00a0г', price: '11,20\u00a0€' },
      { name: 'Мариновані гриби', weight: '250\u00a0г', price: '10,80\u00a0€' },
      { name: 'Асорті домашніх солінь', weight: '500\u00a0г', price: '14,00\u00a0€' },
      { name: 'Асорті сала', weight: '300\u00a0г', price: '17,20\u00a0€' },
    ],
  },
  {
    title: 'Перші страви',
    items: [
      { name: 'Борщ із запеченим ребром', weight: '1\u00a0л', price: '12,00\u00a0€' },
      { name: 'Грибна юшка', weight: '1\u00a0л', price: '14,00\u00a0€' },
    ],
  },
  {
    title: 'Гарячі страви та\u00a0гарніри',
    items: [
      { name: 'Деруни з грибним соусом', weight: '500\u00a0г', price: '9,60\u00a0€' },
      { name: 'Картопля з грибами', weight: '500\u00a0г', price: '8,50\u00a0€' },
      { name: 'Картопля з часником та зеленню', weight: '500\u00a0г', price: '4,80\u00a0€' },
    ],
  },
]
