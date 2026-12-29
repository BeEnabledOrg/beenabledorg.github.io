/**
 * Page content for beenabled.org.
 *
 * This file is the scaffold source. After tools/scaffold-pages.mjs has run, the
 * emitted .html files are the source of truth for content and may be edited by
 * hand; re-running the scaffold will skip any page that already exists unless
 * --force is passed.
 *
 * Writing rules, which are compliance requirements and not style preferences:
 *   SC 3.1.5  Reading level at or below lower secondary. Short sentences, one
 *             idea per paragraph, common words. Verified by tools/readability.mjs.
 *   SC 3.1.4  Every abbreviation is spelled out in visible text on first use on
 *             each page, and linked to /glossary/.
 *   SC 2.4.9  Link text must make sense read on its own. Never "learn more",
 *             "read more", "click here". Verified by tools/link-text.mjs.
 *   SC 1.4.9  No text baked into images. Diagrams use inline SVG <text>.
 *   SC 3.2.5  No target="_blank" anywhere.
 */
import { HUB_LISTINGS } from "./content-hub.mjs";
import { blueEnvelopePage } from "./content-blue-envelope.mjs";

export const SITE = {
  origin: "https://beenabled.org",
  name: "Be Enabled Advocacy Alliance",
  slogan: "Accessibility for all",
  description:
    "Be Enabled Advocacy Alliance is a disability-led Ohio non-profit, based in Columbus. We work for housing, healthcare, education, transportation, and money security, and for the right of disabled people to run their own lives.",
};

/* Reusable call-to-action block. Link text is self-describing on purpose. */
const CTA = `
    <section class="section section--tint">
      <div class="wrap">
        <h2>Work with us</h2>
        <p>We are a small organization. Every hand and every dollar changes what we can take on.</p>
        <p class="btn-row">
          <a class="btn btn--accent" href="/get-involved/">Find a way to get involved</a>
          <a class="btn btn--secondary" href="/contact/">Contact Be Enabled Advocacy Alliance</a>
        </p>
      </div>
    </section>`;

const DOMAINS = [
  {
    slug: "housing",
    mod: "housing",
    name: "Housing",
    short: "A home you can get into, afford, and stay in.",
  },
  {
    slug: "healthcare",
    mod: "healthcare",
    name: "Healthcare",
    short: "Care that reaches you, and equipment that actually fits your life.",
  },
  {
    slug: "education",
    mod: "education",
    name: "Education",
    short: "School and training that expect you to succeed.",
  },
  {
    slug: "transportation",
    mod: "transportation",
    name: "Transportation",
    short: "A way to get where you are going, when you need to go.",
  },
  {
    slug: "financial-security",
    mod: "money",
    name: "Money and benefits",
    short: "Enough income to live on, without losing the support you need.",
  },
];

/* The five domain pages (housing/, healthcare/, etc.) are unpublished for
   now — see CONTENT-TODO.md — so these cards are informational only and do
   not link out to them. */
const domainCards = DOMAINS.map(
  (d) => `          <li class="card card--domain card--${d.mod}">
            <h3>${d.name}</h3>
            <p>${d.short}</p>
          </li>`
).join("\n");

/* ---------------------------------------------------------- Resource Hub --
   Shared reference data for the Resource Hub & Calendar and its submission
   form. All 88 Ohio counties are listed from day one, whether or not a
   county has an approved listing yet — see tools/content.mjs's own note
   below and CONTENT-TODO.md. */
const OHIO_COUNTIES = [
  "Adams", "Allen", "Ashland", "Ashtabula", "Athens", "Auglaize", "Belmont",
  "Brown", "Butler", "Carroll", "Champaign", "Clark", "Clermont", "Clinton",
  "Columbiana", "Coshocton", "Crawford", "Cuyahoga", "Darke", "Defiance",
  "Delaware", "Erie", "Fairfield", "Fayette", "Franklin", "Fulton", "Gallia",
  "Geauga", "Greene", "Guernsey", "Hamilton", "Hancock", "Hardin", "Harrison",
  "Henry", "Highland", "Hocking", "Holmes", "Huron", "Jackson", "Jefferson",
  "Knox", "Lake", "Lawrence", "Licking", "Logan", "Lorain", "Lucas",
  "Madison", "Mahoning", "Marion", "Medina", "Meigs", "Mercer", "Miami",
  "Monroe", "Montgomery", "Morgan", "Morrow", "Muskingum", "Noble", "Ottawa",
  "Paulding", "Perry", "Pickaway", "Pike", "Portage", "Preble", "Putnam",
  "Richland", "Ross", "Sandusky", "Scioto", "Seneca", "Shelby", "Stark",
  "Summit", "Trumbull", "Tuscarawas", "Union", "Van Wert", "Vinton", "Warren",
  "Washington", "Wayne", "Williams", "Wood", "Wyandot",
];

const HUB_CATEGORIES = [
  "Housing", "Employment", "Transportation", "Social and Recreation", "Health",
  "Peer Support", "Respite",
];

const HUB_AGENCY_TYPES = [
  "County board of developmental disabilities",
  "Nonprofit provider",
  "State agency",
  "Self-advocacy group",
  "Library, parks, or local government",
  "Museum, theater, or business",
  "Faith community",
  "Individual or family",
];

const HUB_DISABILITY_TYPES = [
  "Developmental disability", "Autism", "Physical disability", "Sensory disability",
];

const countyOptions = [
  '          <option value="">All counties</option>',
  '          <option value="Online and statewide">Online and statewide</option>',
]
  .concat(OHIO_COUNTIES.map((c) => `          <option value="${c}">${c}</option>`))
  .join("\n");

const countyOptionsRequired = ['          <option value="" disabled selected>Choose a county</option>']
  .concat(OHIO_COUNTIES.map((c) => `          <option value="${c}">${c}</option>`))
  .join("\n");

const agencyOptions = ['          <option value="">All agency types</option>']
  .concat(HUB_AGENCY_TYPES.map((a) => `          <option value="${a}">${a}</option>`))
  .join("\n");

const agencyOptionsRequired = ['          <option value="" disabled selected>Choose one</option>']
  .concat(HUB_AGENCY_TYPES.map((a) => `          <option value="${a}">${a}</option>`))
  .join("\n");

const disabilityOptions = ['          <option value="">All disability types</option>']
  .concat(HUB_DISABILITY_TYPES.map((d) => `          <option value="${d}">${d}</option>`))
  .join("\n");

const disabilityOptionsRequired = ['          <option value="" disabled selected>Choose one</option>']
  .concat(HUB_DISABILITY_TYPES.map((d) => `          <option value="${d}">${d}</option>`))
  .join("\n");

const topicChips = HUB_CATEGORIES.map(
  (c) => `          <button type="button" class="chip" data-topic="${c}" aria-pressed="false">${c}</button>`
).join("\n");

const categoryCheckboxes = HUB_CATEGORIES.map(
  (c) => `            <label><input type="checkbox" name="category[]" value="${c}"> ${c}</label>`
).join("\n");

/* Renders one <li class="listing-card"> per real, sourced listing in
   tools/content-hub.mjs. See CONTENT-TODO.md for the markup it produces. */
const esc = (t) =>
  String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const placeText = (counties) => {
  const names = counties.filter((c) => c !== "Online and statewide");
  const bits = [];
  if (names.length === 1) bits.push(`${names[0]} County`);
  if (names.length > 1) bits.push(`${names.join(", ")} counties`);
  if (names.length !== counties.length) bits.push("Online or statewide");
  return bits.join(", ");
};

/* The three Hub pages, shown as tabs at the top of each. Plain links, so they
   work without JavaScript. */
const HUB_TABS = [
  ["/resources/", "Find a program"],
  ["/resources/submit/", "Submit a program"],
  ["/resources/correct/", "Did we get it wrong?"],
];
const hubTabs = (current) => `<section class="hub-tabs-wrap">
      <nav class="wrap wrap--narrow" aria-label="Resource Hub">
        <ul class="hub-tabs">
${HUB_TABS.map(([url, name]) => `          <li><a href="${url}"${url === current ? ' aria-current="page"' : ""}>${name}</a></li>`).join("\n")}
        </ul>
      </nav>
    </section>`;

/* What the "What is wrong?" boxes on the corrections form offer. */
const CORRECTION_KINDS = [
  "Date or time", "Place or address", "Cost", "Phone, email, or link",
  "Who it is for", "Accessibility details", "The words we used",
  "It ended or was canceled", "Something else",
];
const correctionCheckboxes = CORRECTION_KINDS.map(
  (c) => `            <label><input type="checkbox" name="whatIsWrong[]" value="${c}"> ${c}</label>`
).join("\n");

const listingCardHtml = (l) => {
  const tags = l.category.map((c) => `              <span class="tag">${esc(c)}</span>`).join("\n");
  const attrs = [
    `data-title="${esc(l.title)}"`,
    `data-county="${esc(l.county.join(","))}"`,
    `data-category="${esc(l.category.join(","))}"`,
    `data-agency-type="${esc(l.agencyType)}"`,
    l.disabilityType && `data-disability-type="${esc(l.disabilityType)}"`,
    l.dates && `data-dates="${l.dates.join(" ")}"`,
    l.recurring && `data-recurring="true"`,
    l.ongoing && `data-ongoing="true"`,
    l.until && `data-until="${l.until}"`,
  ].filter(Boolean).join("\n              ");
  const metaBits = [placeText(l.county), l.agencyType, l.disabilityType].filter(Boolean);
  return `          <li class="listing-card"
              ${attrs}>
            <div class="listing-card__tags">
${tags}
            </div>
            <h3>${esc(l.title)}</h3>
            <p><strong>When:</strong> ${esc(l.dateText)}</p>
            <p><strong>Where:</strong> ${esc(l.location)}</p>
            <p>${esc(l.description)}</p>
            <p class="listing-card__meta">${metaBits.map(esc).join(" \u00b7 ")}</p>
            <p><strong>Organizer:</strong> ${esc(l.agencyName)}</p>
${l.accessibility ? `            <p><strong>Accessibility:</strong> ${esc(l.accessibility)}</p>\n` : ""}            <p><a href="${esc(l.sourceHref)}">${esc(l.sourceText)}</a></p>
            <p><a href="/resources/correct/?listing=${encodeURIComponent(l.title).replace(/'/g, "%27")}">Did we get it wrong?<span class="visually-hidden"> Fix: ${esc(l.title)}</span></a></p>
          </li>`;
};

