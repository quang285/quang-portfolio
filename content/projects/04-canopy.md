---
id: "05"
slug: canopy
title: "Human-centered lorry canopy redesign"
kind: build   # build | proposal | venture: decides which sections the page shows
numeral: "’26"   # big crimson year on the page and on Home
start: "2025-08"
end: "2026-04"   # null = ongoing (shows as Now)
years: [2025, 2026]   # years the Home filter matches
summary: "A lorry canopy redesign for the migrant workers who ride in the back."
tags: ["user interviews", "CFD", "thermal comfort modeling", "stakeholder mapping"]
brief: |
  Migrant construction workers in Singapore travel on the rear deck of lorries, where they deal with high heat, poor ventilation and uncomfortable seating. To make the daily commute more bearable, they often sit near the lorry edges for airflow or on loose plastic chairs, which can increase risk during sudden braking, turning or collisions.

  Based on user journey mapping, observations, interviews and secondary research, we identified a comfort-safety trade-off inside the lorry bed. Since replacing or banning lorries is unlikely in the near future, we focused on a small, cheap change within the current system that can be adopted quickly.

  So we designed a passive airflow vent in the canopy and a foldable side-mounted seating system with restraint support. The canopy works without active cooling, electrical integration or major structural modification.

  In CFD simulations at 54 km/h, the proposed canopy reduced the calculated feels-like temperature by about 1.2°C on average, from roughly 40.5–41.4°C to 39.3–40.1°C. The design still needs full-scale prototyping and user trials before deployment.
facts:
  type: "Graduate interdisciplinary design project"
  scope: "Grad design project, aimed at problem-solution fit"
  role: "Design Engineer"
  team: "5 people"
  dates: "Aug 2025 to Apr 2026"
  skills: "User interviews, CFD, thermal comfort modeling, regulation review"
  tools: "SolidWorks, ANSYS Fluent, MATLAB"
  status: "Concluded"
  deliverables: "Design concept, preliminary evaluation, 1:5 visual model"
images:
  lead: /images/canopy/lead.jpg
  leadCaption: "AI rendered concept image of the design"
  detail: /images/canopy/detail.jpg
steps:
  - { image: /images/canopy/problem.webp, chapter: "The problem", name: "Workers on the back of a lorry, Singapore", caption: "Image: Humans Aren't Cargo on Flickr, via Eco-Business, 2023" }
---

## The problem

In Singapore, many construction workers ride to site in the back of a lorry. It's unsafe and uncomfortable, with hundreds of people hurt in lorry accidents every year and some killed. <a href="#ch-references">[1]</a> <a href="#ch-references">[2]</a>

As at June 2024, there were 442,900 migrant workers employed in the construction, marine shipyard and process sectors. Most of them live in purpose-built dormitories on the edge of the island, away from the main residential and commercial areas, so many rely on lorries to get to and from work. <a href="#ch-references">[1]</a>

Section 126 of the Road Traffic Act <a href="#ch-references">[3]</a> generally bans carrying passengers on goods vehicles. The law makes an <strong class="sys">exception for workers who are employed by the people who own or hire the lorry</strong>, and this exception is what allows lorry transport.

Designers, engineers, lawmakers and people who care about humans and ethics have tried to fix this for years, by redesigning the lorry, designing a new vehicle, or adding rules and gadgets to make the ride safer and more comfortable, yet little has changed.

## Investigation

To further understand the problem, the team went to the parties that are related to the problem: interviewing and observing construction workers, interviewing an SME owner and a canopy workshop, and investigating the laws, rules and media coverage surrounding workers riding in lorries.

Let's start with how the lorry is used throughout the day in Singapore.

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge journey map"><img src="/images/canopy/journey-map.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ A lorry's day, Singapore</b>The team's journey map, based on interviews and observations at dormitories early morning</p>
</figure></div>

A lorry works as an all-in-one vehicle. Morning and evening, it's a bus, taking workers between the dormitory and working sites. In between, it's a cargo truck, moving tools and materials from site to site. That flexibility, switching between carrying people and carrying materials, is what makes the lorry so widely used by Singapore SMEs.

Based on our research, we noticed five stakeholders who are involved with the lorry.

