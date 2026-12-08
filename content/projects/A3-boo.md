---
id: "A3"
slug: boo
title: "BOO!"
kind: build
start: "2024-04"
end: "2024-06"
years: [2024]
archived: true
summary: "A 2D top-down shooter prototype with a black and white doodle style, made in Unity."
tags: ["game design", "Unity", "playtesting"]
brief: |
  Boo! is a 2D top-down shooter game prototype with a black and white doodle theme, and its gameplay focuses on tactility and darkness.

  I made it on my own as the final project for the Game Design Studio class during my second semester at POSTECH, and it helped me learn Unity and the process of making a video game.

  I built two prototypes and tested the second one with three players. They liked the doodle art style and the jump-scares, and they asked for a better UI, an HP bar and a mini-map.
facts:
  type: "Course project, Game Design Studio, POSTECH"
  role: "Game designer and developer"
  team: "Solo project"
  dates: "Apr to Jun 2024"
  tools: "Unity, Envato Elements, Sketchbook Pro, Adobe Photoshop"
  deliverables: "Game prototype"
images:
  lead: /images/boo/in-game.png
---

## The story

A teenager is suddenly kidnapped into a cult's hideout. He wakes up with an AK47 and a flickering flashlight in his backpack, and he has to fight his way to freedom through the dark, in a house full of armed cultists.

## Investigation

After learning the basics of Unity and game making in the first half of the semester, I spent the second half applying them to make a mobile game. I decided to make a tactical shooter with horror elements, so I did secondary research on shooter and horror games on PC, console and mobile.

I wanted the game to make people scared of the unknown in the dark, while still feeling like a badass who can take on anything. My biggest inspirations were Darkwood, Rainbow Six Siege, Rainbow Six Extraction and Bullet Echo.

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge bullet Echo"><img src="/images/boo/bullet-echo.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Bullet Echo</b>Bullet Echo was one of my biggest inspirations for the game. Screenshot: Bullet Echo</p>
</figure></div>

<table class="rq">
<thead><tr><th>Genre</th><th style="width:auto">Findings</th></tr></thead>
<tbody>
<tr><td class="r">Tactical shooter</td><td>The games are strategic and action-oriented, and the goals are reached in a short time with more than one way to complete them. Gathering and denying intel plays a crucial role, and mistakes are very punishing, since actions are not reversible.</td></tr>
<tr><td class="r">Horror</td><td>Sound design plays a crucial role in the atmosphere, and the perspective and environment are narrow. The player lacks information about what's ahead and faces lots of surprise attacks, and the lighting and sounds build up to a set jump-scare scene.</td></tr>
</tbody>
</table>

## The design

Based on these games, I decided to make a top-down horror shooter with a destructible environment. I also chose fast rock-n-roll background music and put an emphasis on the sound design.

<table class="rq">
<thead><tr><th>Principle</th><th style="width:auto">How the game does it</th></tr></thead>
<tbody>
<tr><td class="r">Top-down</td><td>The player sees the map from above and controls the movement and rotation of the character</td></tr>
<tr><td class="r">Tactical</td><td>The player gets minimal information about the enemies</td></tr>
<tr><td class="r">Destructive</td><td>The indoor map has elements that the player can interact with and destroy</td></tr>
<tr><td class="r">Horror and action</td><td>The sound design, visuals and gameplay create the atmosphere</td></tr>
</tbody>
</table>

<div class="shots fit"><figure style="--r:2.196"><button type="button" class="ph cut" aria-label="Enlarge ideation image"><img src="/images/boo/idea-1.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Ideation</b>This image is from the ideation phase. Image: me</p>
</figure><figure style="--r:2.196"><button type="button" class="ph cut" aria-label="Enlarge ideation image"><img src="/images/boo/idea-2.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Ideation</b>This image is from the ideation phase. Image: me</p>
</figure><figure style="--r:1.783"><button type="button" class="ph cut" aria-label="Enlarge ideation image"><img src="/images/boo/idea-3.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Ideation</b>This image is from the ideation phase. Image: me</p>
</figure></div>

## Prototyping

Since the project was short, I drew the visuals in Sketchbook Pro and Photoshop to save time, and I used Envato Elements for the sound design. After the first prototype, I got feedback from the teachers and classmates. The look and atmosphere of the game had started to take shape, but the shoot and interact buttons were hard to reach, and the enemies had no AI yet.

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge sketches"><img src="/images/boo/sketches.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Sketches</b>I sketched the game's elements, such as the player, the knife enemy, the flash bang and the breakable walls and crates. Sketch: me</p>
</figure></div>

So in the second prototype, I added simple enemy AI and an auto-fire mode. I then used this version to gather feedback from outside the class.

## Testing

To understand how different types of gamers felt about Boo!, I had three students play it on a Samsung Tab S7. One studied computer science and two studied industrial engineering. I asked them what games they usually play, what they liked about Boo! and what I could improve.

<table class="rq">
<thead><tr><th>Question</th><th style="width:auto">What they said</th></tr></thead>
<tbody>
<tr><td class="r">Games they play</td><td>League of Legends, Overwatch, Mobile Legends, CS:GO and Valorant</td></tr>
<tr><td class="r">What they liked</td><td>The doodle art style, the black and white theme and the jump-scares</td></tr>
<tr><td class="r">What to improve</td><td>A better UI, a tablet that is easier to hold, a death animation and an HP bar, a mini-map for navigation, and a time limit and animations</td></tr>
</tbody>
</table>

From the players' side, the simple doodle style worked, but the game needed more visual elements, the buttons were hard to use, and mechanics such as a time limit, or a flashlight that only lights up when shooting, could make it more fun. From my side as the designer, the minimalist style made the assets simpler to create, but any new visual cues such as an HP bar had to keep the darkness and uncertainty at the core of the game. Players used to PC games found the UI harder and usually played with two fingers, while mobile shooter players were more familiar with the layout. So the atmosphere I wanted had been met, but the core gameplay and feedback loop needed more work.

Based on the feedback, I added some simple UI elements, with a layout inspired by other mobile shooter games.

<div class="shots fit"><figure style="--r:1.776"><button type="button" class="ph cut" aria-label="Enlarge the new UI"><img src="/images/boo/new-ui.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The new UI</b>These are the new UI elements I added after the feedback. Image: me</p>
</figure><figure style="--r:2.153"><button type="button" class="ph cut" aria-label="Enlarge in the game"><img src="/images/boo/in-game.png" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ In the game</b>This shows the new UI in the game. Screenshot: me</p>
</figure></div>

## Takeaways

<p class="tx">As a gamer who loves the storytelling in video games, I enjoyed this project, and it helped me understand game design. Watching the players interact with my game, and seeing it make them feel what I had planned, was a moment I enjoyed a lot as a gamer and a designer.</p>

<p class="tx">The project taught me programming, Unity and game design. I learned how to combine sound design, gameplay and visuals to build an atmosphere, and how to tell the player's view apart from the designer's view when reading feedback. The game still needs work, especially in the gameplay mechanics and visuals.</p>
