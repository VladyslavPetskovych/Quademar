import { useEffect, useRef, useState } from 'react'
import treeTable from '../assets/christmas/tree-table.webp'
import treeTableSmall from '../assets/christmas/tree-table-720.webp'
import kovbasa from '../assets/christmas/kovbasa.webp'
import kovbasaSmall from '../assets/christmas/kovbasa-720.webp'
import holubtsi from '../assets/christmas/holubtsi.webp'
import holubtsiSmall from '../assets/christmas/holubtsi-720.webp'
import ribs from '../assets/christmas/ribs.webp'
import ribsSmall from '../assets/christmas/ribs-720.webp'
import desserts from '../assets/christmas/desserts.webp'
import dessertsSmall from '../assets/christmas/desserts-720.webp'
import kutia from '../assets/christmas/kutia.webp'
import kutiaSmall from '../assets/christmas/kutia-720.webp'
import varenyky from '../assets/christmas/varenyky.webp'
import varenykySmall from '../assets/christmas/varenyky-720.webp'
import tableSmall from '../assets/christmas/table-720.webp'
import salo from '../assets/christmas/salo.webp'
import saloSmall from '../assets/christmas/salo-720.webp'
import herring from '../assets/christmas/herring.webp'
import herringSmall from '../assets/christmas/herring-720.webp'
import festiveTable from '../assets/christmas/festive-table.webp'
import festiveTableSmall from '../assets/christmas/festive-table-720.webp'
import eveningTable from '../assets/christmas/evening-table.webp'
import eveningTableSmall from '../assets/christmas/evening-table-720.webp'
import tableVideo from '../assets/christmas/christmas-table.mp4'
import ChristmasOrderForm from '../components/christmas/ChristmasOrderForm'
import EmbroideryBand from '../components/christmas/EmbroideryBand'
import { BASKET, CHRISTMAS_ORDERS_END_AT, EXTRAS } from '../config/christmas'
import './ChristmasPage.css'

const ORDER_ID = 'order'
const MENU_ID = 'menu'

const container = 'mx-auto w-full max-w-[1240px] px-5 md:px-8'

const ctaClass =
  'inline-flex min-h-[54px] items-center justify-center rounded-full px-6 text-[16px] sm:px-9 font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2'

/** Every photo ships in two widths: 720px and 1400px. */
const srcSet = (small, large) => `${small} 720w, ${large} 1400w`

function Photo({ src, small, sizes, alt, className = '' }) {
  return (
    <img
      src={src}
      srcSet={srcSet(small, src)}
      sizes={sizes}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`w-full rounded-sm bg-[#0a3f35]/10 object-cover ${className}`}
    />
  )
}

/** One line of the basket: dish on the left, weight on the right, optional second choice below. */
function BasketItem({ item }) {
  return (
    <li className="border-b border-[#171412]/12 py-4">
      <div className="flex items-baseline justify-between gap-6">
        <span>{item.name}</span>
        <span className="shrink-0 whitespace-nowrap tabular-nums text-[#6b635b]">{item.weight}</span>
      </div>
      {item.or && (
        <div className="mt-1.5 flex items-baseline justify-between gap-6">
          <span>
            <span className="text-[#a3182f]">або</span> {item.or.name}
          </span>
          <span className="shrink-0 whitespace-nowrap tabular-nums text-[#6b635b]">{item.or.weight}</span>
        </div>
      )}
    </li>
  )
}

function BasketGroup({ group }) {
  return (
    <div>
      <h3 className="font-cormorant text-[26px] leading-[1.2] text-[#0a3f35] md:text-[32px]">{group.title}</h3>
      <ul className="mt-4 text-[17px] leading-[1.45] text-[#171412] md:mt-5">
        {group.items.map((item) => (
          <BasketItem key={item.name} item={item} />
        ))}
      </ul>
    </div>
  )
}

