import { Link } from "@tanstack/react-router";
import { Globe } from "@/components/site/Globe";
import { ItineraryCard } from "@/components/site/ItineraryCard";
import { itineraries } from "@/lib/content";
import { copy } from "@/lib/copy";
import { path, type Lang } from "@/lib/i18n";
import founderOne from "@/assets/founder-one.jpg";
import founderTwo from "@/assets/founder-two.jpg";

export function HomePage({ lang }: { lang: Lang }) {
  const t = copy[lang].home;

  return (
    <main className="premium-home">
      <section className="home-intro mx-auto grid max-w-7xl items-center gap-10 px-6 pb-6 pt-10 lg:grid-cols-2">
        <div>
          <span className="home-eyebrow inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-soft">
            <span className="size-1.5 rounded-full bg-terracotta" /> {(t.badge.split("VeM")[0] ?? t.badge).trim()}
            {" "}
            <span className="normal-case">VeM</span>
          </span>
          <h1 className="mt-5 font-display text-5xl leading-[1.08] text-ink lg:text-6xl">
            {t.h1a}<span className="italic text-royal">{t.h1em1}</span>{t.h1b}<span className="italic text-terracotta">{t.h1em2}</span>{t.h1c}
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-soft">{t.lead}</p>
          <div className="home-intro-actions mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to={path(lang, "itineraries")} className="home-primary bg-royal px-6 py-3 text-sm font-medium text-onink transition hover:bg-ink">{t.ctaMap} <span aria-hidden="true">↗</span></Link>
            <Link to={path(lang, "pricing")} className="home-text-link text-sm text-ink">{t.ctaPackages}</Link>
            <Link to={path(lang, "letters")} className="home-text-link text-sm text-soft">{t.ctaPostcard}</Link>
          </div>
        </div>
        <Globe lang={lang} />
      </section>

      <section className="home-collection mx-auto max-w-7xl px-6 py-14">
        <div className="home-section-heading mb-7 flex items-end justify-between gap-5">
          <div><p className="text-xs font-semibold uppercase tracking-[0.25em] text-royal">{t.onMap}</p><h2 className="mt-2 font-display text-4xl text-ink">{t.onMapTitle}</h2></div>
          <Link to={path(lang, "itineraries")} className="home-text-link shrink-0 text-sm text-ink transition hover:text-royal">{t.viewAll}</Link>
        </div>
        <div className="home-journey-grid">{["riviera", "dolomites-winter", "japan"].map((slug) => {
          const item = itineraries.find((trip) => trip.slug === slug);
          return item ? <ItineraryCard key={item.slug} itinerary={item} lang={lang} variant="editorial" /> : null;
        })}</div>
      </section>

      <section className="home-packages mx-auto max-w-7xl px-6 py-14">
        <div className="home-package-panel grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">{t.packagesEyebrow}</p>
            <h2 className="mt-2 max-w-2xl font-display text-4xl text-ink">{t.packagesTitle}</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-soft">{t.packagesText}</p>
            <p className="mt-3 text-sm text-soft">{t.packagesNoteA}<Link to={path(lang, "letters")} className="font-semibold text-royal underline decoration-gold decoration-2 underline-offset-4 transition hover:text-terracotta">{t.packagesNoteLink}</Link>{t.packagesNoteB}</p>
          </div>
          <Link to={path(lang, "pricing")} className="home-primary bg-royal px-6 py-3 text-center text-sm font-medium text-onink transition hover:bg-ink">{t.packagesCta}</Link>
        </div>
      </section>


      <section className="home-founders mx-auto max-w-7xl px-6 py-14">
        <div className="home-section-heading mb-10"><p className="text-xs font-medium uppercase tracking-[0.25em] text-soft">{t.foundersEyebrow}</p><h2 className="mt-2 font-display text-4xl text-ink">{t.foundersTitle}</h2></div>
        <div className="home-founder-grid grid gap-10 sm:grid-cols-2">
          <article className="home-founder"><img src={founderOne} alt="V, travel intelligence by VeM" width={768} height={1024} loading="lazy" className="w-full aspect-[4/3] object-cover" /><div className="mt-5"><h3 className="font-display text-3xl text-ink">V</h3><p className="mt-2 text-xs uppercase tracking-[0.2em] text-soft">{t.vRole}</p><p className="mt-3 max-w-sm text-sm leading-relaxed text-soft">{t.vText}</p></div></article>
          <article className="home-founder"><img src={founderTwo} alt="eM, travel intelligence by VeM" width={768} height={1024} loading="lazy" className="w-full aspect-[3/4] object-cover" /><div className="mt-5"><h3 className="font-display text-3xl text-ink">eM</h3><p className="mt-2 text-xs uppercase tracking-[0.2em] text-soft">{t.mRole}</p><p className="mt-3 max-w-sm text-sm leading-relaxed text-soft">{t.mText}</p></div></article>
        </div>
      </section>
    </main>
  );
}
