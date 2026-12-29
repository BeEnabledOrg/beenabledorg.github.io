# Content still needed

Everything below is deliberately blank or marked "coming soon" on the live site.
None of it has been filled with plausible-sounding placeholder text, because for
a real 501(c)(3) invented specifics are a liability rather than a placeholder.

Search the repository for `TODO(content)` to find each spot in context.

## What We Do domain pages — unpublished

The five domain pages (`what-we-do/housing/`, `healthcare/`, `education/`,
`transportation/`, `financial-security/`) are not linked from anywhere on the
site — not the nav, footer, sitemap, home page, or the `/what-we-do/` hub
page's own card grid — and are marked `noindex` (`tools/content.mjs`,
`domainPage`'s `noindex: true`) so search engines skip them too. The files
still exist and build normally; only their exposure is switched off. Remove
`noindex: true` and re-add the links (home page and `/what-we-do/`'s
`domainCards`, the footer) once these are ready to publish.

## Logo — not yet settled

No logo has been chosen yet, so every place the site was standing in a
placeholder mark ("wheel in motion", half wagon wheel/half tire) has had that
reference pulled: the header next to the wordmark, the homepage hero, the
Blue Envelope page's small `cover__brand` lockup (now just the text "BEAA"),
the favicon link, and the `og:image`/`twitter:image` social-preview meta tags
(the card style dropped to `summary` since there is no image to show).

The wheel artwork itself is untouched at `assets/img/favicon.svg` and
`assets/img/og-default.svg`/`.png`, just unreferenced — nothing currently
links to them. Once a real logo is chosen: re-add `<link rel="icon">` and the
`og:image`/`twitter:image` tags in `tools/scaffold-pages.mjs`'s `render()`,
restore `__WHEEL__` (or its replacement) in `tools/partials/header.html` and
the wheel injection in `scaffold-pages.mjs`'s `headerFor()`, and decide
whether the homepage hero and Blue Envelope's `cover__brand` want a mark too.

## Legal and organizational — blocking

| What | Where it goes |
|---|---|
| EIN (tax identification number) | `about/index.html`, footer partial |
| Mailing address | `about/index.html`, `contact/index.html`, footer |
| Year founded | `about/index.html`, JSON-LD `foundingDate` |
| Board and staff names and roles | `about/index.html` |
| Annual report or financials link | `about/index.html` |

## Contact — blocking

Real contact email confirmed: `info@beenabled.org`, used on `contact/index.html`.
No phone or mailing address on the contact page — deliberate, not a gap to fill.

All five forms (contact, Resource Hub submission, Resource Hub corrections, Blue Envelope waitlist, Blue Envelope corrections and new programs)
post to FormSubmit (`https://formsubmit.co/info@beenabled.org`), which
forwards each submission as an email to `info@beenabled.org` and then sends
the visitor to a confirmation page on this site (`/contact/sent/`,
`/resources/submit/sent/`, `/resources/correct/sent/`, `/blue-envelope/joined/`). Plain `POST`, nothing
embedded: that is the only shape a third-party form service can take inside
the AAA claim, so do not swap in a provider's widget or script.

**One step still needed before launch:**

| What | How |
|---|---|
| Activate the address with FormSubmit | Send one real submission from any of the forms on the live site. FormSubmit emails `info@beenabled.org` an activation link. Nothing is delivered until it is clicked. Do this from the live domain, not localhost. |
| Optional: hide the address | After activation, FormSubmit offers a random-string alias to use in place of the email in each form's `action`. The address is already public on the contact page, so this is tidiness, not privacy. |

Things to know about the setup: reCAPTCHA is turned off (`_captcha`), because
it would be their widget on their page and a barrier in its own right; a
hidden honeypot field (`_honey`) stands in for it. Reply-To on the email is
taken from the field named `email`. The waitlist form also sends the visitor a
short auto-reply (`_autoresponse`). If spam becomes a problem, FormSubmit's
`_blacklist` field takes a comma-separated list of phrases to reject.

## Fundraising — blocking before launch

| What | Where it goes |
|---|---|
| Mailing list signup URL | `get-involved/index.html` |

The donation button is done: it links out to the Zeffy form "Donate to Be
Enabled Advocacy Alliance".

The mailing list currently points to `mailto:info@beenabled.org` with "coming
soon" wording as an interim measure, so the button is not a dead link while no
list service is chosen. Once one is, point it at it and put the outbound-link
wording back rather than embedding the provider's form on the page.

## Resource Hub & Calendar (EnableMe)

`resources/index.html` is live, filterable, and works with JavaScript off.
Its listings live in `tools/content-hub.mjs` (the `HUB_LISTINGS` array). The
page and the submission form are generated, so do not hand-edit them:

```bash
# edit tools/content-hub.mjs, then:
npm run build:hub
npm run check
```

The first 45 listings came from Jen's Content Source Inventory v24 (September
2026). The December 2026 update came from `beaa-calendar-update-list-v8.xlsx`.
From v25 on, that inventory holds everything in one file: new events, repeating
programs, sources, and a "Hub status" for each row. Use the newest version in
the "beenabled.org calendar" folder in BEAA's Google Drive. Every listing links
to the page it was read from.

**Past events are archived, never removed.** An event moves to "Past events" by
itself after its last date. Leave it in the array.

**What goes on the Hub.** Only rows with a date or pattern that a current page
states. Rows were held back when the year was not printed, the page looked old
or had no date on it, or the note said to confirm first. A program on a
current page that only says "weekly" or "monthly" is listed that way, as
`ongoing`, with no invented dates. The held rows and reasons are in the pull request for the December 2026
update, and all of them are still in the spreadsheet.

