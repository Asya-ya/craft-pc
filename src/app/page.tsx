import Image from "next/image";
import { Unbounded } from "next/font/google";
import { DeliveryMap } from "@/components/delivery-map";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import {
  BadgeCheck,
  Box,
  Building2,
  Clock3,
  Cpu,
  ExternalLink,
  Gamepad2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";

const unbounded = Unbounded({
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const builds = [
  {
    name: "CRAFT Green",
    label: "Максимум FPS",
    image: `${basePath}/images/build-green.jpg`,
    processor: "Ryzen 7 9800X3D",
    graphics: "GeForce RTX 5080 16 ГБ",
    memory: "32 ГБ DDR5 · 2 ТБ NVMe",
    glow: "group-hover:shadow-[0_24px_70px_rgba(74,222,128,0.16)]",
  },
  {
    name: "CRAFT Redline",
    label: "Игры в 4K",
    image: `${basePath}/images/build-red.jpg`,
    processor: "Ryzen 7 9800X3D",
    graphics: "GeForce RTX 5080 16 ГБ",
    memory: "32 ГБ DDR5 · 2 ТБ NVMe",
    glow: "group-hover:shadow-[0_24px_70px_rgba(248,61,83,0.16)]",
  },
  {
    name: "CRAFT Pink",
    label: "Фирменный стиль",
    image: `${basePath}/images/build-pink.jpg`,
    processor: "Ryzen 7 7800X3D",
    graphics: "Radeon RX 9070 XT 16 ГБ",
    memory: "32 ГБ DDR5 · 2 ТБ NVMe",
    glow: "group-hover:shadow-[0_24px_70px_rgba(240,111,178,0.2)]",
  },
];

const benefits = [
  {
    icon: Cpu,
    title: "Подбор под задачу",
    text: "Сбалансируем комплектующие под игры, работу и ваш бюджет.",
  },
  {
    icon: Wrench,
    title: "Сборка вручную",
    text: "Аккуратный кабель-менеджмент, настройка и проверка системы.",
  },
  {
    icon: ShieldCheck,
    title: "Гарантия 24 месяца",
    text: "Остаёмся на связи после покупки и помогаем с вашим ПК.",
  },
];

export default function Home() {
  return (
    <main id="top" className="min-h-screen overflow-hidden bg-background text-foreground">
      <div className="site-grid pointer-events-none fixed inset-0 z-0 opacity-50" />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#09090b]/65 shadow-[0_16px_50px_rgba(0,0,0,0.28)] backdrop-blur-2xl backdrop-saturate-150">
        <div className="relative mx-auto flex h-20 w-full max-w-[1400px] items-center justify-end px-5 sm:px-8 lg:px-12">
          <a href="#top" aria-label="CraftPC — на главную" className="absolute left-5 top-2 h-24 w-40 sm:left-8 sm:h-28 sm:w-56 lg:left-12">
            <Image
              src={`${basePath}/images/craftpc-logo.png`}
              alt="CraftPC"
              fill
              priority
              sizes="(max-width: 640px) 160px, 224px"
              className="object-contain object-top drop-shadow-[0_14px_18px_rgba(0,0,0,0.4)]"
            />
          </a>

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-sm font-medium uppercase tracking-[0.14em] text-white/60 lg:flex">
            <a className="transition-colors hover:text-white" href="#builds">Сборки</a>
            <a className="transition-colors hover:text-white" href="#advantages">Почему мы</a>
            <a className="transition-colors hover:text-white" href="#delivery">Доставка</a>
            <a className="transition-colors hover:text-white" href="#selection">Подбор ПК</a>
          </nav>

          <a
            href="#selection"
            className="border border-primary/40 bg-primary/10 px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:bg-primary hover:text-black sm:px-5"
          >
            Подобрать ПК
          </a>
        </div>
      </header>

      <section className="relative z-10 mx-auto grid min-h-screen w-full max-w-[1400px] items-center gap-14 px-5 pb-16 pt-36 sm:px-8 sm:pt-40 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:pb-20 lg:pt-36">
        <div className="relative z-10 max-w-2xl">
          <h1 className={`${unbounded.className} text-[clamp(2rem,5.8vw,6.25rem)] font-bold leading-[1] tracking-[-0.065em]`}>
            <span className="block whitespace-nowrap">Мощность</span>
            <span className="block w-fit whitespace-nowrap bg-gradient-to-r from-primary via-[#ff9bd0] to-[#a866ff] bg-clip-text pr-[0.14em] text-transparent">
              в твоём стиле
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-pretty text-lg leading-8 text-white/55 sm:text-xl">
            Собираем игровые и рабочие компьютеры, которые радуют не только производительностью, но и каждой деталью.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#builds"
              className="inline-flex h-14 items-center justify-center bg-primary px-7 text-sm font-semibold uppercase tracking-[0.14em] text-[#12070d] shadow-[0_0_35px_rgba(240,111,178,0.28)] transition-colors hover:bg-[#ff8fc9]"
            >
              Смотреть сборки
            </a>
            <a
              href="#selection"
              className="inline-flex h-14 items-center justify-center border border-white/15 bg-white/[0.04] px-7 text-sm font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
            >
              Собрать свой ПК
            </a>
          </div>

          <div className="mt-11 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/50">
            <span className="flex items-center gap-2">
              <BadgeCheck className="size-4 text-primary" /> 24 месяца гарантии
            </span>
            <span className="flex items-center gap-2">
              <Zap className="size-4 text-primary" /> Настройка перед выдачей
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[760px] lg:ml-auto">
          <div className="absolute -left-20 top-10 size-72 rounded-full bg-primary/25 blur-[110px]" />
          <div className="absolute -right-16 bottom-4 size-72 rounded-full bg-violet-600/20 blur-[120px]" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0f0f12] p-2 shadow-2xl shadow-black/60 sm:rounded-[2.5rem] sm:p-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.55rem] sm:rounded-[2rem]">
              <Image
                src={`${basePath}/images/build-pink.jpg`}
                alt="Игровая сборка CraftPC с розовой подсветкой"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 52vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 px-5 pb-3 pt-5 sm:px-8 sm:pb-4 sm:pt-8">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">Выбор CraftPC</p>
                  <p className="mt-2 text-xl font-semibold sm:text-2xl">Ryzen 7 + RX 9070 XT</p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-9 -left-2 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#111115]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:flex lg:-left-7">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Gamepad2 className="size-5" />
            </div>
            <div>
              <p className="text-sm font-medium">Готов к запуску</p>
              <p className="text-xs text-white/45">Windows и драйверы настроены</p>
            </div>
          </div>
        </div>
      </section>

      <section id="builds" className="relative z-10 scroll-mt-20 border-t border-white/[0.07] py-24 sm:py-32">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-primary">Готовые решения</p>
              <h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                Выберите характер своего ПК
              </h2>
            </div>
            <p className="max-w-md text-base leading-7 text-white/45">
              Три визуальных направления. Конфигурацию каждой сборки можно адаптировать под ваш бюджет.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {builds.map((build) => (
              <article
                key={build.name}
                className={`group overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-card transition-[border-color,box-shadow] duration-500 hover:border-primary/35 ${build.glow}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={build.image}
                    alt={`${build.name}: ${build.processor}, ${build.graphics}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="transform-gpu object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/55 px-3 py-2 text-sm font-medium uppercase tracking-[0.12em] text-white/80 backdrop-blur-md">
                    {build.label}
                  </span>
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-semibold uppercase tracking-[0.08em]">{build.name}</h3>
                    <Box className="size-5 text-primary" />
                  </div>
                  <div className="mt-5 space-y-3 border-y border-white/[0.08] py-5 text-sm">
                    <div className="flex justify-between gap-4">
                      <span className="text-white/40">Процессор</span>
                      <span className="text-right font-medium text-white/85">{build.processor}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-white/40">Видеокарта</span>
                      <span className="text-right font-medium text-white/85">{build.graphics}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-white/40">Память</span>
                      <span className="text-right font-medium text-white/85">{build.memory}</span>
                    </div>
                  </div>
                  <a
                    href="#selection"
                    className="mt-6 inline-flex h-12 w-full items-center justify-center border border-white/12 bg-white/[0.05] text-sm font-semibold uppercase tracking-[0.12em] transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                  >
                    Узнать стоимость
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="advantages" className="relative z-10 scroll-mt-20 py-24 sm:py-28">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <RevealOnScroll className="advantages-reveal overflow-hidden rounded-[2rem] border border-white/[0.09] bg-white/[0.025]">
            <div className="grid lg:grid-cols-[0.75fr_1.25fr]">
              <div className="advantages-intro relative flex min-h-80 flex-col justify-between overflow-hidden border-b border-white/[0.09] p-8 sm:p-12 lg:border-b-0 lg:border-r">
                <div className="advantages-glow absolute -left-16 -top-20 size-72 rounded-full bg-primary/15 blur-[100px]" />
                <p className="relative text-sm font-medium uppercase tracking-[0.24em] text-primary">Подход CraftPC</p>
                <h2 className="relative mt-20 max-w-lg text-4xl font-semibold tracking-[-0.045em] sm:text-5xl">
                  Продумано внутри. Впечатляет снаружи.
                </h2>
              </div>
              <div className="grid sm:grid-cols-3">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div
                      key={benefit.title}
                      className={`advantage-card p-8 sm:p-7 lg:p-9 ${index !== benefits.length - 1 ? "border-b border-white/[0.09] sm:border-b-0 sm:border-r" : ""}`}
                    >
                      <div className="advantage-icon flex size-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                        <Icon className="size-5" />
                      </div>
                      <h3 className="mt-8 text-xl font-semibold">{benefit.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-white/45">{benefit.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section id="delivery" className="relative z-10 scroll-mt-20 py-24 sm:py-32">
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-primary">Доставка CraftPC</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                Бесплатно по Уралу
              </h2>
            </div>
            <p className="max-w-md text-base leading-7 text-white/45">
              Бережно доставим готовый компьютер, подключим и покажем его в работе.
            </p>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#100c10] shadow-[0_28px_90px_rgba(0,0,0,0.28)]">
            <div className="grid items-center lg:grid-cols-[0.72fr_1.28fr]">
              <div className="relative z-10 p-7 sm:p-10 lg:p-12">
                <div className="absolute -left-20 top-0 size-72 rounded-full bg-primary/10 blur-[110px]" />
                <div className="relative">
                  <div className="flex size-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
                    <MapPin className="size-5" />
                  </div>
                  <h3 className="mt-7 max-w-xl text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">
                    Привезём лично. Проверите перед оплатой.
                  </h3>

                  <div className="mt-8 space-y-3 text-sm sm:text-base">
                    <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3 text-white/75">
                      <Truck className="size-5 shrink-0 text-primary" />
                      Бесплатная доставка по городам Урала
                    </div>
                    <div className="flex items-center gap-3 border-b border-white/[0.08] pb-3 text-white/75">
                      <Zap className="size-5 shrink-0 text-primary" />
                      Подключение и демонстрация компьютера
                    </div>
                    <div className="flex items-center gap-3 text-white/75">
                      <BadgeCheck className="size-5 shrink-0 text-primary" />
                      Оплата после вашей полной проверки
                    </div>
                  </div>

                  <a
                    href="#selection"
                    className="mt-9 inline-flex h-14 items-center justify-center bg-primary px-7 text-sm font-semibold uppercase tracking-[0.12em] text-[#12070d] shadow-[0_0_35px_rgba(240,111,178,0.22)] transition-colors hover:bg-[#ff8fc9]"
                  >
                    Уточнить доставку
                  </a>
                </div>
              </div>

              <RevealOnScroll className="delivery-map-reveal relative m-3 self-center overflow-x-auto overscroll-x-contain rounded-[1.4rem] border border-white/[0.08] bg-[#09090b] sm:m-4 sm:rounded-[1.65rem] lg:ml-0">
                <div className="aspect-[30/19] min-w-[720px] sm:min-w-0">
                  <DeliveryMap />
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      <section id="selection" className="relative z-10 scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
        <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2.25rem] border border-primary/20 bg-[#130c12] px-6 py-16 text-center sm:px-12 sm:py-24">
          <div className="absolute left-1/2 top-1/2 h-72 w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[120px]" />
          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
              <MessageCircle className="size-6" />
            </div>
            <h2 className="mt-7 text-balance text-4xl font-semibold tracking-[-0.045em] sm:text-6xl">
              Соберём компьютер именно для вас
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-lg leading-8 text-white/50">
              Расскажите, во что играете, с чем работаете и какой бюджет планируете. Предложим подходящую конфигурацию.
            </p>
            <button
              type="button"
              className="mt-9 inline-flex h-14 items-center justify-center bg-primary px-8 text-sm font-semibold uppercase tracking-[0.14em] text-[#12070d] shadow-[0_0_40px_rgba(240,111,178,0.3)] transition-colors hover:bg-[#ff8fc9]"
            >
              Начать подбор
            </button>
            <p className="mt-4 text-xs text-white/35">Кнопку подключим к заявке в Telegram</p>
          </div>
        </div>
      </section>

      <section id="contacts" className="relative z-10 scroll-mt-20 px-5 pb-24 sm:px-8 sm:pb-32 lg:px-12">
        <div className="mx-auto grid max-w-[1400px] overflow-hidden rounded-[2rem] border border-white/[0.09] bg-[#100d10] lg:grid-cols-[0.72fr_1.28fr]">
          <div className="relative p-7 sm:p-10 lg:p-12">
            <div className="absolute -left-20 top-0 size-72 rounded-full bg-primary/10 blur-[110px]" />
            <div className="relative">
              <p className="text-sm font-medium uppercase tracking-[0.24em] text-primary">Шоурум CraftPC</p>
              <h2 className="mt-5 max-w-xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
                Посмотрите сборки вживую
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-white/45">
                Приезжайте познакомиться, посмотреть компьютеры и обсудить будущую конфигурацию с мастером.
              </p>

              <address className="mt-8 space-y-4 not-italic">
                <div className="flex items-start gap-3 text-white/80">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium">Екатеринбург, улица Пушкина, 9А</p>
                    <p className="mt-1 text-sm text-white/45">Подъезд 1, офис 314, этаж 3</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-white/65">
                  <Building2 className="size-5 shrink-0 text-primary" />
                  Компьютерный магазин и мастерская
                </div>
                <div className="flex items-center gap-3 text-white/65">
                  <Clock3 className="size-5 shrink-0 text-primary" />
                  Ежедневно с 12:00 до 20:00
                </div>
              </address>

              <div className="mt-9">
                <a
                  href="https://yandex.ru/maps/-/CXwFrLPP"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-14 items-center justify-center bg-primary px-6 text-center text-sm font-semibold uppercase tracking-[0.12em] text-[#12070d] transition-colors hover:bg-[#ff8fc9]"
                >
                  Открыть в Яндекс Картах
                </a>
              </div>
            </div>
          </div>

          <div className="relative min-h-[420px] border-t border-white/[0.09] bg-[#0b0b0e] lg:min-h-[560px] lg:border-l lg:border-t-0">
            <iframe
              src="https://yandex.ru/map-widget/v1/?ll=60.607428%2C56.837052&mode=search&text=Craft%20PC%20Екатеринбург%20Пушкина%209А&z=17"
              title="CraftPC на Яндекс Картах — улица Пушкина, 9А"
              loading="lazy"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.07]">
        <div className="mx-auto w-full max-w-[1400px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
            <div>
              <div className="relative size-20">
                <Image src={`${basePath}/images/craftpc-mark.png`} alt="CraftPC" fill sizes="80px" className="object-contain" />
              </div>
              <p className="mt-4 max-w-sm text-base leading-7 text-white/40">
                Компьютеры для игр, работы и творчества
              </p>
            </div>

            <div className="grid border-t border-white/[0.08] sm:grid-cols-2 lg:border-l lg:border-t-0">
              <a
                href="https://www.avito.ru/brands/i126442635?src=sharing"
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4 border-b border-white/[0.08] py-6 transition-colors hover:text-primary sm:border-r sm:px-6 sm:pt-0 lg:pl-8"
              >
                <ShoppingBag className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-white/35">Avito</span>
                  <span className="mt-2 flex items-center gap-2 font-medium">
                    Профиль CraftPC <ExternalLink className="size-3.5 text-white/30 transition-colors group-hover:text-primary" />
                  </span>
                </span>
              </a>

              <a
                href="https://t.me/cr4ft_pc"
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-4 border-b border-white/[0.08] py-6 transition-colors hover:text-primary sm:px-6 sm:pt-0 lg:pr-0"
              >
                <Send className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-white/35">Telegram</span>
                  <span className="mt-2 block font-medium">@cr4ft_pc</span>
                </span>
              </a>

              <a
                href="tel:+79931020664"
                className="flex items-start gap-4 border-b border-white/[0.08] py-6 transition-colors hover:text-primary sm:border-b-0 sm:border-r sm:px-6 lg:pb-0 lg:pl-8"
              >
                <Phone className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-white/35">Телефон</span>
                  <span className="mt-2 block font-medium">+7 993 102-06-64</span>
                </span>
              </a>

              <a
                href="https://yandex.ru/maps/-/CXwFrLPP"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-4 py-6 transition-colors hover:text-primary sm:px-6 lg:pb-0 lg:pr-0"
              >
                <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-white/35">Адрес</span>
                  <span className="mt-2 block font-medium">Екатеринбург, Пушкина, 9А</span>
                </span>
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.07] pt-6 text-sm text-white/30 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 CraftPC</p>
            <a href="#top" className="font-medium uppercase tracking-[0.12em] text-white/50 transition-colors hover:text-primary">
              Наверх
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