/* The page is static, so "past" is worked out twice: here, for the day the
   page is built, and again by app.js on the day someone visits. */
const today = new Date().toISOString().slice(0, 10);
const lastDate = (l) => l.until || (l.ongoing || l.recurring ? "9999" : l.dates[l.dates.length - 1]);
const nextDate = (l) => (l.dates || []).find((d) => d >= today) || "9999";
const byNext = (a, b) => (nextDate(a) < nextDate(b) ? -1 : nextDate(a) > nextDate(b) ? 1 : 0);
const hubCurrent = HUB_LISTINGS.filter((l) => lastDate(l) >= today).sort(byNext);
const hubPast = HUB_LISTINGS.filter((l) => lastDate(l) < today)
  .sort((a, b) => (lastDate(a) < lastDate(b) ? 1 : -1));
const hubListingCards = hubCurrent.map(listingCardHtml).join("\n");
const hubPastCards = hubPast.map(listingCardHtml).join("\n");

export const PAGES = [
  /* ---------------------------------------------------------------- Home */
  {
    file: "index.html",
    url: "/",
    title: "Be Enabled Advocacy Alliance — Disability-Led Advocacy in Ohio",
    description:
      "A disability-led Ohio non-profit working for housing, healthcare, education, transportation, and money security, so disabled people can run their own lives.",
    h1: "Advocacy led by disabled people in Ohio",
    body: `
    <section class="hero">
      <div class="wrap hero__inner">
        <div class="stack">
          <h1>Advocacy led by disabled people in Ohio</h1>
          <p class="lede">We work for housing, healthcare, school, transport, and
             money security, and for your right to run your own life.</p>
          <p class="btn-row">
            <a class="btn btn--primary" href="/what-we-do/">See the five things we work on</a>
            <a class="btn btn--secondary" href="/about/">About Be Enabled Advocacy Alliance</a>
          </p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap wrap--narrow">
        <div class="in-short">
          <h2>In short</h2>
          <p>Be Enabled Advocacy Alliance is an Ohio non-profit run by disabled people.</p>
          <p>We work on five things every person needs: a home, healthcare,
             school, a way to get around, and enough money to live on.</p>
          <p>We also work on the everyday technology that makes those five things
             possible.</p>
          <p>Our goal is simple. People should be able to run their own lives and
             make their own choices.</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <h2>The five things we work on</h2>
        <p>Each one holds up the others. Lose one and the rest get harder.</p>
        <ul class="grid no-bullet">
${domainCards}
        </ul>
        <hr class="rule">
        <h3>And the technology that ties them together</h3>
        <p>Direct support technology is the everyday tools disabled people use to
           live day to day. Think of the app that books your ride, the device that
           lets you write, or the system that tracks your care hours. When those
           tools are built badly, every other part of life gets harder. We push
           for tools that are built with disabled people, not just for them.</p>
        <p><a href="/what-we-do/">Read how the five areas connect</a></p>
      </div>
    </section>

    <section class="section section--raised">
      <div class="wrap wrap--narrow">
        <h2>Why we join these things up</h2>
        <p>Most groups pick one issue and stay there. We do not, because life does
           not work that way.</p>
        <p>A home you cannot leave is not really a home. A job you cannot reach is
           not really a job. A benefit that disappears the moment you earn a wage
           is not really support.</p>
        <p>Access is the thread that runs through all of it. We work on the whole
           thread, and on the power communities need to defend it.</p>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap stack">
        <h2>Our projects</h2>
        <p class="lede">Programs that meet a need directly, alongside our advocacy.</p>
        <ul class="grid no-bullet">
          <li class="card">
            <h3><a class="card__link" href="/blue-envelope/">The Blue Envelope Project</a></h3>
            <p>Smoother traffic stops when a driver or passenger communicates differently. Find a program near you.</p>
          </li>
          <li class="card">
            <h3><a class="card__link" href="/resources/">Resource Hub &amp; Calendar</a></h3>
            <p>Disability programs, services, and events from Ohio counties and agencies, in one searchable place.</p>
          </li>
        </ul>
      </div>
    </section>
${CTA}`,
  },

  /* --------------------------------------------------------------- About */
  {
    file: "about/index.html",
    url: "/about/",
    title: "About Us | Be Enabled Advocacy Alliance",
    description:
      "Be Enabled Advocacy Alliance is a disability-led Ohio non-profit. Learn what disability-led means, how we work, and why we join five areas of life together.",
    h1: "About Be Enabled Advocacy Alliance",
    crumb: "About",
    trail: [],
    body: `
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>About Be Enabled Advocacy Alliance</h1>

        <div class="in-short">
          <h2>In short</h2>
          <p>We are an Ohio non-profit led by disabled people.</p>
          <p>We do three kinds of work: advocacy, programs, and community building.</p>
          <p>We work on five parts of life at once, because they hold each other up.</p>
          <p>We want disabled people to have both the basics of a good life and the
             power to protect them.</p>
        </div>

        <h2>Who we are</h2>
        <p>Be Enabled Advocacy Alliance is a disability-led advocacy, programming,
           and community organization based in Columbus, Ohio. Most people use the short name BEAA, said
           as "bee-ay-ay".</p>
        <p>We work to grow autonomy and agency for people who are pushed to the
           edges — and above all for disabled people. <a href="/glossary/#autonomy">Autonomy</a>
           means running your own life. <a href="/glossary/#agency">Agency</a>
           means having a real say in what happens to you.</p>

        <h2>What "disability-led" means here</h2>
        <p>It means disabled people are not just consulted. We set the agenda, do
           the work, and make the decisions.</p>
        <p>Plenty of groups speak about disabled people. Fewer are run by them.
           That difference shows up in what gets prioritized, what gets noticed,
           and what gets left out.</p>

        <h2>How we work</h2>
        <dl class="def-list">
          <dt>Advocacy</dt>
          <dd>We push for better rules, better services, and better design. Some of
              that is public. A lot of it is slow work with agencies and providers.</dd>

          <dt>Programming</dt>
          <dd>We run projects that meet a need directly, rather than waiting for a
              policy to change. <a href="/blue-envelope/">The Blue Envelope Project</a>
              and our <a href="/resources/">Resource Hub &amp; Calendar</a> are two of them.</dd>

          <dt>Community</dt>
          <dd>We build the space many of us needed and never had: somewhere to find
              support, guidance, connection, culture, and to be believed.</dd>
        </dl>

        <h2>The five areas, and why we refuse to separate them</h2>
        <p>We work across housing, healthcare, education, transportation, and money
           security. We treat them as one system because that is how they are lived.</p>
        <p>A missed bus becomes a missed appointment. A missed appointment becomes a
           lapsed prescription. A lapsed prescription becomes a lost job. The parts
           are not separate, so our work is not either.</p>
        <p><a href="/what-we-do/">Read about the five areas we work on</a></p>

        <h2>Our legal status</h2>
        <p>Be Enabled Advocacy Alliance is an Ohio non-profit organization under section
           <a href="/glossary/#sec-501c3">501(c)(3)</a> of the United States tax code.
           Gifts to us may be tax deductible.</p>
        <!-- TODO(content): EIN, year founded, mailing address, board and staff
             names, and the annual report link. See CONTENT-TODO.md. These are
             deliberately left blank rather than filled with placeholder text. -->
        <p class="text-muted">We are still writing up our board, our finances, and
           our full history for this page.</p>
      </div>
    </section>
${CTA}`,
  },

  /* -------------------------------------------------------- What we do */
  {
    file: "what-we-do/index.html",
    url: "/what-we-do/",
    title: "What We Do | Be Enabled Advocacy Alliance",
    description:
      "We work across five connected areas: housing, healthcare, education, transportation, and money security, plus the direct support technology that ties them together.",
    h1: "What we do",
    crumb: "What we do",
    trail: [],
    body: `
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>What we do</h1>
        <p class="lede">Five areas of life, treated as one system.</p>

        <div class="in-short">
          <h2>In short</h2>
          <p>We work on housing, healthcare, education, transportation, and money security.</p>
          <p>We also work on direct support technology — the everyday tools disabled people rely on.</p>
          <p>We keep these together because a problem in one area causes problems in the others.</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="wrap">
        <h2>The five areas</h2>
        <ul class="grid no-bullet">
${domainCards}
        </ul>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap wrap--narrow stack">
        <h2>Direct support technology</h2>
        <p>Direct support technology means the tools that carry daily life: the app
           that books a ride, the device that lets someone write or speak, the
           system a care agency uses to log hours.</p>
        <p>These tools decide who gets served and who gets stuck. A booking app that
           a screen reader cannot read will lock out a blind rider just as firmly as
           a step at the door.</p>
        <p>So we treat technology as infrastructure, not as a gadget. We ask for
           tools designed with disabled people from the start.</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h2>How the five areas pull on each other</h2>
        <p>Here is one ordinary chain of events.</p>
        <ul class="tick-list">
          <li>The lift at the station is broken, so the trip to the clinic does not happen.</li>
          <li>The missed appointment means a prescription runs out.</li>
          <li>Being unwell means missing shifts at work.</li>
          <li>Lost wages put the rent at risk.</li>
          <li>An unstable address makes it harder to keep benefits and harder to stay in school.</li>
        </ul>
        <p>One broken lift, five areas of life. That is why we do not pick just one.</p>
      </div>
    </section>
${CTA}`,
  },

];

/* -------------------------------------------------------- Domain pages --
   Each follows the same shape: an "In short" summary (the conforming
   supplemental version permitted by SC 3.1.5), what is happening, what we do,
   and how the area pulls on the other four. */
const domainPage = ({ slug, title, description, h1, lede, inShort, whatsHappening, whatWeDo, connects }) => ({
  file: `what-we-do/${slug}/index.html`,
  url: `/what-we-do/${slug}/`,
  title,
  description,
  h1,
  crumb: h1,
  trail: [{ name: "What we do", url: "/what-we-do/" }],
  /* Not linked from anywhere on the site yet, and left out of sitemap.xml —
     see CONTENT-TODO.md. The page still exists and works for anyone with the
     direct URL; noindex just keeps search engines from surfacing it. */
  noindex: true,
  body: `
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>${h1}</h1>
        <p class="lede">${lede}</p>

        <div class="in-short">
          <h2>In short</h2>
${inShort.map((l) => `          <p>${l}</p>`).join("\n")}
        </div>

        <h2>What is happening now</h2>
${whatsHappening}

        <h2>What we do about it</h2>
${whatWeDo}

        <h2>How this connects to the rest</h2>
${connects}
      </div>
    </section>
${CTA}`,
});

