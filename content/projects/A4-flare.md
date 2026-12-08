---
id: "A4"
slug: flare
title: "F.L.A.R.E"
kind: build
start: "2024-12"
end: "2025-01"
years: [2024, 2025]
archived: true
summary: "A prototype of a mobile app and responsive website that centralize information during disasters in Vietnam."
tags: ["UX design", "Figma", "social good"]
brief: |
  During Typhoon Yagi in Vietnam, most of the information was exchanged through Facebook posts, which were inefficient and easy to miss.

  For the final course of the Google UX Design Certificate on Coursera, I designed a cross-platform tool on my own to centralize information and improve coordination during disasters.

  The result is a high-fidelity prototype of a mobile app and a responsive website in Figma.
facts:
  type: "Course project, Google UX Design Certificate"
  role: "Solo designer"
  team: "Solo project"
  dates: "Dec 2024 to Jan 2025"
  tools: "Figma"
  deliverables: "Mobile app and responsive website prototype"
images:
  lead: /images/flare/desktop.png
---

## The problem

Vietnam was hit by Typhoon Yagi, one of the most dangerous typhoons in its history. During the disaster, the Vietnamese people showed their compassion and solidarity. However, most of the information was exchanged through Facebook posts, which were inefficient and easy to miss.

So my goal was to design a cross-platform tool that centralizes information and creates a clear communication channel between the government, individual volunteers and citizens in emergencies.

## Investigation

To further understand the problem, I analyzed the communication channels used during Typhoon Yagi, focusing on the common topics and content and on how information passed between official sources and citizens.

<table class="rq">
<thead><tr><th>Finding</th><th style="width:auto">Observations</th></tr></thead>
<tbody>
<tr><td class="r">Government and citizens worked together</td><td>The government shared information, tips and updates on its social media accounts, which individuals, private blogs and newspapers shared widely. Citizens posted about their local situations, and government agents watched these posts to send help where it was needed. Since preparation, rescue and supplies were joint efforts of the government, the military and citizens, citizens were a major source of information.</td></tr>
<tr><td class="r">Fast, real-time updates</td><td>Both citizens and the government updated information often, especially as the typhoon made landfall.</td></tr>
<tr><td class="r">Information and tips</td><td>Citizens from areas often hit by typhoons shared tips, such as how to reinforce windows and roofs, and advised volunteers on how to waterproof aid supplies and stop food from spoiling.</td></tr>
<tr><td class="r">SOS messages and aid</td><td>People who needed emergency help or evacuation posted about their situation on Facebook, and others shared the posts and commented with contacts for local volunteers. Volunteers also used Facebook to promote their projects and ask for more people and equipment.</td></tr>
<tr><td class="r">Shared stories of people helping</td><td>Videos and images of people helping each other, and of citizens and the government working together, were widely shared.</td></tr>
</tbody>
</table>

## The design

Based on this research, I decided to design a tool that works alongside the existing social media platforms as an additional layer of information, centralized and tailored for emergency communication. Since people often have only their phones during an emergency, I designed for mobile first and then expanded to desktop.

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge information architecture"><img src="/images/flare/ia.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Information architecture</b>This is the information architecture of the tool. Image: me</p>
</figure></div>

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge low-fidelity prototype"><img src="/images/flare/wireframes.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Low-fidelity prototype</b>These are the digital wireframes of the low-fidelity prototype. Image: me</p>
</figure></div>

The tool includes warning notifications, hazard information, SOS communication, a button that blinks the phone's flash as an SOS signal, and a survival database with articles. To give people information quickly, it also has a real-time map, aid requests, a community forum and a news page.

<div class="shots fit"><figure style="--r:0.48"><button type="button" class="ph cut" aria-label="Enlarge warning"><img src="/images/flare/warning.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Warning</b>The home screen counts down to the typhoon and warns people in the affected areas. Screen: me</p>
</figure><figure style="--r:0.481"><button type="button" class="ph cut" aria-label="Enlarge hazard information"><img src="/images/flare/hazard.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Hazard information</b>When the typhoon reaches Haiphong, the home screen shows the hazard information. Screen: me</p>
</figure><figure style="--r:0.489"><button type="button" class="ph cut" aria-label="Enlarge sOS message"><img src="/images/flare/sos.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ SOS message</b>People can send an SOS message to the operators. Screen: me</p>
</figure><figure style="--r:0.479"><button type="button" class="ph cut" aria-label="Enlarge real-time map"><img src="/images/flare/map.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Real-time map</b>The map shows the danger areas and the supply bases. Screen: me</p>
</figure></div>

<div class="shots fit"><figure style="--r:0.495"><button type="button" class="ph cut" aria-label="Enlarge aid requests"><img src="/images/flare/aid.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Aid requests</b>The support page lists the emergency bases and what they need. Screen: me</p>
</figure><figure style="--r:0.49"><button type="button" class="ph cut" aria-label="Enlarge community forum"><img src="/images/flare/forum.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Community forum</b>The forum is linked to the Facebook support group. Screen: me</p>
</figure><figure style="--r:0.479"><button type="button" class="ph cut" aria-label="Enlarge news"><img src="/images/flare/news.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ News</b>The news page collects articles about the typhoon. Screen: me</p>
</figure></div>

<div class="shots fit"><figure style="--r:1.78"><button type="button" class="ph cut" aria-label="Enlarge on desktop"><img src="/images/flare/desktop.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ On desktop</b>The tool also works as a responsive website on desktop computers. Screen: me</p>
</figure><figure style="--r:1.791"><button type="button" class="ph cut" aria-label="Enlarge hazard map"><img src="/images/flare/desktop-map.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Hazard map</b>This is the hazard map on desktop. Screen: me</p>
</figure></div>

<h3 class="sub">Design choices</h3>

I chose the red and yellow of the Vietnamese flag (#DA251D and #FFFF00) as the main accents, to give a sense of trust. I used safety orange (#FF6700) and dark red (#6A0000) only for emergency warnings, to make them feel urgent.

For the type, I needed an easy-to-read sans-serif that is widely used, works on many devices and supports Vietnamese, and that stays legible with high contrast on small screens. So I used Inter, from 8 px to 24 px.

## Takeaways

<p class="tx">This project let me revisit the concepts from the UX design program and go deeper into different approaches to UX design. I became more confident and efficient with Figma's design and prototyping features. Designing for social good also made me think about how I can use my skills to help others, and how to put users' needs first while addressing wider social issues.</p>