<div class="pv">
<h3 class="pv-t" id="pv-t">Stakeholder insights</h3>
<figure class="pv-map"><div class="pv-mw"><img src="/images/canopy/system-map.png" alt="System map of the five parties around the lorry, with arrows pointing at who each party is waiting on" width="1600" height="1000">
<button type="button" class="pvh" data-k="workers" data-n="Workers" aria-label="Read about Workers" aria-haspopup="dialog" style="left:2.5%;top:8%;width:18.75%;height:11%"></button>
<button type="button" class="pvh" data-k="sme" data-n="SME/business owner" aria-label="Read about SME/business owner" aria-haspopup="dialog" style="left:31.25%;top:44.5%;width:18.75%;height:13%"></button>
<button type="button" class="pvh" data-k="gov" data-n="Government" aria-label="Read about Government" aria-haspopup="dialog" style="left:70%;top:44.5%;width:20%;height:13%"></button>
<button type="button" class="pvh" data-k="workshop" data-n="Workshop" aria-label="Read about Workshop" aria-haspopup="dialog" style="left:2.5%;top:81%;width:18.75%;height:11%"></button>
<button type="button" class="pvh" data-k="media" data-n="Public and media" aria-label="Read about Public and media" aria-haspopup="dialog" style="left:70%;top:8%;width:20%;height:11%"></button>
</div>
</figure>
<div class="pvd" role="dialog" aria-labelledby="pvd-t" hidden>
<div class="pvd-bar"><h4 class="pvd-t" id="pvd-t"></h4><button type="button" class="pvd-x">Close</button></div>
<div class="pvd-body">
<figure class="pv-img"><button type="button" class="ph cut" data-k="workers" aria-label="Enlarge workers photo"><img src="/images/canopy/dorm-pickup.jpg" alt="" decoding="async"></button><button type="button" class="ph cut" data-k="sme" aria-label="Enlarge SME/business owner photo" hidden><img src="/images/canopy/lorry-cargo.jpg" alt="" decoding="async"></button><button type="button" class="ph cut" data-k="gov" aria-label="Enlarge government photo" hidden><img src="/images/canopy/regulations.webp" alt="" decoding="async"></button><button type="button" class="ph cut" data-k="workshop" aria-label="Enlarge workshop photo" hidden><img src="/images/canopy/canopy-built.jpg" alt="" decoding="async"></button><button type="button" class="ph cut" data-k="media" aria-label="Enlarge public and media photo" hidden><img src="/images/canopy/headlines.png" alt="" decoding="async"></button>
<p class="cap" data-k="workers"><b>↓ Workers on a canopied lorry outside a dormitory, around 5 AM</b>Photo: our team. Faces and plates blurred</p>
<p class="cap" data-k="sme" hidden><b>↓ A worker riding on the deck with a ladder and tools</b>Photo: TWC2. Face, plate and company name blurred</p>
<p class="cap" data-k="gov" hidden><b>↓ The rules for carrying workers on a lorry deck</b>Image: our team</p>
<p class="cap" data-k="workshop" hidden><b>↓ A finished canopy at the workshop, before fitting</b>Built first, then bolted on through holes drilled in the deck side and floor. Photo: our team. Sticker blurred</p>
<p class="cap" data-k="media" hidden><b>↓ Lorry crash headlines, 2021–2026</b>Image: our team. Headlines from Mothership, The Straits Times, Coconuts, The Independent SG and The Star</p>
</figure>
<div class="pv-out">
<div class="pv-p" data-k="workers"><dl class="pv-s"><dt>How they’re involved</dt><dd><ul><li>Workers ride the lorry from the dorm to the site and back every day, and the trip takes 30 minutes to an hour since dorms are far out where they are cheaper.</li><li>Between 6 and 18 workers sit on planks or sawed-off chairs, sometimes next to the equipment, and hold the railings. The ride is hot and humid, and the vibration hurts.</li><li>Many sit at the edge because it is cooler and they can lean on the side panels, and some would rather get wet in the rain than sit under the stuffy plastic cover. So they give up safety for comfort, even though the edge is easy to fall from.</li></ul></dd><dt>How they see the lorry</dt><dd><ul><li>Workers see the ride as their “rest and recharge time”, so they nap, play games on their phones and call their families.</li><li>Since they only want to finish work quickly and get back to rest, they turn down any comfort that adds effort.</li></ul></dd><dt>Why they can’t change it</dt><dd><ul><li>They leave around 5 AM, before buses and the MRT start running. Some take the bus or MRT, but most take the lorry since it is more convenient.</li><li>The ride has become the norm, and they are scared that complaining could cost them their jobs. So they tolerate it, since they don’t see what could change if they didn’t.</li></ul></dd></dl></div>
<div class="pv-p" data-k="sme" hidden><dl class="pv-s"><dt>How they’re involved</dt><dd><ul><li>SMEs use the lorry since it is flexible, and one lorry can carry both the workers and their equipment. It costs them about S$100 per lorry per day.</li><li>Big companies can run buses, but buses are expensive and some SMEs can’t even make a profit for a day, so running a bus and a truck would bankrupt them. <a href="#ch-references">[4]</a></li></ul></dd><dt>How they see the lorry</dt><dd><ul><li>Owners do only what the government requires. Since the law requires a canopy, they get a workshop to fit one, which takes 2 to 3 days and costs about S$2,000 to S$5,000, and VICOM then examines it.</li><li>After that, the canopy is rarely changed and only gets fixed when it breaks.</li></ul></dd><dt>Why they can’t change it</dt><dd><ul><li>Owners would accept a ban that applies to everyone, since every business would be on a level playing field. If only one of them changed, competitors on lorries would stay cheaper and that business couldn’t survive.</li><li>When the rules change, the SME is the one that pays for it.</li></ul></dd></dl></div>
<div class="pv-p" data-k="gov" hidden><dl class="pv-s"><dt>How they’re involved</dt><dd><ul><li>Sitting in the back is illegal unless you are a worker, so the government keeps the lorry and manages its risk through rules.</li><li>Lorries need a passenger sticker, railings and a canopy that meets the standards, and they are limited to 60 km/h with 0.372 m² of deck space per worker.</li><li>The rules on deck space, railings and seating are listed in <a href="#ap-regulations">Appendix [1]</a>.</li><li>The key changes to the rules for carrying workers on lorries, mapped by the Humanitarian Organisation for Migration Economics (H.O.M.E) <a href="#ch-references">[1]</a>, can be found in <a href="#ap-timeline">Appendix [2]</a>.</li></ul></dd><dt>How they see the lorry</dt><dd><ul><li>Lorry accidents are only 4–5% of traffic accidents.</li><li>Since one lorry crash injures many people at once, each crash draws pressure from the media and the public. So the government sees the lorry as a problem after a crash, when public pressure is high.</li></ul></dd><dt>Why they can’t change it</dt><dd><ul><li>Since a sudden ban would kill many SMEs and raise a cost of living that is already high, the government changes the rules one step at a time, usually after a crash. Caged decks will only be banned from 1 January 2027, and lorries only needed a canopy from 2010.</li></ul></dd></dl></div>
<div class="pv-p" data-k="workshop" hidden><dl class="pv-s"><dt>How they’re involved</dt><dd><ul><li>Workshops build the whole canopy, from the steel frame and cover to the canvas and panels, and they add aluminum plate. The canopy is made first and then bolted onto the lorry.</li><li>Owners choose from their catalog of static or half-retracting designs, which can be customized with extras such as a top hatch for carrying long items. A canopy is about 2 m high and the limit for that lorry is about 2.35 m.</li></ul></dd><dt>How they see the lorry</dt><dd><ul><li>Workshops have to follow the rules set by the government.</li><li>Since they are only a third party, a shop that receives requirements and builds them, they are not the ones in charge.</li></ul></dd><dt>Why they can’t change it</dt><dd><ul><li>Since owners choose what to buy and the government sets the limits, a better canopy only gets built if owners or the government ask for it.</li></ul></dd></dl></div>
<div class="pv-p" data-k="media" hidden><dl class="pv-s"><dt>How they’re involved</dt><dd><ul><li>The public and media learn about the lorry through crash reports, so each accident brings a new wave of articles.</li></ul></dd><dt>How they see the lorry</dt><dd><ul><li>Since crashes are what make the news, the lorry is seen as a safety problem after each accident, and calls for a ban follow.</li><li>The Humans Aren’t Cargo blog also documents the crashes, and petitions have called for buses instead.</li></ul></dd><dt>Why they can’t change it</dt><dd><ul><li>The pressure returns after every crash, and the government answers with small rule changes because a ban would hurt SMEs.</li></ul></dd></dl></div>
</div>
</div>
<div class="pvd-nav small"><button type="button" class="pvd-prev">Previous party</button><button type="button" class="pvd-next">Next party</button></div>
</div>
</div>
<p class="cap pv-mapcap"><b>↓ Stakeholder system map</b>Image: our team. Click a party to read more</p>

Put the five together and no one is at fault. Workers have no choice, the SME can't afford anything else, the government can't ban it fully, the workshop builds what it's told, and the public can't pay.

So the lorry is a temporary fix that nobody can change, the last option left for a problem with <strong class="sys">systemic implications</strong>.

## Approach, requirements, and constraints

Based on the systemic implications presented before, it is safe to assume that the lorry will not disappear tomorrow. Yet, if nothing changes, the workers would still have to endure the same conditions for another decade.

So we asked ourselves, "What can be done differently to improve the workers' experiences while still respecting the boundaries and constraints of the system?"

That's when we decided to design an <strong class="sys">incremental change that follows the system constraints</strong>. Since a full ban on lorry transport would be expensive and hard to reverse, the government and SMEs are less likely to take that risk. A small change that is cheap and quick to adopt is easier to try, so change can start now without waiting for another crash to hurt people first.

From the investigation, the workers face two main problems on the ride. The first is heat, which pushes them to sit at the edge for air, where they can fall out. The second is seating, since they sit on the deck or on loose chairs with nothing holding them in. Since both problems raise the risk of injury, we focused the design on thermal comfort and seating.

Beyond the workers, the canopy also had to work for the other stakeholders. It had to be cheap for SMEs and easy for workshops to manufacture, cause minimal disruption to the lorry's current operations, and follow the government's regulations for lorry canopies. The detailed constraints are as follows:

