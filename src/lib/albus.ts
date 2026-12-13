// @ts-nocheck -- runAlbus() is the original vanilla script ported unchanged
// (DOM-driven, self-contained). Types and the entry point are at the top.

/**
 * A tiny bridge to the home page's fullpage slider, so code outside React
 * (Albus's tour) can move it without reaching into component state.
 */
type Controller = {
  moveTo: (anchor: string) => void;
  moveDown: () => void;
};

let controller: Controller | null = null;

export const fullpage = {
  register(c: Controller) {
    controller = c;
    return () => {
      if (controller === c) controller = null;
    };
  },
  /** True while a slider is mounted on the page. */
  get active() {
    return controller !== null;
  },
  moveTo(anchor: string) {
    controller?.moveTo(anchor);
  },
  moveDown() {
    controller?.moveDown();
  },
};

/** Per-page settings for Albus. The home page needs none. */
export type AlbusIntent = {
  id: string;
  /** Quick-reply button text; null keeps the intent out of the chips. */
  chip?: string | null;
  keys: string[];
  answer: string;
  target?: string | null;
};

export type AlbusConfig = {
  page?: "home" | "case";
  /** First-visit greeting. */
  greet?: string;
  /** Greeting at the top of the chat panel. */
  chatHello?: string;
  /** Pixels to clear a sticky header when scrolling to a section. */
  offset?: number;
  /** Keep Albus's floor to this many px at the bottom right. */
  corner?: number;
  /** Heading to animate, word to frame, and the area the cursor effect covers. */
  hero?: string;
  heroWord?: string;
  heroHost?: string;
  /** Selectors for the tilt, count-up and framed-image effects. */
  tilt?: string;
  countUp?: string;
  frames?: string;
  /** Elements Albus can stand on (selector list). */
  platforms?: string;
  /** Guided tour: [target, line] pairs. A target is a slide name or a selector. */
  tour?: [string, string][];
  /** Questions answered before the generic ones. */
  intents?: AlbusIntent[];
  [key: string]: unknown;
};

let started = false;

/**
 * Albus, the site's design pup, plus the page's interaction effects.
 * Scripted from the site's own content: no AI service, nothing leaves the
 * browser. Starts once per page load (React's dev double-mount is ignored).
 */
export function startAlbus(config: AlbusConfig = {}) {
  if (started || typeof window === "undefined") return;
  started = true;
  runAlbus(config);
}

