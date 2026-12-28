# borjannn.github.io

My personal site, built with [Astro](https://astro.build). English is at `/`, Macedonian at `/mk/`. The “Remove AI slop” button switches off almost all of `src/styles/global.css`.

```
npm install
npm run dev      # preview while editing
npm run build    # check and build into dist/
```

| To change | Edit |
|---|---|
| Papers, projects, jobs, awards | `src/data/*.yaml`. Entries appear in file order; `featured: true` also puts one in the home page galleries |
| Other text, in both languages | `src/i18n.ts` |
| Contact address and profile links | `src/site.ts` |
| Photo | `src/assets/portrait.png`, with a transparent background |
| CV | `public/Borjan-Dimeski-CV.pdf` |

Every push to `main` publishes the site through GitHub Actions.
