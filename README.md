# Studio Jukebox

A single-page, browsable sampler of songs Heartstrings Studio has produced.
Pure HTML/CSS/vanilla JS — no build step, no frameworks. Songs load from
`songs.json` in this same folder.

**Live site:** https://heartstringsstudio.github.io/jukebox/
**Share link:** https://tinyurl.com/hsjukebox (use this one on Facebook and in messages)

## How the page is laid out

Top to bottom, so no song shows up twice:

1. **This week's song** — one big card (`"spotlight": true`).
2. **Start here** — three big cards: the first three `"featured": true` songs
   in the file, not counting this week's. Aim for one memorial, one wedding and
   one celebration of life. The row hides itself if nothing is featured.
3. **The whole jukebox** — every other song on the page, as a compact
   tracklist grouped by occasion, with the filter pills on top. Each row has a
   jukebox code (memorials are A1, A2…, celebrations of life B, weddings C,
   milestones D, tributes E, holidays F). The Memorials group carries the
   24-hour memorial delivery line, and so does every big memorial card.

   Under **All**, each occasion is a short shelf: its newest four songs
   (three on a phone), with a "Show all" button for the rest, so the page
   stays the same length as songs are added. A category filter always shows
   the whole category. Opening a shelf sends `jukebox_shelf_open` to GA4.

   Under **All**, the big cards above aren't repeated in the list. Pick a
   category and the list shows the whole category: this week's song (♪) and
   any Start here song (★) sit at the top of their group, so a family tapping
   Celebrations of Life still finds Lenay's song there.

Big cards play in place. Tracklist rows play in a **now-playing dock** pinned
to the bottom of the screen, so the song keeps going while people scroll or
change the filter. The dock has its own Close button and a small "Get one like
this" link that opens Messenger. Escape stops whatever is playing.

If a player hasn't loaded after 7 seconds, an "Open on YouTube" link appears
under it and the player stays put. Offline, the card or dock shows the YouTube
link instead.

On phones the header's "Message me" button is hidden, so a pinned one
slides up once the hero is off screen. It steps aside over the closing section,
the footer and while the dock is open.

**Analytics:** `song_play` now carries `placement` (`spotlight`, `start_here`
or `tracklist`) and `position` (1-based, in the order the All view shows), so
you can see in GA4 how far down people actually play. Filter taps send
`jukebox_filter` with the `occasion`. To read `placement` and `position` in
reports, register them once as custom dimensions (Admin → Custom definitions,
event scope).

## Commission path (Message me first)

This page follows the main site's rule. Every commission button opens Messenger
to the studio's Facebook Page, `https://m.me/61584734289007`: "Message me" in
the header, "Message me about your song" in the hero, the closing section and the
pinned phone button, and "Get one like this" in the dock. Under the hero and
closing buttons sits "Or text me · call 304-677-1113". Email is in the footer.
The Story Room is gone from this page; don't bring it back. All copy is first
person singular ("I", "me"), never "we" and never "Tim" in the third person.

One tap is one lead: it sends its channel event (`messenger_click`, `sms_click`
or `tel_click`) plus a single `generate_lead` with `method` and
`placement: jukebox`. Don't send `cta_click` beside it; that counted twice.

## The Control Panel (the easy way)

**https://heartstringsstudio.github.io/jukebox/admin.html**

Everything below can be done by hand in `songs.json`, but you don't have to.
The control panel is a page in this same repo that gives you:

- **Add a song** — a form. Paste the YouTube link and it pulls the ID out for
  you. No JSON, no commas to get wrong.
- **Keep / ★ Featured / ♪ This Week's Song / Retire** — a tap each, on any song.
  Featured and This Week wear the same two colours as their ribbons on the live
  page, so the panel looks like what you're about to publish. The panel also
  counts your featured songs and says so when you get past three — when
  everything is starred, nothing stands out.
  Starring a song keeps it automatically, so its Keep shows as a dashed gold
  outline: already protected, nothing to do.
- **A live picture of what's on the page** — every song is labelled *On the
  page*, *Rotated off*, or *Retired*, and each category shows how many of its
  eight slots are used and how many you've locked with Keep. Toggle something
  and the whole picture updates instantly, so you can see whether a change is
  about to push a song you love off the page **before** you publish it.

