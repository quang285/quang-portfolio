---
id: "A5"
slug: moca
title: "MOCA app and website"
kind: build
start: "2024-07"
end: "2024-12"
years: [2024]
archived: true
summary: "A mobile app and website for an imaginary art museum, my first UX design project."
tags: ["UX design", "Figma", "usability testing"]
brief: |
  Art museums in Vietnam lack a consistent, high-quality platform for visitors to learn about art, and finding information and a convenient time to visit is hard.

  For my first UX design project, across the first five courses of the Google UX Design Certificate on Coursera, I designed a mobile app on my own for an imaginary art museum. In the sixth course, I came back to it and designed the website.

  The result is a high-fidelity prototype of the app and the website in Figma.
facts:
  type: "Course project, Google UX Design Certificate"
  role: "Solo designer"
  team: "Solo project"
  dates: "Jul to Dec 2024"
  tools: "Figma"
  deliverables: "Mobile app and website prototype"
images:
  lead: /images/moca/lead.png
---

## The problem

Art museums in Vietnam lack a consistent, high-quality platform for visitors to learn about art. Finding information and choosing a convenient time to visit is also hard. The museum in this project is entirely imaginary.

So my goal was to design a mobile app for an art museum that advertises its exhibitions and events, gives visitors the museum's information and lets them schedule a visit.

## Investigation

To understand the current state of art museums in Vietnam and nearby countries, I chose a qualitative research method. I ran a competitive audit and created personas, user journeys and user flows.

For the audit, I looked at the websites and apps of well-known contemporary and fine art museums in Vietnam, Thailand, Korea and China. The platforms were similar, but some important differences made some experiences more enjoyable than others.

<table class="rq">
<thead><tr><th>Difference</th><th style="width:auto">Observations</th></tr></thead>
<tbody>
<tr><td class="r">Knowledge hub</td><td>Some museums gave information about the artists and artworks on their platform, while others did not. At the National Museum of Modern and Contemporary Art in Korea, individuals and organizations can even rent the artworks.</td></tr>
<tr><td class="r">Ticket booking</td><td>Some museums let users book tickets online, while others only listed prices, so visitors had to buy tickets at the office. Some museums let visitors book a venue for private use.</td></tr>
<tr><td class="r">One platform</td><td>Some museums had all their features on their own platform, while others used Google Forms, Google Docs or WeChat for some of them. At MOCA Shanghai, the WeChat articles can keep foreigners out, since not all of them have an English version.</td></tr>
</tbody>
</table>

I also made two personas. Annie is a 53-year-old doctor with a PhD. She is from Hung Yen and works at a hospital in a small town near Hanoi and has two kids. The app would help her find exhibitions and workshops that suit her kids and the information she needs for her trip. Brandon is a 22-year-old university student from Hanoi, who lives alone in the city and works as a designer intern at an advertising firm. He loves going to museums alone or with friends, and the app would help him learn about the artworks and artists and schedule a visit at the hours he wants.

<div class="shots fit"><figure style="--r:0.963"><button type="button" class="ph cut" aria-label="Enlarge annie"><img src="/images/moca/annie.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Annie</b>Annie is a 53-year-old doctor who works near Hanoi. Illustration: from a library</p>
</figure><figure style="--r:0.835"><button type="button" class="ph cut" aria-label="Enlarge brandon"><img src="/images/moca/brandon.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Brandon</b>Brandon is a 22-year-old designer intern from Hanoi. Illustration: from a library</p>
</figure></div>

## The design

I started by sketching storyboards for the personas and paper wireframes for the important pages, and then built a digital wireframe and a low-fidelity prototype.

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge information architecture"><img src="/images/moca/ia.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Information architecture</b>This is the information architecture of the app. Image: me</p>
</figure></div>

<div class="shots fit"><figure style="--r:1.167"><button type="button" class="ph cut" aria-label="Enlarge storyboards"><img src="/images/moca/storyboard-1.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Storyboards</b>I sketched a storyboard for each persona. Sketch: me</p>
</figure><figure style="--r:1.077"><button type="button" class="ph cut" aria-label="Enlarge storyboards"><img src="/images/moca/storyboard-2.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Storyboards</b>I sketched a storyboard for each persona. Sketch: me</p>
</figure></div>

