import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import map from "@/assets/dolomites-winter-day2-map.png.asset.json";
import { winterDayTwoPlan as plan } from "@/lib/dolomites-winter-day-two-plan";
const maps = (query: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
function LinkOut({ href, children }: { href: string; children: React.ReactNode }) {
  return <Button asChild variant="outline" size="sm" className="h-auto min-h-9 max-w-full whitespace-normal text-left"><a href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight className="shrink-0" /></a></Button>;
}
function Links({ children }: { children: React.ReactNode }) { return <div className="mt-3 flex flex-wrap gap-2">{children}</div>; }
function Stop({ title, children }: { title: string; children: React.ReactNode }) { return <div className="border-b border-border py-8"><h3 className="font-display text-3xl text-ink">{title}</h3><div className="mt-4 space-y-4 text-sm leading-relaxed text-soft">{children}</div></div>; }
export function DolomitesWinterDayTwoGuide() {
  return <section aria-label="Winter Dolomites day 2 detailed guide" className="mt-8 text-ink">
    <header className="rounded-lg bg-ink px-6 py-10 text-onink sm:px-10"><p className="text-xs font-semibold uppercase tracking-widest">Your guide · Day 02 · Cinque Torri & Passo Giau</p><h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Snowy towers. Golden mountains.</h2><p className="mt-4 max-w-xl text-sm leading-relaxed">A winter walk around Cinque Torri, a late mountain lunch and sunset at Passo Giau. Back in Cortina, a beautiful dinner at Zuma ends the day.</p></header>
    <Stop title="Your day at a glance">
      <p>We had breakfast at Hotel Serena and headed out for the mountains. We were lucky with beautiful weather and walked in winter boots without snowshoes. That was our day, not a promise about the snow on yours. The rhythm below is suggested, not our recorded timings.</p>
      <ol className="divide-y divide-border">{[
        ["Breakfast & checks", "Hotel Serena", "Check snow, avalanche advice, lift status and the Giau road before leaving."],
        ["Morning", "Bai de Dones → Cinque Torri", "Allow 25–40 minutes driving from Cortina, then take the chairlift up."],
        ["Winter walk", "Around the towers", "Allow 1–2 hours for a short locally approved circuit, depending on the snow and photo stops."],
        ["Late lunch", "The hut beside the upper station", "Warm up at Rifugio Scoiattoli and leave enough time for the last downhill lift."],
        ["Before sunset", "Passo Giau", "Allow 30–45 minutes driving from Bai de Dones via Pocol, longer in winter. Aim to arrive 30–45 minutes before sunset."],
        ["Evening", "Hotel Serena & Zuma Cortina", "Allow 35–50 minutes back to Cortina, then freshen up for your reserved dinner."],
      ].map(([time,title,note]) => <li key={title} className="grid gap-2 py-4 sm:grid-cols-[11rem_1fr]"><strong className="text-terracotta">{time}</strong><div><h4 className="font-semibold text-ink">{title}</h4><p className="mt-1">{note}</p></div></li>)}</ol>
      <figure><img src={map.url} width={1536} height={1024} loading="lazy" alt="Winter day two schematic driving route and separate suggested Cinque Torri walking circuit" className="h-auto w-full rounded-lg" /><figcaption className="mt-2 text-xs">Illustrated schematic, not road navigation or our recorded GPS track. The walking panel is only a suggestion. Snow can change the safe line around the towers.</figcaption></figure>
      <Links><LinkOut href="https://www.google.com/maps/dir/?api=1&origin=Hotel+Serena+Cortina&destination=Hotel+Serena+Cortina&waypoints=Bai+de+Dones%7CPocol%7CPasso+Giau&travelmode=driving">Day 2 · driving navigation</LinkOut></Links>
    </Stop>
    <Stop title="Before leaving · snow decides the walk">
      <p>Ask the lift staff or a mountain guide which pedestrian route is safe and open today. Check the weather, avalanche bulletin, snow depth, visibility and wind, not just whether it looks sunny in Cortina. Snowshoes help with deep soft snow, but they do not make avalanche terrain safe.</p>
      <p>We did not need snowshoes on our visit. On another day you may need them, poles or suitable traction for packed snow and ice. Wear waterproof winter boots with grip, warm layers, gloves, a hat and sunglasses. Carry water, sunscreen, a snack and a charged phone. Hire equipment before going up if local advice says you need it.</p>
      <p>Do not walk on active ski pistes or follow unverified footprints into steep terrain. If the safe route is unclear, use a qualified mountain guide or keep to the approved area by the hut. Do not attempt the circuit if local staff advise against it.</p>
      <Links><LinkOut href="https://www.arpa.veneto.it/">ARPAV · weather & avalanche bulletins</LinkOut><LinkOut href="https://www.visitdolomitibellunesi.com/en/mindful-in-the-mountains/winter/have-a-fun-but-responsible-experience-in-the-snow">Official winter safety advice</LinkOut><LinkOut href={plan.lift.source}>5 Torri · winter lift status & schedule</LinkOut><LinkOut href="https://www.venetostrade.it/">Road conditions · Passo Giau</LinkOut></Links>
    </Stop>
    <Stop title="01 · Chairlift up to Cinque Torri">
      <p>Drive from Hotel Serena towards Passo Falzarego and stop at <strong className="text-ink">Bai de Dones, the lower station of the 5 Torri chairlift</strong>. Use the chairlift car park and follow current parking signs and charges. Do not navigate by car to Rifugio Scoiattoli or assume the summer road to Rifugio Cinque Torri is a winter access road.</p>
      <Links><LinkOut href={maps("Parcheggio seggiovia Cinque Torri Bai de Dones")}>Bai de Dones · lift parking</LinkOut><LinkOut href={plan.lift.source}>Chairlift · pedestrian tickets & current hours</LinkOut></Links>
      <p>We took the chairlift up, rather than walking from the valley. The operator lists a ride of about <strong className="text-ink">{plan.lift.rideMinutes} minutes</strong>. Ask for the appropriate pedestrian return ticket and confirm the last downhill ride at the ticket office.</p>
      <p className="text-xs">Published winter {plan.season} schedule, checked 27 December 2026: first run {plan.lift.firstRun}, last downhill run {plan.lift.lastDescent}. Weather can change operations. Check your date and allow a generous margin before the last descent.</p>
    </Stop>
    <Stop title="02 · The winter circuit around the towers">
      <p>The jagged towers are the reason to come. We walked around them in beautiful weather, surrounded by snow and those huge Dolomite views. It was one of those winter days where simply being outside felt like the whole experience.</p>
      <p><strong className="text-ink">Suggested short circuit:</strong> start at the upper lift station beside Rifugio Scoiattoli. Ask staff to point out today's safe route towards the base of the Cinque Torri towers, follow the approved line around the rock formations and return to the same hut and lift station. Allow <strong className="text-ink">{plan.suggestedLoopMinutes[0]}–{plan.suggestedLoopMinutes[1]} minutes</strong> with pauses, longer in soft snow. This is a planning allowance, not the measured length of our walk.</p>
      <p>Keep the car at Bai de Dones throughout. Stay on the locally approved winter route and avoid squeezing into snow-covered trenches, narrow rock corridors or steep slopes. Summer trail diagrams are useful for orientation but do not confirm winter safety. Do not turn this into an ascent of the towers, Averau or Nuvolau.</p>
      <Links><LinkOut href={maps("Cinque Torri Cortina d'Ampezzo")}>Cinque Torri · location</LinkOut><LinkOut href="https://5torri.it/EN/p31-Snowshoes-itineraries">5 Torri · official snowshoe route references</LinkOut><LinkOut href="https://www.rifugioscoiattoli.it/eng/post/the-rifugio-1.html">Scoiattoli · hut & route information</LinkOut></Links>
    </Stop>
    <Stop title="03 · Late lunch & a bombardino">
      <p>We stopped for a late lunch at the hut beside the upper lift station, then had a bombardino and Aperol before heading down. Everyone except the driver, of course. The driver stays alcohol-free for the mountain roads ahead.</p>
      <p><strong className="text-ink">Rifugio Scoiattoli</strong> is right beside the top of the chairlift, with views towards the towers. A lovely place to warm up and enjoy the mountains a little longer. Check its opening and lunch service for your date, and ask about a table if you want to eat outside. Do not confuse it with Rifugio Cinque Torri lower down.</p>
      <p>A bombardino is a warm alcoholic egg-liqueur drink, often served with cream. Choose coffee, hot chocolate or another alcohol-free drink if you are driving. Finish lunch with enough time to walk back to the lift and descend before its confirmed last run.</p>
      <Links><LinkOut href="https://www.rifugioscoiattoli.it/">Rifugio Scoiattoli · official hut</LinkOut><LinkOut href={maps("Rifugio Scoiattoli Cinque Torri")}>Rifugio Scoiattoli · Maps</LinkOut><LinkOut href="https://www.dolomitisuperski.com/en/experiences/services/dolomites-a-z/Cortina-d-Ampezzo/Rifugio-Scoiattoli">Current seasonal dining information</LinkOut></Links>
      <p className="text-xs">4.5 / 5 · Google listing snapshot via the linked place listing, checked 27 December 2026. This score covers the whole hut, not dining alone. Ratings can change. <a href="https://exa.ai/library/place/z05gwpdjhgh" className="underline" target="_blank" rel="noreferrer">Rating source</a></p>
    </Stop>
    <Stop title="04 · Sunset at Passo Giau">
      <p>After the chairlift down, collect the car and drive towards <strong className="text-ink">Passo Giau</strong>. We went for sunset and it was absolutely beautiful. Wide mountain views, winter light and a moment to just stand still and enjoy it.</p>
      <p><strong className="text-ink">Parking:</strong> navigate to the signed Passo Giau parking area by the pass summit near Berghotel Passo Giau. Use only an open, cleared, legal space, check signs and charges, and never block the road or snow-clearing access. Leave the car there and stay close to the pass on safe pedestrian ground. If spaces are full or the approach is icy, do not improvise roadside parking.</p>
      <Links><LinkOut href={maps("Parcheggio Passo Giau")}>Passo Giau · parking</LinkOut><LinkOut href={maps("Passo Giau")}>Passo Giau · viewpoint</LinkOut><LinkOut href="https://www.venetostrade.it/">Check the Giau road before driving</LinkOut></Links>
      <p>Check sunset for your exact date and aim to arrive 30–45 minutes beforehand. Mountain ridges can hide the sun earlier than the listed sunset time, and deep winter sunset can fall close to the last lift descent. If the timings clash, shorten the hike and lunch and descend earlier, never rush a snowy road.</p>
      <p>Dress properly, with a windproof outer layer, gloves and a hat. Bring a snack or a warm drink and simply enjoy the view. You do not need another hike here. Skip the pass if road closures, ice, poor visibility or local advice make it unsuitable.</p>
      <p><strong className="text-ink">On the drive down, watch for wildlife.</strong> We recommend particular care in the fading light. Keep your speed low enough to stop safely, allow extra braking distance and stay alert through the bends. Return to Hotel Serena, park and freshen up before dinner.</p>
    </Stop>
    <Stop title="05 · Dinner at Zuma Cortina">
      <p>We went to <strong className="text-ink">Zuma Cortina</strong> for dinner. The food was very good, it sits in a higher price category, and for us it was worth it. Make the reservation well ahead rather than hoping for a table after a mountain day.</p>
      <p>The official restaurant address is <strong className="text-ink">The First Cortina, Corso Italia 209</strong>. Reserve through Zuma's own page, check seasonal opening dates, the current menu and any deposit or cancellation conditions. Choose a dinner time that leaves room for sunset, a careful drive back and a shower.</p>
      <p>Keep the car at Hotel Serena and walk through the centre if the pavements are safe, allowing roughly 20–25 minutes each way. Otherwise ask the hotel for a taxi. After dinner, return on foot or by taxi rather than driving after drinks.</p>
      <Links><LinkOut href="https://www.zumarestaurant.com/en/cortina">Zuma Cortina · menu & reservations</LinkOut><LinkOut href={maps("Zuma Cortina Corso Italia 209")}>Zuma Cortina · Maps</LinkOut></Links>
      <p className="text-xs">4.7 / 5 · Google Maps snapshot via Restaurant Guru, checked 27 December 2026. Ratings can change. <a href="https://restaurantguru.it/Zuma-Cortina-Cortina-dAmpezzo" className="underline" target="_blank" rel="noreferrer">Rating source</a></p>
    </Stop>
    <aside className="mt-8 rounded-lg bg-ink p-6 text-onink sm:p-8"><h3 className="font-display text-2xl">Before tomorrow</h3><ul className="mt-4 space-y-3 text-sm leading-relaxed">{["Dry boots and gloves, recharge phones and cameras, and refill water.", "Check the next morning's forecast, avalanche bulletin and road conditions.", "Review tomorrow's bookings and keep winter equipment ready in the car.", "Ask reception for local advice if conditions have changed.", "Rest after the mountain day, and keep the driver alcohol-free whenever driving is still ahead."].map(item => <li key={item} className="flex gap-3"><span aria-hidden="true">□</span><span>{item}</span></li>)}</ul></aside>
  </section>;
}
