# Football Press Tycoon

English · [简体中文](README.md)

A rented newsroom. A cat editor perched on a stack of phone books. And another newspaper to get out tomorrow.

This is a small browser game in development about running **Monday Sports**, a local sports paper. Follow leads, make calls, chase a scoop, choose your front page—and find out what readers, rival papers and football clubs make of it.

You can do careful reporting, write opinion pieces, keep an old transfer rumour alive, or fill a quiet day with a job advert the club never asked you to write. An offhand question might uncover a big story. A hard-earned interview might only fill a small column. The idea is to let your paper develop a personality through the choices you make.

> **Monday Sports: One step ahead of the facts.**

## Where things stand

The latest playable build is **v0.16.5, a three-day prototype**. The game is currently in Simplified Chinese.

- Interview sources, choose how to cover a story, and fill one lead slot and two smaller columns before the evening print run.
- Get letters from readers, citations from rival papers, and the occasional new contact or problem.
- Save material for later. On quiet days, you still have a paper to put together.
- Enjoy a chunky pixel-art office, an animated cat, office sounds and background music—and an actual newspaper to read at the end of each day.

Next up is **a complete first week**, reusing previously reviewed stories while improving their follow-ups and the decisions involved in keeping the paper running. There is a seven-day outline in the docs, but it is not in the playable build yet.

**English and Japanese versions may follow once the full first week is playable.** For now, the focus is on making that week fun in Chinese before taking on localization.

## How to play

Download and unzip this repository, then open this file in your browser:

**[outputs/足球新闻大亨-v0.16.5-编辑桌.html](outputs/足球新闻大亨-v0.16.5-编辑桌.html)**

It is a self-contained, offline HTML game. No installation, dependencies or local server needed. Images, fonts and the code that generates the audio are bundled into the file. Your browser may wait for your first click before allowing audio to play.

The HTML link on GitHub opens the file page, not the game itself; download it and open it locally. There is an in-game restart option if you want another go.

## Following development

Most working documents are in Chinese:

- [Current status and next steps](docs/当前状态-2026-11-14.md)
- [Seven-day outline](docs/reviews/七天排期草案-2026-11-14.md)
- [GAME_DESIGN.md](GAME_DESIGN.md): the kind of game we want to make, and the things we want to avoid.
- [MECHANICS.md](MECHANICS.md): what each version actually implements.
- [DECISIONS.md](DECISIONS.md) / [CHANGELOG.md](CHANGELOG.md): design decisions and changes.
- [HANDOFF.md](HANDOFF.md): a more detailed project guide, including stories that are still only on paper.

These documents include development history. Something that existed in an older version may not have been brought into the latest prototype yet. Check the current-status page and the relevant version notes when in doubt.

## Source and assets

The current source lives in `work/v16.5/`. The game uses HTML, CSS and JavaScript, with no large framework or backend.

To rebuild the playable file, run this from the repository root:

```sh
python3 work/v16.5/build.py
```

The existing automated checks use Node.js and its built-in modules; no npm install is needed:

```sh
node --check work/v16.5/combined.js
node work/v16.5/test.cjs
node work/v16.5/test-ui.cjs
```

The build reuses office visuals, audio and reference data from `work/v15/`, plus illustrations from `work/desk-preview/assets/`. The tests also use a few included files from earlier versions for comparison. Keep the directory structure intact: `work/v15/combined.js` is currently a real build dependency too.

Font sources and their supplied licenses are listed in the [font notes](work/v16.5/assets/FONTS.md). Concept art in the docs, including the newsroom keepsake photos, does not mean those features are already implemented.

## Say hello

This is a small project being made by a human creator (Cat) with AI assistants, one playtest and revision at a time. You do not need to be a football expert to try it. The editor is a cat, after all.

Feedback is welcome: **What made you want to follow a lead? Which article made you laugh? When did things feel repetitive—or leave you unsure what to click?** For bugs, the version, day and steps leading up to the problem are especially helpful.