The panel can't change the live site by itself — the site is plain files on
GitHub, with nothing running behind it. So it does the writing and hands the
file to you:

1. Tap **Save changes** — the whole corrected file goes to your clipboard and
   GitHub opens in a new tab.
2. Select everything in the GitHub editor (Ctrl+A / Cmd+A) and paste over it.
3. Commit. The live site catches up in a minute or two.

That's the only "coding" left, and it's a paste. Nothing is saved until you do
it, so you can toggle things freely to see what happens — closing the tab
throws it all away.

The page is `noindex`, so it won't show up in Google. Anyone with the link can
open it, but it's a worksheet: it can't change the jukebox, and nothing on it is
private.

## How to add a song

The control panel above does this for you. To do it by hand instead:

1. Open `songs.json` (in GitHub: click the file, then the pencil icon to edit).
2. Copy an existing entry and paste it into the list (watch the commas between
   entries), then fill in the fields:

   ```json
   {
     "title": "Song Title Here",
     "occasion": "memorial",
     "year": 2026,
     "blurb": "One warm sentence about the story behind the song.",
     "youtubeId": "dQw4w9WgXcQ",
     "featured": false
   }
   ```

   - **occasion** must be exactly one of: `memorial`, `celebration-of-life`,
     `wedding`, `milestone`, `tribute`, `holiday`
   - **youtubeId** is just the ID, not the full link. For
     `https://youtu.be/qdAYOA_1ok0` the ID is `qdAYOA_1ok0`.
   - **featured** — set `true` to make it one of the three big **Start here**
     cards, with a ★ ribbon. Only the first three in the file make that row;
     any more sit in the tracklist like other songs. Featured songs never
     rotate out (see below).
   - **artwork** (optional) — a full URL to a 16:9 cover image. The card
     shows it instead of YouTube's thumbnail, and falls back to YouTube if it
     won't load. Leave it out and the card uses YouTube's thumbnail as before.

3. Commit the change. Done — the site updates itself within a minute or two.
   No other file needs to change.

## Rotation — how songs age off the page

The jukebox is a sampler, not a catalog. A client should hear our range in one
screen, so the page shows only the **newest 8 songs in each category**. Once a
category is full, adding a new song to it pushes the oldest one off the page.

Two things make that safe:

- **Nothing is ever deleted.** Songs stay in `songs.json` forever. A song that
  rotates off is one edit away from coming back.
- **The cap is per category, not per page.** Four new memorials for a funeral
  home campaign can only push out older *memorials* — the weddings, milestones,
  tributes and holidays don't move. Every category keeps its own eight slots.

### Keeping a song you never want to lose

Add `"keep": true` to any song and it stays on the page no matter how old it
gets:

```json
{
  "title": "I'm Still Here",
  "occasion": "memorial",
  "year": 2026,
  "blurb": "One sentence about the song.",
  "youtubeId": "a50GgjTQago",
  "featured": false,
  "keep": true
}
```

Keepers claim their slot first, and the newest songs fill whatever is left. So
in a category capped at 8 with three keepers, the five newest non-keepers show
alongside them. Songs marked `"featured": true` are kept automatically — no need
to add both.

Use `keep` on the two or three songs per category that sell the studio best: the
one you'd play for a client who only has time for one. If you mark eight
memorials as keepers, that category stops rotating entirely — which is allowed,
but then a new memorial won't appear on the page until you unmark one.

### Benching a song on purpose

To pull a song off the page without deleting it, add `"retired": true`. It
disappears from the page and from the filter counts, and stays in the file.
Delete the line to bring it back.

### Changing the cap

The number lives in `index.html` — search for `MAX_PER_OCCASION` near the top of
the script:

```js
var MAX_PER_OCCASION = 8;
```

Raise it if the page feels thin, lower it if it feels long. Nothing else needs
to change.

**How "oldest" is decided:** by position in `songs.json`, not by the `year`
field. New songs go in at the **top** of the file, so the bottom of each
category is the oldest. Keep adding new entries at the top and rotation takes
care of itself.

## This Week's Song (the weekly spotlight)

The "Just Released — This Week's Song" section at the top of the page shows
whichever song has `"spotlight": true` in `songs.json`. This is the song your
Facebook posts point to.

