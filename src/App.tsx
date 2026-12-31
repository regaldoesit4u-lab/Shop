import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Leaf,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  Truck,
  X,
  Apple,
} from 'lucide-react';
import FruitHeroCanvas from './components/FruitHeroCanvas';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import {
  CONTACT,
  CONTENT,
  IMAGES,
  WA_MESSAGES,
  buildWhatsAppUrl,
  type Lang,
} from './data/content';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const copy = CONTENT[lang];

  const lightboxPhotos = [
    {
      src: IMAGES.shopInterior,
      alt:
        lang === 'ne'
          ? 'नागार्जुन, थापा चोकस्थित पूर्णता फ्रुट्स शपको बाहिरी दृश्य'
          : 'Purnata Fruits Shop storefront at Nagarjun, Thapa Chowk, Kathmandu',
      caption:
        lang === 'ne'
          ? 'नागार्जुन, थापा चोकस्थित पूर्णता फ्रुट्स शप'
          : 'Purnata Fruits Shop storefront, Nagarjun',
    },
    ...copy.about.galleryItems,
  ];

  // Keyboard controls for real-shop photo lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % lightboxPhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) =>
          i === null ? 0 : (i - 1 + lightboxPhotos.length) % lightboxPhotos.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, lightboxPhotos.length]);

  // Sync <html lang> for proper Devanagari typography rhythm
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Sticky navigation backdrop on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-reveal observer for editorial sections
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal-item'));
    if (!els.length) return;

    const reduceMotion =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);

  const generalWaUrl = buildWhatsAppUrl(WA_MESSAGES.general);
  const basketsWaUrl = buildWhatsAppUrl(WA_MESSAGES.baskets);

  const whyIcons = [Leaf, Sparkles, Apple, Truck];

  const [catFresh, catDry, catJuices, catSeasonal, catBaskets] =
    copy.collection.categories;

  return (
    <div className="min-h-screen bg-[#F8F1E3] text-[#28251F] selection:bg-[#173B29] selection:text-[#F8F1E3]">
      {/* ================= STICKY EDITORIAL NAVIGATION ================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? 'bg-[#F8F1E3]/95 backdrop-blur-md border-b border-[#28251F]/10 py-4'
            : 'bg-transparent border-b border-transparent py-6'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between gap-6">
          {/* Zone 1: Custom Typographic Brand Logo */}
          <a
            href="#home"
            className="font-editorial text-[26px] md:text-[30px] font-medium tracking-[-0.03em] leading-none text-[#173B29] whitespace-nowrap shrink-0 flex items-baseline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173B29]"
          >
            <span>PURNATA</span>
            <span className="text-[#E98B42]">.</span>
          </a>

          {/* Zone 2: Minimal Single-Line Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-9 text-[13px] font-medium tracking-[0.04em] text-[#28251F]/85"
          >
            <a
              href="#home"
              className="nav-underline whitespace-nowrap shrink-0 hover:text-[#173B29] transition-colors"
            >
              {copy.nav.home}
            </a>
            <a
              href="#collection"
              className="nav-underline whitespace-nowrap shrink-0 hover:text-[#173B29] transition-colors"
            >
              {copy.nav.collection}
            </a>
            <a
              href="#about"
              className="nav-underline whitespace-nowrap shrink-0 hover:text-[#173B29] transition-colors"
            >
              {copy.nav.about}
            </a>
            <a
              href="#contact"
              className="nav-underline whitespace-nowrap shrink-0 hover:text-[#173B29] transition-colors"
            >
              {copy.nav.visit}
            </a>
          </nav>

          {/* Zone 3: Language Switcher + WhatsApp Order Action */}
          <div className="hidden md:flex items-center gap-6 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center gap-2 text-[12px] font-medium tracking-[0.08em]"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173B29] ${
                  lang === 'en'
                    ? 'text-[#173B29] underline underline-offset-4'
                    : 'text-[#28251F]/45 hover:text-[#173B29]'
                }`}
              >
                EN
              </button>
              <span className="text-[#28251F]/25" aria-hidden="true">
                |
              </span>
              <button
                type="button"
                onClick={() => setLang('ne')}
                className={`cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173B29] ${
                  lang === 'ne'
                    ? 'text-[#173B29] underline underline-offset-4'
                    : 'text-[#28251F]/45 hover:text-[#173B29]'
                }`}
              >
                नेपाली
              </button>
            </div>

            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#173B29] text-[#F8F1E3] px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] whitespace-nowrap shrink-0 hover:bg-[#477A42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173B29]"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>{copy.nav.orderNow}</span>
            </a>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex md:hidden items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ne' : 'en')}
              className="text-[12px] font-semibold tracking-[0.06em] text-[#173B29] px-2 py-1.5 whitespace-nowrap cursor-pointer"
              aria-label="Toggle language"
            >
              {lang === 'en' ? 'नेपाली' : 'EN'}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? copy.nav.closeMenu : copy.nav.openMenu}
              aria-expanded={menuOpen}
              className="w-10 h-10 inline-flex items-center justify-center text-[#173B29] cursor-pointer"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="lg:hidden bg-[#F8F1E3] border-t border-[#28251F]/10 px-6 py-8">
            <nav className="flex flex-col gap-5 text-[22px] font-editorial text-[#173B29]">
              <a
                href="#home"
                onClick={() => setMenuOpen(false)}
                className="py-1 border-b border-[#28251F]/10"
              >
                {copy.nav.home}
              </a>
              <a
                href="#collection"
                onClick={() => setMenuOpen(false)}
                className="py-1 border-b border-[#28251F]/10"
              >
                {copy.nav.collection}
              </a>
              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                className="py-1 border-b border-[#28251F]/10"
              >
                {copy.nav.about}
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="py-1 border-b border-[#28251F]/10"
              >
                {copy.nav.visit}
              </a>
            </nav>

            <div className="mt-7 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-[13px] font-medium">
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={
                    lang === 'en'
                      ? 'text-[#173B29] underline underline-offset-4'
                      : 'text-[#28251F]/50'
                  }
                >
                  EN
                </button>
                <span className="text-[#28251F]/25">|</span>
                <button
                  type="button"
                  onClick={() => setLang('ne')}
                  className={
                    lang === 'ne'
                      ? 'text-[#173B29] underline underline-offset-4'
                      : 'text-[#28251F]/50'
                  }
                >
                  नेपाली
                </button>
              </div>
              <a
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#173B29] text-[#F8F1E3] px-5 py-3 text-[11px] font-semibold tracking-[0.16em]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>{copy.nav.orderNow}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ================= HERO — IMMERSIVE WEBGL2 FRUIT EXPERIENCE ================= */}
        <section
          id="home"
          className="relative min-h-[100svh] w-full flex items-center overflow-hidden bg-[#F8F1E3]"
        >
          {/* Raw WebGL2 layered floating fruit sculpture stage */}
          <div className="absolute inset-0 z-0">
            <FruitHeroCanvas />
          </div>

          {/* Mobile readability scrim when text overlaps sculpture */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[1] lg:hidden bg-gradient-to-t from-[#F8F1E3] via-[#F8F1E3]/75 to-transparent"
          />

          {/* Subtle left desktop warmth scrim for razor-sharp contrast */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-[56%] z-[1] bg-gradient-to-r from-[#F8F1E3] via-[#F8F1E3]/80 to-transparent pointer-events-none"
          />

          {/* Hero Editorial Content */}
          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 pt-28 pb-20 lg:py-24 flex flex-col justify-end lg:justify-center min-h-[100svh]">
            <div className="max-w-[600px]">
              <p className="text-[11px] md:text-[12px] font-semibold tracking-[0.22em] text-[#477A42] mb-6">
                {copy.hero.label}
              </p>

              <h1 className="hero-title font-editorial text-[44px] sm:text-[58px] lg:text-[72px] font-normal leading-[1.04] tracking-[-0.02em] text-[#173B29] text-balance">
                <span className="block">{copy.hero.titleLine1}</span>
                <span className="block italic text-[#477A42] mt-1">
                  {copy.hero.titleLine2}
                </span>
              </h1>

              <p className="mt-7 text-[15px] md:text-[17px] leading-[1.68] text-[#28251F]/80 max-w-[490px]">
                {copy.hero.subtitle}
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                <a
                  href="#collection"
                  className="arrow-link inline-flex items-center gap-3 bg-[#173B29] text-[#F8F1E3] px-7 py-4 text-[11px] font-semibold tracking-[0.18em] whitespace-nowrap hover:bg-[#477A42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173B29]"
                >
                  <span>{copy.hero.primaryCta}</span>
                  <ArrowRight className="arrow-glyph w-4 h-4 stroke-[1.6]" />
                </a>

                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arrow-link-up inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#173B29] border-b border-[#173B29]/40 pb-1.5 whitespace-nowrap hover:border-[#173B29] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173B29]"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>{copy.hero.secondaryCta}</span>
                  <ArrowUpRight className="arrow-glyph w-3.5 h-3.5 stroke-[1.8]" />
                </a>
              </div>
            </div>

            {/* Right editorial caption echoing original template composition */}
            <div className="hidden xl:block absolute right-12 top-32 text-right pointer-events-none">
              <p className="text-[11px] font-medium tracking-[0.2em] text-[#28251F]/55">
                {copy.hero.sculptureCaption}
              </p>
              <p className="font-editorial italic text-[19px] text-[#173B29] mt-2">
                {copy.hero.sculptureSub}
              </p>
            </div>

            {/* Subtle scroll indicator */}
            <div className="absolute bottom-7 left-6 right-6 md:left-12 md:right-12 flex items-center justify-between text-[11px] font-medium tracking-[0.2em] text-[#28251F]/60">
              <a
                href="#collection"
                className="inline-flex items-center gap-3 hover:text-[#173B29] transition-colors"
              >
                <span>{copy.hero.scrollHint}</span>
                <ArrowDown className="w-3.5 h-3.5 stroke-[1.5]" />
              </a>
              <span className="hidden sm:inline font-editorial italic text-[15px] tracking-normal text-[#173B29]/75">
                {copy.footer.locationValue}
              </span>
            </div>
          </div>
        </section>

        {/* ================= COLLECTION — ASYMMETRIC EDITORIAL GRID ================= */}
        <section
          id="collection"
          className="relative bg-[#F8F1E3] py-24 md:py-36 border-t border-[#28251F]/10"
        >
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            {/* Section Header */}
            <div className="reveal-item flex flex-col md:flex-row md:items-end justify-between gap-8 pb-14 md:pb-20 border-b border-[#28251F]/12">
              <div className="max-w-[680px]">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#477A42] mb-4">
                  {copy.collection.kicker}
                </p>
                <h2 className="font-editorial text-[38px] sm:text-[48px] lg:text-[58px] font-normal leading-[1.06] tracking-[-0.02em] text-[#173B29] text-balance">
                  {copy.collection.heading}
                </h2>
              </div>
              <p className="text-[15px] md:text-[16px] leading-[1.65] text-[#28251F]/72 max-w-[360px]">
                {copy.collection.subtitle}
              </p>
            </div>

            {/* Asymmetric Row 1: 01 Fresh Fruits (7 cols) + 02 Dry Fruits (5 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-12 pt-14 md:pt-20">
              {/* 01 — Fresh Fruits */}
              <article className="reveal-item lg:col-span-7 group flex flex-col">
                <div className="relative overflow-hidden bg-[#EFE6D4] aspect-[4/3]">
                  <img
                    src={catFresh.image}
                    alt={catFresh.imageAlt}
                    style={{ objectPosition: catFresh.objectPosition }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
                <div className="pt-6 pb-8 border-b border-[#28251F]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#477A42]">
                      {catFresh.num} — {catFresh.title}
                    </p>
                    <p className="font-editorial text-[24px] md:text-[28px] leading-[1.25] text-[#173B29] mt-2">
                      {catFresh.description}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(catFresh.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link-up inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#173B29] whitespace-nowrap shrink-0 hover:text-[#477A42] transition-colors"
                  >
                    <span>{copy.collection.askCta}</span>
                    <ArrowUpRight className="arrow-glyph w-4 h-4 stroke-[1.6]" />
                  </a>
                </div>
              </article>

              {/* 02 — Dry Fruits */}
              <article className="reveal-item lg:col-span-5 lg:mt-16 group flex flex-col">
                <div className="relative overflow-hidden bg-[#EFE6D4] aspect-[4/3] lg:aspect-[5/4]">
                  <img
                    src={catDry.image}
                    alt={catDry.imageAlt}
                    style={{ objectPosition: catDry.objectPosition }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
                <div className="pt-6 pb-8 border-b border-[#28251F]/12 flex flex-col justify-between gap-4 flex-1">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#477A42]">
                      {catDry.num} — {catDry.title}
                    </p>
                    <p className="font-editorial text-[22px] md:text-[25px] leading-[1.28] text-[#173B29] mt-2">
                      {catDry.description}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(catDry.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link-up inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#173B29] whitespace-nowrap self-start hover:text-[#477A42] transition-colors"
                  >
                    <span>{copy.collection.askCta}</span>
                    <ArrowUpRight className="arrow-glyph w-4 h-4 stroke-[1.6]" />
                  </a>
                </div>
              </article>
            </div>

            {/* Asymmetric Row 2: 03 Fresh Juices + 04 Seasonal Specials + 05 Fruit Baskets */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-16 md:gap-x-10 lg:gap-x-12 pt-16 md:pt-24">
              {/* 03 — Fresh Juices */}
              <article className="reveal-item lg:col-span-4 group flex flex-col">
                <div className="relative overflow-hidden bg-[#EFE6D4] aspect-[4/3]">
                  <img
                    src={catJuices.image}
                    alt={catJuices.imageAlt}
                    style={{ objectPosition: catJuices.objectPosition }}
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
                <div className="pt-6 pb-8 border-b border-[#28251F]/12 flex flex-col justify-between gap-4 flex-1">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#477A42]">
                      {catJuices.num} — {catJuices.title}
                    </p>
                    <p className="font-editorial text-[21px] md:text-[23px] leading-[1.3] text-[#173B29] mt-2">
                      {catJuices.description}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(catJuices.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link-up inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#173B29] whitespace-nowrap self-start hover:text-[#477A42] transition-colors"
                  >
                    <span>{copy.collection.askCta}</span>
                    <ArrowUpRight className="arrow-glyph w-4 h-4 stroke-[1.6]" />
                  </a>
                </div>
              </article>

              {/* 04 — Seasonal Specials */}
              <article className="reveal-item lg:col-span-4 lg:mt-12 group flex flex-col">
                <div className="relative overflow-hidden bg-[#F3E9D2] aspect-[4/3]">
                  <img
                    src={catSeasonal.image}
                    alt={catSeasonal.imageAlt}
                    style={{ objectPosition: catSeasonal.objectPosition }}
                    className="w-full h-full object-cover scale-[1.22] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.28]"
                    loading="lazy"
                  />
                </div>
                <div className="pt-6 pb-8 border-b border-[#28251F]/12 flex flex-col justify-between gap-4 flex-1">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#477A42]">
                      {catSeasonal.num} — {catSeasonal.title}
                    </p>
                    <p className="font-editorial text-[21px] md:text-[23px] leading-[1.3] text-[#173B29] mt-2">
                      {catSeasonal.description}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(catSeasonal.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link-up inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#173B29] whitespace-nowrap self-start hover:text-[#477A42] transition-colors"
                  >
                    <span>{copy.collection.askCta}</span>
                    <ArrowUpRight className="arrow-glyph w-4 h-4 stroke-[1.6]" />
                  </a>
                </div>
              </article>

              {/* 05 — Fruit Baskets */}
              <article className="reveal-item md:col-span-2 lg:col-span-4 group flex flex-col">
                <div className="relative overflow-hidden bg-[#EFE6D4] aspect-[4/3]">
                  <img
                    src={catBaskets.image}
                    alt={catBaskets.imageAlt}
                    style={{ objectPosition: catBaskets.objectPosition }}
                    className="w-full h-full object-cover scale-[1.25] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.31]"
                    loading="lazy"
                  />
                </div>
                <div className="pt-6 pb-8 border-b border-[#28251F]/12 flex flex-col justify-between gap-4 flex-1">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.2em] text-[#477A42]">
                      {catBaskets.num} — {catBaskets.title}
                    </p>
                    <p className="font-editorial text-[21px] md:text-[23px] leading-[1.3] text-[#173B29] mt-2">
                      {catBaskets.description}
                    </p>
                  </div>
                  <a
                    href={buildWhatsAppUrl(catBaskets.waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link-up inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#173B29] whitespace-nowrap self-start hover:text-[#477A42] transition-colors"
                  >
                    <span>{copy.collection.askCta}</span>
                    <ArrowUpRight className="arrow-glyph w-4 h-4 stroke-[1.6]" />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ================= SPECIAL FRUIT BASKET FEATURE ================= */}
        <section className="relative w-full overflow-hidden bg-[#F0E6D2] min-h-[540px] lg:min-h-[680px] flex items-center">
          <img
            src={IMAGES.fruitBasket}
            alt="Luxury woven wicker gift fruit basket overflowing with fresh apples, mangoes, oranges, grapes, pears, and strawberries"
            className="absolute inset-0 w-full h-full object-cover object-right"
            loading="lazy"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#F8F1E3] via-[#F8F1E3]/92 lg:via-[#F8F1E3]/78 to-[#F8F1E3]/20 lg:to-transparent"
          />

          <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 md:px-12 py-24 md:py-32">
            <div className="reveal-item max-w-[540px]">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#477A42] mb-5">
                {copy.basketFeature.kicker}
              </p>
              <h2 className="font-editorial text-[38px] sm:text-[48px] lg:text-[58px] font-normal leading-[1.06] tracking-[-0.02em] text-[#173B29] text-balance">
                {copy.basketFeature.heading}
              </h2>
              <p className="mt-6 text-[15px] md:text-[17px] leading-[1.68] text-[#28251F]/80 max-w-[460px]">
                {copy.basketFeature.body}
              </p>
              <div className="mt-9">
                <a
                  href={basketsWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arrow-link inline-flex items-center gap-3 bg-[#173B29] text-[#F8F1E3] px-7 py-4 text-[11px] font-semibold tracking-[0.18em] whitespace-nowrap hover:bg-[#477A42] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173B29]"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{copy.basketFeature.cta}</span>
                  <ArrowRight className="arrow-glyph w-4 h-4 stroke-[1.6]" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= WHY PURNATA ================= */}
        <section className="bg-[#F8F1E3] py-24 md:py-32">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="reveal-item max-w-[640px] mb-16 md:mb-20">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#477A42] mb-4">
                {copy.why.kicker}
              </p>
              <h2 className="font-editorial text-[38px] sm:text-[48px] lg:text-[56px] font-normal leading-[1.08] tracking-[-0.02em] text-[#173B29] text-balance">
                {copy.why.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#28251F]/12">
              {copy.why.features.map((feat, i) => {
                const Icon = whyIcons[i];
                return (
                  <div
                    key={feat.num}
                    className={`reveal-item py-10 sm:py-12 flex flex-col justify-between gap-8 border-b border-[#28251F]/12 ${
                      i % 2 === 1 ? 'sm:pl-8' : 'sm:pr-8'
                    } ${i < 3 ? 'lg:border-r lg:pr-8' : ''} ${
                      i > 0 ? 'lg:pl-8' : 'lg:pl-0'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[#477A42]">
                      <span className="text-[11px] font-semibold tracking-[0.2em]">
                        {feat.num}
                      </span>
                      <Icon className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-[13px] font-semibold tracking-[0.14em] text-[#173B29]">
                        {feat.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-[1.62] text-[#28251F]/74">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================= ABOUT US — SPLIT-SCREEN EDITORIAL ================= */}
        <section
          id="about"
          className="bg-[#F8F1E3] py-20 md:py-32 border-t border-[#28251F]/10"
        >
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="reveal-item lg:col-span-6 overflow-hidden bg-[#EFE6D4] aspect-[4/3] lg:aspect-auto lg:min-h-[540px] group cursor-zoom-in text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173B29]"
              aria-label={lightboxPhotos[0].caption}
            >
              <img
                src={IMAGES.shopInterior}
                alt={lightboxPhotos[0].alt}
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                loading="lazy"
              />
            </button>

            <div className="reveal-item lg:col-span-6 flex flex-col justify-center py-2 lg:py-8">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#477A42] mb-5">
                {copy.about.kicker}
              </p>
              <h2 className="font-editorial text-[36px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.08] tracking-[-0.02em] text-[#173B29] text-balance">
                {copy.about.heading}
              </h2>
              <p className="mt-7 text-[15px] md:text-[17px] leading-[1.78] text-[#28251F]/78 max-w-[540px]">
                {copy.about.body}
              </p>

              <div className="mt-12 pt-8 border-t border-[#28251F]/12 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#477A42]">
                    {copy.about.locationLabel}
                  </p>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#28251F]/80">
                    {copy.about.locationValue}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-[#477A42]">
                    {copy.about.hoursLabel}
                  </p>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#28251F]/80">
                    {copy.about.winterLabel}: {copy.about.winterHours}
                    <br />
                    {copy.about.summerLabel}: {copy.about.summerHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Authentic Real Shop Editorial Gallery */}
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 mt-20 md:mt-28 pt-14 border-t border-[#28251F]/12">
            <div className="reveal-item flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#477A42] mb-3">
                  {copy.about.galleryKicker}
                </p>
                <h3 className="font-editorial text-[30px] sm:text-[38px] font-normal leading-[1.12] tracking-[-0.02em] text-[#173B29]">
                  {copy.about.galleryHeading}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {copy.about.galleryItems.map((item, idx) => (
                <figure key={item.src} className="reveal-item group flex flex-col">
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx + 1)}
                    className="overflow-hidden bg-[#EFE6D4] aspect-[4/3] w-full cursor-zoom-in block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173B29]"
                    aria-label={item.caption}
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      style={{ objectPosition: item.position ?? '50% 50%' }}
                      className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </button>
                  <figcaption className="pt-4 pb-3 border-b border-[#28251F]/12 flex items-center justify-between gap-3">
                    <span className="text-[14px] text-[#28251F]/80">{item.caption}</span>
                    <span className="text-[11px] font-medium tracking-[0.16em] text-[#477A42] tabular-nums">
                      0{idx + 1}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ================= NATIONWIDE DELIVERY ================= */}
        <section className="bg-[#F0E6D2] py-24 md:py-32 border-t border-[#28251F]/10">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="reveal-item lg:col-span-6">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-[#477A42] mb-5">
                {copy.delivery.kicker}
              </p>
              <h2 className="font-editorial text-[38px] sm:text-[48px] lg:text-[56px] font-normal leading-[1.06] tracking-[-0.02em] text-[#173B29] text-balance">
                {copy.delivery.heading}
              </h2>
              <p className="mt-6 text-[15px] md:text-[17px] leading-[1.7] text-[#28251F]/78 max-w-[480px]">
                {copy.delivery.body}
              </p>

              <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-5">
                <a
                  href={generalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arrow-link inline-flex items-center justify-center gap-3 bg-[#173B29] text-[#F8F1E3] px-7 py-4 text-[11px] font-semibold tracking-[0.18em] whitespace-nowrap hover:bg-[#477A42] transition-colors self-start"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>{copy.delivery.cta}</span>
                  <ArrowRight className="arrow-glyph w-4 h-4 stroke-[1.6]" />
                </a>
              </div>
              <p className="mt-5 text-[13px] text-[#28251F]/60">
                {copy.delivery.note}
              </p>
            </div>

            <div className="reveal-item lg:col-span-6">
              <div className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-7 overflow-hidden bg-[#E7DAC1] aspect-[4/5]">
                  <img
                    src={IMAGES.fruitBasket}
                    alt="Hand-woven fruit gift basket prepared for delivery across Nepal"
                    style={{ objectPosition: '76% 52%' }}
                    className="w-full h-full object-cover scale-[1.12]"
                    loading="lazy"
                  />
                </div>
                <div className="col-span-5 flex flex-col gap-4">
                  <div className="overflow-hidden bg-[#E7DAC1] aspect-[4/3]">
                    <img
                      src={IMAGES.dryFruits}
                      alt="Walnuts, almonds, and cashews curated for gifting and delivery"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="overflow-hidden bg-[#E7DAC1] aspect-[4/3]">
                    <img
                      src={IMAGES.freshJuices}
                      alt="Fresh mango, orange, and pomegranate juices"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTACT & STORE LOCATION ================= */}
        <section
          id="contact"
          className="bg-[#F8F1E3] py-24 md:py-36 border-t border-[#28251F]/10"
        >
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="reveal-item flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-[#28251F]/12">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.22em] text-[#477A42] mb-4">
                  {copy.contact.kicker}
                </p>
                <h2 className="font-editorial text-[40px] sm:text-[52px] lg:text-[64px] font-normal leading-[1.04] tracking-[-0.02em] text-[#173B29]">
                  {copy.contact.heading}
                </h2>
              </div>
              <p className="font-editorial italic text-[22px] text-[#28251F]/70">
                {copy.contact.businessName}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 pt-14 md:pt-16">
              {/* Contact Details Column */}
              <div className="reveal-item lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
                {/* Address */}
                <div className="sm:col-span-2 pb-8 border-b border-[#28251F]/10">
                  <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#477A42]">
                    <MapPin className="w-3.5 h-3.5 stroke-[1.7]" aria-hidden="true" />
                    <span>{copy.contact.addressLabel}</span>
                  </div>
                  <p className="mt-3 font-editorial text-[24px] leading-[1.35] text-[#173B29]">
                    {copy.contact.addressValue}
                  </p>
                </div>

                {/* Phones */}
                <div>
                  <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#477A42]">
                    <Phone className="w-3.5 h-3.5 stroke-[1.7]" aria-hidden="true" />
                    <span>{copy.contact.phoneLabel}</span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-[16px] tabular-nums text-[#28251F]">
                    {CONTACT.phones.map((num) => (
                      <li key={num}>
                        <a
                          href={`tel:+977${num}`}
                          className="nav-underline hover:text-[#173B29] transition-colors"
                        >
                          +977 {num}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* WhatsApp */}
                <div>
                  <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#477A42]">
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>{copy.contact.whatsAppLabel}</span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-[16px] tabular-nums text-[#28251F]">
                    {CONTACT.whatsAppNumbers.map((num) => (
                      <li key={num}>
                        <a
                          href={buildWhatsAppUrl(WA_MESSAGES.general, num)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nav-underline inline-flex items-center gap-1.5 hover:text-[#173B29] transition-colors"
                        >
                          <span>+977 {num}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5] text-[#477A42]" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Opening Hours */}
                <div className="sm:col-span-2 pt-8 border-t border-[#28251F]/10 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
                  <div>
                    <div className="flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#477A42]">
                      <Clock className="w-3.5 h-3.5 stroke-[1.7]" aria-hidden="true" />
                      <span>{copy.contact.hoursLabel}</span>
                    </div>
                    <p className="mt-3 text-[15px] leading-[1.75] text-[#28251F]/80">
                      {copy.contact.winterHours}
                      <br />
                      {copy.contact.summerHours}
                    </p>
                  </div>

                  <a
                    href={generalWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link inline-flex items-center justify-center gap-2.5 bg-[#173B29] text-[#F8F1E3] px-6 py-3.5 text-[11px] font-semibold tracking-[0.18em] whitespace-nowrap hover:bg-[#477A42] transition-colors self-start"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>{copy.contact.whatsAppBtn}</span>
                  </a>
                </div>
              </div>

              {/* Architectural Google Maps Placeholder */}
              <div className="reveal-item lg:col-span-6">
                <div className="relative w-full h-full min-h-[360px] lg:min-h-[420px] bg-[#EFE6D4] border border-[#28251F]/12 overflow-hidden flex flex-col items-center justify-center p-8 text-center">
                  {/* Minimalist architectural street grid SVG */}
                  <svg
                    viewBox="0 0 600 420"
                    className="absolute inset-0 w-full h-full object-cover opacity-55"
                    aria-hidden="true"
                  >
                    <g fill="none" stroke="#173B29" strokeOpacity="0.16" strokeWidth="1">
                      <path d="M0 90 L600 135" />
                      <path d="M0 210 L600 185" />
                      <path d="M0 320 L600 295" />
                      <path d="M120 0 L155 420" />
                      <path d="M295 0 L280 420" />
                      <path d="M465 0 L440 420" />
                    </g>
                    <g fill="none" stroke="#477A42" strokeOpacity="0.28" strokeWidth="2">
                      <path d="M0 260 Q180 225 300 210 T600 160" />
                      <path d="M220 0 Q260 150 300 210 T380 420" />
                    </g>
                    <circle
                      cx="300"
                      cy="210"
                      r="56"
                      fill="#E9C65B"
                      fillOpacity="0.18"
                      stroke="#173B29"
                      strokeOpacity="0.22"
                      strokeDasharray="4 4"
                    />
                  </svg>

                  <div className="relative z-10 flex flex-col items-center max-w-[320px]">
                    <div className="w-12 h-12 rounded-full bg-[#173B29] text-[#F8F1E3] flex items-center justify-center mb-5">
                      <MapPin className="w-5 h-5 stroke-[1.6]" aria-hidden="true" />
                    </div>
                    <h3 className="font-editorial text-[24px] text-[#173B29]">
                      {copy.contact.mapTitle}
                    </h3>
                    <p className="mt-2.5 text-[13px] leading-[1.6] text-[#28251F]/65">
                      {copy.contact.mapPlaceholderNote}
                    </p>
                    <a
                      href={CONTACT.mapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="arrow-link-up mt-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[#173B29] border-b border-[#173B29]/45 pb-1 hover:border-[#173B29] transition-colors"
                    >
                      <span>{copy.contact.mapOpenLink}</span>
                      <ArrowUpRight className="arrow-glyph w-3.5 h-3.5 stroke-[1.7]" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= DEEP FOREST GREEN FOOTER ================= */}
      <footer className="bg-[#173B29] text-[#F8F1E3]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-20 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F8F1E3]/15">
            {/* Brand column */}
            <div className="md:col-span-5">
              <p className="font-editorial text-[34px] font-medium tracking-[-0.03em] leading-none">
                <span>PURNATA</span>
                <span className="text-[#E9C65B]">.</span>
              </p>
              <p className="mt-2 text-[11px] font-semibold tracking-[0.22em] text-[#E9C65B]/90">
                {copy.footer.brand}
              </p>
              <p className="mt-6 font-editorial italic text-[22px] text-[#F8F1E3]/85 max-w-[340px]">
                {copy.footer.tagline}
              </p>
            </div>

            {/* Navigation */}
            <div className="md:col-span-2">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E9C65B]/85 mb-5">
                {copy.footer.navTitle}
              </p>
              <ul className="space-y-3 text-[14px] text-[#F8F1E3]/80">
                <li>
                  <a href="#home" className="hover:text-[#F8F1E3] transition-colors">
                    {copy.nav.home}
                  </a>
                </li>
                <li>
                  <a href="#collection" className="hover:text-[#F8F1E3] transition-colors">
                    {copy.nav.collection}
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#F8F1E3] transition-colors">
                    {copy.nav.about}
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#F8F1E3] transition-colors">
                    {copy.footer.contactLink}
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="md:col-span-3">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E9C65B]/85 mb-5">
                {copy.footer.contactTitle}
              </p>
              <ul className="space-y-2.5 text-[14px] tabular-nums text-[#F8F1E3]/80">
                {CONTACT.phones.map((num) => (
                  <li key={num}>
                    <a
                      href={`tel:+977${num}`}
                      className="hover:text-[#F8F1E3] transition-colors"
                    >
                      +977 {num}
                    </a>
                  </li>
                ))}
                <li className="pt-2">
                  <a
                    href={generalWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link-up inline-flex items-center gap-2 text-[#E9C65B] hover:text-[#F8F1E3] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp: 9803834725</span>
                    <ArrowUpRight className="arrow-glyph w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a
                    href={buildWhatsAppUrl(WA_MESSAGES.general, '9803834726')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link-up inline-flex items-center gap-2 text-[#E9C65B] hover:text-[#F8F1E3] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>WhatsApp: 9803834726</span>
                    <ArrowUpRight className="arrow-glyph w-3.5 h-3.5" />
                  </a>
                </li>
              </ul>
            </div>

            {/* Location */}
            <div className="md:col-span-2">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#E9C65B]/85 mb-5">
                {copy.footer.locationTitle}
              </p>
              <p className="text-[14px] leading-[1.65] text-[#F8F1E3]/80">
                {copy.footer.locationValue}
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#F8F1E3]/60">
            <p>{copy.footer.copyright}</p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`cursor-pointer ${
                  lang === 'en' ? 'text-[#F8F1E3]' : 'text-[#F8F1E3]/50 hover:text-[#F8F1E3]'
                }`}
              >
                EN
              </button>
              <span aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => setLang('ne')}
                className={`cursor-pointer ${
                  lang === 'ne' ? 'text-[#F8F1E3]' : 'text-[#F8F1E3]/50 hover:text-[#F8F1E3]'
                }`}
              >
                नेपाली
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* ================= ACCESSIBLE PHOTO LIGHTBOX ================= */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhotos[lightboxIdx].caption}
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[100] bg-[#173B29]/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(null);
            }}
            aria-label="Close photo"
            className="absolute top-5 right-5 w-11 h-11 inline-flex items-center justify-center text-[#F8F1E3]/85 hover:text-[#F8F1E3] cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                (lightboxIdx - 1 + lightboxPhotos.length) % lightboxPhotos.length
              );
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center text-[#F8F1E3]/85 hover:text-[#F8F1E3] cursor-pointer"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          <figure
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full flex flex-col items-center gap-4"
          >
            <img
              src={lightboxPhotos[lightboxIdx].src}
              alt={lightboxPhotos[lightboxIdx].alt}
              className="max-h-[76vh] w-auto max-w-full object-contain"
            />
            <figcaption className="flex items-center gap-4 text-[14px] text-[#F8F1E3]/90">
              <span>{lightboxPhotos[lightboxIdx].caption}</span>
              <span className="text-[#E9C65B] tabular-nums text-[12px]">
                {lightboxIdx + 1} / {lightboxPhotos.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % lightboxPhotos.length);
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center text-[#F8F1E3]/85 hover:text-[#F8F1E3] cursor-pointer"
          >
            <ChevronRight className="w-7 h-7" />
          </button>
        </div>
      )}
    </div>
  );
}
