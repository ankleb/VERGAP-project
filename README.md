# VERGAP project website

Source of the public website of **VERGAP — Verse, Grammar, Pedagogy**
(MSCA Postdoctoral Fellowship, University of Hamburg, 2026–2028, grant No. 101283632).

Published at: <https://ankleb.github.io/VERGAP-project/>

## What this repository is (and is not)

- It **is** the project website: the research sections (author, text and
  edition, Gaṇapāṭha Concordance), research notes, outputs, news, and links.
- It is **not** where the edition or transcriptions live. Those are in
  [ankleb/VERGAP](https://github.com/ankleb/VERGAP) and shown by the
  Saktumiva2/TST viewer. This site only **links** to them, through
  `_data/text_links.yml`. Updating the XML never rebuilds this website.
- Do not copy XML files, TEI content or comparative datasets into this repository.

## How publishing works

Every push to `main` is built and published automatically by
`.github/workflows/deploy.yml` (about a minute). Progress: the **Actions** tab on GitHub.
Pushes to other branches are only built, to check that nothing is broken.

The site is built with a script rather than GitHub's built-in Jekyll because the
bibliography plugin (jekyll-scholar) is not allowed in the built-in build.

One-time setup on GitHub: **Settings → Pages → Source: GitHub Actions**.

## Where things are

The menu has six sections. Each section is a folder in `_pages/`:

| Menu | Folder | Pages |
|---|---|---|
| Prakāśavarṣa | `_pages/prakasavarsa/` | introduction, identity, *Laghuṭīkā*, verses in the anthologies |
| Gaṇapāṭhavivṛti | `_pages/gpv/` | introduction, the Gaṇapāṭha and its sources, edition and transcripts, method (with `method/saktumiva.md` and `method/tst.md`), teaching technical knowledge, lexical case studies |
| Gaṇapāṭha Concordance | `_pages/concordance/` | introduction, texts by date and school, the concordance |
| Research | `_pages/research/` + `_notes/` | research notes, outputs, research bibliography |
| News | `_pages/news/` + `_posts/` | news, conference |
| About | `_pages/about/` | project and funding, researcher, contact, about this site (use of AI) |

| What | Where |
|---|---|
| Menu (order, names, drop-downs, third level) | `_data/menu.yml` |
| Links to the edition and transcriptions | `_data/text_links.yml` |
| Home page text and title | `_pages/index.md` |
| Research notes | `_notes/YYYY-MM-DD-title.md` |
| News items | `_posts/YYYY-MM-DD-title.md` |
| Research bibliography | `_bibliography/references.bib` |
| Your own outputs (Outputs page) | `_bibliography/outputs.bib` |
| Images | `assets/img/` |
| Fonts (Luciole, Noto Sans Sharada) and their licences | `assets/fonts/` |
| Site title, funding texts, citation style | `_config.yml` |
| Look and feel: colours and fonts (first block) | `assets/css/style.scss` |
| Logo (gaṇa traced from the Śāradā manuscript), tab icon, link-preview image | `assets/img/logo/`, `assets/img/og-image.png` |
| Page templates | `_layouts/`, `_includes/` |
| Forwarding pages for old addresses (e.g. `/project/`) | `_pages/redirects/` |

## Adding a page to the menu

1. Create the Markdown file in the section's folder, with `title:` and
   `permalink:` (its address) in the front matter.
2. Add it to `_data/menu.yml` under the section's `children:`. To put it one
   level lower (like Saktumiva2 under Method), add it under that page's own
   `children:`.
3. A planned page without text: add `empty: true` both in its front matter
   and in `menu.yml`. The menu then shows it in grey with "(planned)".

## Adding or editing verses (Prakāśavarṣa)

The verses live in data files, one entry per verse:
`_data/verses/anthologies.yml` and `_data/verses/laghutika.yml`.
Each entry has `n` (the number), `metre`, `text` (one line per half-verse),
`translation`, and optionally `notes`, `variants`, `sources`, `sternbach`,
`parallels`, `witnesses`. Use `<i>…</i>` for italics and `<sup>1</sup>` for a
note number. The page layout comes from `_includes/verse.html`.

Enter the Sanskrit in Roman transliteration only. The switch above the verses
(Roman, Devanāgarī, Śāradā) converts it in the visitor's browser; the code is in
`assets/js/site.js`. You can put spaces between words ("evam eva", "suduḥsaho
'nalaḥ"): Devanāgarī and Śāradā close them up wherever the letters join.

## Writing a research note

Create `_notes/2027-03-15-short-title.md`:

```markdown
---
title: Verses attributed to Prakāśavarṣa in the anthologies
description: One-line summary shown in the list
references: true            # only if you cite anything
---

Text, with citations such as {% cite key -l 45 %}.
```

It appears under Research → Research notes, at
`/research/notes/2027/short-title/`, and in the notes RSS feed
(`/research/notes/feed.xml`). It never appears in News.

## Writing a news item

Create `_posts/2027-03-15-short-title.md` the same way (title, description).
News is for announcements: changes to the site, new publications, events.

## Updating a page

Edit the Markdown file. Change `last_updated:` in the front matter when you
revise the text. Text still to be written is marked `TODO`.

## Citations

Put BibTeX entries in `_bibliography/references.bib`. Give each entry ONE
keyword so it appears in the right section of the Research bibliography:

| Keyword | Section |
|---|---|
| `prakasavarsa` | Prakāśavarṣa |
| `gpv` | The Gaṇapāṭhavivṛti |
| `ganapatha` | The Gaṇapāṭha |
| `didactics` | Didactics of technical knowledge in Sanskrit |
| `tools` | Tools and methods |

for example `keywords = {didactics}`. An entry without one of these keywords
can still be cited, but is not listed on the bibliography page. To add a
section, copy a block in `_pages/research/bibliography.md`.

In a page, write
`{% cite key %}` or `{% cite key -l 45 %}` (page number). Pages with
`references: true` in their front matter get a reference list automatically.
The style (`chicago-author-date`) is set under `scholar:` in `_config.yml`.

Note: in `.bib` files, a line starting with `%` is not a safe comment if it
contains `@`. Keep example entries out of `.bib` files.

## Adding an output

On the Zenodo record: **Export → BibTeX**. Paste into `_bibliography/outputs.bib`
and add one keyword so it appears under the right heading on the Outputs page:

```bibtex
@misc{vergap-edition-v1,
  author    = {Surname, Firstname},
  title     = {Gaṇapāṭhavivṛti: provisional critical edition},
  year      = {2027},
  publisher = {Zenodo},
  version   = {v1.0},
  doi       = {10.5281/zenodo.0000000},
  keywords  = {deliverable}
}
```

Keywords: `deliverable` (data releases and archives), `publication`, `talk`, `earlier`.

## A witness that is not public yet

In `_data/text_links.yml`, leave out `url:` and `source_file:` and write a
`status:` line instead (see the Wai manuscript). The site then shows the
status text in place of a link.

## "Last updated" dates of the edition and transcriptions

Shown next to each link. They are fetched live from GitHub in the visitor's
browser (`assets/js/site.js`), so they are always current without rebuilding the site.

## Previewing locally (optional)

Requires Ruby. Then:

```bash
bundle install
bundle exec jekyll serve
```

and open <http://localhost:4000/VERGAP-project/>.

## Licence

The website content is CC BY 4.0 (as announced in the MSCA proposal), stated on
"About this site" and in the footer.

## Open decisions

- Custom domain (if any): change `url` and `baseurl` in `_config.yml` and the
  `--baseurl` in the workflow.
