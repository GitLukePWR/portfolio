# Portfolio

A personal site about data, automation and engineering in manufacturing.

The idea behind the design is **a tool you can use**. The hero takes three finished
orders, breaks them into parts and plans each part back from its order. Visitors
step through it, then select a part to see why it starts that day. The rest of the site uses the same visual language.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # lint, tests and production build
npm run preview  # serve the production build
```

Needs Node 22.12 or later.

## Make it yours

All the words live in `src/content`. You should not need to open a component.

| To change                                    | Edit            |
| -------------------------------------------- | --------------- |
| Name, links, headline, intro, story, contact | `profile.ts`    |
| Problems you work on, and how you think      | `experience.ts` |
| Skills, and which zone each one is in        | `skills.ts`     |
| Apprenticeships and what comes next          | `direction.ts`  |
| Public projects                              | `projects.ts`   |

**Before you share it**, fill in `name` and the three `links` in
`profile.ts`. The build lists anything still empty. Until then:

- Clear `name` and the page shows "Your Name". The placeholder never reaches the page title or metadata.
- An empty link shows as plain text, "Link to be added". It is never clickable.
- `siteUrl` is needed for link previews on LinkedIn and similar sites.

### Add a project

Add an entry to `projects` in `projects.ts`. Only the first three fields are
required. A heading appears only when its field has content.

```ts
{
  slug: 'my-project',
  title: 'What it is, in a few words',
  summary: 'One or two sentences.',
  problem: 'What was going wrong, and for whom.',
  approach: 'The shape of the solution.',
  technologies: ['Python', 'SQL'],
  decisions: [{ choice: 'What you chose', reason: 'Why, and what it cost' }],
  diagrams: [{ src: './my-project/flow.svg', alt: 'Describe it', width: 1200, height: 500 }],
  links: [{ label: 'Repository', href: 'https://…' }],
  lessons: ['What you would do differently'],
}
```

Put images in `public/my-project/`. The first project moves the section up the
page and adds it to the navigation. Each project has its own address, such as
`/#my-project`.

To see the finished layout, run `npm run dev` and open `/?sample`. That example
content is never part of a build.

### When Level 5 starts

In `direction.ts`, move the Level 5 stage to the first position. Set its `zone`
to `'practice'` and update `when` and `detail`. To remove the section, set
`show` to `false`.

## How it is built

React, TypeScript, Vite, Tailwind CSS and Motion. There is no backend.

```
src/
  content/     every word on the site, typed
  planner/     the code behind the hero: recipes, lead times, plan (with tests)
  sections/    one file per section of the page
  components/  header, hero graphic, furniture drawings, reveal effect, principle drawings
  styles.css   design tokens and base styles
  sections.css layouts that need more than utility classes
scripts/       prerendering, and the source of the link preview image
```

**The design system** is at the top of `styles.css`. Three fills carry meaning
everywhere: solid is settled, hatched is firming up, outlined is still open.
Orange marks something resolved.

**The hero** runs `src/planner/planner.ts` on the invented orders in `data.ts`.
One CSS variable, `--t`, moves from 0 to 3, and `planner-figure.css` works out
every position from it.

**The build** writes the finished page into `dist/index.html`, so it can be read
before any script runs, or with none at all.

## Deploy

The site is set up for GitHub Pages. Every push to the default branch runs
`.github/workflows/deploy.yml`, which lints, tests, builds and publishes. A
failed check stops the release, so the live site stays as it was.

This needs one setting, once: **Settings > Pages > Source > GitHub Actions**.

The live address is <https://gitlukepwr.github.io/portfolio/>. If it changes,
update `siteUrl` in `profile.ts`.

Any other static host works too. Run `npm run build` and upload `dist`.

## Fonts

[Special Gothic](https://github.com/AlistairMcCready/Special-Gothic) and
[DM Mono](https://github.com/googlefonts/dm-mono), both under the SIL Open Font
License and served from the site itself.