<div class="shots fit"><figure style="--r:1.702"><button type="button" class="ph cut" aria-label="Enlarge paper wireframes"><img src="/images/moca/paper-1.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Paper wireframes</b>I sketched paper wireframes for the important pages. Sketch: me</p>
</figure><figure style="--r:1.333"><button type="button" class="ph cut" aria-label="Enlarge paper wireframes"><img src="/images/moca/paper-2.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Paper wireframes</b>I sketched paper wireframes for the important pages. Sketch: me</p>
</figure></div>

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge low-fidelity prototype"><img src="/images/moca/wireframes.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Low-fidelity prototype</b>These are the digital wireframes of the low-fidelity prototype. Image: me</p>
</figure></div>

<h3 class="sub">Usability test</h3>

I ran a usability test on the low-fidelity prototype to get feedback on the user flow, and I adjusted the prototype based on what I found.

<table class="rq">
<thead><tr><th>Problem</th><th style="width:auto">What happened</th></tr></thead>
<tbody>
<tr><td class="r">The hamburger menu went unnoticed</td><td>The menu was not clear enough, so users often did not know it existed.</td></tr>
<tr><td class="r">The QR scan was ignored</td><td>When asked to find an artist by scanning a QR code, users went straight to the search button instead of the scan function in the footer.</td></tr>
<tr><td class="r">The exhibition card was unclear</td><td>There were no visual cues telling users to tap the card to get information and book tickets.</td></tr>
</tbody>
</table>

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge after the test"><img src="/images/moca/wireframes-after.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ After the test</b>This is the low-fidelity prototype after the adjustments. Image: me</p>
</figure></div>

<h3 class="sub">Design choices</h3>

I chose a black and white brutalist style with red accents, since it is simple and leaves room for the colorful images of the exhibitions and artworks. Brutalist architecture is common in contemporary art museums, and its raw style highlights a building's materials and function. I wanted to bring that feeling into the museum's platforms to highlight the content.

The palette uses #F9FBFF for the background, #111111 for outlines and shadows, and #F52802, #FF002F and #FF6666 as accents. I used Chivo, a minimalist typeface with geometric, squared forms, from 8 px to 24 px, since it adds to the roughness of the brutalist style. The cards are squares and rectangles with slight elevation, like the squares and shadows in brutalist buildings.

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge a card"><img src="/images/moca/card.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ A card</b>The cards look like squares and rectangles with slight elevation. Image: me</p>
</figure></div>

<div class="shots fit"><figure style="--r:0.495"><button type="button" class="ph cut" aria-label="Enlarge library"><img src="/images/moca/library.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Library</b>People can learn about artworks, artists and collections. Screen: me</p>
</figure><figure style="--r:0.485"><button type="button" class="ph cut" aria-label="Enlarge exhibition"><img src="/images/moca/exhibition.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Exhibition</b>The exhibition page shows the details and testimonials from visitors. Screen: me</p>
</figure><figure style="--r:0.5"><button type="button" class="ph cut" aria-label="Enlarge schedule"><img src="/images/moca/schedule.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Schedule</b>The calendar helps people plan the time of their visit. Screen: me</p>
</figure><figure style="--r:0.496"><button type="button" class="ph cut" aria-label="Enlarge home"><img src="/images/moca/home.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Home</b>The home page shows exhibitions and workshops. Screen: me</p>
</figure></div>

<h3 class="sub">The website</h3>

In the sixth course of the certificate, I came back to this project and designed a website. Since I had already done the empathize and define phases for the app, I went straight to the wireframes and mockups, and built a high-fidelity prototype.

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge website wireframe"><img src="/images/moca/web-wireframe.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Website wireframe</b>This is the digital wireframe of the website home page. Image: me</p>
</figure></div>

<div class="shots fit"><figure style="--r:1.405"><button type="button" class="ph cut" aria-label="Enlarge website home"><img src="/images/moca/web-home.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Website home</b>This is the home page of the website. Screen: me</p>
</figure><figure style="--r:1.405"><button type="button" class="ph cut" aria-label="Enlarge exhibition page"><img src="/images/moca/web-exhibition.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Exhibition page</b>This is an exhibition page on the website. Screen: me</p>
</figure></div>

## Takeaways

<p class="tx">This was my first UX design project. I went through the whole design cycle, from understanding user needs to storyboards, paper and digital prototypes, usability tests and high-fidelity mockups, and I learned many design principles that deepened my understanding of what makes a product user-friendly.</p>

<p class="tx">I also learned to consider the physical limits of different devices during the design. At first, I overlooked the camera notches on Android phones and the top bar on iPhones, which made parts of the design look awkward on some screens. Moving forward, I will plan for each device to keep the experience smooth on every platform.</p>
