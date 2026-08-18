# Zeyu Ren Portfolio

A self-contained static port of [zeyuren.com](https://zeyuren.com), rebuilt for GitHub Pages. It includes the complete work index, all nine project pages, the About page, local copies of the Adobe-hosted media, and the original Vimeo embeds.

## Local development

Requires Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful commands:

```bash
npm run lint
npm run build
npm test
```

The static site is written to `dist/client`.

## Published with GitHub Pages

The project is configured for the public repository `renzeyu/works` and the site URL:

[https://renzeyu.github.io/works/](https://renzeyu.github.io/works/)

The included workflow builds and deploys every push to `main`. In the repository's **Settings > Pages**, the build source must be set to **GitHub Actions**.

The workflow preserves the `/works` repository base path in routes, scripts, styles, fonts, and media URLs.

## Contact form

GitHub Pages cannot run Adobe Portfolio's form backend. The About form now opens the visitor's email app and is configured for `hello@zeyuren.com` in `app/components/ContactForm.tsx`.

Verify that this address forwards to the correct inbox before publishing. If it does not, update the `contactEmail` constant in that file. A hosted form service such as Formspree can be wired in later without changing the page design.

## Media and fonts

- All 98 looping GIF animations were transcoded to browser-friendly H.264 MP4 with local posters.
- All four Adobe CCV videos were archived locally at 1920 x 1080 before the Adobe subscription is removed.
- The three Vimeo films remain Vimeo embeds.
- The largest still image has an AVIF delivery source with its original PNG retained as a fallback.
- Jost Variable replaces Adobe-licensed Futura PT so the site does not depend on an Adobe Fonts subscription.

All portfolio artwork and copy remain copyright Zeyu Ren.
