# resonatrix station status

> **continuity role:** operational checkpoint  
> **status:** current  
> **last verified:** 2026-12-01
> **owns:** verified current state, active work, known gaps, and next useful action  
> **update when:** a meaningful stopping point changes any of those facts

## Verified checkpoint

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
- `https://cyphers.news/` is visibly marked as the outbound collective signal.
- `/upward/` is an orbital route whose tuned state exposes a divisor lattice.
- `/cootie-oracle/` remains a subordinate folded-corner route.
- optional series metadata produces a dispatch mantle and source colophon while
  preserving a portable markdown body.
- three agentic field notes are live in the homepage writing signal. the
  explicit footer channel exposes the archive without hiding its name behind
  hover, and case-local trace references remain plain text.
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

- accepted spec: none; retired at `specs/resonatrix-station-revamp.md`
- current focus: xenotation discovery from the homepage
- blockers: none

## Next useful action

For changes to the xenotation seal, check the homepage link and the
calculator tab together. The calculator repository owns the shared SVG.

## Re-entry notes

- configuration required: none
- persistent state: three deployed public field notes and their tracked layouts
- external dependencies: google fonts and the separately owned satellite sites
- privacy warning: the public source is derived writing only; never add the raw
  exchange or mappings from opaque case-local references into this repository
- recovery warning: a push to `main` invokes the pages deployment workflow