const DOMAIN_PAGES = [
  domainPage({
    slug: "housing",
    title: "Housing | Be Enabled Advocacy Alliance",
    description:
      "Disabled people need homes they can get into, afford, and stay in. We work for accessible, affordable housing and the right to live in your own community.",
    h1: "Housing",
    lede: "A home you can get into, afford, and stay in.",
    inShort: [
      "Most homes are built with steps, narrow doors, and bathrooms nobody can use in a wheelchair.",
      "Accessible homes are rare, so they cost more and fill up fast.",
      "Some disabled people end up in nursing homes when they could live at home with the right support.",
      "We work for homes that are accessible and affordable, and for the right to stay in your own community.",
    ],
    whatsHappening: `        <p>Very little housing is built to be accessible. What exists is scattered,
           often old, and usually more expensive. Waiting lists run for years.</p>
        <p>Landlords are required to allow reasonable changes to a home, but the
           tenant often has to pay for them and undo them later. That is a real
           cost most renters cannot carry.</p>
        <p>When accessible housing cannot be found, people get placed in nursing
           homes and other institutions. Many of them do not need to be there. They
           need a step-free door and a few hours of support a day.</p>
        <p>The Supreme Court settled the principle in 1999 in a case called
           <a href="/glossary/#olmstead">Olmstead</a>: needless segregation of
           disabled people is discrimination. Twenty-five years on, the practice has
           not caught up with the ruling.</p>`,
    whatWeDo: `        <ul class="tick-list">
          <li>We push local builders and planners to include step-free entrances,
              wider doors, and usable bathrooms from the first drawing, when it is
              cheap, instead of retrofitting later, when it is not.</li>
          <li>We help people ask for changes to a rented home, and push back when a
              reasonable request is refused.</li>
          <li>We support people who want to move out of an institution and back into
              their own community, and we press the agencies that make that slow.</li>
          <li>We speak up for more Home and Community-Based Services
              (<a href="/glossary/#hcbs">HCBS</a>), the funding that pays for support
              in your own home rather than in a facility.</li>
        </ul>`,
    connects: `        <p>Housing is the address everything else is delivered to. Care visits, post
           about benefits, a school place, a bus route — all of them assume a stable
           home.</p>
        <p>Where you live also decides what you can reach. A cheaper flat with no bus
           route can cost more than an expensive one on a good line.</p>
        <p><a href="/what-we-do/transportation/">Read about our transportation work</a>
           and <a href="/what-we-do/healthcare/">read about our healthcare work</a>.</p>`,
  }),

  domainPage({
    slug: "healthcare",
    title: "Healthcare | Be Enabled Advocacy Alliance",
    description:
      "Care that reaches disabled people, equipment that fits real life, and clinics you can actually get into. We work on access, coverage, and being believed.",
    h1: "Healthcare",
    lede: "Care that reaches you, and equipment that actually fits your life.",
    inShort: [
      "Many clinics cannot examine a patient who cannot stand or move to the table.",
      "Getting a wheelchair or other equipment approved can take months.",
      "Disabled people are often not believed when they describe their own symptoms.",
      "We work for care that is reachable, equipment that arrives on time, and staff who listen.",
    ],
    whatsHappening: `        <p>A clinic can have a ramp at the door and still be unusable. If the exam
           table does not lower, the scale cannot take a wheelchair, and no one is
           trained to transfer a patient safely, the visit does not really happen.</p>
        <p>Equipment is its own maze. A wheelchair, a lift, or a communication device
           can take months to be approved, and is often approved in a cheaper form
           than the one that was actually prescribed.</p>
        <p>There is also the part that does not show up in any policy document. Many
           disabled people are talked past, talked over, or told a symptom is just
           part of their condition. Being disbelieved delays diagnosis, and delay
           does real harm.</p>`,
    whatWeDo: `        <ul class="tick-list">
          <li>We help people appeal when equipment or care is refused, and we track
              the refusals that keep repeating.</li>
          <li>We work with clinics on the things that actually decide access:
              height-adjustable tables, wheelchair scales, longer appointment slots,
              and staff training.</li>
          <li>We push for Home and Community-Based Services
              (<a href="/glossary/#hcbs">HCBS</a>) so support arrives where people
              live, not only where a facility can bill for it.</li>
          <li>We work on making health information plain, so people can act on it
              without needing an interpreter for their own care.</li>
        </ul>`,
    connects: `        <p>Care depends on getting there. It depends on a stable address for post and
           follow-up. It depends on money, because a co-payment can be the reason an
           appointment is skipped.</p>
        <p>It runs the other way too. Untreated pain costs people jobs and school
           terms, which costs income, which costs housing.</p>
        <p><a href="/what-we-do/transportation/">Read about our transportation work</a>
           and <a href="/what-we-do/financial-security/">read about our work on money and benefits</a>.</p>`,
  }),

  domainPage({
    slug: "education",
    title: "Education | Be Enabled Advocacy Alliance",
    description:
      "School and training that expect disabled students to succeed. We work on support plans, college access, and the low expectations that limit futures.",
    h1: "Education",
    lede: "School and training that expect you to succeed.",
    inShort: [
      "Disabled students have a legal right to the support they need at school.",
      "Getting that support often depends on how well a family can argue for it.",
      "Support at college works differently, and many students find that out too late.",
      "We help families ask for what is owed, and we push schools to expect more.",
    ],
    whatsHappening: `        <p>In United States public schools, a disabled student may have an
           Individualized Education Program (<a href="/glossary/#iep">IEP</a>) or a
           504 plan. Both are legal documents. Both describe support the school is
           required to provide.</p>
        <p>The right exists. Getting it delivered is a different matter. Families who
           know the law, have time for meetings, and can push hard tend to get more.
           Families who cannot do those things tend to get less. That gap is not
           about the children.</p>
        <p>College changes the rules again. Nobody writes a plan for you any more.
           You have to identify yourself as disabled, ask for adjustments, and supply
           the paperwork. Students who were supported all through school often arrive
           having never been taught to do this.</p>
        <p>Underneath all of it sits low expectation, which is harder to appeal than
           any decision.</p>`,
    whatWeDo: `        <ul class="tick-list">
          <li>We help families prepare for school meetings and understand what the
              school must provide.</li>
          <li>We teach students to speak for themselves, so the skill transfers when
              the support system does not.</li>
          <li>We work with colleges and training providers on making disability
              services easy to find and easy to use.</li>
          <li>We challenge the assumption that a disabled student is a lower bet.</li>
        </ul>`,
    connects: `        <p>Getting to school needs transport. Staying in school needs stable housing.
           Learning needs health needs that are actually met.</p>
        <p>And school decides a lot about the money side of life later on, which is
           why low expectations are so expensive.</p>
        <p><a href="/what-we-do/financial-security/">Read about our work on money and benefits</a>
           and <a href="/what-we-do/housing/">read about our housing work</a>.</p>`,
  }),

  domainPage({
    slug: "transportation",
    title: "Transportation | Be Enabled Advocacy Alliance",
    description:
      "A way to get where you are going, when you need to go. We work on accessible transit, paratransit that runs on time, and rural transport gaps.",
    h1: "Transportation",
    lede: "A way to get where you are going, when you need to go.",
    inShort: [
      "A broken lift or a missing curb ramp can end a journey before it starts.",
      "Paratransit often has to be booked a day ahead and can still arrive very late.",
      "Outside cities there is frequently no accessible transport at all.",
      "We work for transport that is reliable, not just technically available.",
    ],
    whatsHappening: `        <p>Most transport systems are accessible on paper. The gap is in whether they
           work on the day. A station lift that is out of service, a bus ramp that is
           not deployed, a driver who has not been trained — each one ends a trip.</p>
        <p><a href="/glossary/#paratransit">Paratransit</a> is the door-to-door
           service for people who cannot use regular buses and trains. It usually has
           to be booked the day before, comes within a wide time window, and often
           runs late. It is very hard to hold a job on a service that cannot promise
           when it will arrive.</p>
        <p>Outside cities the problem is simpler and worse: there is often nothing at
           all. Rural disabled people are frequently reliant on family, or they do
           not travel.</p>
        <p>Newer services have added a newer problem. Booking apps that a screen
           reader cannot read lock people out just as effectively as a step, and
           drivers still refuse service dogs and folding wheelchairs.</p>`,
    whatWeDo: `        <ul class="tick-list">
          <li>We track broken lifts, ramps, and stops, and keep reporting them until
              they are fixed.</li>
          <li>We push transport agencies to publish honest data about how often
              paratransit actually arrives on time.</li>
          <li>We work on rural transport gaps, which get far less attention than city
              systems.</li>
          <li>We press ride-hailing and booking services to make their apps usable
              with a screen reader, and to enforce their own service animal rules.</li>
        </ul>`,
    connects: `        <p>Transport is the connective tissue. It is how you reach the clinic, the
           school, the job, and the benefits office.</p>
        <p>It is also why a cheaper home in the wrong place is not cheaper. A home
           you cannot leave is not a home. It is an address.</p>
        <p><a href="/what-we-do/healthcare/">Read about our healthcare work</a> and
           <a href="/what-we-do/education/">read about our education work</a>.</p>`,
  }),

  domainPage({
    slug: "financial-security",
    title: "Money and Benefits | Be Enabled Advocacy Alliance",
    description:
      "Enough income to live on, without losing the support you need. We work on benefit cliffs, asset limits, ABLE accounts, and fair pay for disabled workers.",
    h1: "Money and benefits",
    lede: "Enough income to live on, without losing the support you need.",
    inShort: [
      "Many disability benefits stop or shrink as soon as you earn or save a little.",
      "That means taking a job can leave someone worse off than before.",
      "Some disabled workers are still legally paid less than the minimum wage.",
      "We work for rules that let people earn, save, and still keep their care.",
    ],
    whatsHappening: `        <p>Two main programs support disabled adults in the United States.
           Supplemental Security Income (<a href="/glossary/#ssi">SSI</a>) is based on
           need. Social Security Disability Insurance
           (<a href="/glossary/#ssdi">SSDI</a>) is based on past work. Both come with
           strict limits on what you may earn and what you may keep.</p>
        <p>Those limits create what people call a
           <a href="/glossary/#benefit-cliff">benefit cliff</a>. Earn a little over
           the line and support does not taper — it drops. Someone can take a raise
           and end the month with less money and no healthcare. So people turn down
           hours, and it looks like a choice.</p>
        <p>Saving is restricted too. The asset limit for Supplemental Security Income
           has been 2,000 dollars since 1989 and has never been adjusted for
           inflation. Saving for an emergency can cost you the benefit.</p>
        <p><a href="/glossary/#able-account">ABLE accounts</a> were created to fix
           part of this, and they do help, but only people whose disability began
           before a set age can open one.</p>
        <p>There is also section 14(c) of the Fair Labor Standards Act, which still
           lets some employers pay disabled workers below the minimum wage.</p>`,
    whatWeDo: `        <ul class="tick-list">
          <li>We help people work out what a job will actually do to their benefits
              before they take it, so the decision is informed rather than feared.</li>
          <li>We help people open and use an ABLE account where they qualify.</li>
          <li>We campaign to raise the asset limits, which have not moved in decades.</li>
          <li>We support ending section 14(c) and the subminimum wage.</li>
        </ul>`,
    connects: `        <p>Money is what turns a right into a real option. Rent, co-payments, fares,
           and equipment all cost money.</p>
        <p>And it runs both ways. Poor transport limits which jobs you can take. An
           unmet health need limits how many hours you can work. Weak education
           limits pay for a lifetime.</p>
        <p><a href="/what-we-do/housing/">Read about our housing work</a> and
           <a href="/what-we-do/healthcare/">read about our healthcare work</a>.</p>`,
  }),
];

