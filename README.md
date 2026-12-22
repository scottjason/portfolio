# Scott Jason Portfolio

![Scott Jason, an AI native senior staff software engineer](app/opengraph-image.jpg)

My portfolio: who I am, what I've worked on and how to reach me.

**[scottleejason.com](https://scottleejason.com)**

## Built with

- Next.js 16, React 19 and TypeScript
- Tailwind CSS 4
- Vercel

Every page is static. The animations are plain CSS, and they switch off for anyone who prefers reduced motion.

## Run it locally

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000). `npm run build` makes a production build and `npm run lint` checks the code.

## Where things live

| File | What it holds |
| --- | --- |
| `app/page.tsx` | Home |
| `app/about/page.tsx` | About |
| `app/experience/jobs.ts` | Every job on the Experience page: titles, dates, details and skills |
| `app/experience/roles.tsx` | The animated climb for several roles at one company |
| `app/site.ts` | Menu, email, social and resume links |
| `app/globals.css` | Colors and animations |
| `next.config.ts` | Security headers |

## Updating the resume

The PDF doesn't rebuild on its own:

1. Edit `resume/resume.html`.
2. Open it in Chrome and print it to PDF, with background graphics on.
3. Save it over `public/scott-jason-resume.pdf` and check that it still fits on one page.

## Deploying

Pushing to `main` deploys to Vercel.
