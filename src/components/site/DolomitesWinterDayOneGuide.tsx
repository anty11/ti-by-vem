import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import dayMap from "@/assets/dolomites-winter-day1-map.png.asset.json";

const maps = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
function LinkOut({ href, children }: { href: string; children: React.ReactNode }) {
  return <Button asChild variant="outline" size="sm" className="h-auto min-h-9 max-w-full whitespace-normal text-left"><a href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight className="shrink-0" /></a></Button>;
}
function Links({ children }: { children: React.ReactNode }) {
  return <div className="mt-3 flex flex-wrap gap-2">{children}</div>;
}
function Stop({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="border-b border-border py-8"><h3 className="font-display text-3xl text-ink">{title}</h3><div className="mt-4 space-y-4 text-sm leading-relaxed text-soft">{children}</div></div>;
}

export function DolomitesWinterDayOneGuide() {
  return <section aria-label="Winter Dolomites day 1 detailed guide" className="mt-8 text-ink">
    <header className="rounded-lg bg-ink px-6 py-10 text-onink sm:px-10">
      <p className="text-xs font-semibold uppercase tracking-widest">Your guide · Day 01 · Austria to Cortina</p>
      <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">An early alarm. A lake. The Dolomites.</h2>
      <p className="mt-4 max-w-xl text-sm leading-relaxed">Coffee in the car, a breakfast stop in Klagenfurt and a little lakeside pause before our first evening in Cortina. Then an incredible steak and the kind of Italian night you do not want to end.</p>
    </header>
    <Stop title="Your day at a glance">
      <p>We drove from Bratislava at <strong className="text-ink">05:00</strong> and arrived in Cortina in the evening. The other timings below are planning allowances, not our recorded appointment times. Winter weather, traffic and your dinner reservation set the pace.</p>
      <ol className="divide-y divide-border">{[
        ["05:00 · our departure", "Bratislava → Klagenfurt", "Allow roughly 4–5 hours of driving, plus breaks. Set the alarm the night before."],
        ["Breakfast · allow 45–75 min", "Hafenstadt Urban Area", "A proper pause after the early start. Check the breakfast menu and opening time for your date."],
        ["Lake walk · allow 30–60 min", "Velden am Wörther See", "About 25–35 minutes from Klagenfurt. Stretch your legs beside the lake."],
        ["Afternoon drive", "Velden → Cortina d’Ampezzo", "Allow roughly 3–4 hours via Villach, Lienz and Dobbiaco, with extra time for winter conditions."],
        ["Evening", "Hotel Serena, Cortina & El Camineto", "Check in, walk through the illuminated town and take a taxi to dinner."],
      ].map(([time, title, note]) => <li key={title} className="grid gap-2 py-4 sm:grid-cols-[13rem_1fr]"><strong className="text-terracotta">{time}</strong><div><h4 className="font-semibold text-ink">{title}</h4><p className="mt-1">{note}</p></div></li>)}</ol>
      <figure><img src={dayMap.url} alt="Schematic winter route from Bratislava through Klagenfurt and Velden beside Wörthersee to Cortina d'Ampezzo" width={1536} height={1024} loading="lazy" className="h-auto w-full rounded-lg" /><figcaption className="mt-2 text-xs">Illustrated schematic, not a road map or a recorded GPS track. Use the navigation links below and follow current road conditions.</figcaption></figure>
      <Links><LinkOut href="https://www.google.com/maps/dir/?api=1&origin=Bratislava&destination=Hotel+Serena+Cortina&waypoints=Hafenstadt+Urban+Area+Klagenfurt%7CVelden+am+W%C3%B6rther+See%7CLienz%7CDobbiaco&travelmode=driving">Full day · driving navigation</LinkOut></Links>
    </Stop>
    <Stop title="Before the alarm goes off">
      <p>Pack the car the evening before, set your alarm and leave coffee, water and a small snack within reach. An early departure feels much kinder when breakfast number one is already in the car. Sleep properly, share the driving if possible and stop whenever you need a rest.</p>
      <p>Bring your driving licence, ID or passport, vehicle documents and insurance details. Pack warm layers, gloves, waterproof shoes with grip, an ice scraper, winter screenwash and a phone charger. Keep valuables with you and luggage out of sight during both stops.</p>
      <details className="rounded-lg border border-border p-4" open><summary className="cursor-pointer font-semibold text-ink">Winter roads, tolls & a rental car</summary><div className="mt-3 space-y-3">
        <p>In Austria, cars up to 3.5 tonnes need winter tyres on all wheels in wintry road conditions between 1 November and 15 April. Chains are not a casual substitute on a cleared road. Carry correctly sized chains for mountain sections and know how to fit them before you travel. In Italy, follow the current local winter-equipment orders and roadside signs.</p>
        <p>For Austrian motorways, check that your vignette covers the journey and is valid from the day you leave. Some routes have separate section tolls. Italian motorway charges depend on the road you use. Check the actual route rather than assuming every toll is included in one vignette.</p>
        <p>For a rental car, confirm pickup hours, winter tyres and chains, permission to cross into Austria or Italy, insurance excess and roadside help. Check the deposit, the accepted card in the lead driver's name and the return location. Photograph the car before leaving. A late flight is a good reason to sleep near the airport and start fresh the next morning.</p>
        <p>For the Velden–Cortina leg, compare the route via Lienz, Dobbiaco and the SS51 with live conditions. Do not follow a tempting mountain-pass shortcut simply because it looks shorter. Keep extra time for snow, darkness and possible closures.</p>
        <Links><LinkOut href="https://www.oesterreich.gv.at/en/themen/mobilitaet/kfz/10/2/Seite.063100">Austria · winter tyre rules</LinkOut><LinkOut href="https://www.asfinag.at/en/toll/">Austria · vignette & tolls</LinkOut><LinkOut href="https://www.venetostrade.it/">Veneto · road updates</LinkOut><LinkOut href="https://verkehr.provinz.bz.it/">South Tyrol · traffic updates</LinkOut></Links>
      </div></details>
    </Stop>
    <Stop title="Flying in? Choose your starting point">
      <p><strong className="text-ink">Vienna Airport</strong> is a practical alternative for following our Austrian approach. Collect a winter-ready car and join the route towards Klagenfurt and Velden. Allow roughly 4–5 hours to Klagenfurt, plus car collection and breaks. You do not need to copy our 05:00 start after a flight.</p>
      <Links><LinkOut href={maps("Vienna International Airport car rental")}>Vienna · car hire</LinkOut></Links>
      <p><strong className="text-ink">Venice Marco Polo</strong> is our suggested airport to compare for a simpler arrival near Cortina, with car hire at the airport and an approach via the A27 and SS51. Allow around 2–2.5 hours driving in good conditions, longer in winter. This joins the itinerary at Cortina and skips the Austrian breakfast and lake stops.</p>
      <Links><LinkOut href={maps("Venice Marco Polo Airport car rental")}>Venice Marco Polo · car hire</LinkOut><LinkOut href="https://www.google.com/maps/dir/?api=1&origin=Venice+Marco+Polo+Airport&destination=Cortina+d%27Ampezzo&travelmode=driving">Venice → Cortina</LinkOut></Links>
      <p><strong className="text-ink">Treviso Airport</strong> is another nearby option, listed by Cortina tourism at about 130 km from town. Compare flights, car-hire hours and the total journey, not just the ticket price. <strong className="text-ink">Innsbruck</strong> is also worth comparing, especially for a northern approach, but it involves crossing from Austria into Italy.</p>
      <Links><LinkOut href={maps("Treviso Airport car rental")}>Treviso · car hire</LinkOut><LinkOut href={maps("Innsbruck Airport car rental")}>Innsbruck · car hire</LinkOut><LinkOut href="https://cortinadampezzo.it/en/how-to-get-to-cortina/">Cortina · official arrival guide</LinkOut></Links>
      <p>These are suggested arrival options, not airports we used on this road trip. Flight availability depends on your starting city and dates.</p>
    </Stop>
    <Stop title="01 · Breakfast at Hafenstadt Urban Area">
      <p>Our first stop was <strong className="text-ink">Hafenstadt Urban Area in Klagenfurt</strong>. Honestly, the breakfast was not quite worth the hype for the price we paid. Still, after such an early start it was better than nothing and gave us a pause before carrying on. Look at the current menu before deciding whether to make this your breakfast stop.</p>
      <p><strong className="text-ink">Suggested parking:</strong> Tiefgarage Heiligengeistplatz, Villacher Ring 30. Leave the car there and walk to Hafenstadt on Villacher Straße. The operator lists a 2 m entrance height, so check if you have a roof box. Allow roughly 5–10 minutes on foot and follow the current garage tariff.</p>
      <Links><LinkOut href="https://www.hafenstadt.at/">Hafenstadt · menu & hours</LinkOut><LinkOut href={maps("Hafenstadt Urban Area Villacher Strasse 16 Klagenfurt")}>Breakfast · Maps</LinkOut><LinkOut href={maps("Tiefgarage Heiligengeistplatz Villacher Ring 30 Klagenfurt")}>Heiligengeistplatz · parking</LinkOut><LinkOut href="https://alpina-parking.com/standort/underground-parking-garage-heiligengeist-klagenfurt/?lang=en">Garage · details</LinkOut></Links>
      <p className="text-xs">4.5 / 5 · Google listing snapshot via Wanderlog, checked 27 December 2026. Ratings can change. <a className="underline" href="https://wanderlog.com/place/details/3396292/hafenstadt-urban-area" target="_blank" rel="noreferrer">Rating source</a></p>
    </Stop>
    <Stop title="02 · A little pause beside Wörthersee">
      <p>We stopped in <strong className="text-ink">Velden am Wörther See</strong> for a walk by the beautiful lake and to stretch our legs. It is a lovely way to break up a long car day, especially before the mountain stretch.</p>
      <p><strong className="text-ink">Suggested parking:</strong> Tiefgarage Casino on Am Corso. Leave the car there and walk along the public promenade towards the lakeside view of Schloss Velden, then return the same way. Allow 30–60 minutes depending on the weather. No casino visit is needed for this stop. Check the garage's current visitor charges.</p>
      <p>Keep this gentle in winter. Wear shoes with grip, watch for ice on the promenade and shorten the walk if it is slippery. The reward is the lake and fresh air, not ticking off a long circuit.</p>
      <Links><LinkOut href={maps("Tiefgarage Casino Am Corso Velden")}>Casino garage · parking</LinkOut><LinkOut href={maps("Kurpark Velden am Worthersee")}>Velden lakeside · Maps</LinkOut><LinkOut href="https://velden.gv.at/buergerservice/verkehr-mobilitaet">Velden · official parking information</LinkOut></Links>
    </Stop>
    <Stop title="03 · Cortina & Hotel Serena">
      <p>We reached <strong className="text-ink">Cortina d'Ampezzo in the evening</strong> and stayed at <strong className="text-ink">Hotel Serena</strong>, Via Faloria 8. Drop the bags, freshen up and let the first mountain evening begin.</p>
      <p>The hotel lists outdoor parking and a garage. Ask which option is available for your booking, whether it needs reserving and what it costs. Keep the car at the hotel for the town walk and take a taxi for dinner.</p>
      <Links><LinkOut href="https://www.hotelserenacortina.it/en/">Hotel Serena · official hotel</LinkOut><LinkOut href="https://www.booking.com/searchresults.html?ss=Hotel+Serena+Cortina+d%27Ampezzo">Hotel Serena · search Booking.com</LinkOut><LinkOut href={maps("Hotel Serena Via Faloria 8 Cortina d'Ampezzo")}>Hotel & parking arrival · Maps</LinkOut></Links>
      <p>For a suggested evening stroll, walk from the hotel towards <strong className="text-ink">Piazza Angelo Dibona and Corso Italia</strong>. Enjoy the illuminated centre, alpine shop windows and the first feel of Cortina after dark. Allow around 10–15 minutes to reach the centre and 30–45 minutes for a relaxed out-and-back walk. These are walking estimates, not the exact length of our stroll.</p>
      <Links><LinkOut href={maps("Piazza Angelo Dibona Cortina d'Ampezzo")}>Piazza Angelo Dibona · Maps</LinkOut><LinkOut href={maps("Corso Italia Cortina d'Ampezzo")}>Corso Italia · Maps</LinkOut></Links>
    </Stop>
    <Stop title="04 · El Camineto, the evening highlight">
      <p>We booked <strong className="text-ink">El Camineto</strong> ahead and absolutely loved it. A beautiful restaurant, an incredible steak and that late Italian party atmosphere. This is the special dinner we would make room for again.</p>
      <p>It is in <strong className="text-ink">Località Rumerlo 1, above Cortina</strong>, not on the pedestrian street in town. And yes, taxis go there! When you are ready to head back down to Cortina, ask the restaurant staff to call you a taxi. They can arrange it for you, so you do not need to book the return ride in advance. Keep the car at Hotel Serena, especially if you want wine. Do not treat an uphill winter walk as the default way home.</p>
      <p>Book directly and confirm the dinner service for your date, and any deposit or cancellation conditions. The official location page currently lists dinner from 20:00 to 22:30. That is kitchen service, not a promise that every evening turns into a party. Our atmosphere and steak are our own experience, while menus and programmes can change.</p>
      <Links><LinkOut href="https://elcamineto.com/">El Camineto · official restaurant</LinkOut><LinkOut href="https://elcamineto.com/location/">Dinner hours & reservations</LinkOut><LinkOut href={maps("El Camineto Localita Rumerlo 1 Cortina d'Ampezzo")}>El Camineto · Maps</LinkOut><LinkOut href="https://www.taxicortinadolomiti.com/en/">Cortina · taxi service</LinkOut></Links>
      <p className="text-xs">4.4 / 5 · Google Maps listing snapshot via Do Try Visit, checked 27 December 2026. Ratings can change. <a className="underline" href="https://dotryvisit.com/cortina-d-ampezzo/p/el-camineto-39ie" target="_blank" rel="noreferrer">Rating source</a></p>
    </Stop>
    <aside className="mt-8 rounded-lg bg-ink p-6 text-onink sm:p-8"><h3 className="font-display text-2xl">Before tomorrow</h3><ul className="mt-4 space-y-3 text-sm leading-relaxed">{["Check tomorrow's mountain weather and road reports before choosing your departure time.", "Ask reception about breakfast, parking access and local conditions.", "Charge phones and cameras, keep gloves and warm layers ready, and refill your water.", "Confirm any timed bookings. At El Camineto, ask the staff to call your taxi back to Cortina when you are ready.", "Get a proper night's sleep after the long driving day."].map(item => <li key={item} className="flex gap-3"><span aria-hidden="true">□</span><span>{item}</span></li>)}</ul></aside>
  </section>;
}