To change it each week:

1. Add the new song as usual (see above), and give it `"spotlight": true`.
2. Remove the `"spotlight": true` line from last week's song (or set it to
   `false`).

Exactly one song should have `"spotlight": true` at a time — if none does,
the section simply hides itself. The spotlight song is left out of the
tracklist below so it isn't on the page twice, but it still holds its slot in
its category's rotation. Next week, when it loses the flag, it drops into the
list on its own.

### Spotlight without adding it to the jukebox

If you want a song at the top **only** — no effect on its category's
rotation slots — add `"spotlightOnly": true` alongside
`"spotlight": true`:

```json
{
  "title": "Don't Go Quiet",
  "occasion": "tribute",
  "year": 2026,
  "blurb": "One sentence about the song.",
  "youtubeId": "Cp6tOij60c8",
  "featured": false,
  "spotlight": true,
  "spotlightOnly": true
}
```

The entry still needs `occasion`, `year`, and `blurb`. The spotlight card
shows the occasion and blurb; the page no longer prints the year, but keep it
in the file for the record. When you're ready to move it into the rotation,
delete the `"spotlightOnly"` line.

**Tip:** if the page ever shows "The jukebox didn't load," the last edit
probably broke the JSON (usually a missing or extra comma). Paste the file into
https://jsonlint.com to find the exact spot.

## Keeping the look in step with the main site

The jukebox has no stylesheet of its own to speak of — it borrows the main
site's design system so the two pages read as one studio. That system is the
warm walnut/amber one the main site was rebuilt onto in September 2026:

- **Colour** — walnut ground `#271c16`, amber accent `#f0b86f`, and a cream
  "listen" band `#eedfc6` holding cream photo-print cards `#fff3dc`.
- **Type** — Libre Caslon Display for the big headings, DM Sans for body copy,
  Georgia italic for the gold accented phrases inside a heading.
- **Shape** — 3px corners, hard offset shadows instead of soft blurs, and the
  amber button with the `0 6px 0` slab underneath it.

The two ribbons have fixed colours, and the control panel's chips reuse them so
the panel looks like what you're about to publish:

| | Colour |
| --- | --- |
| ♪ This week's song | amber `#edb268` on dark ink |
| ★ Featured | walnut `#774826` on cream |
| Keep (control panel only) | bronze `#c49a66` on dark ink |

The hero and closing backdrops load `assets/porch.webp` from the main site
(same domain, different folder). If that file is ever renamed there, the
jukebox falls back to a walnut gradient rather than breaking — but it's worth
fixing the path when it happens.

**If the main site gets restyled again, this page needs the same pass.** The
tokens all live in the `:root` block at the top of `index.html`, with a
matching set in `admin.html`. The control panel sits on the same dark walnut
shell as the live page (and the Story Room), with the main site's header
lockup — it has no cream band, since there are no photo-print cards on it.

## How to deploy (one-time setup)

This repo is a GitHub Pages project site for the `heartstringsstudio` account:

1. In this repo, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to "Deploy from a branch,"
   choose branch `main` and folder `/ (root)`, and save.
3. After a minute, the site is live at
   `https://heartstringsstudio.github.io/jukebox/`.

Every commit to `main` after that redeploys automatically.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole site — layout, styles, and player logic |
| `songs.json` | The song list (the only file you edit day-to-day) |
| `admin.html` | The control panel — add songs and set Keep/Retire without touching JSON |
| `logo.png` | The studio mark in the page header, copied from the main site |
| `favicon.png` | Browser-tab icon, copied from the main site |
| `share-card.jpg` | The 1200×630 card a shared jukebox link renders (`og:image`) |
| `tools/build-share-card.py` | Rebuilds `share-card.jpg` from the studio master mark |

`logo.png` and `favicon.png` are straight copies of the main site's
`assets/logo.png` and `favicon.png` — copy them again rather than re-cutting
here, so all three sites frame the mark identically, and bump the `?v=` on every
logo URL in `index.html` and `admin.html` in the same commit. `share-card.jpg`
carries the mark too: rebuild it with the tool whenever the mark changes, and
bump its `?v=` so Facebook and iMessage fetch it again.
