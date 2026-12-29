import { Link } from "@tanstack/react-router";
import { Globe } from "@/components/site/Globe";
import { ItineraryCard } from "@/components/site/ItineraryCard";
import { itineraries } from "@/lib/content";
import { copy } from "@/lib/copy";
import { path, type Lang } from "@/lib/i18n";
import founderOne from "@/assets/founder-one.jpg";
import founderTwo from "@/assets/founder-two.jpg";
import rivieraCover from "@/assets/riviera-terrace.png.asset.json";
import winterCover from "@/assets/dolomites-terrace.png.asset.json";
import japanCover from "@/assets/kyoto-evening.png.asset.json";
import cuisine from "@/assets/regional-cuisine.png.asset.json";
import pool from "@/assets/oktoberfest-day4-chalet.jpg";
import village from "@/assets/france-day6-eze.jpg";

export function HomePage({ lang }: { lang: Lang }) {
  const t = copy[lang].home;
  const editorial = lang === "en" ? {
    headline: "Some journeys", headlineEnd: "stay with you.",
    lead: "Extraordinary places. Thoughtfully planned. Lasting memories.",
    explore: "Explore our journeys", collection: "A considered collection.",
    signature: "Signature journeys", details: "The details make the difference.",
    experiences: "Exceptional experiences", pool: "Mountain hideaways", cuisine: "Regional cuisine", village: "Hidden villages",
  } : {
    headline: "Niektoré cesty", headlineEnd: "zostanú s vami.",
    lead: "Výnimočné miesta. Premyslené cesty. Spomienky, ktoré zostávajú.",
    explore: "Preskúmať naše cesty", collection: "Starostlivo vybrané cesty.",
    signature: "Naše itineráre", details: "Na detailoch záleží.",
    experiences: "Výnimočné zážitky", pool: "Horské útočiská", cuisine: "Miestna kuchyňa", village: "Skryté dedinky",
  };
  const covers: Record<string, string> = { riviera: rivieraCover.url, "dolomites-winter": winterCover.url, japan: japanCover.url };

  return (
    <main className="premium-home">
      <section className="home-intro mx-auto grid max-w-7xl items-center gap-10 px-6 pb-6 pt-10 lg:grid-cols-2">
        <div>
          <h1 className="mt-5 font-display text-5xl leading-[1.08] text-ink lg:text-6xl">
            <span>{editorial.headline}</span><span>{editorial.headlineEnd}</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-soft">{editorial.lead}</p>
          <div className="home-intro-actions mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to={path(lang, "itineraries")} className="home-primary bg-royal px-6 py-3 text-sm font-medium text-onink transition hover:bg-ink">{editorial.explore}</Link>
          </div>
        </div>
        <Globe lang={lang} />
      </section>

      <section className="home-collection mx-auto max-w-7xl px-6 py-14">
        <div className="home-section-heading mb-7 flex items-end justify-between gap-5">
          <h2 className="font-display text-4xl text-ink">{editorial.collection}</h2>
          <Link to={path(lang, "itineraries")} className="home-section-label">{editorial.signature} <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="home-journey-grid">{["riviera", "dolomites-winter", "japan"].map((slug) => {
          const item = itineraries.find((trip) => trip.slug === slug);
          return item ? <ItineraryCard key={item.slug} itinerary={item} lang={lang} variant="editorial" cover={covers[item.slug] ?? rivieraCover.url} /> : null;
        })}</div>
      </section>

      <section className="home-details mx-auto max-w-7xl px-6 py-14">
        <div className="home-section-heading"><h2 className="font-display text-4xl text-ink">{editorial.details}</h2><span className="home-section-label">{editorial.experiences}</span></div>
        <div className="home-detail-grid">
          {[{ src: pool, title: editorial.pool }, { src: cuisine.url, title: editorial.cuisine }, { src: village, title: editorial.village }].map((item) => <figure key={item.title}><img src={item.src} alt={item.title} width={1024} height={768} loading="lazy" /><figcaption>{item.title}</figcaption></figure>)}
        </div>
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