Still to do:

| What | Where it goes |
|---|---|
| Listings for counties with none yet | `tools/content-hub.mjs` |
| Confirm the held rows with their organizers | then `tools/content-hub.mjs` |
| Dates after March 27, 2027 for repeating programs | `dates` in `tools/content-hub.mjs` |
| Activate FormSubmit (see the Contact section above) | the submission form posts there already |

The date shapes a listing can have are explained at the top of
`tools/content-hub.mjs`.

## Blue Envelope Project

The Blue Envelope Project now has its own page at `/blue-envelope/`, with a
directory of state and local programs. That directory was compiled through
research (state agency pages, legislature and bill-tracking sites, and news
coverage, including research assisted by AI tools) rather than confirmed by
phone with every program — see the callout and "Where this directory comes
from" section on that page. Treat it as a living document: correct it as
programs launch, change, or close. `glossary/index.html`
(`#blue-envelope-project`) now has real copy too.

A human validator has been confirming entries by phone and by checking
agency sites directly (not just AI-assisted research). Most entries in the
directory have now been confirmed by phone directly with the program;
a handful are still being verified and calls are ongoing. Their first pass
also found several new county chapters (mostly in New York), split one
merged five-county New York entry into individual counties now that each
has its own confirmed source, and upgraded Colorado's Jefferson County
chapter from unconfirmed to confirmed. Check back for updates before
treating the directory as fully final.

December 29, 2026 weekly check: Batavia, IL and Auburn, CA added from their own city pages; Kansas City, MO added from news only (council ordinance Dec 17, pickup sites not named); Illinois pickup note adds participating police departments (news report of the Dec 28 Secretary of State announcement; the office's own page could not be read).

December 2026 update: Illinois (Public Act 104-0492, starts January 1, 2027)
and Pennsylvania (State Police statewide program, October 16, 2026) changed
status; Louisiana's entry was corrected to match the enacted Act 816;
Florida's pickup steps, Texas House Bill 765, and the federal bill status
were updated; and seven local programs were added (Gurnee and Elgin, IL;
Pennsylvania Capitol Police; Miami County, Huron County, and Miami Township,
OH; Sacramento, CA). These came from official sources and news coverage and
have not been phone-confirmed yet. The same changes are in BEAA's Blue
Envelope Directory source file in Drive, which should stay in step with
this page.

The Ohio entry's `summary` field now also notes that the Ohio State Highway
Patrol (part of the Ohio Department of Public Safety) joined the existing
county-board-coordinated statewide program in 2025 — it is the same
program, not a separate one, so this isn't a new directory entry. Solon is
now listed as its own Ohio chapter: unlike most Ohio cities, it runs an
independent program distributed through its own police department, fire
department, and senior center rather than through the county Board of
Developmental Disabilities. A few other Ohio municipalities may run
similarly independent programs — worth checking for during the next
research pass; none besides Solon are confirmed yet.

Be Enabled Advocacy Alliance is taking over Ohio's Blue Envelope Program,
statewide, from the Southern Ohio Council of Governments (SOCOG). The
page's waitlist section and the Ohio entry's `summary` field both mention
this now. Once the transition is complete, update
`tools/content-blue-envelope.mjs`'s Ohio entry and the waitlist copy
(`id="waitlist"` in the same file) to describe the finished state rather
than a transition in progress. The waitlist form posts to FormSubmit (see
the Contact section above), so each signup arrives as an email and the list
is kept by hand; if the org later adopts a real mailing-list service, point
the form's `action` at it and drop the FormSubmit `_` fields.

**What counts as a Blue Envelope program, for this directory:** something a
person keeps and hands to an officer at a stop — the envelope itself, in
whatever color(s) a state uses for whatever condition(s) (Louisiana's green
envelope for a mental, physical, or developmental disability alongside its
blue envelope for autism is still one qualifying program; Arkansas's Act 16
blue / Act 531 green split is the same idea). A program shaped differently
— a pre-registration database, a disclosure card, a sensory kit — is a
different kind of thing even when it serves the same population or comes
from the same agency, and does not belong in this directory even if it
turns up during Blue Envelope research.

**Differently-shaped programs found during research, not included here.**
Not a to-do to add them to this directory — a running note so they're not
lost, in case the org wants to track, link to, or feature them separately
someday.

| Where | Program | What it actually is | Source |
|---|---|---|---|
| Town of Chester, Orange County, NY | Wandering/Vulnerable Person Registry | A pre-registration safety database for search-and-rescue, not an envelope | chester-ny.gov |
| Town of Woodbury, Orange County, NY | Safe Me Program | Same idea as Chester's registry, different name | woodburypolice.com |
| Town of New Castle, Westchester County, NY | Special Needs Registry | Pre-registration safety database | mynewcastleny.gov |
| New Rochelle, Westchester County, NY | Special Needs Registry Program | Pre-registration safety database | newrochelleny.gov |
| Louisiana (statewide) | Developmental Disability Disclosure Card | A card, separate from Louisiana's own green/blue envelope law | See the Louisiana entry in `tools/content-blue-envelope.mjs` |

## Accessibility statement

| What | Where it goes |
|---|---|
| Date of the first full manual audit | `accessibility/index.html` |
| Which screen readers and browsers were tested | `accessibility/index.html` |

Do not publish a review date until the manual pass in `ACCESSIBILITY-TESTING.md`
has actually been done.

## Social and search

| What | Where it goes |
|---|---|
| Social profile URLs, for JSON-LD `sameAs` | `tools/scaffold-pages.mjs`, the `NGO` block |
| Confirm `beenabled.org` DNS points at GitHub Pages | `CNAME` |
