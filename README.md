# Sahil's Website
<img src="https://hackatime.hackclub.com/api/v1/badge/U05D9BJD4UC/project/Sahils-Website,website">
Personal portfolio and writing site built with React 18 and Vite 5.

## Run Locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, or serve that build locally with `npm run preview`.

## Project Structure

```text
src/
	App.jsx                   Route handling and the shared site shell
	entry-server.jsx          Renders a route to HTML for the build-time prerender
	components/               Navigation, command bar, project rows, seasonal particles, the 404 game
	data/
		pages/                  Content and metadata for the main site pages
		blogPages/              Blog post template and the (currently empty) post list
	lib/                      Navigation, GitHub and Hackatime data, Markdown, and <head> helpers
	pages/                    React views for each route
	index.css                 Shared styles
scripts/
	prerender.js              Build step: static HTML per route, sitemap, llms.txt
```

`npm run build` also runs `scripts/prerender.js`, which writes a static HTML file per route (`projects.html`, `about.html`, ...) with its own title, description, canonical URL, and JSON-LD. The page content in those files is rendered from the same React components the browser runs, so search engines and AI agents see real content without running JavaScript and the two can't drift apart. It also generates `sitemap.xml`, `llms.txt`, and `llms-full.txt` from `src/data/`. Per-route titles and descriptions live in `src/data/pages/metadata.js`.

The site uses client-side path routes such as `/home`, `/projects`, `/terminal`, `/play/<slug>`, `/pcb/<slug>`, and `/blog/<slug>`. `src/App.jsx` maps those paths to page components, and any link that starts with `/` changes the page without a reload. Keep content in `src/data/` and presentation/layout in `src/pages/` or `src/components/`.

## Features

- **Command bar**: press `/` or `Ctrl+K` (or the `cmd: /` button in the nav) and it lists the commands: `ssh`, `ls`, `play`, `view pcb`, `try`, `repo`, `open`, `mail`, `theme`, and `season`. Pick one to see what it can take, or just type, for example `ssh projects`, `play chess`, or `ls hardware`. The commands are built from the same data as the pages in `src/components/CommandBar.jsx`.
- **Shareable project sections**: the open tab on the projects page lives in the URL, such as `/projects?tab=hardware`.
- **Last push dates**: project rows show "pushed 2d ago" from one request to the public GitHub API (`src/lib/github.js`). If GitHub can't be reached, the notes are simply left out.
- **Hackatime hours**: project rows show a "56h logged" badge and the home page shows the all-time total and streak, from one request to Hackatime's public stats (`src/lib/hackatime.js`). Time is matched to a project by its repo name; other names it was tracked under go in that project's `hackatime` list in `src/data/pages/projects.js`. Projects with under an hour logged show no badge.
- **Latest commit**: projects marked `building` show the first line of their newest commit, skipping automatic backup commits and merges. That is one more GitHub request per in-progress project, cached for the browser session.
- **Demos on the site**: a project with an `embed` entry in `src/data/pages/projects.js` gets a page at `/play/<slug>` that runs the game through itch.io's embeddable player, and a project with a `pcb` list of KiCad files gets a board and schematic viewer at `/pcb/<slug>` (KiCanvas, reading the files straight from the repo). Both are `src/pages/DemoPage.jsx`, and the project's demo button opens that page instead of leaving the site. `upload` is the id from itch.io's "Embed game" link; it changes if a build is re-uploaded as a new file.
- **Terminal**: `/terminal` is a small shell over the same data (`src/pages/TerminalPage.jsx`). `help` lists the commands: `ls`, `cat`, `open`, `cd`, `neofetch`, `theme`, `season`, and a few unlisted ones. Tab completes names and the arrow keys walk through history.
- **Keyboard shortcuts**: `g` then a page's first letter jumps there (`g h` home, `g p` projects, `g a` about, `g b` blog, `g f` find me, `g t` terminal). `j` and `k` move down and up the project rows, and `Enter` opens the one in focus.
- **Page fades**: moving between pages fades the content area using the browser's View Transitions API (`src/lib/navigate.js`). Browsers without it, and visitors who ask for reduced motion, get an instant change.
- **Lost cursor**: the not-found page has a one-button jumping game drawn on a canvas (`src/components/LostCursor.jsx`). The best score stays in the browser.
- **Seasons**: an inline script in `index.html` sets `data-season` on `<html>` by date: winter (Dec 1 to Jan 5, snow), spring (Mar 20 to Apr 30, petals), summer (Jun 21 to Aug 31, fireflies), and autumn (Oct 1 to Nov 30, leaves). Colors and particle shapes live in `src/index.css`; particle counts in `src/components/SeasonParticles.jsx`. Type `season spring` in the command bar to preview one.

## Page Data

Files in `src/data/pages/` hold the content for the main pages. For example, edit `home.js` for the home-page title and description, `projects.js` for project rows and category tabs, and `about.js` for About-page sections. `navigation.js` controls the primary navigation links, and `metadata.js` controls browser tab titles.

## Blog

The blog is paused: `/blog` shows a "coming soon" page and `blogEntries` in `src/data/blogPages/index.js` is empty. `template.js` shows the shape of a post, and `src/pages/BlogPostPage.jsx` can render one at `/blog/<slug>` (supported Markdown: `##` sections, `###` subsections, paragraphs, `-` lists, and `>` quotes). The archive page that lists posts still needs to be rebuilt before the blog comes back.