<div class="cg">
<p class="cg-h">Thermal comfort</p>
<ul class="cg-g">
<li><button class="cg-t" type="button" data-n="Power"><span class="cg-i" style="--i:url(/icons/lightning-slash.svg)" aria-hidden="true"></span><span class="cg-n">Power</span><span class="cg-v">None</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>The canopy has to use no active cooling, so there are no AC units, electric fans or other powered ventilation, and nothing is wired into the lorry.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>We set this to keep the canopy cost-effective and reliable. Any cooling has to come from the lorry's own movement, such as a fan inside that is spun by a wing on a shaft outside, with no power at all.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>SME/business owner</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Interior airflow"><span class="cg-i" style="--i:url(/icons/wind.svg)" aria-hidden="true"></span><span class="cg-n">Interior airflow</span><span class="cg-v">Cooling</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>The canopy has to bring more airflow and cooling to the workers on the deck.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>Workers sit near the edge since airflow is stronger there and the interior feels stuffier. If a person's body centroid is above the edge of the carriage plate, they are at high risk of falling out during sudden acceleration. <a href="#ch-references">[5]</a> So a cooler interior may encourage workers to sit in safer interior positions.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>Workers</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Rain shelter down"><span class="cg-i" style="--i:url(/icons/arrow-line-down.svg)" aria-hidden="true"></span><span class="cg-n">Rain shelter down</span><span class="cg-v">Still ventilated</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>Ventilation has to keep working when the rain shelter, which is the canvas around the sides of the canopy, is down.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>The canvas is put down when it rains. It restricts ventilation and makes the deck hotter and more stagnant.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>Workers</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Rain"><span class="cg-i" style="--i:url(/icons/cloud-rain.svg)" aria-hidden="true"></span><span class="cg-n">Rain</span><span class="cg-v">Some protection</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>The canopy has to keep rain out as much as it can.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>Anything that lets air in also lets rain in, and rain protection is still an important practical consideration.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>Workers</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Size"><span class="cg-i" style="--i:url(/icons/arrows-in-simple.svg)" aria-hidden="true"></span><span class="cg-n">Size</span><span class="cg-v">Compact</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>Any added part has to take up as little space as possible.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>The canopy has to stay within the existing vehicle geometry. A bulky add-on, such as one that sticks out from the side, would be clunky. It would make the lorry oversize and take up space for transportation.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>SME/business owner</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Upkeep"><span class="cg-i" style="--i:url(/icons/toolbox.svg)" aria-hidden="true"></span><span class="cg-n">Upkeep</span><span class="cg-v">Minimal</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>The canopy should need no setup and little maintenance.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>This keeps the canopy cost-effective and reliable, since SMEs focus on keeping costs low. Workers also don't want comfort that adds effort.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>SME/business owner, workers</p></div></div></li>
</ul>
<p class="cg-h">Seating</p>
<ul class="cg-g">
<li><button class="cg-t" type="button" data-n="Seated height"><span class="cg-i" style="--i:url(/icons/armchair.svg)" aria-hidden="true"></span><span class="cg-n">Seated height</span><span class="cg-v">≤ 1.1 m</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>No part of a seated worker can be more than 1.1 m above the carriage deck, measured from the floor to the top of the head.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>This is an LTA rule under the Road Traffic Act, so it is a hard constraint for our proposal.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>Government</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Deck space"><span class="cg-i" style="--i:url(/icons/selection-all.svg)" aria-hidden="true"></span><span class="cg-n">Deck space</span><span class="cg-v">0.372 m²</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>Each seated worker must get at least 0.372 m² (4 sq ft) of deck space.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>This is an LTA rule under the Road Traffic Act, so it is a hard constraint for our proposal.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>Government</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Seating"><span class="cg-i" style="--i:url(/icons/chair.svg)" aria-hidden="true"></span><span class="cg-n">Seating</span><span class="cg-v">Stable, secured</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>Workers have to sit on a stable seat that is secured to the lorry and gives posture support.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>Workers often sit on the vibrating deck or on plastic chairs with shortened legs. Those chairs and workers are not secured, so one pothole or sudden brake can throw them around.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>Workers</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Restraint"><span class="cg-i" style="--i:url(/icons/seatbelt.svg)" aria-hidden="true"></span><span class="cg-n">Restraint</span><span class="cg-v">Two-point</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>A two-point restraint has to reduce movement during sudden vehicle motion.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>Since the rear deck was not designed for passengers, it may still lack restraint even when it meets the space and railing rules.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>Workers</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Setup effort"><span class="cg-i" style="--i:url(/icons/timer.svg)" aria-hidden="true"></span><span class="cg-n">Setup effort</span><span class="cg-v">&lt; 5 s</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>The seating has to deploy in a single step, in less than 5 seconds.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>Workers move between the lorry and the worksite multiple times a day, often under time pressure. They want to maximize rest with minimal disruption to their day-to-day workflow, so a seat that takes effort to set up is unlikely to be used.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>Workers</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Cargo space"><span class="cg-i" style="--i:url(/icons/package.svg)" aria-hidden="true"></span><span class="cg-n">Cargo space</span><span class="cg-v">~10% deck</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>The seating has to take up only about 10% of the deck when not in use, so the lorry can still carry materials.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>The lorry's value lies in carrying both the workers and the tools, equipment and materials between sites without another vehicle.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>SME/business owner</p></div></div></li>
</ul>
<p class="cg-h">Whole canopy</p>
<ul class="cg-g">
<li><button class="cg-t" type="button" data-n="Cover"><span class="cg-i" style="--i:url(/icons/umbrella.svg)" aria-hidden="true"></span><span class="cg-n">Cover</span><span class="cg-v">Full canopy</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>The canopy has to cover the whole passenger area.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>Canopy coverage over the passenger area is mandatory, and canopy installation is one of the top-down rules that has driven lorry safety in Singapore.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>Government</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Railing height"><span class="cg-i" style="--i:url(/icons/arrow-line-up.svg)" aria-hidden="true"></span><span class="cg-n">Railing height</span><span class="cg-v">≥ 700 mm · ~1.1 m</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>Side railings must be at least 700 mm above the carriage deck and 300 mm above the top of the sideboards. We measured a side rail height of about 1.1 m on a light lorry deck at the workshop during our visit.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>This is an LTA rule under the Road Traffic Act, so it is a hard constraint for our proposal.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>Government</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Safety parts"><span class="cg-i" style="--i:url(/icons/shield-check.svg)" aria-hidden="true"></span><span class="cg-n">Safety parts</span><span class="cg-v">Kept</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>The design cannot remove the protective side panels, reduce structural stiffness or obstruct emergency egress.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>The protective side panels, the structure and the emergency exits keep workers safe, and the rules do not allow them to be removed or weakened. So the design has to work around them.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>Workers, government</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Fit"><span class="cg-i" style="--i:url(/icons/wrench.svg)" aria-hidden="true"></span><span class="cg-n">Fit</span><span class="cg-v">Retrofit</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>The canopy has to fit existing lorries with no change to the chassis frame or the load-bearing deck.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>We chose to work within the existing lorry system so the proposal stays grounded in operational reality. For many SMEs, replacing a lorry would mean restructuring workflows and taking on higher operating costs.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>SME/business owner</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Deck size"><span class="cg-i" style="--i:url(/icons/frame-corners.svg)" aria-hidden="true"></span><span class="cg-n">Deck size</span><span class="cg-v">2.8–3.2 × 1.8–2.0 m</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>The canopy has to fit a typical light lorry deck of about 2.8–3.2 m long and 1.8–2.0 m wide. We measured these dimensions at the workshop during our visit.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>These are the decks used for worker transport today. Working within existing vehicle geometry lets the design be adopted without replacing the fleet.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>SME/business owner</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Canopy height"><span class="cg-i" style="--i:url(/icons/arrows-vertical.svg)" aria-hidden="true"></span><span class="cg-n">Canopy height</span><span class="cg-v">≤ 1.35 × cabin</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>We designed for light lorries, where the canopy can be at most 1.35 times the cabin height, measured from the road. Anything higher needs a Professional Engineer to certify it. Inside, the canopy has to stay between 1.4 and 1.6 m high, which we measured at the workshop during our visit.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>This is an LTA rule that keeps the lorry stable. Anything added on top of the canopy has to fit within it.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>Government, SME/business owner</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Occupancy"><span class="cg-i" style="--i:url(/icons/users-three.svg)" aria-hidden="true"></span><span class="cg-n">Occupancy</span><span class="cg-v">10–12 workers</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>The design assumes 10 to 12 seated workers on a typical light lorry deck.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>Workers</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Build"><span class="cg-i" style="--i:url(/icons/hammer.svg)" aria-hidden="true"></span><span class="cg-n">Build</span><span class="cg-v">Sheet metal</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>The canopy has to use only standard sheet metal bending and welding, with no complex fabrication.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>We kept fabrication simple so the canopy stays economically viable for SMEs. Canopy workshops already supply and install metal canopies and customize them to what customers need.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>SME/business owner</p></div></div></li>
<li><button class="cg-t" type="button" data-n="Inspection"><span class="cg-i" style="--i:url(/icons/seal-check.svg)" aria-hidden="true"></span><span class="cg-n">Inspection</span><span class="cg-v">Test inspection</span></button><div class="cg-d" hidden><div class="cgs"><p class="cgs-l">Detail</p><p>A canopy is supplied, installed and then test inspected by an authorized regulatory body.</p></div><div class="cgs"><p class="cgs-l">Reason</p><p>The canopy has to pass this inspection to get approval for use.</p></div><div class="cgs"><p class="cgs-l">Stakeholder</p><p>Government</p></div></div></li>
</ul>
<div class="pvd cgd" role="dialog" aria-modal="false" aria-labelledby="cgd-t" hidden><div class="pvd-bar"><p class="pvd-t" id="cgd-t"></p><button class="pvd-x" type="button">Close</button></div><div class="pvd-body"></div><div class="pvd-nav small"><button type="button" class="pvd-prev">Previous constraint</button><button type="button" class="pvd-next">Next constraint</button></div></div>
</div>

