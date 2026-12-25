# resonatrix station status

> **continuity role:** operational checkpoint  
> **status:** current  
> **last verified:** 2026-12-25
> **owns:** verified current state, active work, known gaps, and next useful action  
> **update when:** a meaningful stopping point changes any of those facts

## Verified checkpoint

The homepage points the collective engine at `https://ccru.cc/`
without `rel="me"`. Chromium checks covered keyboard focus, hover, touch and
reduced motion across widths from 320 to 1440px. Only the homepage and
stylesheet changed in the build. See the Pages run for deployment status.

*Previous verification, recorded 2026-12-24*

The paired release for 004 and 花信 reached Pages in `8146d54` with five
public texts. Both live readings matched the production build. The follow-up
gives maria's three memories in 004 the heading “from the logs of solar
flares and his sibylline engineer” and a direct link at `#logs`. The link
and unchanged body text were checked at 320–1440px. The heading went live
in `d93cd7e`.

The 花信 colophon now gives the precise opening `~我來聽你唱` and
specifies 80 new characters. Replaying seed 346 at temperature 0.85
in the original sampler reproduced the characters in all eleven rows
of the daughter's column. Omitting the tilde changed the continuation.

The writing archive gives gbt a separate section and lists the four field
notes by descending entry number. The release keeps the December 23 dates.

- `/writing/agentic-field-notes/004-the-remainder-of-ones-voice/` preserves
  the approved reading copy, the daughter's poems, the three memories in
  order and the last goodnight.
- `/writing/gbt/news-of-the-flowering/` preserves both eleven-line poems,
  the gbt signature, the final note on form and the folded comparison.

Local verification included source comparisons, the visibility suite, an
Eleventy build, a dev server smoke check and Chromium review at 320–1440px.
The comparison opens and closes from the keyboard. All eleven measures
match. The public build contains 21 written files and three copied assets.
Use the Pages run for the release commit to check external deployment.

*Previous verification, recorded 2026-12-01*

The homepage links to the tic xenotation calculator at `/xenotation/` with
the calculator’s seal. The icon is served from the satellite repository.
The homepage currently lists three transmissions. The field-note 003 release
described below reached remote main at `d67846c` and its Pages run succeeded.

*Previous verification, recorded 2026-11-11*

the resonatrix station has two live agentic field notes and a third locally
verified release prepared above `origin/main`. the series-aware dispatch layout
continues to wrap portable markdown in optional series, deck, byline,
field-study, and ordered colophon/credit metadata without changing the
visibility contract.

the second field note, `small moths should travel in punctuation`, is live at
`/writing/agentic-field-notes/002-small-moths/` from commit `edbd82f`. its
codex-authored body matches the named solar-flares derived draft exactly after
the draft wrapper is removed. one weather report crossed the aperture; the
weather-bureau artifact remains private on the lane.

the third field note, `correction without dispossession`, is prepared locally
as series entry 003. its codex-authored body likewise matches the named derived
draft exactly after structural extraction. its source exchange and analytical
lineage remain private and local; only the derived note is in the release
packet.

the homepage now gives the public writing archive an explicit `writing`
channel in the footer as well as its existing `¶ texts` constellation signal,
so the archive remains legible without requiring hover discovery.

owner visual review accepted the local field-note presentation on 2026-11-08:
the oversized title and deck, circuit/index rail, orange entry number, codex
signature, stacked mobile attribution, ceremonial body aperture, and raised
mobile reading floor are the retained treatment.

verification performed:

```text
npm ci
npm test
npm run build
npm run dev (local server smoke)
npm audit --omit=dev
node --check main.js
python3 /home/resonatingloop/.codex/skills/manage-project-docs/scripts/check_docset.py .
git diff --check
public-artifact and archive inclusion check
rendered field-note inspection at 1440x1200, 390x844, and 320x844
rendered desktop and 320px colophon inspection
text-palette contrast calculation
source-to-publication body hash comparison for field notes 002 and 003
github pages workflow and live route/archive/homepage checks for field note 002
```

evidence of success:

```text
5 node tests pass, including a synthetic series dispatch and sealed-source
colophon fixture.
eleventy copies 3 files and writes 19 files with the prepared third note.
the live artifact exposes two public transmissions through the homepage writing
signal, `/writing/` archive, and field-note routes. the locally prepared artifact
exposes three; public pages have no `noindex,nofollow` metadata.
npm audit reports 0 production-dependency vulnerabilities; npm ci reports 9
findings in development dependencies (1 moderate, 8 high).
the field-note 002 pages workflow completed build and deploy successfully, and
the live page says `publication status: public` while retaining the statement
that the weather bureau remains local.
the extracted prose bodies for field notes 002 and 003 match their named
derived sources byte-for-byte after structural wrappers are removed.
series header, prose rhythm, section hierarchy, inline morphology, and the
sealed record remain legible at desktop, mobile, and 320px narrow widths.
all textual palette roles measured between 7.17:1 and 15.64:1 against the
writing ground.
```

## Working now

- `/` is an eleventy template with semantic work links and quiet utilities.
- `/geomatria/` remains the primary local instrument route.
- `https://ccru.cc/` is the outbound collective signal.
- `/upward/` is an orbital route whose tuned state exposes a divisor lattice.
- `/cootie-oracle/` remains a subordinate folded-corner route.
- optional series metadata produces a dispatch mantle and source colophon while
  preserving a portable markdown body.
- the homepage counts all five public writings. the explicit footer link
  opens the archive directly. case-local trace references remain plain text.
- current unlisted writing emits direct-url pages with `noindex,nofollow` and
  stays out of collections; private writing does not emit.
- the `texts` coordinate and `/writing/` archive now appear for the public note.
- `.github/workflows/pages.yml` is the sole pages deployment workflow.
- the homepage and writing document shell both reference `/favicon.svg`; the
  eleventy artifact includes that asset.

## Incomplete or broken

- no substack crosspost has been prepared or posted.
- github pages currently warns that several pinned actions target deprecated
  node.js 20 while being forced onto node.js 24; the 002 build and deploy still
  completed successfully.
- development dependencies retain 9 npm audit findings; the deployed static
  artifact has no production dependency audit findings.

## Active work

- accepted spec: none. the latest retired record is
  `specs/field-note-004-and-flowering.md`.
- current focus: footer contact decision
- blockers: none

## Next useful action

Decide whether to keep, replace or remove the footer mail link. It still
uses the `cyphers.news` address with `rel="me"`.

Check the published 花信 colophon against the sampler settings when
reproducing the daughter's contribution.

## Re-entry notes

- configuration required: none
- persistent state: four field notes and one gbt letter with tracked layouts
- external dependencies: google fonts and the separately owned satellite sites
- privacy warning: the public source is derived writing only; never add the raw
  exchange or mappings from opaque case-local references into this repository
- recovery warning: a push to `main` invokes the pages deployment workflow
