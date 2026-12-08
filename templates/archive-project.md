---
# ARCHIVE PROJECT TEMPLATE
# Copy this file to content/projects/NN-slug.md, fill it in, and delete these comment lines.
# Archive pages are shorter than the core pages (Canopy, exo). They keep the same voice rules
# from CLAUDE.md: plain full sentences, "we" for team work, "I" for your own part, no "I" in headings.
# Every sentence must trace to the source (report or old page). Leave a chapter out if the source has nothing for it.
id: "A0"            # A1, A2 ... keeps archive ids apart from the core projects
slug: example       # page lives at /work/example/
title: "Project title"
kind: build         # build | proposal | venture
start: "YYYY-MM"
end: "YYYY-MM"      # also sets the year shown in the Archive list
years: [YYYY]
archived: true      # keeps it off the Work list on Home and puts it in the Archive with an "Open" link
summary: "One line on what it is."
tags: ["tag one", "tag two"]
brief: |
  Paragraph 1: the problem, in one or two sentences.

  Paragraph 2: what the project was, who made it, and your part.

  Paragraph 3: the outcome, as the source states it.
facts:
  type: "Course project, Course name, University"   # shown in the header and the Archive "kind" column
  role: "Your role"
  team: "N people"          # or "Solo project"
  dates: "Mon to Mon YYYY"
  tools: "Tool, Tool"
  deliverables: "What was delivered"
images:
  lead: /images/slug/lead.jpg    # main photo at the top (shown square, so pick one that survives a square crop)
  detail: /images/slug/detail.jpg
---

## The problem

What the problem was and why it mattered, from the source.

So our goal was to ...

## Investigation

To understand the problem, we ... (research, audits, interviews, as the source describes).

<div class="shots"><figure><button type="button" class="ph cut" aria-label="Enlarge FIGURE NAME"><img src="/images/slug/FILE.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Figure title</b>One full sentence on what the image shows. Photo: our team</p>
</figure></div>

<table class="rq">
<thead><tr><th>Need</th><th>Value</th><th style="width:auto">Why</th></tr></thead>
<tbody>
<tr><td class="r">Requirement</td><td class="t">Value</td><td>Reason from the source</td></tr>
</tbody>
</table>

## The design

The ideas and the choice between them, from the source.

<!-- Two or more images in one row: use "shots fit" and give each figure its width/height ratio as --r -->
<div class="shots fit"><figure style="--r:1.5"><button type="button" class="ph cut" aria-label="Enlarge FIGURE ONE"><img src="/images/slug/ONE.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Figure one</b>One full sentence. Render: me</p>
</figure><figure style="--r:0.75"><button type="button" class="ph cut" aria-label="Enlarge FIGURE TWO"><img src="/images/slug/TWO.jpg" alt="" loading="lazy" decoding="async"></button>
<p class="cap"><b>↓ Figure two</b>One full sentence. Render: me</p>
</figure></div>

## Result

What was made and what it achieved, only as far as the source says.

## Takeaways

<p class="tx">Through this project, I ... (from the source's takeaways).</p>
