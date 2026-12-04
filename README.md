# Reeahn Kim’s website

Source for <https://unchartedwhispers.github.io>, built with [Astro](https://astro.build) from the [Astro Keel](https://github.com/kpab/astro-keel) template.

## Run it locally

```sh
npm install
npm run dev
```

`npm run build` writes the static site to `dist/`, and `npm run preview` serves that build.

## Where things live

| What | File |
| --- | --- |
| Home page | `src/pages/index.astro` |
| Project pages | `src/content/projects/*.mdx` |
| Writing list (title, date, URL) | `src/content/writing.json` |
| About and CV | `src/pages/about/index.astro`, `src/pages/cv/index.astro` |
| Colors, fonts and layout | `src/styles/global.css` |
| Name, contact links and navigation | `src/consts.ts` |
| Images | `src/assets/` |
| StoryBridge project page, served as is at `/storybridge/` | `public/storybridge/` |

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it with GitHub Pages.

## License

The site code is adapted from Astro Keel and remains under the MIT License in `LICENSE`.
The page in `public/storybridge/` is built on the [Academic Project Page Template](https://github.com/eliahuhorwitz/Academic-project-page-template) and is licensed CC BY-SA 4.0, as its footer says.
The text, photographs and project images are © Reeahn Kim and collaborators and are not covered by that license.
The Nunchi example images are rendered from the [Multi-Illumination Dataset](https://projects.csail.mit.edu/illumination/) (Murmann et al., ICCV 2019), licensed CC BY 4.0.