PAGES.push(...DOMAIN_PAGES);

/* --------------------------------------------------------- Resource Hub -- */
PAGES.push(
  {
    file: "resources/index.html",
    url: "/resources/",
    title: "Resource Hub and Calendar | Be Enabled Advocacy Alliance",
    description:
      "Disability programs, services, and events from counties and agencies across Ohio, searchable by county, topic, and disability type.",
    h1: "Resource Hub and Calendar",
    crumb: "Resource Hub and Calendar",
    trail: [],
    body: `
    <div class="hub">
    ${hubTabs("/resources/")}
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>Resource Hub &amp; Calendar</h1>
        <p class="lede">Disability programs, services, and events from across
           Ohio, in one place you can search.</p>

        <div class="in-short">
          <h2>In short</h2>
          <p>This page lists disability programs, services, and events from Ohio counties and agencies.</p>
          <p>You can search by county, topic, and disability type.</p>
          <p>Our team checked and added most of what is here so far from each organization's own website; anyone can also tell us about a program using our form.</p>
          <p>Dates can change, so check with the organizer before you go.</p>
          <p>This page is still growing, and some Ohio counties do not have a listing yet.</p>
        </div>

        <h2>What this is</h2>
        <p>Finding disability services in Ohio usually means checking one
           county at a time, or one agency at a time. The Resource Hub brings
           that information into one searchable place instead.</p>
        <p>It covers ongoing programs, such as a weekly peer support group, and
           one-time events, such as a benefits workshop. Each one is tagged
           with its county, its topic, and the kind of disability it serves,
           so you can search by whichever of those matters to you.</p>
        <p>We are building this out gradually. Every one of Ohio's 88 counties
           is already in the search below, even the ones without a listing
           yet.</p>

        <h2>How a program gets listed here</h2>
        <p>Nothing posts directly to this page.</p>
        <ol class="tick-list">
          <li>Someone tells us about a program using the
              <a href="/resources/submit/">submission form</a> — the
              organization that runs it, or someone who just knows about it
              — or our own team finds and checks one directly on the
              organization's own site, which is how most listings here got
              added so far.</li>
          <li>Our team checks it for accuracy and plain language.</li>
          <li>Once we approve it, it appears here for everyone to find. If we
              need a change first, we send the submission back with a
              note.</li>
        </ol>
        <p>Every listing links back to the organization's own site, so you can
           always confirm details there before you go. Know a program that
           should be here?
           <a href="/resources/submit/">Submit a program</a>, whether or not
           you run it yourself.</p>
        <p>Did we get something wrong?
           <a href="/resources/correct/">Tell us what to fix</a>. Each listing
           also has a link that fills in its name for you.</p>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap stack">
        <h2>Browse programs and events</h2>

        <h3>Browse by topic</h3>
        <p>Pick a topic to jump straight to programs about it.</p>
        <div class="chip-group" role="group" aria-label="Browse by topic" id="hubTopics">
${topicChips}
        </div>

        <h3>Filter and search</h3>
        <div class="hub-filters">
          <div class="field">
            <label for="hubCounty">County</label>
            <select id="hubCounty">
${countyOptions}
            </select>
          </div>
          <div class="field">
            <label for="hubAgencyType">Agency type</label>
            <select id="hubAgencyType">
${agencyOptions}
            </select>
          </div>
          <div class="field">
            <label for="hubDisability">Disability type</label>
            <select id="hubDisability">
${disabilityOptions}
            </select>
          </div>
          <div class="field">
            <label for="hubSearch">Search by name or description</label>
            <input type="search" id="hubSearch" autocomplete="off" aria-describedby="hubFilterHint">
          </div>
        </div>
        <p class="field__hint" id="hubFilterHint">Filters apply together. Choose "All" again to clear one.</p>

        <noscript>
          <p class="field__hint">These filters need JavaScript to work.
             Without it, this page shows every approved program below. Use
             your browser's own find function (often Ctrl+F, or Cmd+F on a
             Mac) to search this page for a county or topic.</p>
        </noscript>

        <h3>View</h3>
        <div class="view-toggle" role="group" aria-label="View">
          <button type="button" data-view="list" aria-pressed="true">List</button>
          <button type="button" data-view="day" aria-pressed="false">Day</button>
          <button type="button" data-view="month" aria-pressed="false">Month</button>
        </div>

        <!-- Announces the result of a filter or search to screen readers, the
             way the visible list change does for everyone else (SC 4.1.3).
             Filled by app.js; empty until a filter is applied. -->
        <p class="visually-hidden" id="hubCount" role="status"></p>

        <div id="hubListPanel">
          <p class="hub-empty" id="hubEmpty" hidden>Nothing matches those
             filters. <a href="/resources/submit/">Tell us about a program
             we are missing</a>, or try different filters.</p>
          <ul class="listing-list" id="hubList">
${hubListingCards}
          </ul>
          <p id="hubMoreWrap" class="hub-more" hidden>
            <span id="hubMoreText"></span>
            <button type="button" class="btn btn--secondary" id="hubMore">Show 20 more programs</button>
          </p>
          <details class="hub-past" id="hubPast">
            <summary>Past events (<span id="hubPastCount">${hubPast.length}</span>)</summary>
            <p>We keep past events here so there is a record. Many come back
               each year, so check the organizer's site for the next date.</p>
            <ul class="listing-list" id="hubPastList">
${hubPastCards}
            </ul>
          </details>
        </div>

        <div id="hubDayPanel" hidden>
          <div class="day-nav">
            <button type="button" class="btn btn--secondary" id="hubDayPrev">Previous day</button>
            <h4 id="hubDayLabel" tabindex="-1">Today</h4>
            <button type="button" class="btn btn--secondary" id="hubDayNext">Next day</button>
          </div>
          <div id="hubDayAgenda" class="flow"></div>
        </div>

        <div id="hubMonthPanel" hidden>
          <div class="day-nav">
            <button type="button" class="btn btn--secondary" id="hubMonthPrev">Previous month</button>
            <h4 id="hubMonthLabel" tabindex="-1">This month</h4>
            <button type="button" class="btn btn--secondary" id="hubMonthNext">Next month</button>
          </div>
          <div id="hubMonthAgenda" class="flow"></div>
        </div>
      </div>
    </section>
    </div>
${CTA}`,
  },

  /* -------------------------------------------------- Submit a program -- */
  {
    file: "resources/submit/index.html",
    url: "/resources/submit/",
    title: "Submit a Program | Be Enabled Advocacy Alliance",
    description:
      "Tell us about a disability program, service, or event so our team can review it and add it to the Ohio Resource Hub and Calendar.",
    h1: "Submit a program",
    crumb: "Submit a program",
    trail: [{ name: "Resource Hub and Calendar", url: "/resources/" }],
    body: `
    <div class="hub">
    ${hubTabs("/resources/submit/")}
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>Submit a program</h1>
        <p class="lede">Tell us about a disability program, service, or event
           for the <a href="/resources/">Resource Hub &amp; Calendar</a>.</p>

        <div class="in-short">
          <h2>In short</h2>
          <p>Use this form to tell us about a program, service, or event.</p>
          <p>Our team checks every submission before it goes on the public Hub.</p>
          <p>If we need a change first, we will get back to you using the contact details you give us.</p>
        </div>

        <h2>Before you start</h2>
        <p>Anyone can use this form: the person, family, or organization that
           runs a program, or someone who just knows about one. It does not
           post live right away. Our small team reviews it, may follow up for
           anything unclear, and only then adds it to the public Hub.</p>
        <p>Have several programs to add, or a lot of detail to share? Use the
           <a href="/contact/">contact form</a> instead and we will work out
           the best way to get it all in.</p>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap wrap--narrow stack">
        <h2>Tell us about the program</h2>

        <!-- SC 3.3.6 Error Prevention (All): app.js adds the same
             review-and-confirm step used on the contact form. Posts to
             FormSubmit, same as the contact form. -->
        <form class="contact-form" id="sp" method="post" action="https://formsubmit.co/info@beenabled.org" data-confirm-before-send>
          <!-- FormSubmit (formsubmit.co) turns this plain POST into an email to
               info@beenabled.org. Nothing of theirs is embedded or scripted on
               this page, which is the only way a third-party form service can sit
               inside the AAA claim. The underscore fields are its settings; the
               address must be activated once — see CONTENT-TODO.md. -->
          <input type="hidden" name="_subject" value="Resource Hub program submission">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_next" value="https://beenabled.org/resources/submit/sent/">
          <input type="hidden" name="_captcha" value="false">
          <!-- Honeypot in place of a CAPTCHA, which would be their widget on
               their page and a barrier in its own right. Hidden from everyone,
               assistive technology included, so no person ever fills it in. -->
          <label hidden>Leave this box empty <input type="text" name="_honey" tabindex="-1" autocomplete="off"></label>
          <div class="field">
            <label for="sp-title">Program or event name <span class="field__req">(required)</span></label>
            <p class="field__hint" id="sp-title-hint">What is it called?</p>
            <input type="text" id="sp-title" name="title" required data-required-message="Please give the program or event a name." aria-describedby="sp-title-hint">
            <p class="field__error" id="sp-title-error"></p>
          </div>

          <div class="field">
            <label for="sp-description">Description <span class="field__req">(required)</span></label>
            <p class="field__hint" id="sp-description-hint">Describe it in plain language, as you would to someone who has never heard of it.</p>
            <textarea id="sp-description" name="description" required data-required-message="Please add a short description." aria-describedby="sp-description-hint"></textarea>
            <p class="field__error" id="sp-description-error"></p>
          </div>

          <fieldset>
            <legend>Category <span class="field__req">(choose all that apply)</span></legend>
            <div class="radio-row">
${categoryCheckboxes}
            </div>
          </fieldset>

          <div class="field">
            <label for="sp-county">County <span class="field__req">(required)</span></label>
            <p class="field__hint" id="sp-county-hint">Which county is this based in?</p>
            <select id="sp-county" name="county" required data-required-message="Please choose the county this is based in." aria-describedby="sp-county-hint">
${countyOptionsRequired}
            </select>
            <p class="field__error" id="sp-county-error"></p>
          </div>

          <div class="field">
            <label for="sp-other-counties">Other counties or regions this also serves <span class="field__req">(optional)</span></label>
            <p class="field__hint" id="sp-other-counties-hint">Leave this blank if it only serves the county above.</p>
            <input type="text" id="sp-other-counties" name="otherCounties" aria-describedby="sp-other-counties-hint">
          </div>

          <div class="field">
            <label for="sp-disability">Disability type <span class="field__req">(required)</span></label>
            <p class="field__hint" id="sp-disability-hint">Choose the closest match. Choose "Developmental disability" if it is open to everyone.</p>
            <select id="sp-disability" name="disabilityType" required data-required-message="Please choose the disability type this program is for." aria-describedby="sp-disability-hint">
${disabilityOptionsRequired}
            </select>
            <p class="field__error" id="sp-disability-error"></p>
          </div>

          <div class="field">
            <label for="sp-datetime">Date and time <span class="field__req">(optional)</span></label>
            <p class="field__hint" id="sp-datetime-hint">Leave this blank for an ongoing program. Fill it in for a one-time event.</p>
            <input type="datetime-local" id="sp-datetime" name="dateTime" aria-describedby="sp-datetime-hint">
          </div>

          <div class="field">
            <label for="sp-location">Location <span class="field__req">(required)</span></label>
            <p class="field__hint" id="sp-location-hint">A street address, or "Virtual" if there is no physical location.</p>
            <input type="text" id="sp-location" name="location" required data-required-message="Please add a location, or write &quot;Virtual&quot;." aria-describedby="sp-location-hint">
            <p class="field__error" id="sp-location-error"></p>
          </div>

          <div class="field">
            <label for="sp-access">Accessibility notes <span class="field__req">(optional)</span></label>
            <p class="field__hint" id="sp-access-hint">For example: wheelchair accessible, ASL interpretation, sensory-friendly hours.</p>
            <textarea id="sp-access" name="accessibilityNotes" aria-describedby="sp-access-hint"></textarea>
          </div>

          <div class="field">
            <label for="sp-agency-name">Organizer name <span class="field__req">(required)</span></label>
            <p class="field__hint" id="sp-agency-name-hint">The person, family, or organization running this program.</p>
            <input type="text" id="sp-agency-name" name="agencyName" required data-required-message="Please add the name of the person or organization running this." aria-describedby="sp-agency-name-hint">
            <p class="field__error" id="sp-agency-name-error"></p>
          </div>

          <div class="field">
            <label for="sp-agency-type">Organizer type <span class="field__req">(required)</span></label>
            <p class="field__hint" id="sp-agency-type-hint">The kind of organization running this program, or "Individual or family" if it is not run by a formal organization.</p>
            <select id="sp-agency-type" name="agencyType" required data-required-message="Please choose the kind of organization this is." aria-describedby="sp-agency-type-hint">
${agencyOptionsRequired}
            </select>
            <p class="field__error" id="sp-agency-type-error"></p>
          </div>

          <div class="field">
            <label for="sp-contact-name">Your name <span class="field__req">(optional)</span></label>
            <p class="field__hint" id="sp-contact-name-hint">Who should we contact if we have a question about this submission?</p>
            <input type="text" id="sp-contact-name" name="contactName" autocomplete="name" aria-describedby="sp-contact-name-hint">
          </div>

          <div class="field">
            <label for="sp-contact-email">Your email address <span class="field__req">(required)</span></label>
            <p class="field__hint" id="sp-contact-email-hint">So we can reach you about this submission or send it back if we need a change.</p>
            <input type="email" id="sp-contact-email" name="email" required data-required-message="Please add an email address so we can reach you about this submission." autocomplete="email" aria-describedby="sp-contact-email-hint">
            <p class="field__error" id="sp-contact-email-error"></p>
          </div>

          <div class="field">
            <label for="sp-contact-phone">Your phone number <span class="field__req">(optional)</span></label>
            <input type="tel" id="sp-contact-phone" name="contactPhone" autocomplete="tel">
          </div>

          <p class="btn-row" style="margin-block-start: var(--space-6)">
            <button type="submit" class="btn btn--primary">Send this submission</button>
          </p>

          <div class="form-status" role="status" data-form-status></div>
        </form>
      </div>
    </section>
    </div>`,
  },

  /* ---------------------------------------------------- Fix a listing -- */
  {
    file: "resources/correct/index.html",
    url: "/resources/correct/",
    title: "Did We Get It Wrong? | Be Enabled Advocacy Alliance",
    description:
      "Tell us about a mistake in the Ohio Resource Hub and Calendar, such as a wrong date, place, or link, so our team can check it and fix it.",
    h1: "Did we get it wrong?",
    crumb: "Did we get it wrong?",
    trail: [{ name: "Resource Hub and Calendar", url: "/resources/" }],
    body: `
    <div class="hub">
    ${hubTabs("/resources/correct/")}
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>Did we get it wrong?</h1>
        <p class="lede">Tell us, and we will fix it. Dates change, programs
           end, and we make mistakes.</p>

        <div class="in-short">
          <h2>In short</h2>
          <p>Use this form to tell us about a mistake on the Resource Hub.</p>
          <p>Anyone can use it, not only the people who run a program.</p>
          <p>Our team checks each report before we change the listing.</p>
        </div>

        <p>Rather send an email? Write to
           <a href="mailto:info@beenabled.org">info@beenabled.org</a>. Is a
           program missing? <a href="/resources/submit/">Submit a program</a>
           instead.</p>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap wrap--narrow stack">
        <h2>Tell us what to fix</h2>

        <!-- Same review-and-confirm step and same FormSubmit setup as the
             submission form. See the notes there and in CONTENT-TODO.md.
             app.js fills in the listing name when someone arrives from a
             listing's own "Did we get it wrong?" link. -->
        <form class="contact-form" id="fx" method="post" action="https://formsubmit.co/info@beenabled.org" data-confirm-before-send>
          <input type="hidden" name="_subject" value="Resource Hub correction">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_next" value="https://beenabled.org/resources/correct/sent/">
          <input type="hidden" name="_captcha" value="false">
          <label hidden>Leave this box empty <input type="text" name="_honey" tabindex="-1" autocomplete="off"></label>

          <div class="field">
            <label for="fx-listing">Which listing? <span class="field__req">(required)</span></label>
            <p class="field__hint" id="fx-listing-hint">The name of the program or event. Close is fine.</p>
            <input type="text" id="fx-listing" name="listing" required data-prefill="listing" data-required-message="Please tell us which listing has the mistake." aria-describedby="fx-listing-hint">
            <p class="field__error" id="fx-listing-error"></p>
          </div>

          <fieldset>
            <legend>What is wrong? <span class="field__req">(choose any that apply)</span></legend>
            <div class="radio-row">
${correctionCheckboxes}
            </div>
          </fieldset>

          <div class="field">
            <label for="fx-details">What should we fix? <span class="field__req">(required)</span></label>
            <p class="field__hint" id="fx-details-hint">Tell us what it should say, if you know. A few words is enough.</p>
            <textarea id="fx-details" name="details" required data-required-message="Please tell us what to fix." aria-describedby="fx-details-hint"></textarea>
            <p class="field__error" id="fx-details-error"></p>
          </div>

          <div class="field">
            <label for="fx-source">Where can we check this? <span class="field__req">(optional)</span></label>
            <p class="field__hint" id="fx-source-hint">A website, a phone number, or "I run this program."</p>
            <input type="text" id="fx-source" name="whereToCheck" aria-describedby="fx-source-hint">
          </div>

          <div class="field">
            <label for="fx-email">Your email address <span class="field__req">(optional)</span></label>
            <p class="field__hint" id="fx-email-hint">Only if we may write to you with a question.</p>
            <input type="email" id="fx-email" name="email" autocomplete="email" aria-describedby="fx-email-hint">
            <p class="field__error" id="fx-email-error"></p>
          </div>

          <p class="btn-row" style="margin-block-start: var(--space-6)">
            <button type="submit" class="btn btn--primary">Send this correction</button>
          </p>

          <div class="form-status" role="status" data-form-status></div>
        </form>
      </div>
    </section>
    </div>`,
  },
);