function ExtrasGroup({ group }) {
  return (
    <div>
      <h3 className="font-cormorant text-[22px] leading-[1.25] text-[#e8c98d] md:text-[26px]">{group.title}</h3>
      <ul className="mt-3 text-[17px] leading-[1.45] text-white">
        {group.items.map((item) => (
          <li key={item.name} className="flex items-baseline justify-between gap-5 border-b border-white/15 py-3.5">
            <span>
              {item.name} <span className="whitespace-nowrap text-[15px] text-white/70">{item.weight}</span>
            </span>
            <span className="shrink-0 whitespace-nowrap font-medium tabular-nums">{item.price}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Silent clip of the table. Plays only while visible; stays paused when the visitor prefers less motion. */
function TableVideo() {
  const ref = useRef(null)
  const stoppedByUser = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = ref.current
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause()
        else if (!stoppedByUser.current) video.play().catch(() => {})
      },
      { threshold: 0.35 },
    )
    io.observe(video)
    return () => io.disconnect()
  }, [])

  function toggle() {
    const video = ref.current
    if (!video) return
    stoppedByUser.current = !video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <div className="relative">
      <video
        ref={ref}
        src={tableVideo}
        poster={tableSmall}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-label="Відео: різдвяні страви біля ялинки та на святковому столі"
        className="aspect-[3/4] w-full rounded-sm bg-[#0a3f35] object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Зупинити відео' : 'Відтворити відео'}
        className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#062c26]/75 text-white transition-colors hover:bg-[#062c26] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d={playing ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5v14l11-7z'} />
        </svg>
      </button>
    </div>
  )
}

function Hero({ closed }) {
  return (
    <section className="relative isolate overflow-hidden bg-[#062c26] text-white lg:grid lg:min-h-[min(780px,calc(100svh-6.5rem))] lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
      {/* Phones: the photo sits below the text and fades into the green. Desktop: right half. */}
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[min(118vw,680px)] lg:relative lg:inset-auto lg:z-0 lg:order-2 lg:h-auto">
        <img
          src={festiveTable}
          srcSet={srcSet(festiveTableSmall, festiveTable)}
          sizes="(min-width: 1024px) 46vw, 100vw"
          alt="Різдвяний стіл зі свічками, узваром, пампухами, кутею та маковим рулетом на вишитому рушнику"
          width={1400}
          height={2396}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
        <div
          className="absolute inset-0 bg-linear-to-b from-[#062c26] to-transparent to-30% lg:hidden"
          aria-hidden="true"
        />
      </div>

      <div className="flex flex-col px-5 pb-[min(104vw,600px)] pt-10 md:px-8 lg:order-1 lg:pb-12 lg:pl-[max(2rem,calc((100vw-1240px)/2+2rem))] lg:pr-14 lg:pt-12">
        <div className="lg:my-auto">
          <h1 className="font-cormorant text-[clamp(2.75rem,12.5vw,4.25rem)] leading-[1.08] lg:text-[clamp(3.75rem,5.4vw,5.5rem)]">
            Різдвяний кошик
          </h1>
          <p className="mt-6 max-w-[42ch] text-[17px] leading-relaxed text-white/90 lg:text-[19px]">
            Різдво насамперед про родину, тепло спільних моментів і традиції, які передаються з покоління
            в&nbsp;покоління.
          </p>

          <div className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-2">
            <p className="font-cormorant text-[52px] leading-none text-[#e8c98d] lg:text-[64px]">160&nbsp;€</p>
            <p className="pb-1 text-[17px] leading-snug text-white/90">
              На 4 особи
              <br />
              4800&nbsp;г + 1&nbsp;л узвару
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {!closed && (
              <a
                href={`#${ORDER_ID}`}
                className={`${ctaClass} bg-[#e8c98d] text-[#062c26] hover:bg-[#f2dcae] focus-visible:ring-white focus-visible:ring-offset-[#062c26]`}
              >
                Замовити кошик
              </a>
            )}
            <a
              href={`#${MENU_ID}`}
              className={`${ctaClass} border border-white/50 text-white hover:bg-white/10 focus-visible:ring-white focus-visible:ring-offset-[#062c26]`}
            >
              Що в кошику
            </a>
          </div>

          <p className="mt-6 max-w-[42ch] text-[15px] leading-relaxed text-white/90">
            {closed
              ? 'Прийом замовлень завершено.'
              : 'Передзамовлення вже відкрито! Замовлення приймаємо до 22 грудня включно.'}
          </p>
        </div>
      </div>
    </section>
  )
}

/** Phone-only bar with the price and the order button, shown between the hero and the form. */
function StickyOrderBar({ heroRef, orderRef }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => {
      const heroGone = heroRef.current.getBoundingClientRect().bottom < 0
      const orderBelow = orderRef.current.getBoundingClientRect().top > window.innerHeight
      setVisible(heroGone && orderBelow)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [heroRef, orderRef])

  return (
    <div
      inert={visible ? undefined : ''}
      className={`fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 bg-[#062c26] px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 text-white transition-transform duration-300 motion-reduce:transition-none lg:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <p className="leading-tight">
        <span className="font-cormorant text-[24px] text-[#e8c98d]">160&nbsp;€</span>
        <span className="block text-[14px] text-white/85">На 4 особи</span>
      </p>
      <a
        href={`#${ORDER_ID}`}
        className="inline-flex min-h-[48px] items-center rounded-full bg-[#e8c98d] px-7 text-[16px] font-medium text-[#062c26]"
      >
        Замовити
      </a>
    </div>
  )
}

/**
 * Ukrainian Christmas basket landing page (`/christmas`). The content is Ukrainian only;
 * the site header and footer around it stay in en/es. Menu, prices, and deadline: config/christmas.
 */
export default function ChristmasPage() {
  const heroRef = useRef(null)
  const orderRef = useRef(null)
  // Decided after mount so the prerendered HTML never depends on the build date.
  const [closed, setClosed] = useState(false)
  useEffect(() => {
    setClosed(Date.now() >= CHRISTMAS_ORDERS_END_AT)
  }, [])

  return (
    <div lang="uk" className="xmas bg-[#f3eee6] text-[#171412]">
      <div ref={heroRef}>
        <Hero closed={closed} />
      </div>

      <div>
        <section className="bg-[#faf6ef] pb-16 pt-0 md:pb-24">
          <EmbroideryBand />
          <div className={`${container} pt-14 md:pt-20`}>
            <p className="mx-auto max-w-[900px] text-balance text-center font-cormorant text-[25px] leading-[1.4] text-[#171412] md:text-[36px]">
              Святковий стіл має бути щедрим, теплим і&nbsp;таким, що об’єднує рідних. Саме з&nbsp;цією думкою ми створили наш
              святковий кошик до Різдва.
            </p>
          </div>
        </section>

        <section id={MENU_ID} className="scroll-mt-24 py-16 md:py-24">
          <div className={container}>
            <div className="max-w-[720px]">
              <h2 className="font-cormorant text-[34px] leading-[1.15] md:text-[50px]">Що входить до кошика</h2>
              <p className="mt-4 text-[17px] text-[#4a4540]">На 4 особи, 4800&nbsp;г + 1&nbsp;л узвару — 160&nbsp;€</p>
            </div>

            <div className="mt-10 grid items-center gap-8 md:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
              <Photo
                src={kovbasa}
                small={kovbasaSmall}
                sizes="(min-width: 1024px) 500px, 100vw"
                alt="Домашня ковбаса, запечена кільцем, та нарізані ковбаски із зеленню"
                className="aspect-[4/5]"
              />
              <BasketGroup group={BASKET.cold} />
            </div>

            <div className="mt-16 grid items-center gap-8 md:mt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
              <div className="grid grid-cols-2 items-start gap-3 md:gap-5 lg:order-2">
                <Photo
                  src={holubtsi}
                  small={holubtsiSmall}
                  sizes="(min-width: 1024px) 310px, 50vw"
                  alt="Голубці в томатному соусі та оселедець під шубою"
                  className="aspect-[3/4]"
                />
                <Photo
                  src={ribs}
                  small={ribsSmall}
                  sizes="(min-width: 1024px) 310px, 50vw"
                  alt="Запечені свинячі ребра та запечене курча біля ялинки"
                  className="mt-8 aspect-[3/4] md:mt-14"
                />
              </div>
              <div className="lg:order-1">
                <BasketGroup group={BASKET.hot} />
              </div>
            </div>

            <div className="mt-16 grid items-center gap-8 md:mt-24 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
              <Photo
                src={desserts}
                small={dessertsSmall}
                sizes="(min-width: 1024px) 500px, 100vw"
                alt="Пампухи в цукровій пудрі, маковий рулет та глечик узвару"
                className="aspect-[4/5]"
              />
              <BasketGroup group={BASKET.sweet} />
            </div>
          </div>
        </section>

        <section aria-label="Фото та відео страв" className="pb-16 md:pb-24">
          <div className={`${container} grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4`}>
            <Photo src={kutia} small={kutiaSmall} sizes="(min-width: 1024px) 280px, 50vw" alt="Різдвяна кутя з червоною смородиною та м’ятою" className="aspect-[3/4]" />
            <TableVideo />
            <Photo src={varenyky} small={varenykySmall} sizes="(min-width: 1024px) 280px, 50vw" alt="Вареники зі сметаною та кропом" className="aspect-[3/4]" />
            <Photo
              src={treeTable}
              small={treeTableSmall}
              sizes="(min-width: 1024px) 280px, 50vw"
              alt="Ялинка з вогниками, а перед нею стіл із кутею, домашньою ковбасою, пампухами та оселедцем під шубою"
              className="aspect-[3/4] object-bottom"
            />
          </div>
        </section>

        <section className="bg-[#0a3f35] py-16 text-white md:py-24">
          <div className={container}>
            <h2 className="max-w-[760px] text-balance font-cormorant text-[32px] leading-[1.2] md:text-[46px]">
              Додатково до різдвяного кошика можна замовити
            </h2>
            <div className="mt-10 grid gap-12 md:mt-14 md:grid-cols-2 md:gap-x-12 lg:gap-x-20">
              <div className="flex flex-col gap-10">
                <ExtrasGroup group={EXTRAS[0]} />
                <Photo
                  src={salo}
                  small={saloSmall}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  alt="Асорті сала з житніми грінками, двома соусами"
                  className="aspect-[4/3] object-[50%_80%]"
                />
              </div>
              <div className="flex flex-col gap-10">
                <Photo
                  src={herring}
                  small={herringSmall}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  alt="Оселедець із маринованою цибулею та картоплею"
                  className="aspect-[4/3] object-bottom max-md:hidden"
                />
                <ExtrasGroup group={EXTRAS[1]} />
                <ExtrasGroup group={EXTRAS[2]} />
              </div>
            </div>
          </div>
        </section>

        <section ref={orderRef} className="bg-[#faf6ef]">
          <div className="lg:grid lg:grid-cols-2">
            <div className="relative aspect-[4/5] max-h-[560px] w-full overflow-hidden lg:aspect-auto lg:max-h-none">
              <img
                src={eveningTable}
                srcSet={srcSet(eveningTableSmall, eveningTable)}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt="Вареники, запечені ребра, курча та хліб на столі біля ялинки з вогниками"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            {/* The anchor sits on the form, not the section: on phones the photo comes first. */}
            <div id={ORDER_ID} className="scroll-mt-20 px-5 py-14 md:px-8 md:py-20 lg:px-16 xl:px-24">
              <div className="max-w-[520px]">
                {closed ? (
                  <>
                    <h2 className="font-cormorant text-[30px] leading-[1.2] md:text-[38px]">
                      Прийом замовлень завершено
                    </h2>
                    <p className="mt-4 text-[17px] leading-relaxed text-[#4a4540]">
                      Ми приймали замовлення до 22&nbsp;грудня включно. Дякуємо та бажаємо вам теплого Різдва!
                    </p>
                  </>
                ) : (
                  <ChristmasOrderForm />
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#faf6ef]">
          <EmbroideryBand />
          <p
            className={`${container} max-w-[900px] text-balance py-14 text-center font-cormorant text-[25px] leading-[1.4] md:py-20 md:text-[36px]`}
          >
            Подаруйте собі більше часу з&nbsp;рідними, а&nbsp;приготування святкового столу довірте нам.&nbsp;❤️
          </p>
        </section>
      </div>

      {!closed && <StickyOrderBar heroRef={heroRef} orderRef={orderRef} />}
    </div>
  )
}
