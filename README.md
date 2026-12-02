# Its Just Crypto

Crypto news, minus the noise: hacks, new laws, politics and market moves, explained in plain English for students, young professionals, accountants and anyone curious about digital assets.

Live site: **[itsjustcrypto.com](https://itsjustcrypto.com)**

## What it is

A weekly, community-focused roundup of what is moving crypto. The page includes:

- a lead story and a "week in numbers" strip
- a story feed you can filter by topic (Politics, New laws, Markets, Hacks, For accountants), where each story ends with a **Why it matters to you** note and source links
- a to-scale chart of the year's biggest hacks
- a short glossary of the week's jargon, a quiz, and a "Coming up" diary
- links to join the community on Substack, Instagram and LinkedIn

## Project structure

| Path                | Purpose                                                                 |
| ------------------- | ----------------------------------------------------------------------- |
| `src/data.js`       | **This week's content**: stories, numbers, snapshot, hacks, quiz, diary |
| `src/App.jsx`       | The page itself, a React component styled with Tailwind CSS             |
| `src/styles.css`    | Base styles and shared classes                                          |
| `tailwind.config.js`| Design tokens: colours, fonts, radii                                    |
| `index.html`        | Page shell that loads the built files                                   |
| `assets/`           | Built CSS and JS. Committed so GitHub Pages can serve them directly     |
| `CNAME`             | Custom domain for GitHub Pages (`itsjustcrypto.com`)                    |

GitHub Pages serves the `main` branch as-is, so the built files in `assets/` must be committed.

## Publishing a new edition

1. Edit `src/data.js`: update `EDITION.weekOf`, the lead story, numbers, stories, hacks, quiz and diary.
2. Run `npm install` (first time only), then `npm run build`.
3. Commit `src/` and `assets/` to `main`. GitHub Pages redeploys automatically.

To preview locally, run `npm run build`, then `python3 -m http.server` and visit `http://localhost:8000`.

## Disclaimer

This is a personal project, kept as a working reference rather than professional advice. Always check the primary sources ([IASB](https://www.ifrs.org), [FASB](https://www.fasb.org), [AICPA](https://www.aicpa-cima.com)) before relying on anything here. Nothing on the site is financial advice. Views are the author's own and do not represent the position of any current or former employer.
