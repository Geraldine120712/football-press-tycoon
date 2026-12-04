# Football Press Tycoon

English · [日本語](README.ja.md) · [简体中文](README.zh-CN.md)

**A small browser game about running a football newspaper. The editor is a cat.**

A rented newsroom, a stack of phone books to reach the desk, and another issue to get out tonight. Welcome to **Monday Sports**.

Follow leads, call sources, chase a scoop, choose your front page—and see what readers, rival papers and football clubs make of it. Do careful reporting, write an opinion piece, keep a transfer rumour alive, or fill a quiet day with a job advert the club never asked you to write.

> Monday Sports: One step ahead of the facts.

**Current build: v0.16.5 · three playable days · Simplified Chinese · offline**

## What you do

Each morning brings a handful of leads. You have a limited number of interview arrangements, and some reporters will not get back until the afternoon. Decide which story deserves another call, which material to save, and what goes into one lead slot and two smaller columns.

In the evening, print the paper. Your choices can bring readers, rival coverage, new contacts or complaints—and give you something to follow tomorrow. The finished issues stay in your archive.

The fun is meant to come from finding an unexpected story and shaping a paper with its own personality. A cautious report is not automatically the best choice; an outrageous guess can turn out to be right. Sometimes a lovely interview barely sells. Sometimes an old rumour pays the bills.

Cash, readers, reputation, wages, rent, printing costs, ads and occasional freelance help give those editorial decisions a practical side. The economy is still being tuned.

## A look around

![The editing desk in v0.16.5](screenshots/newsroom-v0165.png)

**The editing desk.** Incoming leads and rival clippings sit beside interview assignments and editorial choices. The right-hand page shows the issue taking shape; the office and filing drawers sit on the left. The interface is currently in Chinese.

![Reporting materials grouped by source and time in v0.16.5](screenshots/reporting-v0165.png)

**Following a story over time.** New material can open new ways to cover a story—or lead somewhere else entirely. Editorial choices are grouped by when and how the information arrived, so earlier material stays usable without becoming one long list.

![A printed newspaper from v0.16.3](screenshots/newspaper-v0163.png)

**The paper you actually made.** This earlier v0.16.3 screenshot shows a quiet-day issue leading with a mock head-coach vacancy. The newspaper feature is retained in v0.16.5; this is a historical gameplay capture, not a newly translated interface.

## Play the prototype

Download this repository (**Code → Download ZIP**), unzip it, and open:

**[outputs/足球新闻大亨-v0.16.5-编辑桌.html](outputs/足球新闻大亨-v0.16.5-编辑桌.html)**

Use a desktop browser. No installation, local server or online account is needed to play. Images, fonts and the audio-generating code are bundled in the HTML file. Sound may wait for your first click because of browser autoplay rules.

Clicking the HTML link on GitHub opens the file page, not the game itself—download it and open it locally. There is an in-game restart option for another go.

## Where development is heading

The current prototype covers **three days**, including a quiet news day where saved interviews, commentary and recycled stories become useful. The next milestone is a **complete first week**, mostly reusing previously reviewed stories while improving their follow-ups and the choices involved in keeping the paper running.

**English and Japanese versions may follow once the full first week is playable.** For now, the game and working design documents remain in Chinese; this page and the Japanese overview are introductions, not a localized game build.

The seven-day schedule, longer character stories, achievements and keepsake photos in the docs are plans or concept material. They are not all in the playable build.

## How it is being made

This is a small project led by a human creator (Cat), developed with AI assistants. The creator leads game direction, editorial tone, playtesting and acceptance of changes. AI assistants contribute implementation, story drafts, debugging, tests and documentation; writing and mechanics are revised through playtests and close review.

One major iteration moved away from a rigid sequence of fact-checking questions toward a working newsroom: choosing what to pursue, discovering unexpected leads, changing the front page and seeing specific consequences. The current three-day build is a way to test whether those decisions are fun before expanding the content.

The target is a compact daily management sim with dry humor. Most people in this world speak normally. The absurdity comes from what happens, what gets printed, and what the editor does to fill tomorrow's paper.

## Technical notes

- **HTML, CSS and vanilla JavaScript**, without a large framework or backend.
- Authored stories and source responses in `content.js` and `scarcity.js`; state transitions and publication outcomes in `model.js`.
- Browser interface and newspaper rendering in `app.js`; material grouping and colleague notes in separate presentation modules.
- Local browser saves, archived editions, a pixel-art office and synthesized audio.
- A small Python build script bundles the game into a single offline HTML file. Node.js checks cover story conditions, state transitions and UI-related behavior; they do not replace browser playtests.

Current source: **`work/v16.5/`**. From the repository root:

```sh
python3 work/v16.5/build.py
node --check work/v16.5/combined.js
node work/v16.5/test.cjs
node work/v16.5/test-ui.cjs
```

Python's standard library and Node's built-in modules are sufficient; no npm install is needed. The build reuses approved office visuals, audio and reference data from `work/v15/`, plus illustrations from `work/desk-preview/assets/`. Tests also use a few included historical files for comparison. Keep the directory structure intact: `work/v15/combined.js` is currently a required input, even though the current combined file is generated.

Font sources and supplied licenses are listed in the [font notes](work/v16.5/assets/FONTS.md).

## Design notebook

The working documents remain in Chinese:

| Document | What it covers |
|---|---|
| [Current status](docs/当前状态-2026-11-14.md) | Implemented features, known issues and pending work |
| [Seven-day outline](docs/reviews/七天排期草案-2026-11-14.md) | A proposed schedule, story reuse and spending choices—not yet implemented |
| [GAME_DESIGN.md](GAME_DESIGN.md) | The intended experience and design boundaries |
| [MECHANICS.md](MECHANICS.md) | Actual mechanisms and conditions across versions |
| [DECISIONS.md](DECISIONS.md) | Important decisions and their reasons |
| [CHANGELOG.md](CHANGELOG.md) | Version history |
| [HANDOFF.md](HANDOFF.md) | A detailed project guide and unimplemented story drafts |

Historical notes describe their own versions. Older features and stories are not necessarily present in the latest prototype.

## Feedback welcome

You do not have to be a football expert. If you try it, the most useful things to hear are: **What made you want to follow a lead? Which article made you laugh? When did things feel repetitive—or leave you unsure what to click?**

For bugs, please include the version, day and steps leading up to the problem. Thanks for stopping by the newsroom.
