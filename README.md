# polypanel.github.io

The [PolyPanel](https://github.com/polypanel/polypanel) website, at
[polypanel.github.io](https://polypanel.github.io): a landing page in English and Arabic, and the
documentation, built with [Astro](https://astro.build/) and
[Starlight](https://starlight.astro.build/).

The documentation pages aren't kept here. They live in `docs/` in
[polypanel/polypanel](https://github.com/polypanel/polypanel), beside the code they describe, and
`npm run sync` copies them in before each build. Change a docs page there; change the landing pages
(`src/content/docs/index.mdx` and its Arabic twin in `ar/`), the sidebar (`astro.config.mjs`), and
the styles here.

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
