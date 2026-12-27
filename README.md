<h1 align="center">The Suburban Schemers</h1>
<p align="center">Five interactive fan pages for <em>Fun with Dick and Jane</em> (2005).<br>
Two jobs, one lawn, $400 million and a very bad day on television.</p>
<p align="center"><a href="https://guinacio.github.io/suburban-schemers/"><strong>Open the gallery</strong></a> · <a href="#run-it-locally">Run locally</a> · <a href="#how-it-works">How it works</a></p>

Dick Harper gets promoted. Jane quits her job to celebrate. By the end of his first television interview, they're both out of work. Then the landscapers come for the lawn.

Each page tells part of that story through a different object from the film. All five are available in the gallery; pick whichever one sounds like your idea of a good evening.

## Five ways in

| | What you do |
|:---:|:---|
| <a href="https://guinacio.github.io/suburban-schemers/01-repo-lawn/"><img src="design-lab/shots/web/01-moment.webp" width="430" alt="A massive roll of turf curling over the lawn, revealing bare soil and the repossession notice"></a> | **01 · [Repo Lawn](https://guinacio.github.io/suburban-schemers/01-repo-lawn/)**<br><br>Scroll and the landscapers roll up the turf under your feet. At 2 a.m., collect twelve squares of grass. By morning, the Harpers have a lawn again, in several different colours. |
| <a href="https://guinacio.github.io/suburban-schemers/02-live-in-five/"><img src="design-lab/shots/web/02-moment.webp" width="430" alt="A giant television teleprompter and a collapsing share price against red and broadcast blue"></a> | **02 · [Live in Five](https://guinacio.github.io/suburban-schemers/02-live-in-five/)**<br><br>Read Dick's teleprompter while Legal changes the lines. When it runs out of words, the interview is yours. Later, take the control room and decide what Jack reads on air. |
| <a href="https://guinacio.github.io/suburban-schemers/03-night-shift/"><img src="design-lab/shots/web/03-desktop.webp" width="430" alt="Nine different security-camera feeds beside an incident log and tape controls"></a> | **03 · [Night Shift](https://guinacio.github.io/suburban-schemers/03-night-shift/)**<br><br>Rewind a night's worth of security footage. Nine cameras follow the Harpers through a little 3D town, while a very tired guard keeps an incident log. The cameras share one clock. |
| <a href="https://guinacio.github.io/suburban-schemers/04-sign-here/"><img src="design-lab/shots/web/04-moment.webp" width="430" alt="Engraved portraits of Dick dressed as Cher and Jane dressed as Sonny on Section 4 of the bank form"></a> | **04 · [Sign Here](https://guinacio.github.io/suburban-schemers/04-sign-here/)**<br><br>Work your way through Form 51, a bank certificate for $400,000,000. Look for Dick and Jane's disguises in <a href="https://guinacio.github.io/suburban-schemers/04-sign-here/#s4">Section 4</a>, correct the replacement's printing mistakes and draw a signature (or let Jane do it). Your stroke shapes the final engraving. |
| <a href="https://guinacio.github.io/suburban-schemers/05-everything-must-go/"><img src="design-lab/shots/web/05-moment.webp" width="430" alt="The headlines, stickers and goods of a retail circular falling into a heap after its grid is sold"></a> | **05 · [Everything Must Go](https://guinacio.github.io/suburban-schemers/05-everything-must-go/)**<br><br>Buy the television, the menu, the letter E, even the cursor. Buy the grid and watch the layout fall apart. Whatever remains supplies the props for a ridiculous, scripted comedy caper. |

The pictures above are captures of the pages themselves. Night Shift uses WebGL; if the cameras cannot run on your browser, the incident log remains available.

## Sound

Turn on **Sound** in the gallery or an individual page. The setting starts off and is remembered in your browser. Browser playback may need a click or tap before it can begin.

The pages share *The Payment Is Due*, a 16-bar original instrumental funk cue, and their own interaction sounds: a tape winding, rolls of turf, a bank stamp, a till and coins. The score and effects are generated in the browser using Web Audio; no soundtrack download is needed. Sign Here has separate Music and Effects controls.

## Run it locally

The gallery in `design-lab/` is a static site. It needs **no npm install, API key, server application or build step**. With Git and Python 3:

```sh
git clone https://github.com/guinacio/suburban-schemers.git
cd suburban-schemers
python -m http.server 8123 --bind 127.0.0.1 --directory design-lab
```

Open <http://127.0.0.1:8123/>. On Windows, use `py` in place of `python` if that is your Python launcher.

For any other static host, use the contents of `design-lab/` as the site root. The repository's root React/Vite app is a separate, earlier prototype. It has a different Gemini-based scheme generator and is not the published gallery; its client-side key configuration is not suitable for public deployment.

## How it works

Each design is a separate HTML entry point, with its own layout, scripts and interaction. The gallery links them together. Fonts, images and the graphics libraries needed at runtime are included.

| Folder | What is inside |
|---|---|
| [`design-lab/01-repo-lawn/`](design-lab/01-repo-lawn/) | WebGL grass and sod, scroll-driven scenes, a canvas fallback and the nighttime turf puzzle |
| [`design-lab/02-live-in-five/`](design-lab/02-live-in-five/) | A timed typographic teleprompter, variable-font share price and editable broadcast lines |
| [`design-lab/03-night-shift/`](design-lab/03-night-shift/) | A Three.js town, nine synchronised viewpoints, tape playback and the guard's log |
| [`design-lab/04-sign-here/`](design-lab/04-sign-here/) | Procedural security-paper engraving, a proofing puzzle, a drawing pad and a printable certificate |
| [`design-lab/05-everything-must-go/`](design-lab/05-everything-must-go/) | A shop inventory tied to the CSS and DOM; a local, hand-written comedy generator |
| [`design-lab/shared/`](design-lab/shared/) | Procedural score and sound effects, sound controls and browser audio preferences |
| [`design-lab/shots/`](design-lab/shots/) | Desktop, mobile and interaction screenshots |

[Directions](design-lab/DIRECTIONS.md) records the concept and film references for each design. The live gallery's comedy generator uses local, hand-written variations; no AI service is connected to it.

## Credits

An unofficial tribute to Dean Parisot's *Fun with Dick and Jane* (2005), starring Jim Carrey and Téa Leoni. The graphics, illustrated portraits and fictional documents are made for these pages. The original procedural score and effects are not recordings from the film.

The repository's code is [MIT licensed](LICENSE). Three.js and the included fonts have their own licence notices alongside the assets. The film and its characters belong to their respective rights holders. No affiliation or endorsement is implied.