function runAlbus(config: AlbusConfig): void {
    'use strict';

    var EMAIL = 'tamilsoft.design@gmail.com';
    var RESUME = 'https://drive.google.com/file/d/1F9Jc5IUg8_VVDs41jdkT5pNJJVDG4N_6/view?usp=sharing';
    var LINKEDIN = 'https://www.linkedin.com/in/tamilselvan-madhu-8116ba178/';
    var CASE_URL = 'work-karnataka-eprocurement.html';

    /*
     * Per-page settings. The homepage needs none: everything below defaults to
     * it. Other pages (case studies) set window.PIXEL_CONFIG before this file
     * loads — src/build.js writes it from the project data:
     *   page      'case'
     *   greet     first-visit greeting
     *   offset    px to clear sticky headers when scrolling to a section
     *   corner    keep Albus's floor to this many px at the bottom right
     *   hero / heroWord / heroHost   heading to animate, word to frame, cursor area
     *   tilt / countUp / frames      selectors for those effects
     *   tour      [[target, line], ...]
     *   intents   [{id, chip, keys, answer, target}, ...] — tried before the generic ones
     * Sections narrate themselves through a data-px-say attribute.
     */
    var CFG = config || {};
    var PAGE = CFG.page || 'home';

    /* ------------------------------------------------------------------ */
    /* Content                                                             */
    /* ------------------------------------------------------------------ */

    // What Albus says when each slide comes into view.
    var NARRATION = {
        Home: 'Hi! This is Tamilselvan — Senior Product Designer. Scroll, or ask me anything.',
        About: 'Rules first, rectangles second. That\'s the whole philosophy.',
        Work: 'Five projects: what was asked, and what was really solved. One full case study is open.',
        Experience: 'Four teams, one question: how do we make this simpler?',
        Tools: 'Figma-certified, and fluent in the AI tools too.',
        Capabilities: 'Strategy, research, design, AI and systems — five ways he can help.',
        Awards: 'Two CAMPS awards and a Collaboration award. Not bad at all.',
        Education: 'Trained in computing, retrained in craft: an MCA, then a UX/UI bootcamp.',
        Contact: 'Last stop! Ask for a walkthrough — or ask me and I\'ll copy the email.'
    };

    // Reactions when the pointer lands on a work card (matched on the card text).
    var CARD_REACTIONS = [
        [/tendering/i, '2,000+ screens, 9+ modules, one design system. This is the big one.'],
        [/invest/i, 'Trackk — AI insight for first-time investors. Case study coming soon.'],
        [/astrolog/i, '1.1M+ downloads, in four languages!'],
        [/vault/i, 'Safebox — rated 4.9★ on the App Store.'],
        [/phone/i, 'An AI that makes phone calls for you. I\'m a little jealous.']
    ];

    var TOUR = CFG.tour || [
        ['Home', 'Welcome to the tour! Tamilselvan turns complex systems into effortless products.'],
        ['About', 'He starts with the rules — the law, the permissions, the language — not the rectangles.'],
        ['Work', 'Five projects: government, fintech, consumer and AI. The government one is a full case study.'],
        ['Experience', 'Visionquest, DXC Technology, Inventech and Sisesoft.'],
        ['Tools', 'Figma for craft, Claude and Cursor for speed.'],
        ['Capabilities', 'Five capability areas, from strategy to systems.'],
        ['Contact', 'That\'s the tour! Want me to copy the email?']
    ];

    var PROJECTS = [
        { t: 'Karnataka eProcurement', s: '2,000+ screens · Government', href: CASE_URL },
        { t: 'Trackk', s: 'AI investing app · FinTech' },
        { t: 'AstroLokal', s: '1.1M+ downloads · Consumer' },
        { t: 'Safebox', s: '4.9★ App Store · FinTech' },
        { t: 'hiRobin', s: 'AI call assistant · Voice' }
    ];

    // Intents: keywords that trigger them, and what Albus does.
    var INTENTS = [
        { id: 'tour', chip: 'Take the tour', brand: true, keys: ['tour', 'show me around', 'walk'], run: function () { startTour(); return 'Starting the tour! Scroll or press Esc anytime to stop.'; } },
        { id: 'work', home: true, chip: 'Show me the work', keys: ['work', 'project', 'portfolio', 'case'], run: function () { go('Work'); return { html: 'Here are the five projects — tap one:', cards: true }; } },
        { id: 'best', home: true, chip: 'Best project?', keys: ['best', 'best project', 'favourite project', 'favorite project', 'biggest', 'eprocurement', 'karnataka', 'government', 'proud'], run: function () { return 'The Karnataka eProcurement System: 2,000+ screens, 9+ modules, one WCAG-compliant design system, and a team of 8+ designers. Pages load 50% faster. <a href="' + CASE_URL + '">Read the case study →</a>'; } },
        { id: 'what', chip: 'What does he design?', keys: ['what do', 'what does', 'who is', 'about him', 'tell me about him', 'role', 'domain', 'industr', 'specialis', 'specializ'], run: function () { return 'Products that feel effortless — B2B, B2C and B2G, across FinTech, Healthcare, Enterprise SaaS, Government and Conversational AI. Research and IA through to design systems.'; } },
        { id: 'ai', chip: 'How does he use AI?', keys: ['ai', 'ai skill', 'artificial', 'claude', 'chatgpt', 'gemini', 'cursor', 'prompt', 'mcp'], run: function () { return 'Every day — Claude, ChatGPT, Gemini, Cursor, Figma Make and MCP for research, prototyping and code. And as a design material: Trackk and hiRobin are both AI products.'; } },
        { id: 'exp', home: true, chip: 'Experience', keys: ['experience', 'company', 'companies', 'job', 'career', 'dxc', 'visionquest', 'years'], run: function () { go('Experience'); return '6 years: Visionquest (Senior Product Designer), DXC Technology, Inventech and Sisesoft. I\'ve moved the page there for you.'; } },
        { id: 'tools', home: true, chip: 'Tools', keys: ['tool', 'figma', 'software', 'stack', 'miro'], run: function () { go('Tools'); return 'Figma (certified), Claude, ChatGPT, Cursor, Miro, Notion, Maze, Hotjar, Webflow, Framer, Adobe CC — and enough HTML, CSS and JS to build prototypes.'; } },
        { id: 'ds', home: true, chip: 'Design systems?', keys: ['system', 'component', 'token', 'library', 'wcag', 'access'], run: function () { return 'A speciality. He built the WCAG-compliant system behind 2,000+ eProcurement screens, and component libraries at Visionquest that cut UI inconsistencies by 40%.'; } },
        { id: 'edu', home: true, chip: 'Education', keys: ['education', 'degree', 'study', 'college', 'mca', 'bootcamp'], run: function () { go('Education'); return 'Master of Computer Applications from Sacred Heart College, Tirupattur, plus an Advanced UX/UI Design Bootcamp at Design Boat, Bangalore.'; } },
        { id: 'email', chip: 'Copy email', brand: true, keys: ['email', 'mail', 'contact', 'reach', 'hire', 'available', 'talk'], run: function () { copy(EMAIL); return 'Copied <b>' + EMAIL + '</b> to your clipboard. He replies fastest by email — or try <a href="' + LINKEDIN + '" target="_blank" rel="noopener">LinkedIn</a>.'; } },
        { id: 'resume', chip: 'Résumé', keys: ['resume', 'résumé', 'cv', 'pdf'], run: function () { return 'Here you go: <a href="' + RESUME + '" target="_blank" rel="noopener">Download the 2026 résumé →</a>'; } },
        { id: 'pixel', chip: 'Who are you?', keys: ['who are you', 'who is albus', 'what is albus', 'albus', 'pixel', 'bot', 'robot', 'dog', 'puppy', 'pup', 'you'], run: function () { mood('happy', 1600); return 'I\'m Albus — a little scripted design pup. 🐾 I only know what\'s on this page, but I know it well. Try one of the buttons below, or “copy email”.'; } },
        { id: 'hi', keys: ['hi', 'hello', 'hey', 'vanakkam', 'namaste'], run: function () { wave(); return 'Hello! 👋 Ask me about his work, experience, tools — or say “tour”.'; } },
        { id: 'thanks', keys: ['thank', 'thanks', 'cool', 'nice', 'great', 'awesome'], run: function () { mood('happy', 1800); return 'Anytime! 😊'; } }
    ];

    // Off the homepage, drop intents that steer the homepage slider, and put
    // the page's own intents first (they win ties in match()).
    if (PAGE !== 'home') {
        var generic = INTENTS.filter(function (it) { return !it.home; });
        INTENTS = generic.filter(function (it) { return it.id === 'tour'; })
            .concat((CFG.intents || []).map(function (c) {
                return {
                    id: c.id, chip: c.chip, keys: c.keys || [],
                    run: function () { if (c.target) go(c.target); return c.answer; }
                };
            }))
            .concat(generic.filter(function (it) { return it.id !== 'tour'; }));
    }

    /* ------------------------------------------------------------------ */
    /* Helpers                                                             */
    /* ------------------------------------------------------------------ */

    var doc = document, root = doc.documentElement;
    function $(s, r) { return (r || doc).querySelector(s); }
    function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
    function el(tag, cls, html) { var e = doc.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
    function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
    function session(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
    var finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

    var still = store('px-still') ? store('px-still') === '1' : matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.classList.toggle('px-still', still);

    /* ---------- Sound: tiny synthesised blips, off by default ---------- */
    var sound = store('px-sound') === '1', ac = null;
    function blip(f, d) {
        if (!sound) return;
        try {
            ac = ac || new (window.AudioContext || window.webkitAudioContext)();
            var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime, dur = d || 0.1;
            o.type = 'sine'; o.frequency.setValueAtTime(f || 660, t);
            o.frequency.exponentialRampToValueAtTime((f || 660) * 1.25, t + dur);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(0.05, t + 0.01);
            g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + 0.02);
        } catch (e) { /* audio is optional */ }
    }

    /* ------------------------------------------------------------------ */
    /* The bot                                                             */
    /* ------------------------------------------------------------------ */

    /*
     * Albus, a 3D-style puppy with a light pixel-art finish, drawn in SVG: a sitting golden pup with a cream
     * muzzle and chest, floppy brown ears, big glossy eyes, a shiny nose and a
     * brand-red collar with a gold tag. Lit from the top-left; every surface
     * is a gradient, with fur tufts and soft occlusion where parts meet, so he
     * reads as a lit 3D figure without a 3D engine or image files.
     * The pixel half of the look: a filter (pz) bands the shading into a
     * small palette and lays a faint 4-unit dot grid over his silhouette,
     * and the accents are hard-edged pixels — square catch-lights, a
     * dithered floor shadow, a twinkling sparkle, a heart when happy.
     *
     * Hooks main.css (Albus section) animates:
     *   px-eyes (group the pointer steers) · px-eye / px-pupil (catch-lights)
     *   px-mouth (tongue) · px-alt--happy / --sleep / --o (mood faces)
     *   px-arm (waving paw) · px-ear-r (resting right paw, hidden while
     *   waving) · px-bulb (tag glint) · px-tail (wag) · px-la / px-lb (shadow)
     *
     * botSVG({ still: true }) leaves out everything CSS normally hides — the
     * loading screen rasterises that version to place its particles.
     */
    var BOT_C = { ink: '#2a170c', tongue: '#e8607a' };
    var botN = 0;
    function botSVG(opt) {
        var still = opt && opt.still, n = 'b' + (++botN), u = function (id) { return 'url(#' + id + n + ')'; };
        var fur = u('fu'), cream = u('cr');
        return '<svg class="px-bot px-bot--pup" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
            '<defs>' +
            // golden fur: warm highlight top-left, deep amber in the turned-away edges
            '<radialGradient id="fu' + n + '" cx="36%" cy="26%" r="85%"><stop offset="0" stop-color="#ffd59a"/><stop offset=".35" stop-color="#eaa452"/><stop offset=".75" stop-color="#c4762e"/><stop offset="1" stop-color="#8a4a18"/></radialGradient>' +
            '<radialGradient id="cr' + n + '" cx="40%" cy="30%" r="80%"><stop offset="0" stop-color="#fffaf2"/><stop offset=".6" stop-color="#f6e4c8"/><stop offset="1" stop-color="#dcbf96"/></radialGradient>' +
            '<linearGradient id="er' + n + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8b4f22"/><stop offset=".6" stop-color="#6a3815"/><stop offset="1" stop-color="#40200a"/></linearGradient>' +
            '<radialGradient id="ey' + n + '" cx="42%" cy="38%" r="65%"><stop offset="0" stop-color="#5a3a22"/><stop offset=".55" stop-color="#24140a"/><stop offset="1" stop-color="#070302"/></radialGradient>' +
            '<radialGradient id="no' + n + '" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="#4a3a36"/><stop offset=".5" stop-color="#1c1312"/><stop offset="1" stop-color="#050303"/></radialGradient>' +
            '<linearGradient id="rd' + n + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6b70"/><stop offset=".5" stop-color="#e8363d"/><stop offset="1" stop-color="#8f1218"/></linearGradient>' +
            '<radialGradient id="gd' + n + '" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff4c2"/><stop offset=".5" stop-color="#f2c04a"/><stop offset="1" stop-color="#a87414"/></radialGradient>' +
            '<radialGradient id="tg' + n + '" cx="50%" cy="30%" r="70%"><stop offset="0" stop-color="#ffb3c1"/><stop offset="1" stop-color="#d94a66"/></radialGradient>' +
            '<radialGradient id="fl' + n + '" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>' +
            '<radialGradient id="ao' + n + '" cx="50%" cy="0%" r="70%"><stop offset="0" stop-color="#5a2a08" stop-opacity=".45"/><stop offset="1" stop-color="#5a2a08" stop-opacity="0"/></radialGradient>' +
            '<filter id="pz' + n + '" x="0" y="0" width="120" height="120" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">' +
                '<feComponentTransfer in="SourceGraphic" result="post"><feFuncR type="discrete" tableValues="0 .18 .36 .54 .7 .84 .94 1"/><feFuncG type="discrete" tableValues="0 .18 .36 .54 .7 .84 .94 1"/><feFuncB type="discrete" tableValues="0 .18 .36 .54 .7 .84 .94 1"/></feComponentTransfer>' +
                '<feFlood x="0" y="0" width="1" height="1" flood-color="#3a1a05" flood-opacity=".11" result="dot"/>' +
                '<feComposite in="dot" in2="dot" operator="over" x="0" y="0" width="4" height="4" result="cell"/>' +
                '<feTile in="cell" x="0" y="0" width="120" height="120" result="grid"/>' +
                '<feComposite in="grid" in2="SourceAlpha" operator="in" result="gridIn"/>' +
                '<feMerge><feMergeNode in="post"/><feMergeNode in="gridIn"/></feMerge>' +
            '</filter>' +
            '</defs>' +
            // floor shadow, two frames
            // dithered pixel floor shadow, two frames
            '<g class="px-la" fill="#000" shape-rendering="crispEdges"><rect x="30" y="110" width="3" height="3" fill-opacity=".16"/><rect x="36" y="110" width="3" height="3" fill-opacity=".16"/><rect x="42" y="110" width="3" height="3" fill-opacity=".32"/><rect x="48" y="110" width="3" height="3" fill-opacity=".32"/><rect x="54" y="110" width="3" height="3" fill-opacity=".32"/><rect x="60" y="110" width="3" height="3" fill-opacity=".32"/><rect x="66" y="110" width="3" height="3" fill-opacity=".32"/><rect x="72" y="110" width="3" height="3" fill-opacity=".32"/><rect x="78" y="110" width="3" height="3" fill-opacity=".32"/><rect x="84" y="110" width="3" height="3" fill-opacity=".16"/><rect x="39" y="113" width="3" height="3" fill-opacity=".16"/><rect x="45" y="113" width="3" height="3" fill-opacity=".16"/><rect x="51" y="113" width="3" height="3" fill-opacity=".32"/><rect x="57" y="113" width="3" height="3" fill-opacity=".32"/><rect x="63" y="113" width="3" height="3" fill-opacity=".32"/><rect x="69" y="113" width="3" height="3" fill-opacity=".32"/><rect x="75" y="113" width="3" height="3" fill-opacity=".16"/><rect x="81" y="113" width="3" height="3" fill-opacity=".16"/></g>' +
            (still ? '' : '<g class="px-lb" fill="#000" shape-rendering="crispEdges"><rect x="36" y="110" width="3" height="3" fill-opacity=".16"/><rect x="42" y="110" width="3" height="3" fill-opacity=".16"/><rect x="48" y="110" width="3" height="3" fill-opacity=".32"/><rect x="54" y="110" width="3" height="3" fill-opacity=".32"/><rect x="60" y="110" width="3" height="3" fill-opacity=".32"/><rect x="66" y="110" width="3" height="3" fill-opacity=".32"/><rect x="72" y="110" width="3" height="3" fill-opacity=".32"/><rect x="78" y="110" width="3" height="3" fill-opacity=".16"/><rect x="45" y="113" width="3" height="3" fill-opacity=".16"/><rect x="51" y="113" width="3" height="3" fill-opacity=".32"/><rect x="57" y="113" width="3" height="3" fill-opacity=".32"/><rect x="63" y="113" width="3" height="3" fill-opacity=".32"/><rect x="69" y="113" width="3" height="3" fill-opacity=".32"/><rect x="75" y="113" width="3" height="3" fill-opacity=".16"/></g>') +
            // everything shaded goes through the pixel-grain filter
            '<g filter="' + u('pz') + '">' +
            // tail (behind the body), wags from its base
            '<path class="px-tail" d="M80 100 C92 98 98 88 97 76" fill="none" stroke="' + fur + '" stroke-width="8" stroke-linecap="round"/>' +
            // hind legs
            '<ellipse cx="39" cy="103" rx="11" ry="8" fill="' + fur + '"/>' +
            '<ellipse cx="81" cy="103" rx="11" ry="8" fill="' + fur + '"/>' +
            // body + chest
            '<path d="M37 109 C33 88 42 72 60 72 C78 72 87 88 83 109 Z" fill="' + fur + '"/>' +
            '<ellipse cx="60" cy="91" rx="12" ry="16" fill="' + cream + '"/>' +
            // shade where the head overhangs the body
            '<ellipse cx="60" cy="76" rx="22" ry="7" fill="' + u('ao') + '"/>' +
            // front legs: left, and right (resting; hidden while waving)
            '<rect x="45" y="88" width="11" height="21" rx="5.5" fill="' + fur + '"/>' +
            '<ellipse cx="50.5" cy="107.5" rx="7.5" ry="4.2" fill="' + cream + '"/>' +
            '<g class="px-ear-r"><rect x="64" y="88" width="11" height="21" rx="5.5" fill="' + fur + '"/>' +
            '<ellipse cx="69.5" cy="107.5" rx="7.5" ry="4.2" fill="' + cream + '"/></g>' +
            // collar + tag (glint pulses)
            '<path d="M42 76 Q60 86 78 76" fill="none" stroke="' + u('rd') + '" stroke-width="5.5" stroke-linecap="round"/>' +
            '<path d="M46 77.5 Q60 84 74 77.5" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.2" stroke-linecap="round"/>' +
            '<circle cx="60" cy="86" r="4.2" fill="' + u('gd') + '"/>' +
            '<rect class="px-bulb" x="57.4" y="83.4" width="2.4" height="2.4" fill="#fff" shape-rendering="crispEdges"/>' +
            // floppy ears (behind the head's edge)
            '<path d="M33 30 C17 32 12 56 20 68 C27 74 34 62 37 46 Z" fill="' + u('er') + '"/>' +
            '<path d="M87 30 C103 32 108 56 100 68 C93 74 86 62 83 46 Z" fill="' + u('er') + '"/>' +
            '<path d="M27 38 C21 44 19 54 21 62" fill="none" stroke="#b07040" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>' +
            // head
            '<ellipse cx="60" cy="47" rx="30" ry="27" fill="' + fur + '"/>' +
            // fur tufts on the crown
            '<path d="M50 22 Q53 15 56 21 Q59 13 63 20 Q67 15 69 22" fill="' + fur + '"/>' +
            '<path d="M42 28 Q50 22 60 22" fill="none" stroke="#ffe2b8" stroke-opacity=".8" stroke-width="2.4" stroke-linecap="round"/>' +
            // cream blaze down the forehead + muzzle
            '<path d="M60 26 C55 32 54 42 56 48 L64 48 C66 42 65 32 60 26 Z" fill="' + cream + '" fill-opacity=".85"/>' +
            '<ellipse cx="60" cy="60" rx="16" ry="12" fill="' + cream + '"/>' +
            // cheeks
            '<ellipse cx="39" cy="58" rx="5" ry="3" fill="#ff8a8a" fill-opacity=".28"/>' +
            '<ellipse cx="81" cy="58" rx="5" ry="3" fill="#ff8a8a" fill-opacity=".28"/>' +
            // eyes: glossy, with catch-lights; the whole group follows the pointer
            '<g class="px-eyes">' +
                '<ellipse class="px-eye" cx="47" cy="46" rx="5.4" ry="6.2" fill="' + u('ey') + '"/>' +
                '<ellipse class="px-eye" cx="73" cy="46" rx="5.4" ry="6.2" fill="' + u('ey') + '"/>' +
                '<rect class="px-pupil" x="47.2" y="41.8" width="3.6" height="3.6" fill="#fff" shape-rendering="crispEdges"/>' +
                '<rect class="px-pupil" x="73.2" y="41.8" width="3.6" height="3.6" fill="#fff" shape-rendering="crispEdges"/>' +
                '<rect class="px-pupil" x="44.6" y="48.2" width="1.8" height="1.8" fill="#fff" fill-opacity=".8" shape-rendering="crispEdges"/>' +
                '<rect class="px-pupil" x="70.6" y="48.2" width="1.8" height="1.8" fill="#fff" fill-opacity=".8" shape-rendering="crispEdges"/>' +
            '</g>' +
            // brows (a little expression)
            '<path d="M42 37.5 Q46 35.5 50 37" fill="none" stroke="#8a4a18" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>' +
            '<path d="M70 37 Q74 35.5 78 37.5" fill="none" stroke="#8a4a18" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/>' +
            // tongue (talks), then the nose and mouth line over it
            '<path class="px-mouth" d="M56.2 63 h7.6 v3.4 a3.8 3.8 0 0 1 -7.6 0 Z" fill="' + u('tg') + '"/>' +
            '<path d="M60 59 V62.5 M53.5 62.5 Q56.8 66 60 62.5 Q63.2 66 66.5 62.5" fill="none" stroke="#4a2814" stroke-width="1.5" stroke-linecap="round"/>' +
            '<ellipse cx="60" cy="55.5" rx="6" ry="4.3" fill="' + u('no') + '"/>' +
            '<ellipse cx="58.2" cy="54" rx="2.1" ry="1" fill="#fff" fill-opacity=".55"/>' +
            // waving paw: drawn over the head so it shows beside his face
            (still ? '' : '<g class="px-arm"><path d="M72 92 C84 88 95 80 99 70" fill="none" stroke="' + fur + '" stroke-width="10" stroke-linecap="round"/>' +
                '<circle cx="100" cy="65" r="7.5" fill="' + cream + '"/>' +
                '<ellipse cx="100" cy="66.5" rx="3" ry="2.3" fill="#e8909c"/>' +
                '<circle cx="96.2" cy="62" r="1.3" fill="#e8909c"/><circle cx="100" cy="60.2" r="1.3" fill="#e8909c"/><circle cx="103.8" cy="62" r="1.3" fill="#e8909c"/></g>') +
            '</g>' +
            // pixel accents, crisp on top of the shaded figure
            '<g shape-rendering="crispEdges">' +
                '<rect class="px-spark" x="26" y="14" width="2" height="6" fill="#fff6c8"/><rect class="px-spark" x="24" y="16" width="6" height="2" fill="#fff6c8"/>' +
            '</g>' +
            (still ? '' :
                '<g class="px-alt px-alt--happy px-heart" fill="#ff4d6d" shape-rendering="crispEdges"><rect x="92" y="14" width="3" height="3"/><rect x="98" y="14" width="3" height="3"/><rect x="89" y="17" width="15" height="3"/><rect x="92" y="20" width="9" height="3"/><rect x="95" y="23" width="3" height="3"/><rect x="92" y="17" width="2" height="2" fill="#ffc2cd"/></g>' +
                '<g class="px-alt px-alt--happy" fill="none" stroke="' + BOT_C.ink + '" stroke-width="2.8" stroke-linecap="round"><path d="M42 48 Q47 41 52 48"/><path d="M68 48 Q73 41 78 48"/></g>' +
                '<g class="px-alt px-alt--sleep" fill="none" stroke="' + BOT_C.ink + '" stroke-width="2.4" stroke-linecap="round"><path d="M42 46 Q47 50 52 46"/><path d="M68 46 Q73 50 78 46"/></g>' +
                '<ellipse class="px-alt px-alt--o" cx="60" cy="66" rx="3.6" ry="4.2" fill="#3a1410"/>' +
                '<text class="px-zzz" x="94" y="22" font-size="15" font-family="monospace" font-weight="900" fill="#7a5cff">z</text>' +
                '<text class="px-zzz" x="104" y="10" font-size="11" font-family="monospace" font-weight="900" fill="#7a5cff">z</text>') +
            '</svg>';
    }

    var moodT, bots;
    function mood(m, ms) {
        bots = bots || $$('.px-bot');
        clearTimeout(moodT);
        bots.forEach(function (b) { b.classList.remove('is-happy', 'is-wow', 'is-sleep'); if (m) b.classList.add('is-' + m); });
        if (ms) moodT = setTimeout(function () { mood(null); }, ms);
    }
    function pulse(cls, ms) {
        bots = bots || $$('.px-bot');
        bots.forEach(function (b) { b.classList.remove(cls); void b.getBoundingClientRect(); b.classList.add(cls); });
        setTimeout(function () { bots.forEach(function (b) { b.classList.remove(cls); }); }, ms);
    }
    function wave() { pulse('is-wave', 1600); blip(720); }
    function hop() { pulse('is-hop', 600); }
    var talkT;
    function talk(text) {
        bots = bots || $$('.px-bot');
        clearTimeout(talkT);
        bots.forEach(function (b) { b.classList.add('is-talk'); });
        talkT = setTimeout(function () { bots.forEach(function (b) { b.classList.remove('is-talk'); }); }, Math.min(2600, 40 * String(text).length));
    }

    /* ---------- Build the dock, chat, grid and toast --------------------- */

    // The dock now only carries Albus's speech bubble; the walker moves it
    // every frame so the bubble rides above his head.
    var dock = el('div', 'px-dock');
    dock.innerHTML =
        '<div class="px-bubble" role="status" aria-live="polite"><button class="px-bubble__x" aria-label="Dismiss">×</button><span class="px-bubble__k">Albus</span><span class="px-bubble__t"></span><div class="px-bubble__act"></div>' +
        '<svg class="px-ring" viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true"><rect class="px-ring__arc" x="0" y="0" width="100" height="4" fill="#c3323a"/></svg></div>';
    doc.body.appendChild(dock);

    // Albus himself: a button, so he is reachable by keyboard and opens the chat.
    var walker = el('button', 'px-walker');
    walker.type = 'button';
    walker.setAttribute('aria-label', 'Albus, the site\'s design pup — open the chat');
    walker.setAttribute('aria-haspopup', 'dialog');
    walker.innerHTML = botSVG();
    doc.body.appendChild(walker);

    var chat = el('div', 'px-chat');
    chat.setAttribute('role', 'dialog');
    chat.setAttribute('aria-label', 'Chat with Albus');
    chat.innerHTML =
        '<div class="px-chat__head">' + botSVG() +
        '<div class="px-chat__who"><b>Albus</b><small><i></i>knows this page</small></div>' +
        '<div class="px-chat__tools">' +
        '<button class="px-icon" data-act="sound" aria-pressed="false" title="Sound">♪</button>' +
        '<button class="px-icon" data-act="motion" aria-pressed="false" title="Reduce motion">◐</button>' +
        '<button class="px-icon" data-act="close" aria-label="Close chat">×</button></div></div>' +
        '<div class="px-chat__log" aria-live="polite"></div>' +
        '<div class="px-chat__chips"></div>' +
        '<form class="px-chat__form" autocomplete="off"><input type="text" placeholder="Ask about work, tools, AI…" aria-label="Ask Albus a question" maxlength="120"><button type="submit" aria-label="Send">➤</button></form>';
    doc.body.appendChild(chat);

    var grid = el('div', 'px-grid', '<div class="px-grid__cols">' + new Array(13).join('<i></i>') + '</div><span class="px-grid__label">12 columns · 30px gutter · press G to hide</span>');
    grid.setAttribute('aria-hidden', 'true');
    doc.body.appendChild(grid);

    var toastEl = el('div', 'px-toast');
    toastEl.setAttribute('role', 'status');
    doc.body.appendChild(toastEl);
    function toast(t) { toastEl.textContent = t; toastEl.classList.add('is-in'); clearTimeout(toast.t); toast.t = setTimeout(function () { toastEl.classList.remove('is-in'); }, 2200); }

    bots = $$('.px-bot');

    // Keep the theme's fullpage slider from hijacking scroll/keys inside our UI.
    [dock, chat, walker].forEach(function (box) {
        ['wheel', 'mousewheel', 'DOMMouseScroll', 'touchstart', 'touchmove', 'keydown', 'keyup'].forEach(function (ev) {
            box.addEventListener(ev, function (e) { e.stopPropagation(); }, { passive: true });
        });
    });

    /* ---------- Eyes follow the pointer ---------------------------------- */
    var eyeRaf = 0, pX = innerWidth / 2, pY = innerHeight / 2;
    // The eye group glides toward the pointer, up to 4 units each way
    // (viewBox is 120 wide). A walker facing left is mirrored, so "left"
    // flips for him.
    function aimEyes() {
        eyeRaf = 0;
        bots.forEach(function (b) {
            var r = b.getBoundingClientRect();
            if (!r.width) return;
            var dx = pX - (r.left + r.width / 2), dy = pY - (r.top + r.height * 0.45);
            if (b.closest('.px-walker') && walk.dir < 0) dx = -dx;
            var ux = Math.max(-4, Math.min(4, dx / 60)), uy = Math.max(-3, Math.min(3, dy / 60));
            $('.px-eyes', b).style.transform = 'translate(' + ux.toFixed(2) + 'px,' + uy.toFixed(2) + 'px)';
        });
    }
    addEventListener('pointermove', function (e) { pX = e.clientX; pY = e.clientY; if (!eyeRaf) eyeRaf = requestAnimationFrame(aimEyes); }, { passive: true });

    /* ---------- Speech bubble -------------------------------------------- */
    var bubble = $('.px-bubble', dock), bubbleT = $('.px-bubble__t', dock), bubbleK = $('.px-bubble__k', dock), bubbleAct = $('.px-bubble__act', dock), hideT;
    // Albus only speaks unprompted once the visitor has started moving through
    // the page, never over the homepage hero, and never again after his bubble
    // has been closed. Things the visitor asks for (tour, grid) pass force.
    var muted = store('px-quiet') === '1', moved = false;
    ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(function (ev) {
        addEventListener(ev, function () { moved = true; }, { passive: true, capture: true });
    });
    function say(text, opt) {
        opt = opt || {};
        if (!opt.force && (chat.classList.contains('is-open') || muted || !moved || current === 'Home')) return false;
        if (!bubble.classList.contains('is-in')) { spotI = 0; spotT = 0; }
        bubbleT.innerHTML = text;
        bubbleK.textContent = opt.k || 'Albus';
        bubbleAct.innerHTML = '';
        (opt.actions || []).forEach(function (a) {
            var b = el('button', a.ghost ? 'px-ghost' : '', a.label);
            b.addEventListener('click', function () { hideBubble(); a.run(); });
            bubbleAct.appendChild(b);
        });
        bubble.classList.add('is-in');
        talk(text);
        // Stop walking long enough to read.
        if (typeof walk !== 'undefined') walk.pause(Math.min(3200, 900 + 22 * String(text).length));
        blip(560, 0.08);
        clearTimeout(hideT);
        hideT = setTimeout(hideBubble, opt.ttl || (opt.actions ? 12000 : 6500));
        return true;
    }
    function hideBubble() { bubble.classList.remove('is-in'); }
    $('.px-bubble__x', dock).addEventListener('click', function () { hideBubble(); muted = true; store('px-quiet', '1'); });

    /* ------------------------------------------------------------------ */
    /* Slides: which one is showing, and moving between them               */
    /* ------------------------------------------------------------------ */

    // Homepage slides narrate from NARRATION; any other element narrates from
    // its own data-px-say attribute.
    var sections = $$('.vlt-section[data-anchor], [data-px-say]');
    var current = null;
    function keyOf(s) { return s.getAttribute('data-anchor') || s.id; }
    function lineFor(key) {
        for (var i = 0; i < sections.length; i++) {
            if (keyOf(sections[i]) === key) return sections[i].getAttribute('data-px-say') || NARRATION[key];
        }
        return NARRATION[key];
    }
    // A target is a homepage slide name ("Work") or a selector ("#section-06").
    function go(target) {
        if (!target) return;
        if (/^[#.\[]/.test(target)) {
            var t = $(target);
            if (!t) return;
            // A section folded inside a <details> must open first, or there is nothing to see.
            var d = t.closest && t.closest('details');
            if (d) d.open = true;
            var y = t.getBoundingClientRect().top + (window.pageYOffset || root.scrollTop) - (CFG.offset || 0);
            window.scrollTo({ top: Math.max(0, y), behavior: still ? 'auto' : 'smooth' });
            return;
        }
        if (fullpage.active && $('.pp-section')) {
            fullpage.moveTo(target);
        } else {
            var s = $('[data-anchor="' + target + '"]');
            if (s) s.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
        }
    }
    function onSection(anchor) {
        if (!anchor || anchor === current) return;
        current = anchor;
        if (touring || sleeping) return;
        if (anchor === 'Home') { hideBubble(); return; }
        if (!session('px-met-' + PAGE)) {
            if (greet()) session('px-met-' + PAGE, '1');
            return;
        }
        var line = lineFor(anchor);
        if (line) say(line);
    }
    // First words, once per visit: who he is, and the offer of a tour.
    function greet() {
        return say(CFG.greet || 'Hi! I\'m Albus 👋 Ask me about Tamilselvan\'s work, or take the 45-second tour.', {
            k: 'Albus · design pup',
            actions: [{ label: 'Take the tour', run: startTour }, { label: PAGE === 'home' ? 'Ask about his work' : 'Ask about this project', ghost: true, run: openChat }]
        });
    }
    function activeAnchor() {
        var a = $('.vlt-section.active[data-anchor]');
        return a ? a.getAttribute('data-anchor') : null;
    }
    if (window.MutationObserver) {
        var mo = new MutationObserver(function () { var a = activeAnchor(); if (a) onSection(a); });
        sections.forEach(function (s) { mo.observe(s, { attributes: true, attributeFilter: ['class'] }); });
    }
    // Fallback for a page without the slider: watch what scrolls into view.
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) {
            es.forEach(function (e) { if (e.isIntersecting && !$('.pp-section')) onSection(keyOf(e.target)); });
        }, { rootMargin: '-45% 0px -45% 0px' });
        sections.forEach(function (s) { io.observe(s); });
    }

    /* ---------- Guided tour --------------------------------------------- */
    var touring = false, tourTimers = [], ringArc = $('.px-ring__arc', dock);
    function startTour() {
        stopTour(true);
        touring = true; dock.classList.add('is-touring'); closeChat(); wave();
        TOUR.forEach(function (stop, i) {
            tourTimers.push(setTimeout(function () {
                go(stop[0]);
                // Once the page has scrolled there, Albus hops onto that section.
                setTimeout(function () { perchIn(stop[0]); }, 900);
                setTimeout(function () {
                    say(stop[1], {
                        force: true, k: 'Tour · ' + (i + 1) + ' of ' + TOUR.length, ttl: 5600,
                        actions: i === TOUR.length - 1 ? [{ label: 'Copy email', run: function () { copy(EMAIL); } }, { label: 'Done', ghost: true, run: function () {} }] : null
                    });
                }, 1500);
                ringArc.setAttribute('width', String(100 * (i + 1) / TOUR.length));
                blip(520 + i * 50);
                if (i === TOUR.length - 1) tourTimers.push(setTimeout(function () { stopTour(true); mood('happy', 2000); }, 6500));
            }, i * 6800));
        });
    }
    function stopTour(quiet) {
        if (!touring) return;
        touring = false; dock.classList.remove('is-touring');
        tourTimers.forEach(clearTimeout); tourTimers = [];
        ringArc.setAttribute('width', '0');
        if (!quiet) say('Tour stopped. Explore freely — I\'m right here.', { force: true });
    }
    // The visitor taking the wheel ends the tour.
    ['wheel', 'touchstart'].forEach(function (ev) { addEventListener(ev, function () { if (touring) stopTour(); }, { passive: true }); });

    /* ------------------------------------------------------------------ */
    /* Chat                                                                */
    /* ------------------------------------------------------------------ */

    var log = $('.px-chat__log', chat), chips = $('.px-chat__chips', chat), form = $('.px-chat__form', chat), input = $('input', form), greeted = false;

    function addMsg(html, who) {
        var m = el('div', 'px-msg px-msg--' + who, html);
        log.appendChild(m);
        log.scrollTop = log.scrollHeight;
        return m;
    }
    function botReply(result) {
        var m = addMsg('<span class="px-typing"><i></i><i></i><i></i></span>', 'bot');
        setTimeout(function () {
            var html = typeof result === 'string' ? result : result.html;
            m.innerHTML = html;
            if (result && result.cards) {
                var box = el('div', 'px-cards');
                PROJECTS.forEach(function (p) {
                    var b = el('button', '', '<b>' + p.t + '</b><span>' + p.s + (p.href ? ' · case study →' : ' · coming soon') + '</span>');
                    b.addEventListener('click', function () { if (p.href) location.href = p.href; else { go('Work'); toast(p.t + ': case study coming soon'); } });
                    box.appendChild(b);
                });
                m.appendChild(box);
            }
            log.scrollTop = log.scrollHeight;
            talk(m.textContent);
            blip(820, 0.07);
        }, still ? 60 : 650);
    }
    // Each intent scores the total length of its keys found in the question.
    // Keys match at the start of a word ("tool" finds "tools"); keys of three
    // letters or fewer must be whole words, so "hi" never fires on "his".
    var keyRe = {};
    function hasKey(s, k) {
        if (!keyRe[k]) {
            var esc = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            keyRe[k] = new RegExp('(^|\\s)' + esc + (k.length <= 3 ? '(\\s|$)' : ''));
        }
        return keyRe[k].test(s);
    }
    function match(q) {
        var s = q.toLowerCase().replace(/[^\w\s'éè]/g, ' ').replace(/\s+/g, ' ').trim();
        var best = null, top = 0;
        INTENTS.forEach(function (it) {
            var score = 0;
            it.keys.forEach(function (k) { if (hasKey(s, k)) score += k.length; });
            if (score > top) { best = it; top = score; }
        });
        return best;
    }
    function ask(text, intent) {
        addMsg(text.replace(/</g, '&lt;'), 'me');
        blip(600, 0.06);
        var it = intent || match(text);
        if (!it) {
            mood('wow', 1200);
            botReply('Hmm, that\'s outside what I know — I only know this page. Try one of the buttons below, or ask him directly: <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>');
            return;
        }
        botReply(it.run());
    }
    INTENTS.forEach(function (it) {
        if (!it.chip) return;
        var b = el('button', 'px-chip' + (it.brand ? ' px-chip--brand' : ''), it.chip);
        b.type = 'button';
        b.addEventListener('click', function () { ask(it.chip, it); });
        chips.appendChild(b);
    });
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = input.value.trim();
        if (!v) return;
        input.value = '';
        ask(v);
    });

    var lastFocus = null;
    function openChat() {
        stopTour(true); hideBubble();
        lastFocus = doc.activeElement;
        chat.classList.add('is-open'); dock.style.visibility = 'hidden';
        if (!greeted) {
            greeted = true;
            addMsg(CFG.chatHello || 'Hi! I\'m Albus 👋 Tamilselvan\'s design pup. Ask me anything about his work — or tap a button.', 'bot');
        }
        wave();
        setTimeout(function () { if (finePointer) input.focus(); else $('.px-chip', chips).focus(); }, 250);
    }
    function closeChat() {
        if (!chat.classList.contains('is-open')) return;
        chat.classList.remove('is-open'); dock.style.visibility = '';
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    walker.addEventListener('click', function () { walk.pause(1200); hop(); openChat(); });

    // Header controls
    var soundBtn = $('[data-act="sound"]', chat), motionBtn = $('[data-act="motion"]', chat);
    function syncTools() {
        soundBtn.setAttribute('aria-pressed', String(sound));
        soundBtn.title = sound ? 'Sound on' : 'Sound off';
        motionBtn.setAttribute('aria-pressed', String(still));
        motionBtn.title = still ? 'Motion reduced' : 'Reduce motion';
    }
    syncTools();
    soundBtn.addEventListener('click', function () { sound = !sound; store('px-sound', sound ? '1' : '0'); syncTools(); blip(880); toast(sound ? 'Sound on' : 'Sound off'); });
    motionBtn.addEventListener('click', function () { still = !still; store('px-still', still ? '1' : '0'); root.classList.toggle('px-still', still); syncTools(); toast(still ? 'Motion reduced' : 'Motion on'); });
    $('[data-act="close"]', chat).addEventListener('click', closeChat);

    /* ---------- Clipboard ----------------------------------------------- */
    // Modern clipboard first, the old textarea trick second; if both are
    // blocked, show the address so it can be copied by hand. Never navigates.
    function copy(text) {
        function done() { toast('Email copied — talk soon!'); mood('happy', 1800); blip(990); }
        function legacy() {
            var t = el('textarea'); t.value = text; t.setAttribute('readonly', '');
            t.style.position = 'fixed'; t.style.opacity = '0'; t.style.pointerEvents = 'none';
            doc.body.appendChild(t); t.select();
            var ok = false;
            try { ok = doc.execCommand('copy'); } catch (e) { ok = false; }
            doc.body.removeChild(t);
            if (ok) done(); else toast('Email: ' + text);
        }
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, legacy);
        else legacy();
    }

    /* ------------------------------------------------------------------ */
    /* Interaction effects                                                 */
    /* ------------------------------------------------------------------ */

    /* ---------- Hero heading: letters + a Figma selection frame --------- */
    var h1 = $(CFG.hero || '.vlt-section[data-anchor="Home"] h1');
    var heroWord = new RegExp(CFG.heroWord || 'effortless', 'i');
    if (h1) {
        var label = h1.innerHTML.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
        var frag = doc.createDocumentFragment();
        var sel = null;
        Array.prototype.slice.call(h1.childNodes).forEach(function (node) {
            if (node.nodeType !== 3) { frag.appendChild(node.cloneNode(true)); return; }
            node.textContent.split(/(\s+)/).forEach(function (word) {
                if (!word) return;
                if (/^\s+$/.test(word)) { frag.appendChild(doc.createTextNode(' ')); return; }
                var isSel = !sel && heroWord.test(word);
                var w = el('span', isSel ? 'px-sel' : '');
                w.style.display = 'inline-block';
                w.innerHTML = word.split('').map(function (c) { return '<span class="px-letter">' + c + '</span>'; }).join('');
                if (isSel) {
                    sel = w;
                    w.insertAdjacentHTML('beforeend', '<span class="px-sel__box"><i></i><i></i><i></i><i></i></span><span class="px-sel__tag">Text · Heading/XL</span><span class="px-sel__dim">0 × 0</span>');
                }
                frag.appendChild(w);
            });
        });
        h1.innerHTML = '';
        h1.appendChild(frag);
        h1.setAttribute('aria-label', label);
        $$('span', h1).forEach(function (s) { s.setAttribute('aria-hidden', 'true'); });
        if (sel) {
            var dim = $('.px-sel__dim', sel);
            var measure = function () { var r = sel.getBoundingClientRect(); dim.textContent = Math.round(r.width) + ' × ' + Math.round(r.height); };
            setTimeout(function () { sel.classList.add('is-on'); measure(); }, 1400);
            addEventListener('resize', measure);
        }

        /* Multiplayer-style cursor drifting over the hero */
        var host = h1.closest(CFG.heroHost || '.vlt-section__content');
        if (host && finePointer) {
            if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
            var cur = el('div', 'px-cursor', '<svg width="18" height="20" viewBox="0 0 18 20"><path d="M1 1l15 8-7 2-3 7z" fill="#7a3cf0" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg><span>Tamil</span>');
            cur.setAttribute('aria-hidden', 'true');
            host.appendChild(cur);
            var targets = [sel || h1, h1, $('.vlt-link', host), $('.vlt-counter-up-small', host), $('.vlt-hero-subtitle', host), $('.cs-hero__subtitle', host), $('.cs-hero__meta', host)].filter(Boolean), ti = 0;
            var moveCur = function () {
                if (still || doc.hidden) return;
                if (PAGE === 'home' ? (current && current !== 'Home') : host.getBoundingClientRect().bottom < 0) return;
                var hr = host.getBoundingClientRect(), r = targets[ti++ % targets.length].getBoundingClientRect();
                cur.style.transform = 'translate(' + (r.left - hr.left + r.width * (0.4 + Math.random() * 0.4)) + 'px,' + (r.top - hr.top + r.height * 0.75) + 'px)';
            };
            setTimeout(moveCur, 1200);
            setInterval(moveCur, 2600);
        }
    }

    /* ---------- Work cards: tilt, glare, and Albus's reaction ------------ */
    $$('.vlt-wp__card' + (CFG.tilt ? ', ' + CFG.tilt : '')).forEach(function (card) {
        var text = card.textContent;
        card.classList.add('px-tilt');
        if (getComputedStyle(card).position === 'static') card.style.position = 'relative';
        var glare = el('span', 'px-glare');
        card.appendChild(glare);
        card.addEventListener('pointermove', function (e) {
            if (still || e.pointerType !== 'mouse') return;
            var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
            card.classList.add('is-tilting');
            card.style.transform = 'perspective(900px) rotateY(' + ((x - 0.5) * 8).toFixed(2) + 'deg) rotateX(' + ((0.5 - y) * 8).toFixed(2) + 'deg) translateY(-4px)';
            glare.style.background = 'radial-gradient(circle at ' + (x * 100) + '% ' + (y * 100) + '%, rgba(255,255,255,.55), transparent 55%)';
        });
        card.addEventListener('pointerleave', function () { card.classList.remove('is-tilting'); card.style.transform = ''; });
        var reacted = 0;
        card.addEventListener('pointerenter', function () {
            if (touring || Date.now() - reacted < 8000) return;
            for (var i = 0; i < CARD_REACTIONS.length; i++) {
                if (CARD_REACTIONS[i][0].test(text)) { reacted = Date.now(); mood('wow', 1400); say(CARD_REACTIONS[i][1], { ttl: 4500 }); break; }
            }
        });
    });

    /* ---------- Magnetic buttons ---------------------------------------- */
    if (finePointer) {
        $$('.vlt-btn, .vlt-link, .px-pill').forEach(function (b) {
            b.addEventListener('pointermove', function (e) {
                if (still) return;
                var r = b.getBoundingClientRect();
                b.style.translate = ((e.clientX - r.left - r.width / 2) * 0.2).toFixed(1) + 'px ' + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px';
            });
            b.addEventListener('pointerleave', function () { b.style.translate = ''; });
            b.style.transition = (b.style.transition ? b.style.transition + ', ' : '') + 'translate .35s cubic-bezier(.34,1.56,.64,1)';
        });
    }

    /* ---------- Click sparks -------------------------------------------- */
    var SPARK = ['#e8363d', '#f2c04a', '#ffffff', '#eaa452'];
    addEventListener('pointerdown', function (e) {
        if (still || !Element.prototype.animate || e.button !== 0) return;
        if (e.target.closest && e.target.closest('.px-chat, input, textarea')) return;
        for (var i = 0; i < 8; i++) {
            var s = el('span', 'px-spark'), a = (Math.PI * 2 * i) / 8 + Math.random() * 0.5, d = 18 + Math.random() * 22;
            s.style.left = (e.clientX - 3) + 'px'; s.style.top = (e.clientY - 3) + 'px';
            s.style.background = SPARK[i % SPARK.length];
            doc.body.appendChild(s);
            s.animate([{ transform: 'translate(0,0) scale(1) rotate(0)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px) scale(.2) rotate(180deg)', opacity: 0 }], { duration: 520 + Math.random() * 200, easing: 'cubic-bezier(.05,.7,.1,1)' }).onfinish = (function (n) { return function () { n.remove(); }; })(s);
        }
    }, { passive: true });

    /* ---------- Keyboard: G for grid, Esc to close ---------------------- */
    addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { closeChat(); stopTour(); return; }
        if (e.target.closest && e.target.closest('input, textarea, [contenteditable="true"]')) return;
        if ((e.key === 'g' || e.key === 'G') && !e.ctrlKey && !e.metaKey && !e.altKey) {
            var on = grid.classList.toggle('is-on');
            blip(on ? 520 : 390);
            say(on ? 'That\'s the 12-column grid holding everything up. Press G again to hide it.' : 'Grid hidden. Still there, still working.', { force: true, ttl: 3500 });
        }
        if (touring && /Arrow|Page|Home|End| /.test(e.key)) stopTour();
    });

    /* ---------- Idle: Albus dozes off, wakes on activity ----------------- */
    var sleeping = false, idleT;
    function resetIdle() {
        clearTimeout(idleT);
        if (sleeping) {
            sleeping = false; mood(null); hop();
            if (!chat.classList.contains('is-open')) say('Oh! I\'m up. Where were we?', { ttl: 3000 });
        }
        idleT = setTimeout(function () {
            if (touring || chat.classList.contains('is-open') || doc.hidden) return resetIdle();
            sleeping = true; hideBubble(); mood('sleep');
        }, 40000);
    }
    ['pointermove', 'keydown', 'wheel', 'touchstart'].forEach(function (ev) { addEventListener(ev, resetIdle, { passive: true }); });
    resetIdle();

    /* ---------- Page buttons that talk to Albus (Contact card) ----------- */
    // Any element with data-px="copy-email" or data-px="open-chat" works.
    doc.addEventListener('click', function (e) {
        var t = e.target.closest && e.target.closest('[data-px]');
        if (!t) return;
        if (t.getAttribute('data-px') === 'open-chat') { openChat(); return; }
        if (t.getAttribute('data-px') === 'copy-email') {
            copy(t.getAttribute('data-email') || EMAIL);
            var lbl = $('span', t);
            t.classList.add('is-done');
            if (lbl) { lbl.textContent = 'Copied ✓'; }
            clearTimeout(t._pxT);
            t._pxT = setTimeout(function () { t.classList.remove('is-done'); if (lbl) lbl.textContent = 'Copy email'; }, 2200);
        }
    });

    /* ---------- Count-up numbers ----------------------------------------- */
    // "2,000+" counts up from 0 and keeps its comma and "+". Text with no number
    // in it ("WCAG") is left alone.
    if (CFG.countUp && 'IntersectionObserver' in window) {
        var cio = new IntersectionObserver(function (es) {
            es.forEach(function (e) {
                if (!e.isIntersecting) return;
                cio.unobserve(e.target);
                var node = e.target, txt = node.textContent, m = txt.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);
                if (!m || still) return;
                var to = parseFloat(m[2].replace(/,/g, '')), comma = m[2].indexOf(',') !== -1, dec = (m[2].split('.')[1] || '').length, t0 = performance.now();
                (function step(t) {
                    var k = Math.min(1, (t - t0) / 1300), v = to * (1 - Math.pow(1 - k, 3));
                    var s = dec ? v.toFixed(dec) : String(Math.round(v));
                    if (comma) s = Number(s).toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
                    node.textContent = m[1] + s + m[3];
                    if (k < 1) requestAnimationFrame(step); else node.textContent = txt;
                })(t0);
            });
        }, { threshold: 0.6 });
        $$(CFG.countUp).forEach(function (n) { cio.observe(n); });
    }

    /* ---------- Figma-style frame on images ------------------------------- */
    // On hover: a selection frame with the image's real pixel size and a short
    // name taken from its caption.
    if (CFG.frames && finePointer) {
        $$(CFG.frames).forEach(function (f) {
            var img = $('img', f);
            if (!img) return;
            if (getComputedStyle(f).position === 'static') f.style.position = 'relative';
            var fr = el('span', 'px-frame', '<span class="px-sel__box"><i></i><i></i><i></i><i></i></span><span class="px-frame__tag"></span><span class="px-frame__dim"></span>');
            fr.setAttribute('aria-hidden', 'true');
            f.appendChild(fr);
            f.addEventListener('pointerenter', function () {
                var name = (img.getAttribute('alt') || 'Image').split(/\s[—–-]\s/)[0].slice(0, 42);
                $('.px-frame__tag', fr).textContent = 'Image · ' + name;
                $('.px-frame__dim', fr).textContent = (img.naturalWidth || Math.round(img.width)) + ' × ' + (img.naturalHeight || Math.round(img.height));
                fr.classList.add('is-on');
            });
            f.addEventListener('pointerleave', function () { fr.classList.remove('is-on'); });
        });
    }

    /* ------------------------------------------------------------------ */
    /* Albus walks the page                                                */
    /* ------------------------------------------------------------------ */
    /*
     * A "platform" is the visible top edge of something on the page — the
     * first line of a heading, the top of a card, button or image. Albus walks
     * along one; at its end he turns round or jumps to another; if it scrolls
     * or slides away under him he jumps somewhere else or drops to the floor
     * (the bottom of the window). On phones he keeps to the floor.
     * Positions are re-read from the page every frame, so he rides along
     * with scrolling instead of floating in place.
     */
    var SIZE = innerWidth < 576 ? 46 : 56, SPEED = 42, TOP_CLEAR = 110;
    var PLATFORMS = CFG.platforms || [
        'h1', 'h2', 'h4', 'h5', '.vlt-btn', '.vlt-wp__card', '.vlt-counter-up-small', '.vlt-award-item',
        '.vlt-slide-photo', '.px-contact', '.vlt-services', '.vlt-timeline-item__title'
    ].map(function (s) { return '.vlt-section.active ' + s; }).join(', ');

    var walk = {
        x: innerWidth - 90, y: innerHeight - 2, dir: -1, mode: 'walk', until: 0,
        plat: null, jump: null, step: 0, stepT: 0, landT: 0,
        pause: function (ms) { if (!this.jump) { this.mode = 'idle'; this.until = performance.now() + ms; } }
    };
    function floorOnly() { return innerWidth < 576 || (!finePointer && innerWidth < 992); }
    function floorRect() { return { left: CFG.corner ? Math.max(14, innerWidth - CFG.corner) : 14, right: innerWidth - 14, top: innerHeight - 2 }; }

    // Where a platform's walkable top edge is right now, or null if it is not
    // usable (too narrow, off screen, under the header, or hidden behind
    // another slide — the last check is costly, so only done when choosing).
    function platRect(p, hitTest) {
        if (!p) return floorRect();
        var node = p.el, r;
        if (!node.isConnected) return null;
        // Homepage slides stack: a slide that is no longer active can still sit
        // in place underneath the new one, so treat it as gone.
        var slide = node.closest('.vlt-section');
        if (slide && $('.pp-section') && !slide.classList.contains('active')) return null;
        if (/^(H[1-6]|P)$/.test(node.tagName)) {
            var rg = doc.createRange(); rg.selectNodeContents(node);
            var rs = rg.getClientRects();
            if (!rs.length) return null;
            var top = rs[0].top, l = Infinity, rr = -Infinity;
            for (var i = 0; i < rs.length; i++) {
                if (rs[i].width > 0 && Math.abs(rs[i].top - top) < 8) { l = Math.min(l, rs[i].left); rr = Math.max(rr, rs[i].right); }
            }
            // A line box starts above the letters; drop to roughly cap height.
            r = { left: l, right: rr, top: top + (parseFloat(getComputedStyle(node).fontSize) || 16) * 0.16 };
        } else {
            var b = node.getBoundingClientRect();
            if (!b.width || !b.height) return null;
            r = { left: b.left, right: b.right, top: b.top };
        }
        r.left = Math.max(r.left, 10); r.right = Math.min(r.right, innerWidth - 10);
        if (r.right - r.left < 70 || r.top < TOP_CLEAR || r.top > innerHeight - 40) return null;
        if (hitTest) {
            var hit = doc.elementFromPoint((r.left + r.right) / 2, r.top + 3);
            if (!hit || !(node.contains(hit) || hit.contains(node))) return null;
        }
        return r;
    }
    function candidates() {
        if (floorOnly()) return [];
        return $$(PLATFORMS).map(function (n) {
            var r = platRect({ el: n }, true);
            return r ? { el: n, r: r } : null;
        }).filter(Boolean);
    }

    function jumpTo(c, now) {
        var r = c ? c.r : floorRect();
        var span = r.right - r.left - 32;
        var ex = Math.min(Math.max(walk.x + walk.dir * (60 + Math.random() * 160), r.left + 16), r.right - 16);
        if (span < 0) ex = (r.left + r.right) / 2;
        var dx = ex - walk.x, rise = Math.max(0, walk.y - r.top);
        walk.dir = dx < 0 ? -1 : 1;
        walk.jump = {
            sx: walk.x, sy: walk.y, ex: ex, to: c ? { el: c.el } : null, t0: now,
            dur: Math.min(1100, Math.max(460, 380 + Math.abs(dx) * 0.8 + rise * 0.6)),
            h: 26 + Math.min(150, Math.abs(dx) * 0.22) + rise * 0.35
        };
        walk.mode = 'air';
        blip(420 + Math.random() * 120, 0.07);
    }
    // Pick somewhere to go: prefer platforms in front, within reach.
    function hopSomewhere(now, preferDir) {
        var here = walk.plat && walk.plat.el;
        var list = candidates().filter(function (c) {
            if (c.el === here) return false;
            var cx = Math.min(Math.max(walk.x, c.r.left), c.r.right);
            return Math.abs(cx - walk.x) < 520 && Math.abs(c.r.top - walk.y) < innerHeight * 0.7;
        });
        if (preferDir) {
            var ahead = list.filter(function (c) { return preferDir > 0 ? c.r.right > walk.x + 40 : c.r.left < walk.x - 40; });
            if (ahead.length) list = ahead;
        }
        if (list.length) { jumpTo(list[Math.floor(Math.random() * list.length)], now); return true; }
        if (walk.plat) { jumpTo(null, now); return true; }   // nothing nearby: down to the floor
        return false;
    }
    // Tour helper: hop onto something inside a section (slide name or selector).
    function perchIn(target) {
        var box = /^[#.\[]/.test(target) ? $(target) : $('[data-anchor="' + target + '"]');
        if (!box || still) return;
        var list = candidates().filter(function (c) { return box.contains(c.el); });
        list.sort(function (a, b) { return a.r.top - b.r.top; });
        if (list.length) jumpTo(list[0], performance.now());
    }

    function busy() { return sleeping || still || chat.classList.contains('is-open'); }
    function decide(now) {
        if (busy()) { walk.mode = 'idle'; walk.until = now + 900; return; }
        var roll = Math.random();
        if (roll < 0.5) {
            if (Math.random() < 0.3) walk.dir = -walk.dir;
            walk.mode = 'walk'; walk.until = now + 2200 + Math.random() * 3500;
        } else if (roll < 0.85 && hopSomewhere(now)) {
            /* jumping */
        } else {
            walk.mode = 'idle'; walk.until = now + 900 + Math.random() * 1600;
        }
    }
    function atEdge(now) {
        if (busy()) { walk.mode = 'idle'; walk.until = now + 900; return; }
        if (Math.random() < 0.5 && hopSomewhere(now, walk.dir)) return;
        walk.dir = -walk.dir;
        walk.mode = Math.random() < 0.35 ? 'idle' : 'walk';
        walk.until = now + (walk.mode === 'idle' ? 900 + Math.random() * 1500 : 2000 + Math.random() * 3000);
    }

    function tick(now, dt) {
        if (walk.jump) {
            var J = walk.jump, k = Math.max(0, Math.min(1, (now - J.t0) / J.dur));
            var end = J.to ? platRect(J.to) : floorRect();
            if (!end) { J.to = null; end = floorRect(); }
            var ex = Math.min(Math.max(J.ex, end.left + 12), end.right - 12);
            walk.x = J.sx + (ex - J.sx) * k;
            walk.y = J.sy + (end.top - J.sy) * k - J.h * 4 * k * (1 - k);
            if (k >= 1) {
                walk.jump = null; walk.plat = J.to; walk.y = end.top; walk.x = ex;
                walk.mode = 'idle'; walk.until = now + 350 + Math.random() * 900; walk.landT = now;
            }
            return;
        }
        var r = platRect(walk.plat);
        if (!r) { if (!hopSomewhere(now)) { walk.plat = null; } return; }
        walk.y = r.top;
        if (walk.x < r.left + 12) walk.x = r.left + 12;
        if (walk.x > r.right - 12) walk.x = r.right - 12;
        if (walk.mode === 'walk' && !busy()) {
            walk.x += walk.dir * SPEED * dt;
            walk.stepT += dt;
            if (walk.stepT > 0.15) { walk.stepT = 0; walk.step ^= 1; }
            if ((walk.dir > 0 && walk.x >= r.right - 14) || (walk.dir < 0 && walk.x <= r.left + 14)) atEdge(now);
            else if (now > walk.until) decide(now);
        } else if (now > walk.until) {
            decide(now);
        }
    }

    // Where the bubble goes: above his head, unless that would cover a heading
    // or a button. Then it takes whichever bottom corner covers the least.
    // Checked a few times a second; spotI remembers the choice in between.
    var spotI = 0, spotT = 0;
    function clearSpot(now, bx, by, bw, bh) {
        var low = innerHeight - bh - 24;
        var spots = floorOnly() ? [[bx, by]] : [[bx, by], [innerWidth - bw - 130, low], [24, low]];
        if (spots.length > 1 && now - spotT > 200) {
            spotT = now;
            var scope = $('.pp-section') ? '.vlt-section.active ' : '';
            var keep = $$(['h1', 'h2', 'h4', 'h5', '.px-cta__btn', '.vlt-btn', '.px-pill', '.vlt-wp__btn'].map(function (s) { return scope + s; }).join(', '))
                .map(function (n) { return n.getBoundingClientRect(); })
                .filter(function (r) { return r.width && r.bottom > 0 && r.top < innerHeight; });
            var cover = spots.map(function (s) {
                return keep.reduce(function (sum, r) {
                    var w = Math.min(s[0] + bw, r.right) - Math.max(s[0], r.left), h = Math.min(s[1] + bh, r.bottom) - Math.max(s[1], r.top);
                    return sum + (w > 0 && h > 0 ? w * h : 0);
                }, 0);
            });
            if (spotI >= spots.length) spotI = 0;
            if (cover[spotI] > 0) spotI = cover.indexOf(Math.min.apply(null, cover));
        }
        return spots[spotI] || spots[0];
    }

    var lastT = performance.now();
    function render(now) {
        var air = !!walk.jump, moving = walk.mode === 'walk' && !air && !busy();
        walker.style.transform = 'translate(' + (walk.x - SIZE / 2).toFixed(1) + 'px,' + (walk.y - SIZE).toFixed(1) + 'px)' + (walk.dir < 0 ? ' scaleX(-1)' : '');
        walker.classList.toggle('is-step', moving && walk.step === 1);
        walker.classList.toggle('is-air', air);
        walker.classList.toggle('is-idle', !air && !moving);
        walker.classList.toggle('is-land', now - walk.landT < 220);
        // The speech bubble rides above his head, kept inside the window.
        if (bubble.classList.contains('is-in')) {
            var bw = bubble.offsetWidth, bh = bubble.offsetHeight;
            var bx = Math.min(Math.max(walk.x + 18 - bw, 10), innerWidth - bw - 10);
            var by = walk.y - SIZE - 12 - bh;
            if (by < 70) by = Math.min(walk.y + 12, innerHeight - bh - 10);
            var spot = clearSpot(now, bx, by, bw, bh);
            dock.style.transform = 'translate(' + spot[0].toFixed(1) + 'px,' + spot[1].toFixed(1) + 'px)';
        }
    }
    function frame(now) {
        var dt = Math.min(0.05, (now - lastT) / 1000);
        lastT = now;
        if (!doc.hidden) {
            if (still) { walk.jump = null; walk.plat = null; walk.mode = 'idle'; walk.x = innerWidth - 70; walk.y = innerHeight - 2; walk.dir = -1; }
            else tick(now, dt);
            render(now);
        }
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    /* ------------------------------------------------------------------ */
    /* Hero sky (homepage first slide)                                     */
    /* ------------------------------------------------------------------ */
    /*
     * Shooting stars only: every few seconds a white streak with a fading tail
     * crosses the first slide, down and to the left. Drawn on a canvas behind
     * the content; only runs while the Home slide is showing and the tab is
     * visible, and not at all for reduced motion.
     */
    (function heroSky() {
        var host = $('.px-home');
        if (!host) return;
        var cv = el('canvas', 'px-sky');
        cv.setAttribute('aria-hidden', 'true');
        host.insertBefore(cv, host.firstChild);
        var ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
        var W = 0, H = 0, meteors = [], nextMeteor = performance.now() + 1500, last = performance.now();
        // White on the red hero; theme red if the slide is ever made light again.
        var RED = host.getAttribute('data-brightness') === 'dark' ? '255,255,255' : '195,50,58';

        function size() {
            var r = host.getBoundingClientRect();
            W = r.width || innerWidth; H = r.height || innerHeight;
            cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
            cv.style.width = W + 'px'; cv.style.height = H + 'px';
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        size();
        addEventListener('resize', size);

        function spawn(now) {
            var speed = 420 + Math.random() * 260, ang = (200 + Math.random() * 18) * Math.PI / 180;  // down and to the left
            meteors.push({ x: W * (0.35 + Math.random() * 0.75), y: -30 - Math.random() * H * 0.15, vx: Math.cos(ang) * speed, vy: -Math.sin(ang) * speed * 0.9 + 110, len: 90 + Math.random() * 90, life: 0, max: 1.3 + Math.random() * 0.7 });
            nextMeteor = now + 2500 + Math.random() * 4500;
        }

        function draw(now) {
            var dt = Math.min(0.05, (now - last) / 1000); last = now;
            ctx.clearRect(0, 0, W, H);
            if (now > nextMeteor) spawn(now);
            for (var j = meteors.length - 1; j >= 0; j--) {
                var m = meteors[j];
                m.life += dt; m.x += m.vx * dt; m.y += m.vy * dt;
                var v = Math.sqrt(m.vx * m.vx + m.vy * m.vy), ux = m.vx / v, uy = m.vy / v;
                var fade = Math.min(1, m.life * 4) * Math.max(0, 1 - m.life / m.max);
                var tailX = m.x - ux * m.len, tailY = m.y - uy * m.len;
                var g = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
                g.addColorStop(0, 'rgba(' + RED + ',' + (0.6 * fade).toFixed(3) + ')');
                g.addColorStop(1, 'rgba(' + RED + ',0)');
                ctx.strokeStyle = g; ctx.lineWidth = 1.5;
                ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(tailX, tailY); ctx.stroke();
                ctx.fillStyle = 'rgba(' + RED + ',' + (0.75 * fade).toFixed(3) + ')';
                ctx.fillRect(Math.round(m.x) - 1, Math.round(m.y) - 1, 3, 3);
                if (m.life > m.max || m.x < -200 || m.y > H + 200) meteors.splice(j, 1);
            }
        }
        function loop(now) {
            var showing = !still && !doc.hidden && (!$('.pp-section') || host.classList.contains('active'));
            if (showing) draw(now); else { last = now; if (meteors.length) { meteors = []; ctx.clearRect(0, 0, W, H); } }
            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
    })();

    /* ------------------------------------------------------------------ */
    /* Loading screen                                                      */
    /* ------------------------------------------------------------------ */
    /*
     * Shown once per visit. A tiny script in <head> (written by src/build.js)
     * adds html.px-preload before the page paints, which hides the page so it
     * never flashes; this builds the screen and removes the class at the end.
     *
     * "Assemble Albus": a few hundred loose pixels drift around the screen and
     * snap into place, legs first, as the page loads, until Albus is built and
     * his antenna lights up. The pointer pushes the pixels away (built ones
     * spring back) and a click or tap scatters them. When he is complete he
     * grins, leaps out of frame, and drops onto the page as the walking Albus.
     * Progress follows a minimum time but holds at 90% until the page has
     * really loaded (capped, so a slow image never traps anyone).
     */
    var loaderQueue = [], loading = root.classList.contains('px-preload'), hadLoader = loading;
    function whenLoaded(fn) { if (loading) loaderQueue.push(fn); else fn(); }
    if (loading) runLoader();

    function runLoader() {
        var BLOCKS = 20, MIN = 3000, MAX = 6000, N = 24;    // N: particle grid across the figure
        var STAGES = [[0, 'Gathering particles'], [0.3, 'Building Albus'], [0.7, 'Reading the page'], [1, 'Ready!']];
        var box = el('div', 'px-loader');
        box.setAttribute('role', 'status');
        box.setAttribute('aria-label', 'Loading the page');
        var bars = '';
        for (var i = 0; i < BLOCKS; i++) bars += '<i style="--d:' + (i * 0.025).toFixed(3) + 's"></i>';
        box.innerHTML = '<canvas class="px-loader__cv" aria-hidden="true"></canvas>' +
            '<div class="px-loader__in">' +
            '<div class="px-loader__fig"><div class="px-loader__bot">' + botSVG() + '</div></div>' +
            '<div class="px-loader__bar" aria-hidden="true">' + bars + '</div>' +
            '<p class="px-loader__txt"><span class="px-loader__stage">' + STAGES[0][1] + '</span><b class="px-loader__pct">0%</b></p>' +
            '<p class="px-loader__hint">' + (finePointer ? 'move to stir the particles · click to scatter them' : 'tap to scatter the particles') + '</p>' +
            '<button type="button" class="px-loader__skip">Skip <kbd>Esc</kbd></button></div>';
        doc.body.appendChild(box);
        void box.offsetWidth;
        box.classList.add('is-in');                     // staggered entrance (CSS)

        var cv = $('.px-loader__cv', box), ctx = cv.getContext('2d'), fig = $('.px-loader__fig', box);
        var bot = $('.px-bot', box), botBox = $('.px-loader__bot', box), skipBtn = $('.px-loader__skip', box);
        var blocks = $$('.px-loader__bar i', box), stageEl = $('.px-loader__stage', box), pctEl = $('.px-loader__pct', box);
        bots.push(bot);                                 // his eyes follow the pointer too

        var W = 0, H = 0, unit = 6, fx = 0, fy = 0, ps = [], total = 1e9;
        function layout() {
            var dpr = Math.min(2, window.devicePixelRatio || 1);
            W = innerWidth; H = innerHeight;
            cv.width = W * dpr; cv.height = H * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            unit = W < 576 ? 6 : 8;                     // whole pixels, so the built figure has no seams
            fig.style.width = fig.style.height = (unit * N) + 'px';
            var r = fig.getBoundingClientRect();
            fx = Math.round(r.left); fy = Math.round(r.top);
        }
        layout();

        // Particle colours come from Albus himself: the still pose is drawn
        // into an N×N canvas and every opaque cell becomes one particle.
        (function () {
            var img = new Image();
            img.onload = function () {
                var c2 = doc.createElement('canvas'); c2.width = c2.height = N;
                var x2 = c2.getContext('2d');
                x2.drawImage(img, 0, 0, N, N);
                var data = x2.getImageData(0, 0, N, N).data;
                for (var py = 0; py < N; py++) for (var px = 0; px < N; px++) {
                    var o = (py * N + px) * 4, a = data[o + 3];
                    if (a < 110) continue;
                    var rr = data[o], gg = data[o + 1], bb = data[o + 2];
                    var c = 'rgb(' + rr + ',' + gg + ',' + bb + ')';
                    var dark = rr + gg + bb < 160;
                    ps.push({
                        gx: px, gy: py, c: c,
                        // loose, the dark visor particles would vanish on the dark screen
                        lc: dark ? '#4a4e66' : c,
                        x: Math.random() * W, y: Math.random() * H,
                        vx: (Math.random() - 0.5) * 60, vy: (Math.random() - 0.5) * 60,
                        // built from the floor up; gold tones (the tag) arrive last
                        th: (rr > 220 && gg > 170 && bb < 110) ? 0.94 + Math.random() * 0.045 : Math.min(0.93, (1 - py / N) * 0.82 + Math.random() * 0.12),
                        ph: Math.random() * 6.283, home: false
                    });
                }
                total = ps.length;
            };
            img.onerror = function () { total = 0; };
            img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(botSVG({ still: true }));
        })();

        var t0 = performance.now(), last = t0, loaded = doc.readyState === 'complete';
        var shown = 0, lit = 0, stage = 0, built = 0, finished = false, alive = true, drawFig = true, pokes = 0, quipT;
        var mx = -1e4, my = -1e4, pointerOn = false;
        addEventListener('load', function () { loaded = true; });
        addEventListener('resize', layout);

        function setStage(s) {
            stageEl.classList.remove('is-swap'); void stageEl.offsetWidth;
            stageEl.textContent = STAGES[s][1]; stageEl.classList.add('is-swap');
        }
        function quip(text) {
            clearTimeout(quipT);
            stageEl.classList.remove('is-swap'); void stageEl.offsetWidth;
            stageEl.textContent = text; stageEl.classList.add('is-swap');
            quipT = setTimeout(function () { if (!finished) setStage(stage); }, 1300);
        }
        function scatter(cx, cy) {
            var R = W < 576 ? 200 : 280;
            ps.forEach(function (p) {
                var dx = p.x - cx, dy = p.y - cy, d = Math.sqrt(dx * dx + dy * dy) || 1;
                if (d > R) return;
                var f = (1 - d / R) * 1400 + 200;
                p.vx += dx / d * f + (Math.random() - 0.5) * 240;
                p.vy += dy / d * f + (Math.random() - 0.5) * 240;
            });
            pokes++;
            blip(300 + Math.random() * 200, 0.08);
            var lines = [null, null, 'Hey, I was nearly done!', null, 'That tickles!', null, 'OK, OK — rebuilding…'];
            if (lines[pokes]) quip(lines[pokes]);
        }

        // One loop drives progress, physics and drawing. It runs on timers (not
        // animation frames), so the loader also finishes in a background tab.
        function step() {
            if (!alive) return;
            // Real elapsed time (capped), so a throttled background tab keeps pace.
            var now = performance.now(), dt = Math.min(0.25, (now - last) / 1000); last = now;
            var t = now - t0;
            if (!finished) {
                var target = Math.min(1, t / MIN);
                if (!loaded && t < MAX) target = Math.min(target, 0.9);
                shown += (target - shown) * Math.min(1, dt * 6);
                if (target >= 1 && shown > 0.995) shown = 1;
                var n = Math.floor(shown * BLOCKS + 0.0001);
                while (lit < n) { blocks[lit].classList.add('on'); lit++; }
                if (lit < BLOCKS) blocks.forEach(function (b, k) { b.classList.toggle('head', k === lit); });
                pctEl.textContent = Math.round(shown * 100) + '%';
                while (stage < STAGES.length - 1 && shown >= STAGES[stage + 1][0] - 0.0001) { stage++; setStage(stage); }
            }

            // Physics: built pixels are springs to their spot in the figure;
            // loose ones wander on a slow current and wrap at the edges.
            // Long frames are split into small substeps so the springs stay stable.
            var R = W < 576 ? 90 : 120, R2 = R * R, settled = 0, ts = t / 1000;
            for (var k = 0; k < ps.length; k++) {
                var p = ps[k];
                if (!p.home && shown >= p.th) { p.home = true; built++; if (built % 24 === 0) blip(500 + built, 0.04); }
            }
            var subs = Math.max(1, Math.ceil(dt / 0.016)); dt = dt / subs;
            for (var sub = 0; sub < subs; sub++) for (k = 0; k < ps.length; k++) {
                p = ps[k];
                if (p.home) {
                    var hx = fx + p.gx * unit, hy = fy + p.gy * unit;
                    p.vx += ((hx - p.x) * 70 - p.vx * 11) * dt;
                    p.vy += ((hy - p.y) * 70 - p.vy * 11) * dt;
                    if (sub === subs - 1 && Math.abs(hx - p.x) < 0.6 && Math.abs(hy - p.y) < 0.6) settled++;
                } else {
                    p.vx += Math.cos(ts * 0.6 + p.ph) * 30 * dt;
                    p.vy += Math.sin(ts * 0.8 + p.ph * 1.3) * 30 * dt;
                    p.vx *= 1 - 0.9 * dt; p.vy *= 1 - 0.9 * dt;
                }
                if (pointerOn && !finished) {
                    var dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
                    if (d2 < R2 && d2 > 0.01) {
                        var d = Math.sqrt(d2), f = (1 - d / R) * 2600 * dt;
                        p.vx += dx / d * f; p.vy += dy / d * f;
                    }
                }
                p.x += p.vx * dt; p.y += p.vy * dt;
                if (!p.home) {
                    if (p.x < -10) p.x = W + 10; else if (p.x > W + 10) p.x = -10;
                    if (p.y < -10) p.y = H + 10; else if (p.y > H + 10) p.y = -10;
                }
            }

            ctx.clearRect(0, 0, W, H);
            if (pointerOn && !finished) {
                var g = ctx.createRadialGradient(mx, my, 0, mx, my, R);
                g.addColorStop(0, 'rgba(195,50,58,.16)'); g.addColorStop(1, 'rgba(195,50,58,0)');
                ctx.fillStyle = g; ctx.fillRect(mx - R, my - R, R * 2, R * 2);
            }
            if (drawFig) {
                for (var j = 0; j < ps.length; j++) {
                    var q = ps[j], s = q.home ? unit : Math.max(2, unit * 0.6);
                    ctx.globalAlpha = q.home ? 1 : 0.55;
                    ctx.fillStyle = q.home ? q.c : q.lc;
                    ctx.fillRect(Math.round(q.x), Math.round(q.y), s, s);
                }
                ctx.globalAlpha = 1;
            }

            if (!finished && shown >= 1 && settled === total) finish(false);
            setTimeout(step, 16);
        }

        function finish(skipped) {
            if (finished) return;
            finished = true;
            clearTimeout(quipT);
            removeEventListener('keydown', onKey);
            pctEl.textContent = '100%';
            stageEl.textContent = STAGES[STAGES.length - 1][1];
            blocks.forEach(function (b) { b.classList.add('on'); b.classList.remove('head'); });
            ps.forEach(function (p) { if (!p.home) { p.home = true; built++; } });   // everyone home
            // Give the stragglers a moment to fly in, then swap the particles for
            // the real (animatable) Albus drawn in exactly the same spot.
            setTimeout(function () {
                drawFig = false;
                botBox.classList.add('is-on');
                bot.classList.add('is-happy');
                box.classList.add('is-done');           // bar flashes
                blip(880);
                setTimeout(function () {
                    botBox.classList.add('is-leap');    // he jumps up and out of frame
                    blip(660, 0.15);
                    setTimeout(function () {
                        box.classList.add('is-out');    // loader fades away…
                        root.classList.add('px-reveal');// …while the page fades in
                        root.classList.remove('px-preload');
                        session('px-loaded', '1');
                        // …and the walking Albus drops in from the top and lands.
                        var now = performance.now();
                        walk.plat = null; walk.dir = 1; walk.x = innerWidth / 2; walk.y = -SIZE;
                        // h = distance/4 turns the jump arc into y = start + distance·k², a fall that speeds up.
                        walk.jump = { sx: innerWidth / 2, sy: -SIZE, ex: innerWidth / 2, to: null, t0: now + 200, dur: 650, h: (innerHeight + SIZE) / 4 };
                        walk.mode = 'air';
                        setTimeout(function () {
                            alive = false;
                            removeEventListener('resize', layout);
                            if (box.parentNode) box.parentNode.removeChild(box);
                            bots.splice(bots.indexOf(bot), 1);
                            root.classList.remove('px-reveal');
                            loading = false;
                            loaderQueue.forEach(function (fn) { fn(); });
                            loaderQueue = [];
                        }, 800);
                    }, 280);
                }, skipped ? 260 : 520);
            }, skipped ? 380 : 120);
        }

        box.addEventListener('pointermove', function (e) { mx = e.clientX; my = e.clientY; pointerOn = e.pointerType === 'mouse' || e.buttons > 0; });
        box.addEventListener('pointerleave', function () { pointerOn = false; });
        box.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') pointerOn = false; });
        box.addEventListener('pointerdown', function (e) {
            if (finished || skipBtn.contains(e.target)) return;
            mx = e.clientX; my = e.clientY;
            scatter(e.clientX, e.clientY);
        });
        skipBtn.addEventListener('click', function () { finish(true); });
        function onKey(e) {
            if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); finish(true); }
            else if (e.key === ' ') { e.preventDefault(); scatter(fx + unit * 12, fy + unit * 12); }
        }
        addEventListener('keydown', onKey);
        step();
    }
    /* ---------- Hello ---------------------------------------------------- */
    whenLoaded(function () { setTimeout(hello, hadLoader ? 600 : 1800); });
    function hello() {
        current = activeAnchor() || (PAGE === 'home' ? 'Home' : null);
        wave();
    }
}
