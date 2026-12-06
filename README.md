# polypanel.github.io

The [PolyPanel](https://github.com/polypanel/polypanel) website, at
[polypanel.github.io](https://polypanel.github.io): a landing page in English and Arabic, built
with [Astro](https://astro.build/), and the documentation, built with
[Starlight](https://starlight.astro.build/).

The documentation pages aren't kept here. They live in `docs/` in
[polypanel/polypanel](https://github.com/polypanel/polypanel), beside the code they describe, and
`npm run sync` copies them in before each build. Change a docs page there; change the rest here:

| Where | What |
| --- | --- |
| `src/pages/index.astro`, `src/pages/ar/index.astro` | The landing pages, both drawn by `src/components/Landing.astro` |
| `src/i18n.ts` | The landing pages' text, in English and Arabic |
| `src/code.ts` | The Rust samples on the landing pages |
| `src/layouts/Site.astro` | The landing pages' header and footer |
| `src/styles/site.css` | The landing pages' styles |
| `astro.config.mjs` | The docs' sidebar |
| `src/styles/polypanel.css` | The docs' colors and font |

## Working on the site

Clone both repositories side by side:

```sh
git clone https://github.com/polypanel/polypanel.git
git clone https://github.com/polypanel/polypanel.github.io.git
cd polypanel.github.io
npm install
npm run dev
```

To read the docs from somewhere else, set `POLYPANEL_DOCS` to that `docs/` folder.

## Deploying

The deploy workflow builds the site on every pull request and deploys it to GitHub Pages on every
push to `main`, by hand from the Actions tab, and whenever polypanel/polypanel's docs change on its
`main`. Pages must be turned on with "GitHub Actions" as its source. While polypanel/polypanel is
private, the `DOCS_TOKEN` secret must be a token that may read its contents.

## License

MIT, like PolyPanel. See [LICENSE.md](LICENSE.md).
