/**
 * site.config.js - THE site identity, authored once, read everywhere.
 *
 * This is the one file an adopter edits for identity. Everything else derives
 * from it: the JS surfaces import it directly (no generation, no drift), and
 * `npm run sync` fans the non-JS surfaces out of it (web/ssr.config.js,
 * docs/freestruct.config.yml, docs/_config.yml,
 * web/public/site.webmanifest). The brand census gate refuses an identity
 * literal that lives anywhere else, so "replace every YOUR... value" is
 * mechanical, not a manual hunt across three languages.
 *
 * Named site.config.js, not a product-named config, on purpose: the config is
 * named for the CONCERN (the site), never the tool. prestruct reads
 * web/ssr.config.js and freestruct discovers docs/freestruct.config.yml - both
 * engine-owned, both DERIVED here. A product-named config would force those
 * engines to depend on this repo; this shape keeps the dependency pointing
 * from shell to engines, never the reverse (the derivation model, PRD 5.1).
 *
 * The docs identity (docs/_config.yml, freestruct.config.yml) and the landing
 * identity (ssr.config.js, webmanifest) come from ONE block below, so
 * the landing and the docs cannot disagree about who they are.
 */
const npmUrl = 'https://www.npmjs.com/package/crashtest'

export default {
  // --- identity -----------------------------------------------------------
  name: 'Crashtest',
  wordmark: { accent: 'Crash', rest: 'test' },
  badge: 'v1.4.0',
  tagline: 'Adversarial QA your agent-built app survives, not passes.',
  description:
    'Seeded, in-process adversarial QA for agent-built apps: real handlers, real attacks, a committed ledger CI can gate.',
  url: 'https://crashtest.creadev.org',
  docsOnly: false,
  repo: 'https://github.com/dhaupin/crashtest',
  npm: npmUrl,
  author: 'dhaupin',
  license: 'MIT',
  keywords:
    'crashtest, adversarial testing, agent security, LLM app hardening, QA harness',

  // AI-crawler policy: prestruct writes dist/robots.txt from this block.
  robots: { aeo: { aiBots: 'allow' } },

  // The maker line + org (footer + the docs layout's provenance row).
  maker: { label: 'Creadev.org', url: 'https://creadev.org' },
  org: { name: 'Creadev.org', url: 'https://creadev.org' },

  // --- docs ---------------------------------------------------------------
  // docsUrl is the full public docs URL; docsHost is the Jekyll `url` (the
  // freestruct layer reads host + path separately).
  docs: {
    title: 'Crashtest docs',
    url: 'https://docs.creadev.org/crashtest',
    host: 'https://docs.creadev.org',
    baseurl: '/crashtest',
  },

  // --- theme --------------------------------------------------------------
  // The two axes as data. themeKey/schemeKey are protocol constants shared by
  // the pre-paint bootstrap, both switches, and the docs layout - they are NOT
  // brand, so they stay stable across rebrands.
  theme: {
    pack: 'default',
    themeKey: 'site-theme',
    schemeKey: 'site-paint-scheme',
    defaultMode: 'light',
    defaultScheme: 'petrol',
  },

  // --- nav vocabulary -----------------------------------------------------
  // ONE list the header, the burger sidebar, and the footer all render from.
  // 'site' = internal route (NavLink-active); 'out' = external surface (the
  // header GitHub icon replaces this entry's label there; the footer still
  // renders the text link).
  nav: [
    { label: 'Home', to: '/', end: true, group: 'site' },
    { label: 'Why', to: '/why', group: 'site' },
    { label: 'What', to: '/what', group: 'site' },
    { label: 'About', to: '/about', group: 'site' },
    { label: 'Attacks', to: '/attacks', group: 'site' },
    { label: 'Dashboard', to: '/dashboard', group: 'site' },
    { label: 'Status', to: '/status', group: 'site' },
    { label: 'FAQ', to: '/faq', group: 'site' },
    { label: 'Docs', href: 'https://docs.creadev.org/crashtest/', group: 'out' },
    ...(npmUrl ? [{ label: 'npm', href: npmUrl, group: 'out' }] : []),
    { label: 'GitHub', href: 'https://github.com/dhaupin/crashtest', group: 'out' },
  ],
  // Footer-only extras (legal + provenance). Keep legal labels smaller than
  // the nav; provenance links belong in the footer, not the header.
  footerExtras: [
    { label: 'Terms', href: '/terms' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Provenance', href: 'https://search.sigstore.dev/?logIndex=3329750463' },
  ],

  // --- suite launcher -----------------------------------------------------
  // The apps menu: one list the landing header and the docs header render.
  // It rides beside the menu trigger (the launcher sits LEFT of the burger).
  // The template ships the full family suite; an adopter may edit it.
  apps: [
    { id: "vant", name: "Vant", url: "https://vant.creadev.org", blurb: "The agent OS that remembers its own work: a git-backed brain served over MCP, governed like any member." },
    { id: "coreforge", name: "Coreforge", url: "https://coreforge.creadev.org", blurb: "The site rig: one config file, four verbs, two surfaces, zero hand-editing of brand data." },
    { id: "monoforge", name: "Monoforge", url: "https://monoforge.creadev.org", blurb: "The stamp: new, cut, doctor, and lock, so a repo is born from proven blocks with its truth slots filled." },
    { id: "crashtest", name: "Crashtest", url: "https://crashtest.creadev.org", blurb: "Adversarial in-process QA: seeded campaigns whose verdicts refuse new exploits by name." },
    { id: "eyestruct", name: "Eyestruct", url: "https://eyestruct.creadev.org", blurb: "Deterministic look and diff over the rendered surface, with committed visual memory in labs/.eyes/." },
    { id: "poststruct", name: "Poststruct", url: "https://poststruct.creadev.org", blurb: "Audit over what shipped: baked HTML, links, i18n, and feeds, plus the family voice module." },
    { id: "govstruct", name: "Govstruct", url: "https://govstruct.creadev.org", blurb: "The controller layer: one manifest of members, one render surface per shape, one doctor that verifies suite truth." },
    { id: "memstruct", name: "Memstruct", url: "https://memstruct.creadev.org", blurb: "The memory interchange: one record format and one merge contract, so any two memory systems exchange memory without a rewrite." },
    { id: "gamestruct", name: "Gamestruct", url: "https://gamestruct.creadev.org", blurb: "One semantic tree, two lanes: the same named, role-tagged nodes serve a human on a screen reader and a machine agent, with one event stream." },
    { id: "prestruct", name: "Prestruct", url: "https://prestruct.creadev.org", blurb: "Build-time prerendering and structured-data injection: one index.html per route, one sitemap." },
    { id: "freestruct", name: "Freestruct", url: "https://freestruct.creadev.org", blurb: "The after-build SEO layer: runs and injects over the baked output, basePath aware." },
    { id: "gistory", name: "Gistory", url: "https://gistory.creadev.org", blurb: "The prompt keeper and the prototype factory: staging trees plus the ferry that lands proven blocks." },
    { id: "stegoframe", name: "Stegoframe", url: "https://stegoframe.creadev.org", blurb: "A steganography frame for carrying payloads inside images." },
    { id: "audithole", name: "Audithole", url: "https://audithole.creadev.org", blurb: "A hole to drop an audit through: inspect what a build shipped." },
    { id: "migrare", name: "Migrare", url: "https://migrare.creadev.org", blurb: "A migration tool, parked: the work is on hold and the rebrand is deferred, so it stays a status, not a removal." },
    { id: "packstruct", name: "Packstruct", url: "https://packstruct.creadev.org", blurb: "The shared /packs spec and its zero-dependency lint CLI; one manifest, entry, and lifecycle contract." },
    { id: "creadev", name: "Creadev.org", url: "https://creadev.org", blurb: "The shop and the home site: the reference deployment every other member is proven against." },
    { id: "synmergia", name: "Synmergia", url: "https://synmergia.com", blurb: "The reference deployment: 55 families, 344 edges; the runtime loader, the authoring baseline and the public Codex all read the declaration." },
    { id: "tresridge", name: "Tresridge", url: "https://tresridge.creadev.org", blurb: "The .tres relation standard: one edge grammar, one resolution contract, many hosts. Speaks packstruct v1 as both host and producer." },
    { id: "railyard", name: "Railyard", url: "https://railyard.creadev.org", blurb: "The composer and the real factory: declares the suite, holds the mount registry, dispatches work across it." },
  ],

  // --- routes -------------------------------------------------------------
  // One entry per Route in web/src/AppLayout.jsx; drives the sitemap, the
  // prerender list, and the per-page meta. `title`/`description` are the
  // canonical per-route meta; the page component may override via usePageMeta.
  routes: [
    {
      path: '/',
      priority: '1.0',
      changefreq: 'monthly',
      meta: {
        title: 'Crashtest - adversarial QA for agent-built apps',
        description: 'Crashtest drives a seeded, in-process attack suite against real server handlers and produces a hardening ledger that CI fails on regressions - no sockets, no redeploy loop.',
      },
    },
    {
      path: '/why',
      priority: '0.6',
      changefreq: 'monthly',
      meta: {
        title: 'Why | Crashtest',
        description: 'Agent-built apps ship fast and ship holes. Why behavioral attacks - in-process, seeded, ledgered - catch what a SAST read or a live pentest cannot.',
      },
    },
    {
      path: '/what',
      priority: '0.6',
      changefreq: 'monthly',
      meta: {
        title: 'What | Crashtest',
        description: 'A CLI that fires 52 seeded attacks across 14 modules at your real handlers in-process, returns REFUSED / EXPLOITED / BOUNDED / PASSED, and writes a committed ledger your CI gates.',
      },
    },
    {
      path: '/about',
      priority: '0.5',
      changefreq: 'monthly',
      meta: {
        title: 'About | Crashtest',
        description: 'Who builds crashtest, the struct family it belongs to, the dogfood stance, and the MIT license and provenance terms.',
      },
    },
    {
      path: '/attacks',
      priority: '0.9',
      changefreq: 'monthly',
      meta: {
        title: 'Attack catalog | Crashtest',
        description: 'Every shipped crashtest scenario module and attack: auth spoof matrices, prototype pollution, burst walls, id-collision aliasing, volume economics - and real findings they produced.',
      },
    },
    {
      path: '/dashboard',
      priority: '0.7',
      changefreq: 'weekly',
      meta: {
        title: 'Ledger dashboard | Crashtest',
        description: 'Render any crashtest ledger or run: the section 7 CI gate verdict, findings by module, cost economics - computed in your browser with the CLI\'s own rule, no backend.',
      },
    },
    {
      path: '/status',
      priority: '0.7',
      changefreq: 'weekly',
      meta: {
        title: 'Family status | Crashtest',
        description: 'The family-status@1 dialect: every struct-family member serves its committed-ledger verdicts at /status.json, generated on every web build, and reads the others with the same schema.',
      },
    },
    {
      path: '/faq',
      priority: '0.8',
      changefreq: 'monthly',
      meta: {
        title: 'FAQ | Crashtest',
        description: 'Crashtest FAQ: what it does, safety on real code, how it differs from pentest and SAST tools, the ledger and CI exit contract, BOUNDED accepted risks, self-contained packs that travel across repos, builder presets for Lovable/Bolt/Replit exports, framework support.',
      },
    },
    {
      path: '/terms',
      priority: '0.3',
      changefreq: 'yearly',
      meta: {
        title: 'Terms of Use | Crashtest',
        description: 'Plain-language terms: what crashtest is for, what it is not for, no warranties, MIT open source.',
      },
    },
    {
      path: '/privacy',
      priority: '0.3',
      changefreq: 'yearly',
      meta: {
        title: 'Privacy | Crashtest',
        description: 'The CLI collects nothing, runs stay on your machine, and the site keeps no hidden tracking.',
      },
    },
  ],

  // The static 404 the host serves every miss; the shape + copy match
  // pages/NotFound.jsx so the host-not-found and the hydrate-not-found read
  // as one page, not two.
  notFound: {
    heading: 'Route not declared',
    body: "Like an undeclared route in a crashtest run, this URL isn't on the manifest.",
    primaryCta: { label: 'Back to the harness', href: '/' },
  },
  profile: '',
  mount: {
    path: '/',
    mode: 'root',
  },
  layout: {
    kit: '',
  },
  build: {
    prebuild: [],
    check: [],
    verify: [],
  },

  // --- performance budget (gzip KB) ----------------------------------------
  performance: {
    jsKb: 200,
    cssKb: 30,
  },

  // --- nav vocabulary -----------------------------------------------------
  // ONE list the header, the burger sidebar, and the footer all render from.
  // 'site' = internal route (NavLink-active); 'out' = external surface (the
  // header GitHub icon replaces this entry's label there; the footer still
  // renders the text link).
}
