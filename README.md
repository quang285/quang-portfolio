# Nguyen Duy Quang, portfolio

Personal portfolio site, built with [Astro](https://astro.build).

## Run it

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve the build
```

## Where things live

- `content/projects/`: one Markdown file per project page. Frontmatter sets the title, dates, facts box and images. `archived: true` sends a project to the Archive, and `hidden: true` keeps it off the site.
- `content/education/`, `content/experience/`: entries for the Home timeline.
- `src/data/site.ts`: name, intro lines, links and the "How I work" text.
- `src/pages/`: Home, Archive, CV and the project page template.
- `src/styles/global.css`: all styles.
- `public/images/`: photos and videos, grouped by page.
- `templates/archive-project.md`: starting point for a new archive page.

## Content

All text, photos and videos are © Nguyen Duy Quang and the project teams credited on each page, unless the caption says otherwise. Please don't reuse them without asking.
