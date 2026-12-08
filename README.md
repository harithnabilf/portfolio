# harithnabil.me

My portfolio. Dark only, laid out the way apple.com lays out a product: big type, one idea per screen, the work as the picture.

Live at <https://harithnabil.me>.

## Pages

- `/` home: the stage photo with the headline and email, Ongoing (Baca Kuat, then Lintas), Latest win (Muat Tak?), a link to past work, and Education.
- `/work/` past work: every finished project, then open source.

## Change the content

Everything on the pages comes from five files in `src/data/`:

| File | What it holds |
|---|---|
| `site.ts` | Your name, the headline and the line under it, and the email written out under it (with a Copy button) |
| `projects.ts` | Every project. `ongoing: true` puts it at the top of the home page, marked Ongoing, in the order of the file; `highlight: true` adds one finished project after them; everything else is on the past work page, where `featured: true` gives a full-width tile. `event` links the event's name to its page, `award` shows a prize in orange, `note` adds a line under the buttons, `hidden: true` leaves a project off the site, and a `video` replaces the screenshot with a player |
| `opensource.ts` | Pull requests merged into other people's projects |
| `education.ts` | Schools on the home page, newest first, with their logos from `src/assets/edu/` |
| `socials.ts` | The icons in the top bar. To rename an account, change its `handle`; an empty handle hides it |

Screenshots live in `src/assets/work/`, video posters in `src/assets/now/`, the stage photos in `src/assets/me/`. Astro resizes them and serves WebP at build time, so drop in the full-size file. Videos go in `public/videos/`; compress them first (about 7 MB each now):

```sh
ffmpeg -i in.mp4 -map_metadata -1 -vf "scale=1280:-2" -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart public/videos/out.mp4
```

`public/og.png` is the picture shown when the link is shared. It shows the stage photo with "I'm Harith." baked in, so make a new one if the headline changes.

## Run it

```sh
npm install
npm run dev       # http://localhost:4321/
npm run build     # type-checks, then builds into dist/
```

## Deploy

Every push to `main` builds and deploys through GitHub Actions (`.github/workflows/deploy.yml`). In the repository's **Settings → Pages**, **Source** must be **GitHub Actions**.

## The domain

`harithnabil.me` is registered at Namecheap through the GitHub Student Developer Pack. It is free until 8 December 2027, then renews at Namecheap's normal price, so renew it before then or the site goes offline.

- DNS at Namecheap (**Domain List → Manage → Advanced DNS**): four `A` records for `@` (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) and a `CNAME` record for `www` pointing to `harithnabilf.github.io`.
- `public/CNAME` holds `harithnabil.me`. The build sees it and serves every page from the root of the domain; without it, links fall back to `/portfolio/`. Keep it.
- In **Settings → Pages**, the custom domain is `harithnabil.me` and **Enforce HTTPS** is on. GitHub issues and renews the certificate itself.
- `www.harithnabil.me` and the old <https://harithnabilf.github.io/portfolio/> both redirect here.
- Leave the `harithnabilf.github.io` repository without a custom domain. If it gets one, every `harithnabilf.github.io/<project>/` link redirects to that domain, including the project links on this site.

## Built with

Astro 7, plain CSS, Inter (on Apple devices the system's SF Pro is used instead) and Simple Icons. No client framework; the only script is the mobile menu.