Most of these constraints come back to the same few points. Many of them keep the canopy within the existing lorry, so it fits the current deck and height with no change to the chassis or the load-bearing deck. Many others are government rules, such as the LTA rules under the Road Traffic Act, which the design has to meet. Others keep the canopy cost-effective and reliable for SMEs. So the design is meant to stay adoptable without replacing the fleet or needing a large investment. Above all, the workers want to maximize rest with minimal disruption to their day-to-day workflow, so any comfort the canopy adds cannot take extra effort.

## The design

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the brief whiteboard"><img src="/images/canopy/brief-whiteboard.webp" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The brief</b>Problem statement up top, constraints below: workers stay seated, within the lorry's dimensions, a flat floor, no change to how they work, low cost, and keeping people secured. Photo: our team</p>
</figure></div>

<h3 class="sub">Thermal comfort</h3>
<div class="shots" style="align-items:center"><p class="tx" style="margin:0">We went through many canopy ideas, including fans and a Peltier plate. Most of them were dropped because they were too complex or could not meet the constraints. In the end, we chose a vent for the canopy, since it best matched the requirements.</p><ul class="cgo cgo-col">
<li><span class="cg-i" style="--i:url(/icons/wind.svg)" aria-hidden="true"></span><span class="cgo-p">Hot, no air moving</span><span class="cgo-a">Designed to bring air in while the lorry moves, even with the rain shelter down</span></li>
<li><span class="cg-i" style="--i:url(/icons/lightning-slash.svg)" aria-hidden="true"></span><span class="cgo-p">Nothing to plug in</span><span class="cgo-a">Runs on the wind from driving, with no power</span></li>
<li><span class="cg-i" style="--i:url(/icons/arrows-in-simple.svg)" aria-hidden="true"></span><span class="cgo-p">Lorry has to stay within its size and height limit</span><span class="cgo-a">A compact vent designed to fit within both</span></li>
<li><span class="cg-i" style="--i:url(/icons/toolbox.svg)" aria-hidden="true"></span><span class="cgo-p">No time or money for upkeep</span><span class="cgo-a">Nothing to set up and little to maintain</span></li>
<li><span class="cg-i" style="--i:url(/icons/cloud-rain.svg)" aria-hidden="true"></span><span class="cgo-p">Openings let rain in</span><span class="cgo-a">Designed to keep some rain out</span></li>
</ul></div>

<div class="shots" style="align-items:start"><figure style="position:relative"><button type="button" class="ph cut" aria-label="Enlarge early canopy sketches"><img src="/images/canopy/sketches-vent.webp" alt="" loading="lazy" decoding="async" style="height:auto"></button>
<p class="cap"><b>↓ Early canopy ideas</b>We sketched diffusers, fans, a Peltier plate, deflectors and vents. Sketches: our team</p>
</figure><figure style="position:relative"><button type="button" class="ph cut" aria-label="Enlarge the vent concept render"><img src="/images/canopy/concept-vent.webp" alt="" loading="lazy" decoding="async" style="height:auto"></button>
<p class="cap"><b>↓ The vent idea</b>When the lorry moves, the vent catches the air and directs it into the canopy. Render: our team</p>
</figure></div>

<h3 class="sub">Seating</h3>
<div class="shots" style="align-items:center"><p class="tx" style="margin:0">For seating, we sketched detachable benches, a ladder rail and soft mats with seatbelts. Since the deck also has to carry materials, the seating had to fold out of the way when it is not in use. In the end, we chose a foldable bench mounted on the sideboard, with a two-point seatbelt built in, since it best matched the requirements.</p><ul class="cgo cgo-col">
<li><span class="cg-i" style="--i:url(/icons/armchair.svg)" aria-hidden="true"></span><span class="cgo-p">Head has to stay under 1.1 m</span><span class="cgo-a">A low seat that keeps heads under the limit</span></li>
<li><span class="cg-i" style="--i:url(/icons/chair.svg)" aria-hidden="true"></span><span class="cgo-p">Sitting cross-legged on the floor <a href="#ch-references">[12]</a></span><span class="cgo-a">A proper seat</span></li>
<li><span class="cg-i" style="--i:url(/icons/seatbelt.svg)" aria-hidden="true"></span><span class="cgo-p">Nothing holding anyone in</span><span class="cgo-a">A two-point seatbelt</span></li>
<li><span class="cg-i" style="--i:url(/icons/package.svg)" aria-hidden="true"></span><span class="cgo-p">Deck has to carry materials too</span><span class="cgo-a">Benches fold away, and set up in one step in under 5 s</span></li>
</ul></div>

<div class="shots" style="align-items:start"><figure style="position:relative"><button type="button" class="ph cut" aria-label="Enlarge seating sketches"><img src="/images/canopy/sketches-bench.webp" alt="" loading="lazy" decoding="async" style="height:auto"></button>
<p class="cap"><b>↓ Seating ideas</b>These are the seating ideas we sketched before choosing the foldable bench. Sketches: our team</p>
</figure><figure style="position:relative"><button type="button" class="ph cut" aria-label="Enlarge the bench concept render"><img src="/images/canopy/render-bench.png" alt="" loading="lazy" decoding="async" style="height:auto"></button>
<p class="cap"><b>↓ The bench idea</b>The benches are mounted on the sides of the deck and come with seatbelts. When the deck carries cargo, they fold up against the sides. Render: our team</p>
</figure></div>

<p class="tx">That's when we decided on Airbender, a canopy with a vent that brings air in as the lorry moves, and benches that fold away when the deck carries cargo.</p>

## Developing the vent

Due to time, material and equipment constraints, building a full-scale prototype was not viable. So we developed the vent with CFD simulations in <a href="#ap-cfd">ANSYS Fluent</a>, in a loop that we repeated <a href="#ap-cfd">four times</a>.

In each round, we first ran the vent ideas on their own, with no canopy or workers, to see the air velocity and how the air flows. We then ran them with the canopy and the workers modeled as cylinders, with the rain shelter both up and down, and compared <a href="#ap-cfd">how much heat the air took off their bodies</a> against the current canopy and the other designs. Based on this, we dropped or modified the ideas and started the next round.

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the screening workflow"><img src="/images/canopy/setup-process.webp" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ How the designs were screened</b>Heat flux was used first to compare the designs quickly. The shortlisted designs then went on to the detailed comfort comparison. Diagram: our team</p>
</figure></div>

In the early rounds, I tested different vent shapes and positions, with the vent at the front, middle and back of the deck, and varied the inlet height, outlet position, duct angle and internal profile. From these runs, we noticed that the airflow and cooling were better with the vent at the front.

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the third round of screening"><img src="/images/canopy/vent-round3.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The third round of screening</b>Each row is one vent design, run with the rain shelter up, with only the sides down, and with the sides and back down. The louver designs are mine. CFD: our team</p>
</figure></div>

Later, my teammate made a design with a bleed vent that lets some water droplets out, while mine used louvers that close in the rain. Since his design seemed better at keeping rain from coming inside, we chose it.

After that, we refined it in a smaller loop. My teammate tuned the vent on its own, with no canopy or workers, and passed it to me. I then ran it with the canopy and the workers, with the rain shelter up and down, and exported the air temperature and speed around each worker to <a href="#ap-comfort">MATLAB</a> to calculate the <a href="#ap-comfort">feels-like</a>, skin and average body temperature, and compared them against the current canopy. Since thermal comfort depends on humidity and air movement as well as air temperature, the feels-like temperature gives a better comparison than air temperature alone. The skin and average body temperature show how the workers’ bodies respond. Based on the results, he tuned the vent again, and we repeated this until we reached the final design.

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the final vent CFD"><img src="/images/canopy/cfd-vent-final.webp" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The final vent in CFD</b>The top left panel is the canopy with the rain shelter up, the bottom left panel is with the rain shelter down, and the right panel is the vent on its own. CFD: our team</p>
</figure></div>

## How it works

We built a 1:5 acrylic visual model of the final design to show where each part sits.

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the 1:5 acrylic model"><img src="/images/canopy/model-1to5.webp" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The 1:5 model</b>The vent sits on the roof behind the cab, and its duct bends the air down toward the seated workers. The folding benches run down both sides on hinged brackets. Photo: our team</p>
</figure><figure><button type="button" class="ph cut" aria-label="Enlarge where the final vent sits on the lorry"><img src="/images/canopy/vent-final-lorry.webp" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The final vent</b>This is where the final vent sits on the lorry, shown in red. Render: our team</p>
</figure></div>

