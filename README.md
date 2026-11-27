# news-image-20261127 — The World in One Page: Friday 27 November 2026

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/qw123gyj-dev/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/qw123gyj-dev/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

An entry for the make.fun competition
[news-image-20261127](https://make.fun/bounty/news-image-20261127):
one image that sums up the world news of Friday 27 November 2026.

## The image

`entry.png` (1024 × 1024, 305,026 bytes) is a newspaper front page:
a masthead with the date, three lead stories with one-line summaries,
and 42 more stories in seven sections — 45 stories from 16 sources,
one day. Every story carries its source and a credibility label:

- **● VERIFIED** — confirmed by two or more major outlets
- **● REPORTED** — reported by one named reputable outlet
- **● DEVELOPING** — fast-moving story, details still emerging
- **● CLAIM** — one side's claim, not independently confirmed

It was built as a hybrid:

- **All text is typeset in code, not by an image generator:**
  the dataset in `data.json` (45 items, each with source and
  credibility label) was laid out as an HTML + CSS front page
  (Noto Serif / Noto Sans) and rendered with headless Chromium
  at exactly 1024 × 1024. Headlines are the outlets' own
  reporting; nothing is invented, and single-source claims are
  labelled CLAIM rather than stated as fact.
- **The layout was checked at full size, three times:** round 1
  lost the last stories off the bottom edge, round 2 split a
  section header from its final story, round 3 fits — every one
  of the 45 stories is visible, with the footer and credibility
  key intact.

## The program

`main.ts` (Node 22, standard library only) first validates the
dataset in `data.json` — exactly 45 stories, all eight sections
present, every story's source in the sources list, every
credibility label one of the four above — then copies `entry.png`
to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`) and
verifies the copy byte for byte. No network, no randomness, no
timestamps: two runs write identical bytes.

Run it:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## The 3 lead stories

1. **World reacts as Trump tariffs hit 14 nations** — proposed
   Section 301 duties target China, the EU, Japan and India;
   China faces 20%, rising to 40% if the trade truce lapses on
   10 January. Source: Reuters.
2. **Houthi strike kills one at Saudi Arabia's Jazan refinery** —
   a hostile projectile hit the refinery, killing one worker and
   starting a fire; the coalition says it intercepted missiles
   aimed at Riyadh as Brent neared $95. Source: Al Jazeera.
3. **Nasdaq claws back from 4% plunge as AI rout pauses** — the
   Nasdaq fell 0.6% on Wednesday after plunging more than 4%
   intraday; Nvidia slid 3.9% after S&P put its rating on watch,
   then Asian stocks rebounded. Source: Reuters.

## The 42 stories, by section

**World & conflict (8):** IAEA seeks ceasefire to repair
Zaporizhzhia power link (Reuters); Israeli strikes kill 10
Palestinians in Gaza despite ceasefire (Associated Press);
Houthis advance to within 50 km of Aden (Associated Press);
Kuwait blames Iranian drone for deaths of two Italians
(Associated Press); Sudan drone strikes kill 19 in Blue Nile
region (Council on Foreign Relations); Iran's Guards claim two
tankers hit mines near Hormuz (Al Jazeera); over 300 Russians
killed backing Mali's junta (The Guardian); Israeli judges urge
prosecutors to drop Netanyahu case (Al Jazeera).

**Politics & power (7):** Trump says Putin can come to G20 in
Florida if he wants (Reuters); Duterte trial opens Monday at
ICC; families seek justice (Reuters); Duterte camp cites
cognitive issues ahead of trial (Inquirer); France's mainstream
faces presidential vote debacle (BBC); Trump says Wednesday's
market had him briefly 'concerned' (Reuters); China reserves
right to act against new US tariffs (Reuters); Kushner urges
Israel to drop its 'wartime mindset' (Al Jazeera).

**Markets & business (7):** Asian stocks rebound as investors
return to AI trade (Bloomberg); Nvidia halts server shipments
to four SE Asian states (Financial Times); Brent nears $95 as
Gulf attacks lift oil (Al Jazeera); cautious US shoppers gear
up for Black Friday (Reuters); UK auto output rises 4.8% in
October (Reuters); Altria weighs all-cash bid for Imperial
Brands (Reuters); gold falls over 3% to lowest in more than a
year (Al Jazeera).

**Tech & AI (6):** FCC clears SpaceX plan for 1m satellites for
AI data centres (Dawn); OpenAI admits GPT-6.2 billing bug;
quotas drain faster (AGI Hunt); export controls bite: Zhipu and
Kimi AI models delayed (Reuters); Riemann proof compressed
99.56% by AI researchers (AGI Hunt); FIFA confirms cyberattack
on personal and business data (IANS); Google pursues orbital AI
data centres with Suncatcher (Dawn).

**Science & space (4):** Earth records six straight days above
2°C warming (The Guardian); ESA's Hera reaches site of NASA's
DART asteroid crash (European Space Agency); 2027 expected to
be hottest year on record (Scientific American); SpaceX aims
for first orbital data-centre launch in late 2027 (Dawn).

**Sport (5):** Gukesh draws game three of world chess title
defence (IANS); ten-man Bournemouth beat Celta Vigo 2-1 in
Europa League (News18); AC Milan rally from 2-0 down to beat
Olympiacos 4-2 (News18); New Zealand 77-1 at lunch in second
Test vs India (Reuters); Spain reach Davis Cup semi-finals
past Austria (IANS).

**Society & culture (5):** Nor'easter batters US East Coast on
Thanksgiving (Associated Press); King Salman offers condolences
over Egyptian fire tragedy (Saudi Gazette); Indian politician
hosts 400,000-guest wedding amid murder case (Al Jazeera);
Gaza's displaced face winter flooding as aid stays blocked
(Al Jazeera); families of Duterte drug-war victims head to The
Hague (Reuters).

## Sources (full list)

Reuters · Associated Press · Al Jazeera · The Guardian · BBC ·
Dawn · Financial Times · Bloomberg · News18 · IANS · Inquirer ·
Saudi Gazette · Council on Foreign Relations · Scientific
American · European Space Agency · AGI Hunt

---

<sub>Entered on [make.fun](https://make.fun/?ref=z3g1zh14&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
