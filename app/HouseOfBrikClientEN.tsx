"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

type View = "home" | "welcome" | "events" | "findos" | "praktisk" | "booking" | "menu";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps?q=55.769296185603004,12.504498671447118";

export default function Home({ initialView = "home" }: { initialView?: View }) {
  const [view, setView] = useState<View>(initialView);
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const languagePathname = usePathname();
  const languageRoutes: Record<string, string> = {"/en": "/", "/en/welcome": "/velkommen", "/en/before-your-visit": "/foer-dit-besoeg", "/en/menu": "/menu", "/en/contact": "/kontakt", "/en/events": "/events", "/en/campaign": "/campaign"};
  const otherLanguageHref = languageRoutes[languagePathname ?? ""] ?? "/";

    const goHome = () => {
    window.location.assign("/en");
  };

   const goToView = (nextView: View) => {
    const routes: Partial<Record<View, string>> = {
      home: "/en",
      welcome: "/en/welcome",
      praktisk: "/en/before-your-visit",
      menu: "/en/menu",
      findos: "/en/contact",
      events: "/en/events",
    };

    const route = routes[nextView];

    if (route) {
      window.location.assign(route);
      return;
    }

    setView(nextView);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#162F24] text-[#F5F1E8]">
      {/* FAST VANDMÆRKE */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 top-[104px] z-0 flex items-center justify-center overflow-hidden md:top-[112px]">
        <img
          src="/logo-watermark-transparent.png"
          alt=""
          aria-hidden="true"
          className="max-h-full max-w-full select-none object-contain opacity-[0.34]"
          style={{
            width: "min(54vw, 620px)",
            height: "auto",
            filter: "brightness(0.28) contrast(1.6) blur(0.2px)",
            mixBlendMode: "multiply",
          }}
        />
      </div>

      {/* MØRK VIGNETTE */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 top-[88px] z-0 bg-[radial-gradient(circle_at_center,rgba(22,47,36,0.00)_0%,rgba(22,47,36,0.06)_52%,rgba(14,29,21,0.62)_100%)] md:top-[104px]" />

      {/* HEADER */}
<header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#163224]/75 px-4 py-3 backdrop-blur-xl sm:px-6 md:px-12">        <div className="mx-auto flex w-full max-w-[1500px] items-center">
          <div className="flex w-full items-center gap-7 md:w-auto md:gap-12">
            {/* LOGO */}
            <button
              onClick={goHome}
              className="relative z-[60] transition duration-200 hover:scale-[1.04] hover:opacity-90"
              type="button"
              aria-label="Go to homepage"
            >
              <img
                src="/logo-watermark-transparent.png"
                alt="House of Brik"
className="h-24 w-24 object-contain md:h-28 md:w-28"
                style={{
                  filter:
                    "brightness(0) saturate(100%) invert(93%) sepia(13%) saturate(375%) hue-rotate(334deg) brightness(105%) contrast(94%)",
                }}
              />
            </button>

            {/* NAVIGATION */}
            <nav className="hidden items-center gap-8 text-sm text-[#F5F1E8]/80 md:flex">
<a
  href="/en/welcome"
  className="transition hover:text-white"
>
  Welcome
</a>

              

<a
  href="/en/before-your-visit"
  className="transition hover:text-white"
>
  Before your visit
</a>
<a
  href="/en/menu"
  className="transition hover:text-white"
>
  Menu
</a>
<a
  href="/en/contact"
  className="transition hover:text-white"
>
  Contact
</a>

<a
  href="/en/events"
  className="transition hover:text-white"
>
  Events
</a>
<a
  href="https://www.findsmiley.dk/app/1600106"
  target="_blank"
  rel="noopener noreferrer"
  className="transition hover:text-white"
>
  Food safety reports
</a>
</nav>
{/* MOBIL MENU-KNAP */}
<button
  onClick={() => setIsMobileMenuOpen(true)}
  type="button"
  className="group ml-auto flex shrink-0 items-center gap-3 text-[#F5F1E8] md:hidden"
  aria-label="About Brik – open menu"
>
  <span className="font-serif text-xl">About Brik</span>
  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1E8]/20 transition group-hover:bg-[#F5F1E8]/10">
    <span className="flex flex-col gap-[5px]">
      <span className="block h-[1px] w-5 bg-current" />
      <span className="block h-[1px] w-5 bg-current" />
      <span className="block h-[1px] w-5 bg-current" />
    </span>
  </span>
</button>
          </div>
          <div className="ml-auto hidden shrink-0 items-center pl-4 md:flex">
            <div role="group" aria-label="Choose language" className="inline-flex items-center gap-2 rounded-full border border-[#F5F1E8]/20 px-3 py-2 text-xs"><a href={otherLanguageHref} hrefLang="da" lang="da" className="text-[#F5F1E8]/60 transition hover:text-white">DA</a><span aria-hidden="true" className="text-[#F5F1E8]/30">/</span><span aria-current="true" className="font-semibold text-[#F5F1E8]">EN</span></div>
          </div>
        </div>
      </header>

{isMobileMenuOpen && (
  <div className="fixed inset-0 z-[100] md:hidden">
    <button
      type="button"
      aria-label="Close menu"
      onClick={() => setIsMobileMenuOpen(false)}
      className="absolute inset-0 bg-black/40"
    />

    <div className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col bg-[#163224] px-8 py-8 shadow-2xl">
      <div className="flex items-center justify-between">
        <div role="group" aria-label="Choose language" className="inline-flex items-center gap-2 rounded-full border border-[#F5F1E8]/20 px-3 py-2 text-xs"><a href={otherLanguageHref} hrefLang="da" lang="da" className="text-[#F5F1E8]/60 transition hover:text-white">DA</a><span aria-hidden="true" className="text-[#F5F1E8]/30">/</span><span aria-current="true" className="font-semibold text-[#F5F1E8]">EN</span></div>
      <button
        type="button"
        onClick={() => setIsMobileMenuOpen(false)}
        className="ml-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#F5F1E8]/20 text-2xl text-[#F5F1E8]"
        aria-label="Close menu"
      >
        ×
      </button>
      </div>

      <nav className="mt-16 flex flex-col gap-8 font-serif text-3xl text-[#F5F1E8]">
 <a
  href="/en/welcome"
  className="text-left"
  onClick={() => setIsMobileMenuOpen(false)}
>
  Welcome
</a>

<a
  href="/en/before-your-visit"
  className="text-left"
  onClick={() => setIsMobileMenuOpen(false)}
>
  Before your visit
</a>
<a
  href="/en/menu"
  className="text-left"
  onClick={() => setIsMobileMenuOpen(false)}
>
  Menu
</a>
<a
  href="/en/contact"
  className="text-left"
  onClick={() => setIsMobileMenuOpen(false)}
>
  Contact
</a>

<a
  href="/en/events"
  className="text-left"
  onClick={() => setIsMobileMenuOpen(false)}
>
  Events
</a>
</nav>
    </div>
  </div>
)}
{/* SIDER */}
      {/* SIDER */}
      {view === "home" ? (
        <HomePage
          onOpenFindUs={() => goToView("findos")}
          onOpenBooking={() => goToView("booking")}
        />
      ) : view === "welcome" ? (
  <WelcomePage />
) : view === "menu" ? (
<MenuPage />
) : view === "events" ? (
  <EventsPage />
      ) : view === "findos" ? (
        <FindUsPage />
      ) : view === "booking" ? (
        <InfoPage label="Book a table" title="Bookings open soon." />
 ) : (
        <InfoPage
          label="Before your visit"
          title="Everything is ready for your next move..."
        />
      )}
    </main>
  );
}

function HomePage({
  onOpenFindUs,
  onOpenBooking,
}: {
  onOpenFindUs: () => void;
  onOpenBooking: () => void;
}) {
const pathname = usePathname();

return (
<section className="relative z-10 flex flex-col px-4 pb-6 pt-[140px] text-center sm:px-6 md:pt-[148px]">
      {/* USP-KORT ØVERST */}
    <div className="order-2 mx-auto grid w-full max-w-6xl gap-3 md:grid-cols-3">
        <FeatureCard
         icon={<span className="text-3xl leading-none">♕</span>}
      title="Plenty of games"
          text="Board games and card games for all ages and skill levels."
        />

        <FeatureCard
          icon={
            <svg
              width="25"
              height="25"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="32"
                cy="32"
                r="20"
                stroke="currentColor"
                strokeWidth="4"
              />

              <path
                d="M32 12V52"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <path
                d="M15 22L49 42"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <path
                d="M15 42L49 22"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <circle cx="32" cy="32" r="3.5" fill="currentColor" />
            </svg>
          }
          title="For everyone"
          text="Family, friends and colleagues – everyone is welcome."
        />

        <FeatureCard
          icon={
            <svg
              width="29"
              height="29"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M24 20C20 16 28 13 24 9"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <path
                d="M32 20C28 16 36 13 32 9"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <path
                d="M40 20C36 16 44 13 40 9"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <path
                d="M16 26H43V36C43 44 38 49 30 49H29C21 49 16 44 16 36V26Z"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />

              <path
                d="M43 30H48C53 30 55 33 54 37C53 42 49 44 43 43"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <path
                d="M13 55H48"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          }
          title="Cosy atmosphere"
          text="Relax and enjoy a good game in a welcoming setting."
        />
      </div>

      {/* KOMPAKT HERO */}
<div className="relative order-1 mx-auto flex min-h-[calc(100svh-340px)] max-w-6xl flex-col items-center justify-center py-3 md:min-h-[calc(100svh-330px)] md:py-3">
<div className="-mt-4 mb-3 w-fit -rotate-4 rounded-[1.5rem] bg-[#F5F1E8] px-3 py-2 text-center shadow-xl shadow-black/20 md:hidden">
  <p className="font-serif text-xl leading-snug text-[#294633]">
    Just coffee?<br />
    Of course!
  </p>
  <p className="mt-1 font-serif text-xs leading-snug text-[#294633]">
    No need to play ☕
  </p>
</div>
<div className="absolute right-[-7rem] top-5 z-20 hidden w-[280px] rotate-4 rounded-[1.5rem] bg-[#F5F1E8] px-5 py-3 text-center shadow-xl shadow-black/20 md:block lg:right-[-11rem]">
  <p className="font-serif text-2xl leading-snug text-[#294633] md:text-3xl">
    Just coffee? Of course!
  </p>
  <p className="mt-1 font-serif text-sm leading-snug text-[#294633]">
    No need to play ☕
  </p>
</div>
 {(pathname === "/en" || pathname === "/en/campaign") && (
<div className="relative z-20 mx-auto mb-4 w-[220px] max-w-full rounded-[1.5rem] bg-[#F5F1E8] px-4 py-2 text-[#294633] shadow-xl shadow-black/20 md:w-[240px] md:px-5 md:py-4 min-[1440px]:absolute min-[1440px]:left-[-17rem] min-[1440px]:top-10 min-[1440px]:m-0">  <p className="font-serif text-xl text-center">
<span className="inline-flex items-center justify-center gap-2">
  New Year
  <svg
    viewBox="0 0 80 80"
    className="h-10 w-10 md:h-12 md:w-12"
    aria-hidden="true"
  >
    <g transform="rotate(35 40 39)" strokeLinejoin="round">
      <path d="M40 4 L26 24 H54 Z" fill="#C5A260" stroke="#294633" strokeWidth="1.5" />
      <path d="M31 19 L40 7 L40 24 H31Z" fill="#E4CB8D" />
      <rect x="30" y="24" width="20" height="27" rx="2" fill="#294633" />
      <path d="M30 26 L50 39 V46 L30 33Z" fill="#D9BD7C" />
      <path d="M30 40 L45 50 H35 L30 47Z" fill="#D9BD7C" />
      <path d="M33 25 V49" stroke="#788D72" strokeWidth="1.7" />
      <path d="M40 51 V75" stroke="#997548" strokeWidth="3" strokeLinecap="round" />
      <path d="M46 51 Q52 56 48 61" fill="none" stroke="#A48245" strokeWidth="1.6" />
      <path d="M44 62 L42 66 M51 63 L55 67 M49 58 L55 56 M35 54 L29 60 M30 65 L26 69" stroke="#B48D42" strokeWidth="2" strokeLinecap="round" />
    </g>
    <path d="M10 12 V22 M5 17 H15 M64 3 V15 M58 9 H70 M69 39 V47 M65 43 H73 M12 45 V51 M9 48 H15" stroke="#BB9650" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="23" cy="8" r="1.5" fill="#BB9650" />
    <circle cx="70" cy="24" r="2" fill="#BB9650" />
    <circle cx="6" cy="34" r="1.5" fill="#BB9650" />
  </svg>
</span>
</p>

<div className="my-2 border-t border-[#294633]/30 md:my-3" />

<div className="space-y-0.5 font-serif text-sm md:text-base md:space-y-2">
  {[
    ["31 December", "10–15"],
    ["1 January", "12–21"],
    ["2 January", "10–21"],
    ["3 January", "10–20"],
  ].map(([date, hours]) => (
    <div key={date} className="flex justify-between">
      <span>{date}</span>
      <span>{hours}</span>
    </div>
  ))}
</div>

<div className="my-2 border-t border-[#294633]/30 md:my-3" />

<div className="text-center font-serif">
  <p className="text-lg md:text-xl">Happy New Year!</p>
  <p className="text-sm italic md:text-base">
    See you in the new year.
  </p>
</div>
  </div>
)}
<h1 className="font-serif text-3xl leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-[4.25rem]">
  More connection,
  <br />
  Less screen time,
  <br />
  Good times offline start here!
</h1>
{pathname === "/en" && (
<div className="mx-auto mt-2 w-fit max-w-full rounded-xl border border-[#F5F1E8]/30 px-4 py-1 lg:hidden">    <p className="font-serif text-lg text-[#F5F1E8]">BRIK TID</p>
    <p className="mt-1 text-xs text-[#D6D1C7]">
      3 hours of play · DKK 89 per person
    </p>
    <p className="mt-1 text-xs text-[#D6D1C7]">
      Children under 12 play for half price
    </p>
  </div>
)}
{(pathname === "/en" || pathname === "/en/campaign") && (
<div className={`mx-auto mb-0 md:mb-4 w-fit max-w-full rounded-xl border border-[#F5F1E8]/30 px-4 lg:hidden ${pathname === "/en" ? "mt-1.5 py-1" : "mt-4 py-2"}`}>
  <p className="font-serif text-xl text-[#F5F1E8]">
    20% STUDENT DISCOUNT
  </p>
    <p className="mt-1 text-xs text-[#D6D1C7]">
      On Brik Tid with a valid student ID
    </p>
  </div>
)}

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#D6D1C7] sm:text-base sm:leading-7 md:text-lg">
A warm and relaxed board game café in the heart of Kongens Lyngby – made
          for great games, coffee and time together.
        </p>
{(pathname === "/en" || pathname === "/en/campaign") && (
    <div className={`mx-auto mt-4 hidden w-fit max-w-full items-stretch justify-center gap-4 ${pathname === "/en" ? "lg:grid lg:grid-cols-2" : "lg:flex"}`}>
    {pathname === "/en" && (
      <div className="rounded-xl border border-[#F5F1E8]/30 px-6 py-3">
        <p className="font-serif text-2xl text-[#F5F1E8]">BRIK TID</p>
        <p className="mt-1 text-sm text-[#D6D1C7]">
          3 hours of play · DKK 89 per person
        </p>
        <p className="mt-1 text-sm text-[#D6D1C7]">
          Children under 12 play for half price
        </p>
      </div>
    )}
<div className="flex flex-col items-center justify-center rounded-xl border border-[#F5F1E8]/30 px-6 py-3 text-center">
      <p className="font-serif text-2xl text-[#F5F1E8]">
        20% STUDENT DISCOUNT
      </p>
      <p className="mt-1 text-sm text-[#D6D1C7]">
        On Brik Tid with a valid student ID
      </p>
    </div>
  </div>
)}

        <button
          onClick={onOpenFindUs}
          type="button"
          className="mt-4 text-xs leading-6 text-[#D6D1C7] transition hover:text-white sm:text-sm"
        >
          <span className="block font-medium text-[#F5F1E8]">
            Likørstræde 3 · 2800 Kongens Lyngby
          </span>

          <span className="block text-[#D6D1C7]/80">
Mon–Thu 10–20 · Fri–Sat 10–21 · Sun 10–20
          </span>
        </button>
 <div className="mt-5 flex flex-wrap items-center justify-center gap-3 md:hidden">
  <a
    href="/en/before-your-visit"
    className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#F5F1E8] px-7 py-3 text-sm font-medium text-[#294633] shadow-sm transition-colors hover:bg-white"
  >
    Plan your visit
  </a>
  <a
  href="https://www.google.com/maps/dir/?api=1&destination=55.769296185603004%2C12.504498671447118"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#F5F1E8]/50 px-5 py-3 text-sm font-medium text-[#F5F1E8] transition-colors hover:bg-[#F5F1E8]/10"
>
  Get directions
</a>
</div>
      </div>
    </section>
  );
}
function FeatureCard({
  icon,
  title,
  text,
}: {
  icon: ReactNode;
  title: string;
  text: string;
}) {
  return (
    <article className="rounded-[1.35rem] border border-[#314B39]/5 bg-[#F5F1E8] px-5 py-4 text-center text-[#314B39] shadow-lg shadow-black/15 transition duration-300 hover:-translate-y-0.5">
      <div className="mb-1 flex min-h-7 items-center justify-center text-[#314B39]">
        {icon}
      </div>

      <h2 className="font-serif text-lg leading-tight md:text-xl">{title}</h2>

      <p className="mx-auto mt-1.5 max-w-xs text-xs leading-5 text-[#314B39]/75 md:text-sm">
        {text}
      </p>
    </article>
  );
}
function WelcomePage() {
  return (
<section className="relative z-10 flex min-h-screen items-center justify-center px-6 pb-5 pt-32 md:pt-36">
<div className="w-full max-w-5xl rounded-[2rem] border border-[#F5F1E8]/10 bg-[#14251C]/80 px-8 pt-8 pb-16 shadow-2xl shadow-black/30 backdrop-blur-md">        <p className="mb-2 text-center text-xs uppercase tracking-[0.4em] text-[#9FB69F] md:text-sm">
          Welcome
        </p>

       <h1 className="text-center font-serif text-4xl text-[#F5F1E8] md:text-4xl">
          Your next move…
        </h1>

        <div className="mx-auto mt-5 max-w-4xl space-y-3 text-base leading-6 text-[#D6D1C7] md:text-[17px] md:leading-7">
          <p className="text-center text-lg font-medium leading-7 text-[#F5F1E8]">
            Take a seat, choose a game, order a good cup of coffee, a
            refreshing drink or a light snack – and enjoy a few hours of
            connection, togetherness and Danish hygge.
          </p>

          <p>
            House of Brik was founded with a simple ambition: to create a
            place where people gather around a table, make time for one another
            and share memorable experiences naturally.
          </p>

          <p>
            There is no need to rush here. It is a place to
            slow down, put your phone away and enjoy time with
            family, friends, colleagues or someone special.
          </p>

          <p>
  Discover our wide selection of modern board and card games – from
  familiar classics to new favourites waiting to be discovered.
  Whether you are an experienced player or completely new to modern
  board games, there is something for everyone, whatever your age or experience.
</p>

          <div className="pt-2 text-center">
            <p className="font-serif text-xl text-[#F5F1E8] md:text-2xl">
              House of Brik is about more than games.
            </p>

            <p className="mt-1">
              It is about connection, community and memorable experiences.
            </p>

            <p className="mt-3 font-semibold text-[#F5F1E8]">
              We look forward to seeing you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}



function MenuPage() {
  return (
    <section className="relative z-10 flex min-h-screen flex-col items-center px-5 pb-16 pt-36 md:pt-40">
      <div className="mx-auto w-full max-w-6xl text-center">

        <p className="mb-3 text-sm uppercase tracking-[0.4em] text-[#9FB69F]">
          Menu
        </p>


        <a
          href="/HOB%20Menukort.png"
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-[1.5rem] shadow-2xl shadow-black/30"
          aria-label="Open the House of Brik menu at full size"
        >
          <img
  src="/HOB%20Menukort.png"
  alt="House of Brik menu with drinks, food, cakes and prices"
  className="mx-auto h-auto max-h-[calc(100svh-300px)] w-auto max-w-full object-contain"
/>
        </a>

        <p className="mt-5 text-sm text-[#D6D1C7]">
          Tap or click the menu to view it at full size (currently in Danish)
        </p>

      </div>
    </section>
  );

}function EventsPage() {
  return (
    <section className="relative z-10 flex min-h-screen items-center justify-center px-6 pb-16 pt-32 md:pt-36">
   <div className="max-w-5xl rounded-[2rem] border border-[#F5F1E8]/10 bg-[#14251C]/80 px-8 py-14 shadow-2xl shadow-black/30 backdrop-blur-md md:px-16 md:py-16">
        <p className="mb-5 text-sm uppercase tracking-[0.4em] text-[#9FB69F]">
  Events
</p>
        <h1 className="mb-5 font-serif text-4xl text-[#F5F1E8] md:text-4xl">
          Events at House of Brik
        </h1>

        <div className="space-y-4 text-base leading-6 text-[#D6D1C7] md:text-[17px]">
  <p>

  Looking for the perfect setting for your next event? At
  House of Brik, we offer a warm and atmospheric space for
  receptions, book launches, networking events,
  product launches, corporate events and other special occasions.
</p>

<p>
  With our distinctive atmosphere and flexible space, we accommodate
  both intimate gatherings and larger events. We are happy to help
  create the right setting, so you can focus on what matters most –
  spending time together and having a memorable experience.
</p>

<p>
  Contact us to learn more about the options or request a
  no-obligation quote at:
</p>

<a
  href="mailto:info@houseofbrik.dk"
  className="inline-block font-semibold text-[#F4E1CA] underline decoration-[#F4E1CA]/40 underline-offset-4"
>
  info@houseofbrik.dk
</a>
        </div>
      </div>
    </section>
  );
}

function FindUsPage() {
  return (
 <section className="relative z-10 min-h-screen px-5 pb-4 pt-32 sm:px-6 md:pb-4 md:pt-36">
     <div className="mx-auto mb-3 max-w-5xl text-center">
        <p className="mb-3 text-sm uppercase tracking-[0.4em] text-[#9FB69F]">
          Contact
        </p>

        <h1 className="font-serif text-4xl text-[#F5F1E8] md:text-4xl">
          Find us
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-6 text-[#D6D1C7] md:text-[17px]">
          In the heart of Kongens Lyngby – just a few minutes on foot from the station.
        </p>
      </div>

      <div className="mx-auto grid max-w-4xl overflow-hidden rounded-[2rem] border border-[#F5F1E8]/10 bg-[#14251C]/80 shadow-2xl shadow-black/30 backdrop-blur-md lg:grid-cols-[1.1fr_0.9fr]">
        <a
          href={GOOGLE_MAPS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative min-h-[280px] overflow-hidden border-b border-[#F5F1E8]/10 lg:min-h-[360px] lg:border-b-0 lg:border-r lg:border-[#F5F1E8]/10"
          aria-label="Open the House of Brik location in Google Maps"
        >
          <img
            src="/find-os-kort.png"
            alt="Map showing House of Brik at Likørstræde 3 in Kongens Lyngby"
            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.025]"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1F15]/65 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
            <div className="rounded-2xl border border-[#F5F1E8]/10 bg-[#14251C]/90 px-5 py-4 shadow-xl backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.28em] text-[#9FB69F]">
                House of Brik
              </p>
              <p className="mt-2 font-serif text-2xl text-[#F5F1E8]">
                Likørstræde 3
              </p>
              <p className="mt-1 text-sm text-[#D6D1C7]">
                2800 Kongens Lyngby
              </p>
            </div>

            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F5F1E8] text-xl text-[#14251C] shadow-lg">
              ↗
            </span>
          </div>
        </a>

        <div className="flex flex-col justify-center px-6 py-4 sm:px-6 sm:py-4">
          <div>
            <h2 className="font-serif text-2xl text-[#F5F1E8]">
              House of Brik
            </h2>

            <p className="mt-3 text-base leading-7 text-[#D6D1C7]">
              Likørstræde 3
              <br />
              2800 Kongens Lyngby
            </p>
          </div>

          <div className="my-4 h-px bg-[#F5F1E8]/10" />

          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#9FB69F]">
              Opening hours
            </p>

            <div className="mt-3 space-y-1 text-sm leading-6 text-[#D6D1C7]">
<p>Monday–Thursday · 10.00–20.00</p>
<p>Friday–Saturday · 10.00–21.00</p>
<p>Sunday · 10.00–20.00</p>
            </div>
          </div>

          <div className="my-4 h-px bg-[#F5F1E8]/10" />

          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#9FB69F]">
              Contact
            </p>

            <div className="mt-3 space-y-1 text-sm leading-6 text-[#D6D1C7]">
              <p>info@houseofbrik.dk</p>
             <p>Tel.: <a href="tel:+4551492800" className="hover:underline">51 49 28 00</a></p>
            </div>
          </div>

          <div className="my-6 h-px bg-[#F5F1E8]/10" />

          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#9FB69F]">
              Arriving by car?
            </p>

            <a
  href="https://www.ltk.dk/borger/trafik-og-veje/parkering/parkeringsrestriktioner-og-randzoner"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-3 inline-block text-sm leading-6 text-[#D6D1C7] underline decoration-[#9FB69F]/50 underline-offset-4 transition hover:text-[#F5F1E8]"
>
  Parking information →
</a>
          </div>

          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#F5F1E8] px-6 py-3 text-sm font-semibold text-[#14251C] transition hover:bg-white"
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}

function InformationRow({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: ReactNode;
}) {
  return (
    <div className="flex gap-4 py-6">
      <span
        aria-hidden="true"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#294633] text-lg"
      >
        {icon}
      </span>

      <div>
        <h3 className="font-medium text-[#F5F1E8]">{title}</h3>

        <div className="mt-2 text-sm leading-7 text-[#D6D1C7]">{text}</div>
      </div>
    </div>
  );
}

function InfoPage({ label, title }: { label: string; title: string }) {
  const isPractical = label === "Before your visit";

  return (
<section className="relative z-10 flex min-h-screen items-center justify-center px-6 pb-5 pt-36 md:pt-40">
  <div className="w-full max-w-5xl rounded-[2rem] border border-[#F5F1E8]/10 bg-[#14251C]/80 px-8 pt-8 pb-16 text-center shadow-2xl shadow-black/30 backdrop-blur-md">
  <p className="mb-3 text-sm uppercase tracking-[0.4em] text-[#7FA083]">
    {label}
  </p>
<h1 className="font-serif text-4xl text-[#F5F1E8] md:text-4xl">
  {title}
</h1>

<div className="mx-auto mt-4 max-w-4xl space-y-3 text-left text-base leading-6 text-[#D6D1C7] md:text-[17px] md:leading-7"></div><div className="mx-auto mt-4 max-w-4xl space-y-3 text-left text-base leading-8 text-[#D6D1C7] sm:text-lg">
<h2 className="text-xl font-semibold leading-7 text-[#F5F1E8]">  Rain in Lyngby? Come on in.
</h2>

<p>
  House of Brik on Likørstræde in the heart of Kongens Lyngby is a cosy indoor escape on a rainy day, where you can gather around a board game or simply meet for good coffee and cake.
</p>

<p>
  Bring your family, friends, colleagues or your date. Our board game café offers both classics and new games. Switch games whenever you like and try as many as you want. First time at a board game café? You are just as welcome.
</p>

<h2 className="text-xl font-semibold leading-7 text-[#F5F1E8]">Can we just stop by for coffee?</h2>

<p>
  Of course! Sit down for a cup of coffee, a slice of cake and a good chat. We also serve cold drinks, snacks and <strong>sandwiches from Det Sunde Køkken</strong>. Outside food and drinks are not permitted.{" "}
  <a
    href="/HOB%20Menukort.png"
    target="_blank"
    rel="noopener noreferrer"
    className="font-semibold underline underline-offset-4"
  >
    See menu and prices (Danish) →
  </a>
</p>
            <div className="pt-2 text-center">
              <p className="font-serif text-xl text-[#F5F1E8] md:text-2xl">
                Come in • Pick a game • Take a seat
              </p>

              <p className="mt-2 text-xs font-medium uppercase tracking-[0.32em] text-[#9FB69F] md:text-sm">
                Play • Smile • Have fun
              </p>

              <p className="mt-2 font-medium text-[#F5F1E8]">
                It is that simple.
              </p>
            </div>
          </div>
      </div>
    </section>
  );
}