<p class="tx">The tables below list each part of the final vent and seating, and the reason for it.</p>

<h3 class="sub">Thermal comfort</h3>
<table class="rq">
<thead><tr><th>Part</th><th>Pick</th><th style="width:auto">Why</th></tr></thead>
<tbody>
<tr><td class="r">Inlet</td><td class="t">Top front</td><td>The wind pushes hardest at the front, and the CFD showed better airflow and cooling there. A side inlet would be clunky. It would make the lorry oversize and take up space for transportation</td></tr>
<tr><td class="r">Duct</td><td class="t">Narrows and turns the air down</td><td>The air speeds up as the duct narrows, then points at the workers’ bodies so they feel it</td></tr>
<tr><td class="r">Outlet</td><td class="t">900 mm above the floor</td><td>The outlet lands at the chest height of seated workers, so the air reaches their breathing zone and upper torso instead of collecting near the roof. <a href="#ch-references">[6]</a></td></tr>
<tr><td class="r">Bleed vent</td><td class="t">In the duct</td><td>It lets some dust and water droplets out and relieves pressure building up in the duct</td></tr>
<tr><td class="r">Rain</td><td class="t">Angled vent with an overhang</td><td>The angle and overhang of the vent are designed to separate rain from the incoming air and limit direct rain</td></tr>
<tr><td class="r">Build</td><td class="t">Bent and welded sheet metal</td><td>Standard sheet metal bending and welding is enough, and there are no powered parts</td></tr>
</tbody>
</table>

<h3 class="sub">Seating</h3>
<table class="rq">
<thead><tr><th>Part</th><th>Pick</th><th style="width:auto">Why</th></tr></thead>
<tbody>
<tr><td class="r">Bench</td><td class="t">15 cm high, 25 cm deep</td><td>The bench keeps seated workers’ heads within the LTA’s 1.1 m, with 50 cm of legroom. A 30 cm seat is better for the knees but risks going over the limit</td></tr>
<tr><td class="r">Belt</td><td class="t">Two-point, anchored to the bench</td><td>The railings can’t take the load, and the LTA says the floorboard can’t either. Two points are quicker to buckle, so workers are more likely to use it on every ride</td></tr>
<tr><td class="r">Setup</td><td class="t">Under 5 s</td><td>Workers get on and off many times a day, so a slow setup would leave the benches folded</td></tr>
<tr><td class="r">Folded</td><td class="t">About 10% of the deck</td><td>The folded benches leave room for cargo</td></tr>
<tr><td class="r">Fitting</td><td class="t">Attached to the sideboard</td><td>The fitting doesn’t touch the chassis, so the lorry does not need re-registering</td></tr>
</tbody>
</table>

## Result

<h3 class="sub">Thermal comfort</h3>


<h4 class="sub4">Where the air goes</h4>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the airflow comparison"><img src="/images/canopy/cfd-velocity.webp" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Where the air goes</b>The left side is the current canopy, where the air passes over the roof and the air inside barely moves. The right side is our design, where the air comes in at the front and reaches the seats, even with the rain shelter down. CFD: me</p>
</figure></div>
<p class="tx">The workers at the front get most of the air. The airflow weakens toward the back, so the cooling there is smaller.</p>

<h4 class="sub4">Feels-like and skin temperature</h4>
<p class="tx">The feels-like temperature combines the air temperature, air speed and humidity around each worker into one number, using Steadman's <a href="#ap-comfort">apparent temperature</a>. <a href="#ch-references">[7]</a> <a href="#ch-references">[8]</a> I took the air temperature and speed from the CFD and used 80% relative humidity, which is typical for Singapore. Since the formula comes from meteorology, it is not exact for workers inside a canopy, but we used it because we could not find a formula made for this case.</p>

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the heat flux comparison"><img src="/images/canopy/cfd-heatflux.webp" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Heat pulled off each body</b>The left side is the current canopy with the rain shelter down, which is mostly red, so very little heat leaves the body. The right side is with the vent, which is yellow and green, so the air is taking heat away. CFD: me</p>
</figure></div>

<div class="shots fit"><figure style="--r:1.124"><button type="button" class="ph cut" aria-label="Enlarge the feels-like chart"><img src="/images/canopy/feelslike-seats.webp" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Feels-like temperature by seat</b>The current and proposed canopies at the front, middle and back seats, at 54, 36 and 18 km/h. Chart: me</p>
</figure><figure style="--r:1.125"><button type="button" class="ph cut" aria-label="Enlarge the skin temperature chart"><img src="/images/canopy/skin-seats.webp" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Skin temperature after 30 minutes</b>The same comparison for <a href="#ap-comfort">fixed-core skin temperature</a> after a 30-minute ride. Chart: me</p>
</figure></div>

<table class="rq">
<thead><tr><th>Result</th><th>Number</th><th style="width:auto">Note</th></tr></thead>
<tbody>
<tr><td class="r">Feels-like, 54 km/h</td><td class="t">−1.2°C</td><td>Average across all seats, from 40.5–41.4°C to 39.3–40.1°C</td></tr>
<tr><td class="r">Feels-like, 36 and 18 km/h</td><td class="t">Smaller drop</td><td>Less air comes in at lower speeds, but every seat is still cooler</td></tr>
<tr><td class="r">Skin after 30 min, 54 km/h</td><td class="t">−0.7°C</td><td>Average across all seats</td></tr>
<tr><td class="r">Skin after 30 min, front</td><td class="t">−1.2°C</td><td>The strongest drop, closest to the vent</td></tr>
<tr><td class="r">Skin after 30 min, back</td><td class="t">−0.1 to −0.2°C</td><td>The airflow weakens toward the back</td></tr>
<tr><td class="r">Average body after 30 min</td><td class="t">Smaller change</td><td><a href="#ap-comfort">Used as a check</a>, since the body’s core changes slowly</td></tr>
</tbody>
</table>

The feels-like temperature improves the most at the front and middle seats. Since the front of the deck becomes cooler, it might also encourage workers to sit away from the edge.

<h3 class="sub">Seating</h3>

A teammate led the seating evaluation, so this section only covers the basics. To compare the options, the teammate had our team and some friends sit on improvised seats at different heights and angles for a few minutes, then asked how each one felt. We did not test the seatbelt.

<h3 class="sub">Size</h3>

The final vent stays within the canopy height limit of 1.35 times the cabin height.

<h3 class="sub">Cost</h3>

We sent the vent design to the canopy workshop we visited. Based on their own canopy price, the vent adds about S$1,000, about 33% more.

## Limitations

<h3 class="sub">Known assumptions and limitations</h3>

We were aware of these gaps, but covering them was beyond the scope of the project. So we left them out and made assumptions in their place.

- The workers were modeled as cylinders instead of real bodies.
- The CFD ran in steady state only, so it does not cover stop-start traffic or gusts.
- The sun was not modeled, so the roof heating up and the heat soaking through the seats and skin are missing.
- The skin was held at 34°C in Fluent, and the body model only ran afterwards on the exported air data.
- Rain coming in through the vent was not simulated, and it was only designed around with the bleed vent and the angle and overhang of the vent.
- There was no wind tunnel test and no prototype on a real lorry, so every thermal result came from CFD.
- The design was not checked against the VICOM inspection.

<h3 class="sub">Overlooked limitations</h3>

- The CFD results were not checked with hand calculations during the project. I only started them after the project ended.
- The extra drag from the vent was not measured, so its effect on the lorry's energy efficiency is still unknown.

## Conclusion

Based on our investigation, the lorry is a temporary fix that nobody can change, and it will not disappear tomorrow. So we designed a canopy with a vent at the front that moves air onto the workers while the lorry moves, and benches that fold away so the deck can still carry materials.

In CFD at 54 km/h, the vent lowered the feels-like temperature by about 1.2°C on average, and the canopy would cost about S$1,000 more. Since the vent has no powered parts and needs no change to the chassis, it was designed to stay affordable for SMEs.

## Appendix