/* ----------------------------------------------------------- Glossary --
   Required by SC 3.1.3 Unusual Words and SC 3.1.4 Abbreviations. An
   <abbr title> alone does not satisfy AAA, because the title attribute cannot
   be reached by keyboard or touch. So every term is spelled out in visible text
   on first use and linked here. */
const TERMS = [
  ["sec-501c3", "501(c)(3)", `The part of the United States tax code that covers charities. A 501(c)(3) organization does not pay federal income tax, and gifts to it may be tax deductible.`],
  ["sec-504-plan", "504 plan", `A written plan that sets out the changes a school will make for a disabled student. It comes from Section 504 of the Rehabilitation Act. It is usually shorter and simpler than an Individualized Education Program.`],
  ["able-account", "ABLE account", `A savings account a disabled person can use without losing benefits. Money in an ABLE account does not count toward the usual savings limit. Only people whose disability began before a set age can open one.`],
  ["ada", "ADA (Americans with Disabilities Act)", `A United States law passed in 1990. It makes it illegal to discriminate against disabled people in work, public services, and public places.`],
  ["agency", "Agency", `Having a real say in what happens to you. Being the one who decides, rather than the one who is decided about.`],
  ["assistive-technology", "Assistive technology", `Any tool that helps a disabled person do something. It covers everything from a walking stick to screen reading software.`],
  ["autonomy", "Autonomy", `Running your own life. Making your own choices about where you live, who supports you, and what you do.`],
  ["benefit-cliff", "Benefit cliff", `The point where earning slightly more money causes benefits to stop suddenly instead of reducing gradually. It can leave someone worse off after a pay rise.`],
  ["blue-envelope-project", "Blue Envelope Project", `A Be Enabled Advocacy Alliance program. A blue envelope holds a driver's license, registration, and insurance, plus short notes for the officer, so a traffic stop can go more smoothly when the driver or a passenger communicates differently. Using one is always voluntary. See the <a href="/blue-envelope/">Blue Envelope Project page</a> to find a program near you.`],
  ["direct-support-technology", "Direct support technology", `The everyday tools disabled people use to get through the day. Booking apps, communication devices, and the systems care agencies use to schedule support.`],
  ["disability-led", "Disability-led", `An organization where disabled people set the agenda and make the decisions, rather than only being asked for their views.`],
  ["dme", "DME (durable medical equipment)", `Equipment prescribed for use over a long period, such as a wheelchair, a hoist, or a hospital bed.`],
  ["hcbs", "HCBS (Home and Community-Based Services)", `Funding that pays for support in a person's own home and neighborhood, instead of in a nursing home or other institution.`],
  ["iep", "IEP (Individualized Education Program)", `A legal document for a disabled student in a United States public school. It sets out the student's goals and the support the school must provide.`],
  ["medicaid-waiver", "Medicaid waiver", `A program that lets a state use Medicaid money in ways the normal rules would not allow. Waivers are often how support at home gets paid for.`],
  ["olmstead", "Olmstead decision", `A United States Supreme Court ruling from 1999. It found that keeping disabled people in institutions when they could live in the community is a form of discrimination.`],
  ["paratransit", "Paratransit", `A door-to-door transport service for people who cannot use regular buses and trains. It usually has to be booked in advance.`],
  ["screen-reader", "Screen reader", `Software that reads what is on a screen out loud, or sends it to a braille display. It is how many blind people use a computer or phone.`],
  ["ssdi", "SSDI (Social Security Disability Insurance)", `A United States benefit for disabled people who have worked and paid into Social Security. The amount is based on past earnings.`],
  ["ssi", "SSI (Supplemental Security Income)", `A United States benefit for disabled people with very little income or savings. It is based on need rather than on past work.`],
  ["subminimum-wage", "Subminimum wage", `Pay below the legal minimum wage. Section 14(c) of the Fair Labor Standards Act still allows some employers to pay disabled workers this way.`],
  ["wcag", "WCAG (Web Content Accessibility Guidelines)", `The international standard for making websites usable by disabled people. It has three levels: A, AA, and AAA.`],
];

