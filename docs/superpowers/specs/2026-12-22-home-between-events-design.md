# Home page between two evenings

**Why:** after an evening ends, the home page opened with old talks and "no date yet" sat below them.
Visitors should first see what is happening now, then the archive.

**Order:** wordmark and actions, top block, latest 6 talks, news, sponsors.

**Top block** (chosen at build time; the nightly rebuild keeps it current):

| Situation | Content |
|---|---|
| An evening is published | Next evening: date, talks, registration |
| No date, 1 to 31 December (Paris) | Christmas and holiday greeting |
| No date, 1 to 31 January (Paris) | New year greeting |
| No date, rest of the year | "No date yet" and the latest news item, which the news list below then skips |

Without a date, the last evening is shown beside the block. "Follow on Meetup" and "Propose a talk" appear once.

**Approaches:** greeting first (chosen); latest news first (not now: the newest item still announces the
16 December evening, which is over); keeping talks first (the problem being fixed).

**Limits:** French and English, existing design tokens, one small static ornament, no animation, no client script.
