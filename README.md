# Salesforce Mastery Roadmap

A free, self-paced study plan that takes you from Salesforce basics to three certifications (Platform
Administrator, Platform Developer and Agentforce Specialist), plus an optional MuleSoft track.

**Live:** [prashantsinha.dev/roadmaps/salesforce](https://prashantsinha.dev/roadmaps/salesforce)

It's a single static web page. There's no account, no server and no tracking: your progress is saved in your
own browser.

| Dark | Light |
| --- | --- |
| ![The roadmap home in dark mode: a sidebar menu, the headline "Learn Salesforce properly, one week at a time", and a winding trail of numbered weeks with exam flags.](assets/screenshot-dark.jpg) | ![The same home screen in light mode, on warm paper with crimson accents.](assets/screenshot-light.jpg) |

## What's inside

- **Home**: a trail map of every week with your position, exam flags, a weekly study-day streak and your next
  three tasks.
- **Roadmap**: 31 core weeks plus 4 optional MuleSoft weeks. Each week has a goal, a plain-words summary, a
  checklist (videos, Trailhead, builds, superbadges) and an interview question. There are no deadlines: mark a
  week finished when you understand it.
- **Course**: 26 illustrated chapters, each with an everyday analogy, diagrams, the habit most developers get
  wrong, a worked example and a two-question quiz.
- **Video guide**: two free full-length masterclasses split into timestamped chapters and mapped to the course.
- **Interview prep**: questions by module with answers on click, and a quiz per module.
- **Projects**: 18 portfolio projects, from beginner to expert, with steps, hidden hints, acceptance criteria
  and a README template.
- **Certifications**: exam weights and what to certify next.
- **Beyond the exams**: MuleSoft, Tableau, Heroku, Slack and more.

## Your progress

Progress is stored in `localStorage` in the browser you use. To move it to another device or browser, open
**Home → Your progress lives in this browser**, copy a backup code (or download a backup file), and restore it
on the other device. Clearing your browser's site data deletes your progress, so keep a backup.

## Part of prashantsinha.dev

This roadmap is one of three projects that make up prashantsinha.dev. Each has its own repository and Vercel
project.

| Project | Address |
| --- | --- |
| Main site | [prashantsinha.dev](https://prashantsinha.dev) |
| Portfolio | [portfolio.prashantsinha.dev](https://portfolio.prashantsinha.dev) ([repo](https://github.com/prashantsinha3698/portfolio)) |
| **This roadmap** | [prashantsinha.dev/roadmaps/salesforce](https://prashantsinha.dev/roadmaps/salesforce) |

The roadmap has no domain of its own. The main site forwards `/roadmaps/salesforce` to this project's
Vercel deployment, so learners stay on prashantsinha.dev. That has a few consequences here:

- **Icons use root paths** (`/favicon.ico`, `/avatar.svg`, and `/icon.png` for iPhone home screens, which need a PNG). Under prashantsinha.dev they load the main site's
  icons, which are the same as the portfolio's. On this project's own `vercel.app` address they load the copies
  in this repo.
- **`<link rel="canonical">`** points at the prashantsinha.dev address, so search engines don't index the
  `vercel.app` copy separately.
- **The look matches the other two sites**: the colour tokens at the top of `src/style.css` and the
  "BRAND LAYER" at the end of it.
- **Light and dark** are stored under the `theme` key, which the main site uses too, so the choice carries
  across. Dark is the default.

## Run it locally

You need Python 3 (already on macOS and most Linux).

```bash
python3 build.py --serve
```

This rebuilds `index.html` from `src/`, starts a small local web server and opens http://localhost:8000.
Press Ctrl+C to stop it; `--port=8766` picks another port (8766 is the one the main site expects in
development).

`python3 build.py` on its own only rebuilds `index.html` and prints its size.

## Edit the content

Never edit `index.html` by hand: it's generated. Edit the files in `src/`, then run `python3 build.py` and
commit the new `index.html` with your change.

| File | What it holds |
| --- | --- |
| `src/head.html` | `<head>`: meta tags, fonts, icons, canonical URL, theme start-up script |
| `src/shell.html` | Page layout and static text |
| `src/style.css` | All styles, light and dark |
| `src/data-core.js` | Weeks, exams, Trailhead trails, library links, course parts |
| `src/data-videos.js` | Video chapters and the video guide |
| `src/ch-a.js` … `src/ch-g.js` | The 26 chapters |
| `src/interview.js` | Interview questions and module quizzes |
| `src/projects.js` | Portfolio projects |
| `src/explore.js` | Beyond-the-exams topics |
| `src/career.js` | Job-skill coverage and the certification roadmap |
| `src/site.js` | Author name and links for the footer |
| `src/app.js` | Rendering, menu, progress, streaks, theme toggle and routing |
| `build.py` | Joins everything in `src/` into `index.html` |
| `favicon.ico`, `avatar.svg`, `icon.png` | Site icons, the same files as prashantsinha.dev and the portfolio (`icon.png` is only the Apple touch icon) |
| `assets/` | Screenshots for this README |
| `.vercelignore` | Which files Vercel publishes: only `index.html` and the icons. Add a file here if the page starts loading it |

Once the GitHub repository exists, put its address in `repo` in `src/site.js` so the footer links to it.

## Deploy

1. Push this repository to GitHub.
2. On [vercel.com/new](https://vercel.com/new), import it. Set the framework preset to **Other**, leave the
   build command empty, and deploy. Vercel serves the committed `index.html` as it is.
3. Don't add a domain. Copy the `*.vercel.app` address and set it as `SALESFORCE_ROADMAP_ORIGIN` in the main
   site's Vercel project. The main site serves it at `/roadmaps/salesforce`.

After that, every push to `main` updates the live roadmap. The main site doesn't need a redeploy.

## Credits

Built with help from Claude. Video lessons belong to their creators and are linked, not copied. This is an independent study guide, not
affiliated with or endorsed by Salesforce, Inc. Salesforce, Trailhead, Agentforce, MuleSoft, Slack and Tableau
are trademarks of Salesforce, Inc.

## License

[MIT](LICENSE) © 2026 Prashant Sinha.