<details id="ap-regulations"><summary>[1] 02 Investigation: Rules for carrying workers on lorries</summary>
<p class="tx">The first four rules are set by the Land Transport Authority (LTA) under the Road Traffic Act <a href="#ch-references">[3]</a>. They form the hard constraints for any seating intervention for worker transport. The other three are existing government requirements for how the vehicle is set up and how workers ride.</p>
<ul class="tx"><li>Front passenger seats in the cabin must be fully occupied before workers are carried on the rear deck.</li><li>Each seated worker must have at least 0.372 m² (4 sq ft) of deck space.</li><li>No part of a seated worker can be more than 1.1 m above the carriage deck, measured from the deck to the top of the worker's head.</li><li>Higher side railings must be at least 700 mm from the carriage deck and 300 mm from the top of the sideboards.</li><li>Lorries must have canopies.</li><li>Workers must be properly seated, with no part of the body sticking out beyond the vehicle.</li><li>Loads must be secured so they do not endanger workers on the rear deck.</li></ul>
<p class="tx">After inter-agency reviews in 2022, LTA, the Ministry of Manpower and the Traffic Police added more measures.</p>
<ul class="tx"><li>Dual-role drivers who have worked at least six hours on site must rest for at least 30 minutes before driving workers.</li><li>Lorries carrying workers on the rear deck must have a vehicle buddy.</li><li>Lorries ferrying workers must have rain covers (the rain shelter).</li><li>Speed limiter requirements were expanded to lorries above 3,500 kg maximum laden weight.</li></ul>
</details>

<details id="ap-timeline"><summary>[2] 02 Investigation: Timeline of events</summary>
<p class="tx">This timeline is taken from the H.O.M.E document <a href="#ch-references">[1]</a>. It maps changes to how workers are carried on lorries against the advocacy efforts and lorry incidents of the same years, from 2008 to 2025. The sources are listed in the H.O.M.E report.</p>
<p class="tx">The lorry figures in 01 come from government statistics <a href="#ch-references">[2]</a>. They count everyone inside the vehicles, and they leave out anyone outside the vehicles. The vehicles are cars, lorries, buses, motorcycles, goods vans, pick-ups and tipper trucks. The figure for lorries includes accidents with lorries that were not ferrying workers.</p>
<ol class="tl"><li><span class="tl-d">2008</span><p>There were 73 lorry-related accidents, and 370 vehicles were caught carrying too many workers. LTA and MOM set up a workgroup, and the SCA studied SAF-style benches with belts but did not release its findings.</p></li><li><span class="tl-d">2009</span><p>Eight workers died and 472 were injured. The workgroup found the evidence did not warrant a drastic change, so lorries were not banned. Instead, new rules were phased in, starting with higher fines in September 2009 and a lower maximum seated height of 1.1 m from the deck.</p></li><li><span class="tl-d">2010</span><p>Nine workers died and 589 were injured. From 1 January, newly registered lorries carrying workers needed canopies and higher side railings. After two accidents in June, five MPs called for stricter standards, and TWC2 called for lorry transport to end.</p></li><li><span class="tl-d">2011</span><p>Fourteen workers died and 486 were injured. From 1 February, all light lorries carrying workers had to retrofit canopies and higher side railings. A rule to double the seating space was delayed and later shelved after industry concerns.</p></li><li><span class="tl-d">2012 to 2019</span><p>Deaths each year ranged from one to nine, and injuries ranged from 416 to 586.</p></li><li><span class="tl-d">2020</span><p>Three workers died and 227 were injured. During Covid-19, MOM raised the space for each seated worker to 0.496 m², and this was walked back after the measures were lifted.</p></li><li><span class="tl-d">2021</span><p>Four workers died and 345 were injured. NTUC called for separate transport such as buses with seatbelts, and a petition for bus or van transport passed 40,000 signatures.</p></li><li><span class="tl-d">2022</span><p>Six workers died and 351 were injured. From 1 January 2023, new rules required rest for driver-workers, a vehicle buddy, speed limiters on lorries over 3,500 kg and rain covers.</p></li><li><span class="tl-d">2023</span><p>One worker died and 449 were injured. MP Louis Ng's motion to ban ferrying workers on lorries was rejected as not feasible. H.O.M.E and 47 other groups called for a timeline to ban it, and product designers created concepts for a safer ride.</p></li><li><span class="tl-d">2024</span><p>About five workers died and 409 were injured. On 4 July, 17 lorry passengers and the driver were taken to hospital after a collision on the AYE.</p></li><li><span class="tl-d">2025</span><p>On 2 March, five workers were taken to hospital after a lorry and car collided in Punggol. SMS Amy Khor repeated that a ban would close SMEs and delay critical projects.</p></li></ol>
</details>

<details id="ap-cfd"><summary>[3] 05 Developing the vent: CFD setup and screening</summary>
<p class="tx">For the runs with the workers modeled as cylinders, every design used the same setup, so only the canopy shape changed between runs.</p>
<div class="shots"><figure ><button type="button" class="ph cut" aria-label="Enlarge the worker cylinder setup"><img src="/images/canopy/setup-cylinders.webp" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The workers</b>The cylinders sit in two rows inside the canopy, in the same place for every run. Model: our team</p>
</figure></div>
<table class="rq">
<thead><tr><th>Setting</th><th style="width:auto">Value</th></tr></thead>
<tbody>
<tr><td class="r">Solver</td><td>ANSYS Fluent, steady state, energy equation on</td></tr>
<tr><td class="r">Workers</td><td>Cylinders, 300&nbsp;mm wide and 700&nbsp;mm tall</td></tr>
<tr><td class="r">Layout</td><td>Two rows, in the same place for every run</td></tr>
<tr><td class="r">Cylinder surface</td><td>307&nbsp;K (34°C)</td></tr>
<tr><td class="r">Incoming air</td><td>303&nbsp;K (30°C)</td></tr>
<tr><td class="r">Air speed</td><td>15&nbsp;m/s (54&nbsp;km/h) for the main comparison, the fastest speed tested</td></tr>
</tbody>
</table>
<h4 class="sub4">Screening</h4>
<p class="tx">We used Fluent's total heat transfer rate to screen the designs. It adds up the heat flux over every cylinder surface, so a bigger number means more heat leaving the bodies. We also used it to check that a run had converged. The vent went through four rounds of this.</p>
<div class="eq"><math display="block"><mi>Q</mi><mo>=</mo><mo>∫</mo><msup><mi>q</mi><mo>″</mo></msup><mspace width="0.17em"/><mi mathvariant="normal">d</mi><mi>A</mi></math></div>
<p class="tx">where <math><mi>Q</mi></math> is the total heat transfer rate, <math><msup><mi>q</mi><mo>″</mo></msup></math> is the local heat flux and <math><mi>A</mi></math> is the cylinder surface area.</p>
<p class="tx">We compared each round on its heat-flux plots, from the first concepts through the second and third iterations to the current canopy against the final one. Designs with poor or uneven heat removal were not taken on to the comfort calculation, and designs with strong heat removal at the front and middle were refined in the next round.</p>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the second round of screening"><img src="/images/canopy/vent-round2.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The second round of screening</b>Each row is one vent design, run with the rain shelter up, with only the sides down, and with the sides and back down. CFD: our team</p>
</figure></div>
</details>

<details id="ap-comfort"><summary>[4] 05 Developing the vent and 07 Result: Comfort model</summary>
<h4 class="sub4">Fluent to MATLAB</h4>
<p class="tx">For the shortlisted designs, Fluent exported the coordinates, velocity components and temperature inside a 50&nbsp;mm shell around each cylinder. In MATLAB, I worked out the speed in each cell, then averaged the temperature and speed for each worker. I averaged them for each worker since one average for the whole canopy would hide the differences between seating positions. Around each cylinder, the shell values were weighted for head, chest and bottom at 25%, 35% and 40%.</p>
<div class="shots"><figure ><button type="button" class="ph cut" aria-label="Enlarge the data extraction shells"><img src="/images/canopy/setup-shells.webp" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Where the data came from</b>The data inside the 50&nbsp;mm shell around each cylinder went to MATLAB. Model: me</p>
</figure></div>
<div class="code"><pre><code>bottomPercent = 100 - inputs.headPercent - inputs.chestPercent;
avgTemp_K(i) = ( ...
    bottomPercent * zoneStats.bottom.avgTemp_K + ...
    inputs.chestPercent * zoneStats.chest.avgTemp_K + ...
    inputs.headPercent * zoneStats.head.avgTemp_K ) / 100;</code></pre>
