# Salesforce Mastery Roadmap

A free, self-paced study plan that takes you from Salesforce basics to three certifications (Platform Administrator, Platform Developer and Agentforce Specialist), plus an optional MuleSoft track.

It is a single static web page. There is no account, no server and no tracking: your progress is saved in your own browser.

## What's inside

- **Home**: a trail map of every week with your position, exam flags, a weekly study-day streak and your next three tasks.
- **Roadmap**: 31 core weeks plus 4 optional MuleSoft weeks. Each week has a goal, a plain-words summary, a checklist (videos, Trailhead, builds, superbadges) and an interview question. There are no deadlines: mark a week finished when you understand it.
- **Course**: 26 illustrated chapters, each with an everyday analogy, diagrams, the habit most developers get wrong, a worked example and a two-question quiz.
- **Video guide**: two free full-length masterclasses split into timestamped chapters and mapped to the course.
- **Interview prep**: questions by module with answers on click, and a quiz per module.
- **Projects**: 18 portfolio projects, from beginner to expert, with steps, hidden hints, acceptance criteria and a README template.
- **Certifications**: exam weights and what to certify next.
- **Beyond the exams**: MuleSoft, Tableau, Heroku, Slack and more.

## Your progress

Progress is stored in `localStorage` in the browser you use. To move it to another device or browser, open **Home → Your progress lives in this browser**, copy a backup code (or download a backup file), and restore it on the other device. Clearing your browser's site data deletes your progress, so keep a backup.

## Run it locally

You need Python 3 (already on macOS and most Linux).

```bash
python3 build.py --serve
```

This rebuilds `index.html` from `src/`, starts a small local web server and opens http://localhost:8000 in your browser. Press Ctrl+C to stop it; `--port=8080` picks another port.

`python3 build.py` on its own only rebuilds `index.html` and prints its size; it doesn't open anything. You can also just double-click `index.html` to open it.

## Edit the content

Never edit `index.html` by hand: it is generated. Edit the files in `src/`, then run `python3 build.py`.

| File | What it holds |
|---|---|
| `src/shell.html` | Page layout and static text |
| `src/style.css` | All styles (light and dark) |
| `src/data-core.js` | Weeks, exams, Trailhead trails, library links, course parts |
| `src/data-videos.js` | Video chapters and the video guide |
| `src/ch-a.js` … `src/ch-g.js` | The 26 chapters |
| `src/interview.js` | Interview questions and module quizzes |
| `src/projects.js` | Portfolio projects |
| `src/explore.js` | Beyond-the-exams topics |
| `src/career.js` | Job-skill coverage and the certification roadmap |
| `src/site.js` | Your name and links for the footer |
| `src/app.js` | Rendering, menu, progress, streaks and routing |
| `favicon.ico`, `favicon.svg`, `apple-touch-icon.png` | Site icons |
| `assets/` | Screenshots or images for the README |

Put your name, LinkedIn and repository link in `src/site.js` before you publish.

## Where it lives

The live address is **prashantsinha.dev/roadmaps/salesforce**. This repo deploys to its own Vercel project,
and the main site (`prashantsinha.dev`) proxies that path to it with a rewrite. So:

- Icons are inlined into `index.html` by `build.py`, because relative URLs would break under `/roadmaps/salesforce`.
- `<link rel="canonical">` points at the prashantsinha.dev address, so search engines don't index the `vercel.app` copy.
- The look matches prashantsinha.dev and the portfolio (tokens at the top of `src/style.css`, plus the "BRAND LAYER" at the end).
- Light/dark is stored under the `theme` key, shared with the main site. Dark is the default.

## Deploy

**Vercel**: push this repository to GitHub, then on vercel.com choose *Add New → Project*, import the repository, set the framework preset to *Other*, leave the build command empty and deploy. Vercel serves `index.html` as it is.

**GitHub Pages**: in the repository's *Settings → Pages*, deploy from the `main` branch, root folder.

After editing `src/`, run `python3 build.py` and commit the new `index.html` with your change.

## Credits

Built with help from Claude. Video lessons belong to their creators and are linked, not copied. This is an independent study guide, not affiliated with or endorsed by Salesforce, Inc. Salesforce, Trailhead, Agentforce, MuleSoft, Slack and Tableau are trademarks of Salesforce, Inc.