const glossaryBody = TERMS.map(
  ([id, term, def]) => `          <div>
            <dt id="${id}"><dfn>${term}</dfn></dt>
            <dd>${def}</dd>
          </div>`
).join("\n");

PAGES.push(
  /* ------------------------------------------------------ Blue Envelope */
  blueEnvelopePage,

  /* -------------------------------------------------------- Get involved */
  {
    file: "get-involved/index.html",
    url: "/get-involved/",
    title: "Get Involved | Be Enabled Advocacy Alliance",
    description:
      "Give, volunteer, partner, or join our mailing list. Every hand and every dollar changes what a small disability-led non-profit can take on.",
    h1: "Get involved",
    crumb: "Get involved",
    trail: [],
    body: `
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>Get involved</h1>
        <p class="lede">There is more than one way in, and none of them require you
           to be an expert.</p>

        <div class="in-short">
          <h2>In short</h2>
          <p>You can give money or give time.</p>
          <p>Organizations can partner with us on a project.</p>
          <p>You can also just stay in touch and read what we send.</p>
        </div>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap">
        <h2>Ways to help</h2>
        <ul class="grid no-bullet">
          <li class="card">
            <h3>Give money</h3>
            <p>We are a 501(c)(3) non-profit, so gifts may be tax deductible.
               Regular monthly gifts help most, because they let us plan.</p>
            <p><a class="btn btn--accent" href="https://www.zeffy.com/en-US/donation-form/donate-to-be-enabled-advocacy-alliance">Donate to Be Enabled Advocacy Alliance</a></p>
            <p class="card__meta">Donations are handled on a separate secure site, run by a company called Zeffy.</p>
          </li>

          <li class="card">
            <h3>Give time</h3>
            <p>We need help with research, writing, testing websites and apps,
               staffing events, and sitting with people through paperwork.</p>
            <p>Lived experience counts as a qualification here.</p>
            <p><a href="/contact/">Contact us about volunteering</a></p>
          </li>

          <li class="card">
            <h3>Partner with us</h3>
            <p>We work with clinics, schools, transport agencies, landlords, and
               technology teams who want to get access right.</p>
            <p><a href="/contact/">Contact us about a partnership</a></p>
          </li>
        </ul>
      </div>
    </section>

    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h2>Stay in touch</h2>
        <p>We send occasional updates about our work and about changes to rules
           that affect disabled people. We do not send often, and we do not share
           your address with anyone.</p>
        <!-- TODO(content): replace with the real mailing list URL once a
             service is chosen, and restore the outbound-link wording. We
             will link out rather than embed a signup widget, because
             embedded third-party forms reliably fail Level AAA and we
             cannot fix code we do not control. -->
        <p><a class="btn btn--primary" href="mailto:info@beenabled.org">Email us to join the mailing list</a></p>
        <p class="card__meta">Online sign-up is coming soon. Email us in the meantime and we will add you by hand.</p>
      </div>
    </section>`,
  },

  /* -------------------------------------------------------------- Contact */
  {
    file: "contact/index.html",
    url: "/contact/",
    title: "Contact Us | Be Enabled Advocacy Alliance",
    description:
      "Get in touch with Be Enabled Advocacy Alliance by email, or send us a message using the form on this page. We reply within five working days.",
    h1: "Contact us",
    crumb: "Contact",
    trail: [],
    body: `
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>Contact us</h1>
        <p class="lede">Use whichever of these is easiest for you. They all reach
           the same small team.</p>

        <div class="in-short">
          <h2>In short</h2>
          <p>You can email us or use the form on this page.</p>
          <p>We aim to reply within five working days.</p>
          <p>If you need a reply in a particular format, say so and we will use it.</p>
        </div>

        <h2>Ways to reach us</h2>
        <dl class="def-list">
          <dt>Email</dt>
          <dd><a href="mailto:info@beenabled.org">info@beenabled.org</a></dd>
        </dl>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap wrap--narrow stack">
        <h2>Send us a message</h2>
        <p>Every box tells you what it is for. Only your message is required — give
           us a way to reply only if you want one.</p>

        <!-- SC 3.3.6 Error Prevention (All): with JavaScript on, app.js adds a
             review step so nothing is sent until it has been read back and
             confirmed. With JavaScript off this posts directly and the browser's
             own required-field checks apply (app.js adds novalidate only once it
             has taken validation over). -->
        <form class="contact-form" id="cf" method="post" action="https://formsubmit.co/info@beenabled.org" data-confirm-before-send>
          <!-- FormSubmit (formsubmit.co) turns this plain POST into an email to
               info@beenabled.org. Nothing of theirs is embedded or scripted on
               this page, which is the only way a third-party form service can sit
               inside the AAA claim. The underscore fields are its settings; the
               address must be activated once — see CONTENT-TODO.md. -->
          <input type="hidden" name="_subject" value="Website contact form">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_next" value="https://beenabled.org/contact/sent/">
          <input type="hidden" name="_captcha" value="false">
          <!-- Honeypot in place of a CAPTCHA, which would be their widget on
               their page and a barrier in its own right. Hidden from everyone,
               assistive technology included, so no person ever fills it in. -->
          <label hidden>Leave this box empty <input type="text" name="_honey" tabindex="-1" autocomplete="off"></label>
          <div class="field">
            <label for="cf-name">Your name <span class="field__req">(optional)</span></label>
            <p class="field__hint" id="cf-name-hint">What should we call you? You can leave this blank.</p>
            <input type="text" id="cf-name" name="name" autocomplete="name" aria-describedby="cf-name-hint">
            <p class="field__error" id="cf-name-error"></p>
          </div>

          <div class="field">
            <label for="cf-email">Email address <span class="field__req">(optional)</span></label>
            <p class="field__hint" id="cf-email-hint">We only use this to reply to you. Leave it blank if you do not want a reply by email.</p>
            <input type="email" id="cf-email" name="email" autocomplete="email" aria-describedby="cf-email-hint">
            <p class="field__error" id="cf-email-error"></p>
          </div>

          <div class="field">
            <label for="cf-topic">What is this about?</label>
            <p class="field__hint" id="cf-topic-hint">This helps us send your message to the right person.</p>
            <select id="cf-topic" name="topic" aria-describedby="cf-topic-hint">
              <option value="general">Something else</option>
              <option value="help">I need help with a problem</option>
              <option value="volunteer">Volunteering</option>
              <option value="partner">Working together</option>
              <option value="access">A problem with this website</option>
              <option value="press">Press or media</option>
            </select>
          </div>

          <div class="field">
            <label for="cf-message">Your message <span class="field__req">(required)</span></label>
            <p class="field__hint" id="cf-message-hint">Tell us what is going on. There is no wrong way to write it, and you do not need to use official words.</p>
            <textarea id="cf-message" name="message" required data-required-message="Please write your message before sending. This is the only box we need." aria-describedby="cf-message-hint"></textarea>
            <p class="field__error" id="cf-message-error"></p>
          </div>

          <p class="btn-row" style="margin-block-start: var(--space-6)">
            <button type="submit" class="btn btn--primary">Send this message</button>
          </p>

          <div class="form-status" role="status" data-form-status></div>
        </form>
      </div>
    </section>`,
  },

  /* -------------------------------------------------------- Accessibility */
  {
    file: "accessibility/index.html",
    url: "/accessibility/",
    title: "Accessibility Statement | Be Enabled Advocacy Alliance",
    description:
      "Our accessibility conformance claim for beenabled.org, the standard we build to, the gaps we know about, and how to report a barrier you run into.",
    h1: "Accessibility statement",
    crumb: "Accessibility",
    trail: [],
    body: `
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>Accessibility statement</h1>
        <p class="lede">We are a disability-led organization. This website is the
           first thing we ask you to judge us on.</p>

        <div class="in-short">
          <h2>In short</h2>
          <p>We build this site to the highest level of the international web accessibility standard.</p>
          <p>We list the parts we have not fully met, rather than claiming we met everything.</p>
          <p>If something here is hard to use, tell us and we will fix it.</p>
        </div>

        <h2>What we aim for</h2>
        <p>We build to the Web Content Accessibility Guidelines
           (<a href="/glossary/#wcag">WCAG</a>) version 2.2, at Level AAA. That is
           the highest of the three levels.</p>
        <p>We claim Level AAA <strong>with the documented exceptions listed
           below</strong>. We word it that way on purpose. The group that writes the
           standard advises against claiming full Level AAA for an entire site,
           because some content cannot meet every rule. Naming the gaps is more
           honest than a badge that hides them.</p>

        <h2>What we have done</h2>
        <ul class="tick-list">
          <li>Every combination of text and background color on this site meets the
              7:1 contrast ratio Level AAA requires. This is checked by a script on
              every change, not by eye.</li>
          <li>You can change the colors, the text size, the line spacing, and the
              amount of movement using <a href="#display-settings">the display settings on this page</a>.
              Your choices are remembered in your browser.</li>
          <li>Every button and link you can tap is at least 44 by 44 pixels.</li>
          <li>Everything works with a keyboard alone, and with a screen reader.</li>
          <li>Links are always underlined, so you never have to see color to know
              something is a link.</li>
          <li>Lines of text are kept short enough to read comfortably, and text is
              never stretched to both edges.</li>
          <li>There is no moving, flashing, or automatically changing content
              anywhere on this site. Nothing pops up over what you are reading.</li>
          <li>The site works fully with JavaScript turned off.</li>
          <li>We use no cookies and no tracking of any kind.</li>
        </ul>

        <h2>Where we fall short</h2>
        <p>These are the parts of Level AAA we have not fully met, and why.</p>
        <dl class="def-list">
          <dt>Identifying the purpose of page parts (rule 1.3.6)</dt>
          <dd>This rule expects browsers to be able to swap in a reader's preferred
              symbols and wording. No browser or add-on does this yet, so the rule
              cannot really be met or tested by anyone. We have done the parts that
              are possible today.</dd>

          <dt>Reading level (rule 3.1.5)</dt>
          <dd>Some subjects — benefit rules, tax status, education law — cannot be
              made simple without becoming wrong. Where that happens we keep the
              accurate version and put a plain-language "In short" summary at the top
              of the page. The standard allows this.</dd>

          <dt>Sites we link to</dt>
          <dd>Donations and our mailing list are handled on other companies' sites.
              We chose to link out rather than embed their forms here, because we
              cannot fix code we do not control. We cannot promise those sites meet
              this standard.</dd>

          <dt>Some information is still missing</dt>
          <dd>Parts of this site are marked as coming soon. That is unfinished
              content, not an access barrier, but we know it is frustrating.</dd>
        </dl>

        <h2 id="report">Tell us about a barrier</h2>
        <p>If any part of this site is hard or impossible for you to use, we want to
           know. You do not need to know the technical words for it. "I could not
           work out how to do X" is a useful report.</p>
        <p>We aim to reply within five working days.</p>
        <p><a href="/contact/">Contact us about a problem with this website</a></p>

        <h2>How we test</h2>
        <p>We use automated checking tools on every change. Those tools catch
           roughly a third of accessibility problems, so we also test by hand: using
           a keyboard only, using a screen reader, at 400 percent zoom, and in high
           contrast mode.</p>
        <p class="text-muted"><!-- TODO(content): fill in once the manual audit is
           complete. --> Last reviewed: not yet. This statement will be updated with
           a date and the assistive technology we tested with once our first full
           manual review is finished.</p>
      </div>
    </section>`,
  },

  /* ------------------------------------------------------------- Glossary */
  {
    file: "glossary/index.html",
    url: "/glossary/",
    title: "Word List | Be Enabled Advocacy Alliance",
    description:
      "Plain-language definitions of the words and abbreviations used across this site, from ABLE accounts and benefit cliffs to paratransit and Medicaid waivers.",
    h1: "Word list",
    crumb: "Word list",
    trail: [],
    schema: [
      {
        "@type": "DefinedTermSet",
        "@id": "https://beenabled.org/glossary/#terms",
        name: "Be Enabled Advocacy Alliance word list",
        hasDefinedTerm: TERMS.map(([id, term, def]) => ({
          "@type": "DefinedTerm",
          "@id": `https://beenabled.org/glossary/#${id}`,
          name: term,
          description: def.replace(/<[^>]*>/g, "").trim(),
        })),
      },
    ],
    body: `
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>Word list</h1>
        <p class="lede">Every word and abbreviation we use on this site, explained
           in plain language.</p>

        <div class="in-short">
          <h2>In short</h2>
          <p>This page explains the words used elsewhere on this site.</p>
          <p>Nobody is expected to already know them.</p>
          <p>If we have used a word that is not here, please tell us and we will add it.</p>
        </div>

        <h2>The words</h2>
        <dl class="def-list">
${glossaryBody}
        </dl>

        <p><a href="/contact/">Tell us about a word we should add to this list</a></p>
      </div>
    </section>`,
  },

  /* -------------------------------------------------------------- Privacy */
  {
    file: "privacy/index.html",
    url: "/privacy/",
    title: "Privacy | Be Enabled Advocacy Alliance",
    description:
      "This site uses no cookies and no tracking. Your display settings are stored in your own browser and never sent to us. Here is exactly what that means.",
    h1: "Privacy",
    crumb: "Privacy",
    trail: [],
    body: `
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>Privacy</h1>

        <div class="in-short">
          <h2>In short</h2>
          <p>We use no cookies and no tracking on this site.</p>
          <p>Your display settings are saved in your own browser and never sent to us.</p>
          <p>We only see your details if you choose to send them to us.</p>
        </div>

        <h2>What we store</h2>
        <p>When you change the colors, text size, line spacing, or movement
           settings, your browser saves those choices on your own device using a
           feature called local storage.</p>
        <p>That information stays on your device. It is never sent to us, and we
           cannot read it. Clearing your browsing data removes it.</p>
        <p>Because these settings are needed for the site to work the way you asked,
           and they never leave your device, no cookie banner is required. We would
           not use one anyway: banners that cover the page are themselves an access
           barrier.</p>

        <h2>What we do not do</h2>
        <ul class="tick-list">
          <li>We use no analytics and no tracking scripts.</li>
          <li>We use no advertising and no advertising networks.</li>
          <li>We load nothing from other companies. Even the fonts on this site are
              served from our own site, so no one else sees that you visited.</li>
        </ul>

        <h2>If you contact us</h2>
        <p>If you email us or send a form on this site, we receive whatever you
           chose to put in it. We use it to reply to you and nothing else. We do
           not sell it, and we do not add you to a mailing list without being asked.</p>
        <p>The forms are delivered to us as email by a company called FormSubmit.
           They carry the message from the form to our inbox and see it on the way.
           Nothing of theirs runs on this site while you read or type; they only
           receive what you choose to send.</p>

        <h2>Other sites we link to</h2>
        <p>Donations and our mailing list are handled by other companies on their own
           sites. Once you follow one of those links, their privacy rules apply, not
           ours.</p>

        <p><a href="/contact/">Contact us with a question about privacy</a></p>
      </div>
    </section>`,
  },

  /* -------------------------------------------------------------- Sitemap */
  {
    file: "sitemap/index.html",
    url: "/sitemap/",
    title: "All Pages | Be Enabled Advocacy Alliance",
    description:
      "A list of every page on beenabled.org, so you can find what you need without using the menu.",
    h1: "All pages on this site",
    crumb: "All pages",
    trail: [],
    body: `
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>All pages on this site</h1>
        <p class="lede">Every page, in one list.</p>

        <div class="in-short">
          <h2>In short</h2>
          <p>This page lists every page on this site.</p>
          <p>Use it if the menu is hard to use, or if you cannot find something.</p>
        </div>

        <h2>Main pages</h2>
        <ul class="tick-list tick-list--nav">
          <li><a href="/">Home</a></li>
          <li><a href="/about/">About Be Enabled Advocacy Alliance</a></li>
          <li><a href="/what-we-do/">What we do</a></li>
          <li><a href="/get-involved/">Get involved</a></li>
          <li><a href="/contact/">Contact us</a></li>
        </ul>

        <h2>Projects</h2>
        <ul class="tick-list tick-list--nav">
          <li><a href="/blue-envelope/">The Blue Envelope Project</a></li>
          <li><a href="/blue-envelope/correct/">Correct or add a Blue Envelope program</a></li>
          <li><a href="/resources/">Resource Hub &amp; Calendar</a></li>
          <li><a href="/resources/submit/">Submit a program to the Resource Hub</a></li>
          <li><a href="/resources/correct/">Tell us about a mistake on the Resource Hub</a></li>
        </ul>

        <h2>Help and site information</h2>
        <ul class="tick-list tick-list--nav">
          <li><a href="/accessibility/">Accessibility statement</a></li>
          <li><a href="/glossary/">Word list</a></li>
          <li><a href="/privacy/">Privacy</a></li>
        </ul>
      </div>
    </section>`,
  },

  /* --------------------------------------------- Form confirmation pages --
     Where FormSubmit sends people after a successful post (its _next field).
     Not linked from anywhere and noindex — nobody should arrive by search.
     Each says what was sent and what happens next, in plain words. */
  {
    file: "contact/sent/index.html",
    url: "/contact/sent/",
    title: "Message sent | Be Enabled Advocacy Alliance",
    description:
      "Your message to Be Enabled Advocacy Alliance has been sent. We aim to reply within five working days.",
    h1: "Your message has been sent",
    crumb: "Message sent",
    trail: [{ name: "Contact", url: "/contact/" }],
    noindex: true,
    body: `
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>Your message has been sent</h1>
        <p class="lede">Thank you. It has reached our small team.</p>

        <h2>What happens next</h2>
        <p>We aim to reply within five working days.</p>
        <p>If you gave us an email address, the reply will go there. If you did
           not, we cannot write back, but we will still read every word.</p>
        <p>If you need the reply in a particular format and did not say so,
           <a href="mailto:info@beenabled.org">email us at info@beenabled.org</a>
           and tell us.</p>

        <p class="btn-row">
          <a class="btn btn--primary" href="/">Go back to the home page</a>
          <a class="btn btn--secondary" href="/contact/">Send another message</a>
        </p>
      </div>
    </section>`,
  },
  {
    file: "resources/submit/sent/index.html",
    url: "/resources/submit/sent/",
    title: "Submission received | Be Enabled Advocacy Alliance",
    description:
      "Your program or event has reached the Resource Hub and Calendar team. A person checks every submission before it is listed.",
    h1: "We have your submission",
    crumb: "Submission received",
    trail: [
      { name: "Resource Hub and Calendar", url: "/resources/" },
      { name: "Submit a program", url: "/resources/submit/" },
    ],
    noindex: true,
    body: `
    <div class="hub">
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>We have your submission</h1>
        <p class="lede">Thank you for adding to what people in Ohio can find.</p>

        <h2>What happens next</h2>
        <p>A person on our team reads every submission. We check the program's
           own website, or call them, before anything is listed.</p>
        <p>If it fits, we add it to the Resource Hub and Calendar. This can take
           a few weeks.</p>
        <p>If we have a question, we will email you at the address you gave.</p>

        <p class="btn-row">
          <a class="btn btn--primary" href="/resources/">Go to the Resource Hub and Calendar</a>
          <a class="btn btn--secondary" href="/resources/submit/">Submit another program</a>
        </p>
      </div>
    </section>
    </div>`,
  },
  {
    file: "resources/correct/sent/index.html",
    url: "/resources/correct/sent/",
    title: "Correction received | Be Enabled Advocacy Alliance",
    description:
      "Your correction has reached the Resource Hub and Calendar team. A person checks each report before we change a listing.",
    h1: "We have your correction",
    crumb: "Correction received",
    trail: [
      { name: "Resource Hub and Calendar", url: "/resources/" },
      { name: "Did we get it wrong?", url: "/resources/correct/" },
    ],
    noindex: true,
    body: `
    <div class="hub">
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>We have your correction</h1>
        <p class="lede">Thank you. You helped the next person who looks.</p>

        <h2>What happens next</h2>
        <p>A person on our team reads your note. We check it with the
           program's own website, or with the people who run it. Then we fix
           the listing.</p>
        <p>If we have a question and you gave us your email address, we will
           write to you.</p>

        <p class="btn-row">
          <a class="btn btn--primary" href="/resources/">Go to the Resource Hub and Calendar</a>
          <a class="btn btn--secondary" href="/resources/correct/">Report another mistake</a>
        </p>
      </div>
    </section>
    </div>`,
  },
  {
    file: "blue-envelope/joined/index.html",
    url: "/blue-envelope/joined/",
    title: "You are on the Ohio waitlist | Be Enabled Advocacy Alliance",
    description:
      "You are on the waitlist for the Ohio Blue Envelope Program. We will send one email when it is ready.",
    h1: "You are on the Ohio waitlist",
    crumb: "Ohio waitlist",
    trail: [{ name: "Blue Envelope Project", url: "/blue-envelope/" }],
    noindex: true,
    body: `
    <div class="blue-envelope">
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>You are on the Ohio waitlist</h1>
        <p class="lede">We will send one email when Ohio's Blue Envelope Program
           is ready. Nothing else.</p>

        <h2>What happens next</h2>
        <p>A short confirmation email is on its way to the address you gave. If
           it has not arrived in a few minutes, check your spam folder.</p>
        <p>To leave the list, reply to any email from us and say so.</p>

        <p class="btn-row">
          <a class="btn btn--primary" href="/blue-envelope/">Go back to the Blue Envelope Project</a>
          <a class="btn btn--secondary" href="/blue-envelope/#directory">Find a program in another state</a>
        </p>
      </div>
    </section>
    </div>`,
  },

  /* ---------------------------------- Correct or add a Blue Envelope program -- */
  {
    file: "blue-envelope/correct/index.html",
    url: "/blue-envelope/correct/",
    title: "Correct or Add a Program | Be Enabled Advocacy Alliance",
    description:
      "Tell us about a Blue Envelope program that is missing from our directory, or about a mistake in a listing, so our team can check it and update it.",
    h1: "Correct or add a Blue Envelope program",
    crumb: "Correct or add a program",
    trail: [{ name: "Blue Envelope Project", url: "/blue-envelope/" }],
    body: `
    <div class="blue-envelope">
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>Correct or add a Blue Envelope program</h1>
        <p class="lede">Tell us, and we will check it. Programs start, change,
           and end, and we make mistakes.</p>

        <div class="in-short">
          <h2>In short</h2>
          <p>Use this form to tell us about a program that is missing, or a
             listing that is wrong.</p>
          <p>Anyone can use it, not only the people who run a program.</p>
          <p>Our team checks each report before we change the directory.</p>
        </div>

        <p>Rather send an email? Write to
           <a href="mailto:info@beenabled.org">info@beenabled.org</a>.</p>
      </div>
    </section>

    <section class="section section--tint">
      <div class="wrap wrap--narrow stack">
        <h2>Tell us about the program</h2>

        <!-- Same review-and-confirm step and same FormSubmit setup as the
             Resource Hub forms. See CONTENT-TODO.md. -->
        <form class="contact-form" id="bx" method="post" action="https://formsubmit.co/info@beenabled.org" data-confirm-before-send>
          <input type="hidden" name="_subject" value="Blue Envelope directory correction or new program">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_next" value="https://beenabled.org/blue-envelope/correct/sent/">
          <input type="hidden" name="_captcha" value="false">
          <label hidden>Leave this box empty <input type="text" name="_honey" tabindex="-1" autocomplete="off"></label>

          <div class="field">
            <label for="bx-request">What would you like to do?</label>
            <select id="bx-request" name="request">
              <option value="Add a program that is missing">Add a program that is missing</option>
              <option value="Correct a listing">Correct a listing</option>
            </select>
          </div>

          <div class="field">
            <label for="bx-program">Which program? <span class="field__req">(required)</span></label>
            <p class="field__hint" id="bx-program-hint">The city, county, or agency that runs it, and the state. Close is fine.</p>
            <input type="text" id="bx-program" name="program" required data-prefill="program" data-required-message="Please tell us which program." aria-describedby="bx-program-hint">
            <p class="field__error" id="bx-program-error"></p>
          </div>

          <div class="field">
            <label for="bx-details">What should we add or fix? <span class="field__req">(required)</span></label>
            <p class="field__hint" id="bx-details-hint">For example, where to get an envelope, who it is for, or what is wrong. A few words is enough.</p>
            <textarea id="bx-details" name="details" required data-required-message="Please tell us what to add or fix." aria-describedby="bx-details-hint"></textarea>
            <p class="field__error" id="bx-details-error"></p>
          </div>

          <div class="field">
            <label for="bx-source">Where can we check this? <span class="field__req">(optional)</span></label>
            <p class="field__hint" id="bx-source-hint">A website, a phone number, or "I run this program."</p>
            <input type="text" id="bx-source" name="whereToCheck" aria-describedby="bx-source-hint">
          </div>

          <div class="field">
            <label for="bx-email">Your email address <span class="field__req">(optional)</span></label>
            <p class="field__hint" id="bx-email-hint">Only if we may write to you with a question.</p>
            <input type="email" id="bx-email" name="email" autocomplete="email" aria-describedby="bx-email-hint">
            <p class="field__error" id="bx-email-error"></p>
          </div>

          <p class="btn-row" style="margin-block-start: var(--space-6)">
            <button type="submit" class="btn btn--primary">Send to our team</button>
          </p>

          <div class="form-status" role="status" data-form-status></div>
        </form>
      </div>
    </section>
    </div>`,
  },
  {
    file: "blue-envelope/correct/sent/index.html",
    url: "/blue-envelope/correct/sent/",
    title: "Thank You for Your Note | Be Enabled Advocacy Alliance",
    description:
      "Your note about a Blue Envelope program has reached our team. A person checks each report before we change the directory.",
    h1: "We have your note",
    crumb: "Note received",
    trail: [
      { name: "Blue Envelope Project", url: "/blue-envelope/" },
      { name: "Correct or add a program", url: "/blue-envelope/correct/" },
    ],
    noindex: true,
    body: `
    <div class="blue-envelope">
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>We have your note</h1>
        <p class="lede">Thank you. You helped the next person who looks.</p>

        <h2>What happens next</h2>
        <p>A person on our team reads your note. We check it with the
           program's own website, or with the people who run it. Then we
           update the directory.</p>
        <p>If we have a question and you gave us your email address, we will
           write to you.</p>

        <p class="btn-row">
          <a class="btn btn--primary" href="/blue-envelope/#directory">Go back to the directory</a>
          <a class="btn btn--secondary" href="/blue-envelope/correct/">Tell us about another program</a>
        </p>
      </div>
    </section>
    </div>`,
  },

  /* ------------------------------------------------------------------ 404 */
  {
    file: "404.html",
    url: "/404.html",
    title: "Page Not Found | Be Enabled Advocacy Alliance",
    description: "That page does not exist. Here is how to find what you were looking for.",
    h1: "We could not find that page",
    body: `
    <section class="section">
      <div class="wrap wrap--narrow stack">
        <h1>We could not find that page</h1>
        <p class="lede">The address may be wrong, or the page may have moved.</p>
        <p>Nothing is broken on your end. Here is where to go next.</p>
        <ul class="tick-list tick-list--nav">
          <li><a href="/">Go to the Be Enabled Advocacy Alliance home page</a></li>
          <li><a href="/sitemap/">See a list of every page on this site</a></li>
          <li><a href="/contact/">Tell us about a link that did not work</a></li>
        </ul>
      </div>
    </section>`,
  },
);
