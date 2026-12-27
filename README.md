# yanxy.xyz

Personal website of Xinya Yan: research, projects, experience and photography.

The homepage is a single static page, `public/index.html`, and Notes are static pages in `public/notes`. It is built in a separate local project and copied here with the full-size gallery photos in `public/assets/photos` and the link preview image `public/social.jpg`. `next.config.js` serves it at `/`. The Next.js app only provides the not-found page and the Vercel build.

## Update the site

1. Rebuild the page in the local project (`node build.mjs`, then `node build.mjs --check`).
2. Run `node tools/release.mjs <this repo>/public` in the local project. It copies the homepage, gallery photos, link preview image and Notes (`public/notes`).
3. Run `yarn build` and `yarn start`, then check http://localhost:3000.
4. Commit and push to `main`. Vercel deploys `main` to production.

The original layout came from [BartoszJarocki/cv](https://github.com/BartoszJarocki/cv) (MIT). None of its code is used now.