<p class="cap"><b>↓ Averaging the shell for each worker</b>Code: me</p></div>
<h4 class="sub4">Feels-like temperature</h4>
<p class="tx">Since air temperature alone does not show how hot it feels, I also counted humidity and moving air. I used Steadman's apparent temperature, which the Australian Bureau of Meteorology also uses. <a href="#ch-references">[7]</a> <a href="#ch-references">[8]</a> Since it takes the local air speed from CFD instead of a weather station, the numbers are only for comparing the designs against each other.</p>
<div class="eq"><math display="block"><mi>AT</mi><mo>=</mo><msub><mi>T</mi><mi mathvariant="normal">a</mi></msub><mo>+</mo><mn>0.33</mn><mi>e</mi><mo>−</mo><mn>0.70</mn><mi>V</mi><mo>−</mo><mn>4.00</mn></math></div>
<p class="tx">where <math><msub><mi>T</mi><mi mathvariant="normal">a</mi></msub></math> is the local air temperature, <math><mi>V</mi></math> is the local air speed and <math><mi>e</mi></math> is the water vapor pressure, calculated from the relative humidity.</p>
<h4 class="sub4">Two-node body model</h4>
<p class="tx">I modeled the body as two parts, the core and the skin. <a href="#ch-references">[9]</a> Heat moves from the core to the skin by conduction and from the skin to the air by convection, and how fast it leaves depends on the air speed. The main comparison holds the core at its starting temperature and steps the skin forward one second at a time. As a check, a second run lets the core temperature change too, with metabolic heat added. The second run followed the same trend, and the change in average body temperature was small.</p>
<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge the two-node body model"><img src="/images/canopy/setup-twonode.webp" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The two-node body</b>Heat moves from the core to the skin by conduction, then from the skin to the air by convection, and faster air takes heat away faster. Diagram: me</p>
</figure></div>
<table class="rq">
<thead><tr><th>What</th><th>Formula</th><th style="width:auto">Note</th></tr></thead>
<tbody>
<tr><td class="r">Air speed</td><td class="t"><math><mi>V</mi><mo>=</mo><msqrt><msup><mi>u</mi><mn>2</mn></msup><mo>+</mo><msup><mi>v</mi><mn>2</mn></msup><mo>+</mo><msup><mi>w</mi><mn>2</mn></msup></msqrt></math></td><td>MATLAB, per cell in the shell</td></tr>
<tr><td class="r">Feels-like temperature</td><td class="t"><math><mi>AT</mi><mo>=</mo><msub><mi>T</mi><mi mathvariant="normal">a</mi></msub><mo>+</mo><mn>0.33</mn><mi>e</mi><mo>−</mo><mn>0.70</mn><mi>V</mi><mo>−</mo><mn>4.00</mn></math></td><td><math><msub><mi>T</mi><mi mathvariant="normal">a</mi></msub></math> in °C, <math><mi>V</mi></math> in m/s</td></tr>
<tr><td class="r">Water vapor pressure</td><td class="t"><math><mi>e</mi><mo>=</mo><mfrac><mrow><mi>RH</mi></mrow><mrow><mn>100</mn></mrow></mfrac><mo>×</mo><mn>6.105</mn><mo>×</mo><mi>exp</mi><mrow><mo>(</mo><mfrac><mrow><mn>17.27</mn><msub><mi>T</mi><mi mathvariant="normal">a</mi></msub></mrow><mrow><mn>237.7</mn><mo>+</mo><msub><mi>T</mi><mi mathvariant="normal">a</mi></msub></mrow></mfrac><mo>)</mo></mrow></math></td><td>In hPa, from relative humidity</td></tr>
<tr><td class="r">Heat each node holds</td><td class="t"><math><mi>C</mi><mo>=</mo><mi>f</mi><mo>⁢</mo><mi>m</mi><mo>⁢</mo><mi>c</mi></math></td><td><math><mi>f</mi></math> is the node’s share of body mass. <math><msub><mi>C</mi><mi mathvariant="normal">c</mi></msub></math> for the core, <math><msub><mi>C</mi><mi mathvariant="normal">s</mi></msub></math> for the skin</td></tr>
<tr><td class="r">Core to skin</td><td class="t"><math><msub><mi>Q</mi><mi mathvariant="normal">cond</mi></msub><mo>=</mo><mi>K</mi><mo>(</mo><msub><mi>T</mi><mi mathvariant="normal">c</mi></msub><mo>−</mo><msub><mi>T</mi><mi mathvariant="normal">s</mi></msub><mo>)</mo></math></td><td>Conduction. <math><msub><mi>T</mi><mi mathvariant="normal">c</mi></msub></math> is the core and <math><msub><mi>T</mi><mi mathvariant="normal">s</mi></msub></math> is the skin temperature</td></tr>
<tr><td class="r">Skin to air</td><td class="t"><math><msub><mi>Q</mi><mi mathvariant="normal">conv</mi></msub><mo>=</mo><msub><mi>h</mi><mi mathvariant="normal">c</mi></msub><mi>A</mi><mo>(</mo><msub><mi>T</mi><mi mathvariant="normal">s</mi></msub><mo>−</mo><msub><mi>T</mi><mi mathvariant="normal">a</mi></msub><mo>)</mo></math></td><td>Convection. <math><mi>A</mi></math> is the body surface area, 1.8 m²</td></tr>
<tr><td class="r">Convection coefficient</td><td class="t"><math><msub><mi>h</mi><mi mathvariant="normal">c</mi></msub><mo>=</mo><mo>{</mo><mtable columnalign="left"><mtr><mtd><mn>3.1</mn><mo>,</mo></mtd><mtd><mi>V</mi><mo>&lt;</mo><mn>0.2</mn></mtd></mtr><mtr><mtd><mn>8.3</mn><msup><mi>V</mi><mn>0.6</mn></msup><mo>,</mo></mtd><mtd><mn>0.2</mn><mo>≤</mo><mi>V</mi><mo>≤</mo><mn>4.0</mn></mtd></mtr></mtable></math></td><td><math><mi>V</mi></math> in m/s. <a href="#ch-references">[10]</a> <a href="#ch-references">[11]</a></td></tr>
<tr><td class="r">Core, main run</td><td class="t"><math><msub><mi>T</mi><mi mathvariant="normal">c</mi></msub><mo>=</mo><msub><mi>T</mi><mrow><mi mathvariant="normal">c</mi><mo>,</mo><mn>0</mn></mrow></msub></math></td><td>Held at the starting core temperature</td></tr>
<tr><td class="r">Skin, each step</td><td class="t"><math><msub><mi>T</mi><mi mathvariant="normal">s</mi></msub><mo>(</mo><mi>t</mi><mo>+</mo><mi mathvariant="normal">Δ</mi><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>T</mi><mi mathvariant="normal">s</mi></msub><mo>(</mo><mi>t</mi><mo>)</mo><mo>+</mo><mfrac><mrow><mo>(</mo><msub><mi>Q</mi><mi mathvariant="normal">cond</mi></msub><mo>−</mo><msub><mi>Q</mi><mi mathvariant="normal">conv</mi></msub><mo>)</mo><mi mathvariant="normal">Δ</mi><mi>t</mi></mrow><mrow><msub><mi>C</mi><mi mathvariant="normal">s</mi></msub></mrow></mfrac></math></td><td>Both runs</td></tr>
<tr><td class="r">Core, each step</td><td class="t"><math><msub><mi>T</mi><mi mathvariant="normal">c</mi></msub><mo>(</mo><mi>t</mi><mo>+</mo><mi mathvariant="normal">Δ</mi><mi>t</mi><mo>)</mo><mo>=</mo><msub><mi>T</mi><mi mathvariant="normal">c</mi></msub><mo>(</mo><mi>t</mi><mo>)</mo><mo>+</mo><mfrac><mrow><mo>(</mo><msub><mi>Q</mi><mi mathvariant="normal">met</mi></msub><mo>−</mo><msub><mi>Q</mi><mi mathvariant="normal">cond</mi></msub><mo>)</mo><mi mathvariant="normal">Δ</mi><mi>t</mi></mrow><mrow><msub><mi>C</mi><mi mathvariant="normal">c</mi></msub></mrow></mfrac></math></td><td>Second run only. <math><msub><mi>Q</mi><mi mathvariant="normal">met</mi></msub></math> is the metabolic heat, 80 W</td></tr>
<tr><td class="r">Average body</td><td class="t"><math><msub><mi>T</mi><mi mathvariant="normal">avg</mi></msub><mo>=</mo><mfrac><mrow><msub><mi>C</mi><mi mathvariant="normal">c</mi></msub><msub><mi>T</mi><mi mathvariant="normal">c</mi></msub><mo>+</mo><msub><mi>C</mi><mi mathvariant="normal">s</mi></msub><msub><mi>T</mi><mi mathvariant="normal">s</mi></msub></mrow><mrow><msub><mi>C</mi><mi mathvariant="normal">c</mi></msub><mo>+</mo><msub><mi>C</mi><mi mathvariant="normal">s</mi></msub></mrow></mfrac></math></td><td>Weighted by how much heat each node holds</td></tr>
</tbody>
</table>
<div class="code"><pre><code>for k = 2:nTime
    Qconv_W = hc_i * inputs.Askin_m2 * (Tskin - Tair_i);
    dTskin_dt = (inputs.Kcs_WK * (inputs.Tcore0_C - Tskin) ...
        - Qconv_W) / Cskin;
    Tskin = Tskin + dTskin_dt * inputs.dt;
    Tavg = (Ccore*inputs.Tcore0_C + Cskin*Tskin) ...
        / (Ccore + Cskin);
end</code></pre>
<p class="cap"><b>↓ Stepping the skin temperature, core held fixed</b><code>Kcs_WK</code> is <math><mi>K</mi></math>, <code>Askin_m2</code> is <math><mi>A</mi></math>, <code>Tcore0_C</code> is <math><msub><mi>T</mi><mrow><mi mathvariant="normal">c</mi><mo>,</mo><mn>0</mn></mrow></msub></math>, and <code>hc_i</code> and <code>Tair_i</code> are <math><msub><mi>h</mi><mi mathvariant="normal">c</mi></msub></math> and <math><msub><mi>T</mi><mi mathvariant="normal">a</mi></msub></math> for one worker. Code: me</p></div>
<table class="rq">
<thead><tr><th>Assumption</th><th>Value</th><th style="width:auto">Note</th></tr></thead>
<tbody>
<tr><td class="r">Relative humidity</td><td class="t">80%</td><td>Also ran 70% and 90%</td></tr>
<tr><td class="r">Starting core temperature</td><td class="t">37.0–37.2°C</td><td></td></tr>
<tr><td class="r">Starting skin temperature</td><td class="t">33–35°C</td><td></td></tr>
<tr><td class="r">Body mass</td><td class="t">75 kg</td><td></td></tr>
<tr><td class="r">Body surface area</td><td class="t">1.8 m²</td><td><a href="#ch-references">[10]</a></td></tr>
<tr><td class="r">Specific heat</td><td class="t">3470 J/kg·K</td><td></td></tr>
<tr><td class="r">Core / skin split</td><td class="t">90% / 10%</td><td>Share of body mass</td></tr>
<tr><td class="r">Core–skin conductance</td><td class="t">5.3 W/K</td><td><math><mi>K</mi></math> in the conduction term</td></tr>
<tr><td class="r">Metabolic heat</td><td class="t">80 W</td><td>Second run only. Also ran 70 W and 100 W. <a href="#ch-references">[10]</a></td></tr>
<tr><td class="r">Ride length</td><td class="t">30 min</td><td></td></tr>
<tr><td class="r">Time step</td><td class="t">1 s</td><td></td></tr>
</tbody>
</table>
<h4 class="sub4">Supporting results</h4>
<p class="tx">Based on the two-node model, I also checked the average body temperature. With the core held fixed, it followed the same trend as the skin temperature, but the differences were smaller because the core holds much more heat than the skin. When I let the core move, the proposed canopy also kept the skin and the average body temperature cooler than the current canopy at every speed I tested.</p>
<div class="shots fit"><figure style="--r:1.225"><button type="button" class="ph cut" aria-label="Enlarge the fixed-core average body temperature chart"><img src="/images/canopy/body-fixed.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Average body temperature, core held fixed</b>Chart: me</p>
</figure><figure style="--r:1.225"><button type="button" class="ph cut" aria-label="Enlarge the dynamic-core skin temperature chart"><img src="/images/canopy/skin-dynamic.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Skin temperature, core free to change</b>Chart: me</p>
</figure><figure style="--r:1.225"><button type="button" class="ph cut" aria-label="Enlarge the dynamic-core average body temperature chart"><img src="/images/canopy/body-dynamic.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Average body temperature, core free to change</b>Chart: me</p>
</figure></div>
</details>



## References

<p class="tx">[1] H.O.M.E (2025, Mar), <a href="https://drive.google.com/file/d/1NHBxynuCqPNA5ziNc2U6P9qPq8UcbuIT/">Risky Rides: A Report on the Transportation of Migrant Workers on Lorries</a>.</p>
<p class="tx">[2] <a href="https://isomer-user-content.by.gov.sg/287/f388494c-19c9-4d6f-a4a3-82d4e805865b/annex---accident-statistics.pdf">Statistics showing Number of Fatalities and Injured Persons On-board Lorries and Motor Vehicles in Road Traffic Accidents</a>.</p>
<p class="tx">[3] <a href="https://sso.agc.gov.sg/act/rta1961?ProvIds=P16-#pr126-">Road Traffic Act 1961, 2020 Rev Ed, s126(1) (Sing.)</a>.</p>
<p class="tx">[4] Channel News Asia (2023, Aug), <a href="https://www.channelnewsasia.com/today/big-read/big-read-transporting-migrant-workers-lorries-3709986">The Big Read: Transporting Migrant Workers on Lorries: Why can't we stop the unsafe practice after so long?</a></p>
<p class="tx">[5] [Video] CNA Insider (2021, July), Transporting our migrant workers: Can it be safer?</p>
<p class="tx">[6] Z. Fang, H. Liu, B. Li, M. Tan, and O. M. Olaide, Energy and Buildings (2018, Jan), <a href="https://www.sciencedirect.com/science/article/abs/pii/S037877881731592X">Experimental investigation on thermal comfort model between local thermal sensation and overall thermal sensation</a>.</p>
<p class="tx">[7] R. G. Steadman, <a href="https://journals.ametsoc.org/view/journals/apme/23/12/1520-0450_1984_023_1674_ausoat_2_0_co_2.xml">"A universal scale of apparent temperature,"</a> Journal of Climate and Applied Meteorology, vol. 23, no. 12, pp. 1674-1687, Dec. 1984.</p>
<p class="tx">[8] Bureau of Meteorology, <a href="https://www.bom.gov.au/products/IDN65179.shtml">"Apparent temperature,"</a> Australian Government Bureau of Meteorology. Accessed: Apr. 30, 2026.</p>
<p class="tx">[9] A. P. Gagge, J. A. J. Stolwijk, and Y. Nishi, <a href="https://www.scirp.org/reference/referencespapers?referenceid=1771700">"An effective temperature scale based on a simple model of human physiological regulatory response,"</a> ASHRAE Transactions, vol. 77, pp. 247-262, 1971.</p>
<p class="tx">[10] ASHRAE, <a href="https://www.ashrae.org/technical-resources/ashrae-handbook">"Thermal comfort,"</a> in ASHRAE Handbook: Fundamentals. Atlanta, GA, USA: ASHRAE.</p>
<p class="tx">[11] D. Mitchell, <a href="https://www.sciencedirect.com/book/9780408706520/heat-loss-from-animals-and-man">"Convective heat loss in man and other animals,"</a> in Heat Loss from Animals and Man: Assessment and Control, J. L. Monteith and L. E. Mount, Eds. London, U.K.: Butterworths, 1974.</p>
<p class="tx">[12] Karkousha, R., Mohamed, A., &amp; Ibrahim, A. (2021). Cross-legged sitting posture effect on lumbar proprioception in young adult.</p>
