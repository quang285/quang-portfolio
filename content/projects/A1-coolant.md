---
id: "A1"
slug: coolant-filter
title: "Pneumatic CNC coolant filter"
kind: build
start: "2023-05"
end: "2023-06"
years: [2023]
archived: true
summary: "A mobile filter that cleans the coolant in CNC machines, designed during my internship at SMC."
tags: ["product design", "CAD", "pneumatics"]
brief: |
  This is a design for a mobile filter that cleans the coolant oil in CNC machines.

  I designed it on my own during my internship at SMC, to solve a problem in the factory and save the workers time and effort.
facts:
  type: "Internship project, SMC Corporation Vietnam"
  role: "Solo designer"
  dates: "May to Jun 2023"
  tools: "Autodesk Inventor"
  deliverables: "3D CAD model"
images:
  lead: /images/coolant/lead.jpg
  detail: /images/coolant/labeled.jpg
---

## The problem

CNC machines use a coolant oil to stop them from overheating while they machine parts. The oil picks up small fragments of metal, so after some time it has to be filtered to keep the machine working.

Each month, the workers have to stop the machine, open the oil tank, take the oil out and filter it, clean the tank, and pour the oil back in. This takes a lot of time, and across the whole factory it leads to a lot of lost revenue. Taking the oil out by hand also puts the workers' health at risk and raises the risk of an environmental emergency inside the factory.

So my goal was to design a filter that uses diaphragm pumps to filter the coolant automatically.

## Investigation

To understand the problem, I examined the CNC machines, how the coolant cycles through them and how they filter it. I also looked at the solutions already on the market, such as the Delfin industrial vacuum.

<div class="shots fit"><figure style="--r:1.182"><button type="button" class="ph cut" aria-label="Enlarge the belt with holes"><img src="/images/coolant/belt.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The belt with holes</b>The belt sends the larger fragments to a waste bin. Photo: me</p>
</figure><figure style="--r:1.058"><button type="button" class="ph cut" aria-label="Enlarge the waste bin"><img src="/images/coolant/waste-bin.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The waste bin</b>The larger fragments end up in the waste bin. Photo: me</p>
</figure><figure style="--r:1.31"><button type="button" class="ph cut" aria-label="Enlarge the coolant tank"><img src="/images/coolant/coolant-tank.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The coolant tank</b>The coolant carries the tiny fragments back to the tank, which fills up with them. Photo: me</p>
</figure></div>

<table class="rq">
<thead><tr><th>Need</th><th>Value</th><th style="width:auto">Why</th></tr></thead>
<tbody>
<tr><td class="r">Volume</td><td class="t">260 L</td><td>The largest CNC machine holds 260 L of oil in its tank</td></tr>
<tr><td class="r">Tank height</td><td class="t">About 30 cm</td><td>The tanks sit on the ground, under the main working chamber</td></tr>
<tr><td class="r">Time</td><td class="t">10–20 min</td><td>The target time to clean one machine</td></tr>
<tr><td class="r">Mobility</td><td class="t">Mobile</td><td>Workers have to be able to use it anywhere in the factory</td></tr>
<tr><td class="r">Power</td><td class="t">Compressed air</td><td>The factory has air outlets on the walls, while the power sockets are high up on the ceiling</td></tr>
<tr><td class="r">Maintenance</td><td class="t">Swappable filters</td><td>Filters can be changed or added, so one device can catch both large and tiny particles</td></tr>
</tbody>
</table>

## The design

Since the coolant contains industrial chemicals and both large and small solid particles, a normal pump would clog. So the device uses a diaphragm pump.

There were two ideas. The first works like a fish tank filter, cleaning the oil inside the machine's tank. It is faster to set up and filter, and it can run while the CNC machine is working. However, the oil is not fully taken out, so the tank cannot be cleaned and some fragments may stay behind. To filter everything, the pump also has to let large particles through, and anything larger than its limit can clog it, which adds risk and cost.

The second takes all the oil out and filters it outside the machine. The tank can then be fully cleaned, including scraping off the sticky dirt. However, it needs at least two internal tanks for the dirty and filtered oil, so it is bigger, and the CNC machine has to stop until the filtering is done.

## Result

Because of the time limit, I chose the fish-tank design and modeled it in Autodesk Inventor. I made two versions. One is made from shaped aluminum and other materials that are easy to find, and the other looks better but would be harder to manufacture.

<div class="shots fit"><figure style="--r:0.782"><button type="button" class="ph cut" aria-label="Enlarge the labeled model"><img src="/images/coolant/labeled.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The parts</b>The labels show the input and output hoses, the sealed tank with its filter bucket, the diaphragm pump and the FRL module for pneumatic control. Render: me</p>
</figure><figure style="--r:0.675"><button type="button" class="ph cut" aria-label="Enlarge the filter bucket"><img src="/images/coolant/exploded.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The filter bucket</b>The bucket lifts out of the sealed tank, and filter cloth can be placed inside it. Render: me</p>
</figure></div>

<div class="shots fit"><figure style="--r:0.585"><button type="button" class="ph cut" aria-label="Enlarge the first version"><img src="/images/coolant/lead.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The first version</b>This version uses shaped aluminum and other materials that are easy to find. Render: me</p>
</figure><figure style="--r:0.663"><button type="button" class="ph cut" aria-label="Enlarge the second version"><img src="/images/coolant/render-dark.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ The second version</b>This version looks better but would be harder to manufacture. Render: me</p>
</figure></div>

## Takeaways

<p class="tx">Through this project, I went through the design process myself, from examining the problem and researching the solutions on the market to defining the requirements and modeling the idea in 3D. I got to know the factory's machines and procedures, and I got better at Autodesk Inventor. I also applied what I learned in Fluid Mechanics, Dynamics and Pneumatics to this design.</p>
