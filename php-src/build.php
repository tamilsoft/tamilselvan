<?php
/**
 * build.php — data, page templates and the static-site generator in one file.
 *
 * Replaces data/projects.php, data/testimonials.php and the three page
 * templates. There is no contact form: the Contact slide links to email and
 * Albus's chat (assets/scripts/pixel.js), so no server endpoint is needed.
 *
 * Regenerate the whole site:
 *     php php-src/build.php
 *
 * It writes index.html, projects.html and one work-<slug>.html per project
 * into the site root, applying the same link rewrites the pages need to work
 * as static files. No web server involved.
 *
 * ---------------------------------------------------------------------------
 * REAL vs PLACEHOLDER
 * ---------------------------------------------------------------------------
 * 'karnataka-eprocurement' is the only entry built from your actual resume.
 * The others are DUMMY CONTENT carrying 'is_placeholder' => true, which renders
 * a visible "Sample case study" notice. Delete that one line per project once
 * the real content is written — the notice disappears with it.
 *
 * Images: set 'src' to a file under images/. An entry with an empty 'src'
 * renders nothing at all. Options: 'zoom' => true opens the full file;
 * 'flat' => true drops the shadow.
 */

declare(strict_types=1);

/* ==========================================================================
   Content
   ========================================================================== */

function projects_data(): array
{
    static $data = null;
    return $data ??= [

        /* ====================================================================
           REAL — from your 2026 resume. Verify the prose before publishing.
           ==================================================================== */
        'karnataka-eprocurement' => [

            'title'    => 'Karnataka eProcurement System',
            // Outcome-led headline for the Selected Works card — states the result,
            // not the product name. This is what a hiring panel scans first.
            'headline' => 'Public tendering, rebuilt across 2,000+ screens',
            'subtitle' => 'Rebuilding how a state government buys — 2,000+ screens and 9 modules on one accessible design system.',
            'category' => 'Government · B2G',
            'year'     => '2021 — 2023',
            'featured' => true,
            'tags'     => ['Government', 'Design System', 'WCAG', 'Web & Mobile'],
            'cta'      => 'View Case Study',

            'card_summary' => 'An end-to-end UX redesign of the platform the Government of Karnataka runs its public tendering on, delivered with a team of 8+ designers.',
            'card_image'   => 'images/portfolio/karnataka-eprocurement.jpg',
            'headline_stat' => '2,000+ screens',

            // Shown beside the title on the case-study page: the product itself.
            'hero_shot'     => 'images/portfolio/e-proc/web-portal.jpg',
            'hero_shot_alt' => 'The Karnataka eProcurement portal open on a laptop',

            // The programme cover. Only shown when there is no hero_shot.
            'hero_image'   => 'images/portfolio/e-proc/banner.jpg',
            'hero_ratio'   => '3x2',
            'hero_caption' => 'e-Procurement 2.0 — the design system programme for the Government of Karnataka',

            'meta' => [
                'Role'     => 'Lead Application Designer',
                'Client'   => 'Government of Karnataka',
                'Employer' => 'DXC Technology',
                'Team'     => '8+ designers',
                'Duration' => 'Sep 2021 — Jul 2023',
                'Platform' => 'Web & mobile',
                'Tools'    => 'Figma, Adobe XD, Zeplin',
            ],

            /* ----------------------------------------------------------------
               Overview grid — the four-quadrant brief that opens a case study.
               Each answers one question a reader has in the first 30 seconds.
               ---------------------------------------------------------------- */
            'brief' => [
                ['label' => 'Business goal',    'text' => 'Move state procurement onto a platform that is transparent and auditable by design, and that meets the government’s statutory accessibility obligation as a property of the build rather than a remediation pass.'],
                ['label' => 'User goal',        'text' => 'Let an officer publish a compliant tender without rework, and let a supplier — often bidding a handful of times a year — submit a complete bid before the deadline without guessing at what is required.'],
                ['label' => 'My responsibility','text' => 'Led the end-to-end UX for the redesign as Lead Application Designer: research and audit, information architecture, flows, the design system, and design QA through delivery, directing a team of 8+ designers.'],
                ['label' => 'Deliverables',     'text' => 'A WCAG-compliant component library, 2,000+ redesigned screens across 9+ modules, restructured IA and navigation, responsive web and mobile patterns, and handoff documentation the engineering team built against.'],
            ],

            'stats' => [
                ['value' => '2,000+', 'label' => 'Screens redesigned'],
                ['value' => '9+',     'label' => 'Modules delivered'],
                ['value' => '50%',    'label' => 'Faster page loads'],
                ['value' => '30%',    'label' => 'Design productivity'],
            ],

            /* ----------------------------------------------------------------
               The case file: the whole project in three beats, shown straight
               after the hero for readers who will not scroll further.
               ---------------------------------------------------------------- */
            'casefile' => [
                'asked'   => 'Redesign the state’s tender portal.',
                'meant'   => 'Nine separately-built modules spoke nine dialects of the same procurement law — on a platform every supplier in the state has to use, often from an old phone on a slow connection.',
                'changed' => [
                    '2,000+ screens on one WCAG-compliant design system',
                    'Pages loading 50% faster on real-world connections',
                    'A team of 8+ designers, about 30% more productive',
                ],
            ],

            /* ----------------------------------------------------------------
               Albus, on this page. Each section below can also carry:
                 'say'  — what Albus says when the section scrolls into view
                 'tour' — true to make it a stop on Albus's guided tour
                 'ask'  — ['chip' => button label (optional), 'keys' => [...],
                           'answer' => reply]; asking scrolls to the section
                 'part' — on the first chapter of a part, the part's name. Parts
                          group the chapter menu and head their first chapter
                 'fold' — ['<block>' => 'Summary label'] folds that block
                          (brief_table, process, empathy, ia, userflows …)
                          behind a "See the …" toggle to keep the page short
               ---------------------------------------------------------------- */
            'pixel' => [
                'greet'     => 'Hi! I’m Albus 👋 This case study takes about {{READ_MIN}} minutes to read — or one minute with my tour. Want it?',
                'chatHello' => 'Hi! I’m Albus 👋 Ask me anything about this project — the brief, the personas, the design system, the impact — and I’ll take you to that part.',
                'hero_word' => 'Karnataka',
            ],

            'overview' => 'The Karnataka eProcurement System is the single channel through which state departments publish tenders and suppliers bid for public contracts. It carries real public money, and its users are not enthusiasts — they are procurement officers working to statutory deadlines and suppliers who may log in only a handful of times a year, often from older devices and unreliable connections.

    Between September 2021 and July 2023 at DXC Technology, I led the end-to-end UX redesign and delivery of the platform: more than 2,000 screens across 9+ modules, rebuilt on a scalable, WCAG-compliant design system, with a team of 8+ designers.',

            'sections' => [
                [
                    'number' => '01',
                    'part'   => 'The problem',
                    'title'  => 'Project brief',
                    'lead'   => 'The rules were set before the first screen was drawn.',
                    'say'    => 'The brief. Notice how much of it is fixed by law, not by taste.',
                    'tour'   => true,
                    'fold'   => ['brief_table' => 'See the full brief — requirements, goals, users, constraints'],
                    'ask'    => ['chip' => 'The brief', 'keys' => ['brief', 'requirement', 'goal', 'scope', 'constraint', 'asked'], 'answer' => 'Modernise the platform the state publishes every tender through: meet WCAG as a delivery requirement, unify 9+ separately-built modules, and keep every step procurement law mandates.'],
                    'body'   => 'A public procurement platform is not a product with a roadmap its designers control. The requirements arrive from statute and from the departments that operate it, and the measures of success are set before the first screen is drawn. Stating those up front is what makes the rest of the decisions in this case study legible.',
                    'brief_table' => [
                        [
                            'label' => 'Client requirements',
                            'items' => [
                                'Modernise the platform the state publishes all public tenders through.',
                                'Meet WCAG accessibility as a delivery requirement, not a later remediation.',
                                'Unify 9+ modules that had each been commissioned and built separately.',
                                'Hold every step mandated by procurement regulation intact.',
                            ],
                        ],
                        [
                            'label' => 'Business goals',
                            'items' => [
                                'Procurement that is transparent and auditable by construction.',
                                'A platform maintainable as one product rather than nine.',
                                'Design throughput that could sustain 2,000+ screens.',
                            ],
                        ],
                        [
                            'label' => 'Primary users',
                            'items' => [
                                'Procurement officers publishing and evaluating tenders daily, to statutory deadlines.',
                                'Suppliers bidding occasionally, often on older devices and slow connections.',
                            ],
                        ],
                        [
                            'label' => 'Success criteria',
                            'items' => [
                                'WCAG compliance built into components rather than retrofitted.',
                                'One consistent behaviour for the same action across every module.',
                                'Measurably faster page loads on real-world connections.',
                                'Higher design throughput across a team of 8+.',
                            ],
                        ],
                        [
                            'label' => 'Constraints',
                            'items' => [
                                'The statutory sequence was fixed — no step could be removed or reordered.',
                                'Terminology was set by regulation, not chosen for clarity.',
                                'Legacy patterns across nine modules had to be reconciled, not discarded.',
                                'Older hardware and low bandwidth across the state set the performance floor.',
                            ],
                        ],
                    ],
                ],
                [
                    'number' => '02',
                    'title'  => 'Problem statement',
                    'lead'   => 'You can’t simplify a law. You can simplify everything around it.',
                    'say'    => 'Every step exists for a legal reason. Skip one and the tender can be challenged.',
                    'tour'   => true,
                    'ask'    => ['chip' => 'What made it hard?', 'keys' => ['problem', 'hard', 'difficult', 'why', 'challenge'], 'answer' => 'Legal exactness, statutory accessibility, suppliers who bid rarely and under deadline, 2,000+ screens that had to feel like one product — and older phones on slow connections.'],
                    'body'   => 'The flow could not be shortened for its own sake: a step skipped is a tender that can be legally challenged. Accessibility was not a quality bar to aspire to but a statutory obligation. And the system had grown module by module over years, each addition carrying its own patterns, until the same action looked and behaved differently depending on where in the platform you met it.',
                    'list_title' => 'What made it hard',
                    'list' => [
                        'Legal exactness — every flow had to hold up to procurement regulation and audit.',
                        'Statutory accessibility — WCAG compliance was a delivery requirement, not a stretch goal.',
                        'Infrequent, high-stakes use — suppliers bid rarely, under deadline, with money at stake.',
                        'Scale — 9+ modules and 2,000+ screens had to feel like one product.',
                        'Real-world conditions — older hardware and low bandwidth across the state.',
                    ],
                ],
                [
                    'number' => '03',
                    'title'  => 'The design challenge',
                    'lead'   => 'One question ran the whole project.',
                    'say'    => 'This is the question everything else on the page answers.',
                    'challenge' => [
                        'question' => 'How do you make a legally rigid, 2,000-screen government platform feel navigable to someone who uses it twice a year — without removing a single step the law requires?',
                        'text'     => 'Every simplification a designer would normally reach for was unavailable. The steps could not be reduced, the sequence could not be reordered, and the terminology was fixed by regulation. What remained was everything around the process: how clearly each stage announced itself, how consistently the same action behaved across 9+ modules, how well the system held up on an old device over a slow connection, and whether accessibility was built in or bolted on.',
                        'questions' => [
                            'How does a platform explain its own stage to someone with no chance to learn it?',
                            'How does one action behave identically across nine separately-built modules?',
                            'How does a mandatory step read as purposeful rather than as an obstacle?',
                            'How does accessibility become a property of the system rather than a checklist?',
                        ],
                        'metrics'  => [
                            ['value' => 'WCAG', 'label' => 'Compliance built into components by default, not retrofitted'],
                            ['value' => '50%',  'label' => 'Reduction in page load time on the connections the state actually uses'],
                            ['value' => '30%',  'label' => 'Gain in design throughput across a team of 8+'],
                            ['value' => '1',    'label' => 'Consistent behaviour for the same action across every module'],
                        ],
                    ],
                ],
                [
                    'number' => '04',
                    'title'  => 'How I work — end to end',
                    'lead'   => 'The method behind every decision on this page.',
                    'say'    => 'The process is folded away. Open it if you like methods; skip it if you like outcomes.',
                    'fold'   => ['process' => 'See the six-phase process'],
                    'ask'    => ['chip' => 'His process', 'keys' => ['process', 'method', 'approach', 'how do you work', 'how does he work', 'phases'], 'answer' => 'Six phases — Discover, Research, Define, Structure, Design & validate, Deliver & measure — with feedback loops from usability testing, analytics and design QA back into the work.'],
                    'body'   => 'UX is not "research, then UI". It is a loop that holds four things in tension at once — the business problem, real user evidence, design thinking and technical feasibility — and keeps learning after launch. The six phases below are how I move a product from a business problem to measurable user value; the sections that follow walk the Karnataka platform through exactly these steps.',
                    'process' => [
                        'statement' => 'I solve product problems by balancing user needs, business objectives and technical feasibility.',
                        'phases' => [
                            [
                                'num'          => '01',
                                'name'         => 'Discover',
                                'objective'    => 'Understand the business problem, the users, the goals and the constraints before a single screen is drawn.',
                                'activities'   => ['Business requirements', 'Stakeholder discussions', 'Project goals', 'User & stakeholder definition', 'Timeline & constraints', 'Problem discovery', 'Research planning'],
                                'deliverables' => 'Project brief, goals, constraints and an initial problem statement.',
                                'decision'     => 'What problem are we actually trying to solve?',
                            ],
                            [
                                'num'          => '02',
                                'name'         => 'Research',
                                'objective'    => 'Understand real behaviour, needs and pain points from evidence rather than assumption.',
                                'activities'   => ['User interviews', 'Surveys', 'Observation', 'Qualitative research', 'Quantitative research', 'Analytics', 'Competitor benchmarking', 'Heuristic evaluation'],
                                'deliverables' => 'Research findings, behavioural patterns and the competitive landscape.',
                                'decision'     => 'What evidence do we actually have?',
                            ],
                            [
                                'num'          => '03',
                                'name'         => 'Define & synthesise',
                                'objective'    => 'Turn research into insight — who we are solving for, and which problem is worth solving.',
                                'activities'   => ['Research analysis', 'Affinity mapping', 'Personas', 'Empathy mapping', 'Motivation mapping', 'Pain points', 'Problem statement', 'Opportunities', 'User stories'],
                                'deliverables' => 'Personas, insights, pain points, a sharpened problem statement and opportunities.',
                                'decision'     => 'Which problem is worth solving?',
                            ],
                            [
                                'num'          => '04',
                                'name'         => 'Structure & ideate',
                                'objective'    => 'Define how the product and its information should work before deciding how it should look.',
                                'activities'   => ['Ideation', 'Whiteboarding', 'Mind mapping', 'Card sorting', 'Information architecture', 'Sitemap', 'Navigation', 'User flow', 'Task flow', 'Journey mapping'],
                                'deliverables' => 'Information architecture, sitemap, navigation, user and task flows, journey maps.',
                                'decision'     => 'How should the experience work?',
                            ],
                            [
                                'num'          => '05',
                                'name'         => 'Design & validate',
                                'objective'    => 'Turn the structure into an intuitive interface — and prove it works before it ships.',
                                'activities'   => ['Wireframing', 'Interaction design', 'Visual design', 'Design system', 'Responsive design', 'Prototyping', 'Usability testing', 'Accessibility / WCAG', 'UX laws', 'Iteration', 'Hi-fi prototype'],
                                'deliverables' => 'Wireframes, UI, components, a working prototype and usability findings.',
                                'decision'     => 'Does this work for users, the business and engineering?',
                            ],
                            [
                                'num'          => '06',
                                'name'         => 'Deliver & measure',
                                'objective'    => 'Ship the validated design faithfully, then understand its real-world impact.',
                                'activities'   => ['Developer handoff', 'Design documentation', 'Engineering collaboration', 'Design QA', 'Cross-platform validation', 'A/B testing', 'Product analytics', 'Success metrics', 'User feedback', 'Continuous improvement'],
                                'deliverables' => 'Production-ready design, QA sign-off, performance insights and product metrics.',
                                'decision'     => 'Was it built right — and did it create measurable value?',
                            ],
                        ],
                        'loops' => [
                            ['from' => 'Usability testing',    'to' => 'Research / Define'],
                            ['from' => 'Product analytics',    'to' => 'Define'],
                            ['from' => 'Design QA',            'to' => 'Design'],
                            ['from' => 'Post-launch feedback', 'to' => 'Research'],
                            ['from' => 'A/B testing',          'to' => 'Design / Validate'],
                        ],
                        'cycle' => 'Learn  →  Measure  →  Iterate  →  Improve',
                        'tools' => ['Figma', 'FigJam / Miro', 'Storybook', 'Design systems', 'WCAG', 'HTML / CSS', 'Agile / Scrum'],
                    ],
                ],
                [
                    'number' => '05',
                    'part'   => 'The people',
                    'title'  => 'Research & discovery',
                    'lead'   => 'Two sides of one marketplace, wanting opposite things.',
                    'say'    => 'Departments want control. Bidders want clarity. Same system.',
                    'tour'   => true,
                    'fold'   => ['brief_table' => 'See what is procured, the two sides, and the departments served'],
                    'ask'    => ['chip' => 'Research', 'keys' => ['research', 'discovery', 'department', 'marketplace', 'interview'], 'answer' => 'Research covered both sides — the departments that run procurement and the bidders who supply them. The big shift: treat it as a two-sided marketplace, with each side designed against the other.'],
                    'body'   => 'A department publishes a requirement as a quotation or a tender. Bidders respond against it, the department evaluates, and a contract is awarded. Both sides use the same system, but they want opposite things from it: the department wants control, comparability and a defensible audit trail, while the bidder wants to understand what is being asked and prove they can supply it.

    Research covered both sides — the departments that run procurement across the state, and the bidders who supply them — and produced the three personas that follow. What it changed was the framing: this was not one product with two user types bolted on, but a marketplace whose two halves had to be designed against each other.',
                    'brief_table' => [
                        [
                            'label' => 'What is procured',
                            'items' => [
                                'Goods — equipment such as furniture, fittings and hardware.',
                                'Works — construction, and the materials that go into it.',
                                'Services — manpower supplied against a defined requirement.',
                            ],
                        ],
                        [
                            'label' => 'The two sides',
                            'items' => [
                                'Department — raises the requirement, publishes it, evaluates the responses and awards.',
                                'Bidder — finds relevant tenders, proves eligibility, submits, and waits on the outcome.',
                            ],
                        ],
                        [
                            'label' => 'Departments served',
                            'items' => [
                                'Krishna Bhagya Jala Nigam Limited',
                                'Karnataka Residential Educational Institutions Society',
                                'Karnataka Road Development Corporation Limited',
                                'Bangalore Electricity Supply Company Limited',
                                'Centre for e-Governance',
                                'Sarva Shiksha Abhiyan',
                                'and other state departments and agencies across Karnataka.',
                            ],
                        ],
                    ],
                    // flat: no shadow. No zoom either — the board is legible at the
                    // width it renders, so a "view full size" affordance would be
                    // offering something the reader does not need.
                    'images' => [
                        ['src' => 'images/portfolio/e-proc/research-critique.jpg', 'caption' => 'Design critique board — component consistency, accessibility, forms, tables, error prevention and feedback', 'ratio' => '3x2', 'flat' => true],
                    ],
                ],
                [
                    'number' => '06',
                    'title'  => 'Who we designed for',
                    'lead'   => 'A bidder who logs in a few times a year. An officer who works in it every day.',
                    'say'    => 'Three personas, nine fixes. Every “what was wrong” has a “what we shipped”.',
                    'tour'   => true,
                    'fold'   => ['personas' => 'Meet the three personas — goals and frustrations'],
                    'ask'    => ['chip' => 'The personas', 'keys' => ['persona', 'user', 'who', 'bidder', 'supplier', 'officer'], 'answer' => 'Three: a Goods Supplier and a Service Contractor on the bidder side, and a Department Officer. Each frustration maps to a shipped fix — bid-status notifications, a task dashboard, bidder profiles inside evaluation.'],
                    'body'   => 'Three personas came out of the research: two on the bidder side, where the needs differ sharply between a proprietor supplying goods and a consultant supplying manpower, and one on the department side. The bidder personas pull toward clarity and assistance; the department persona pulls toward control, evaluation and risk. Every goal and frustration below is taken from the research deliverable rather than written for this page.',
                    'personas' => [
                        [
                            'name'       => 'Goods Supplier',
                            'role'       => 'Bidder',
                            'context'    => 'Supplies goods in bulk and wants a bigger share of government work.',
                            'age'        => '34',
                            'occupation' => 'Sole proprietor',
                            'location'   => 'Bengaluru',
                            'goals' => [
                                'A platform where she can supply bulk items such as furniture.',
                                'To expand her presence on government projects.',
                                'To be able to demonstrate the quality of her materials.',
                            ],
                            'frustrations' => [
                                'No notification on the status of a bid she has submitted.',
                                'Needs speech assistance to work through the platform.',
                                'Icons that do not communicate what they do.',
                            ],
                        ],
                        [
                            'name'       => 'Service Contractor',
                            'role'       => 'Bidder',
                            'context'    => 'Supplies manpower against service tenders and manages the people behind them.',
                            'age'        => '28',
                            'occupation' => 'Consultant',
                            'location'   => 'Bengaluru',
                            'goals' => [
                                'To supply labour matched to what a given tender requires.',
                                'To keep track of the employees and labourers assigned to a job.',
                                'To manage the finances tied to each bid.',
                            ],
                            'frustrations' => [
                                'No dashboard giving a view of individual tasks.',
                                'The submission and signing step is not clearly labelled.',
                                'The landing page does not offer obvious sign-up and sign-in routes.',
                            ],
                        ],
                        [
                            'name'       => 'Department Officer',
                            'role'       => 'Department',
                            'context'    => 'Publishes tenders and evaluates the bids that come back against them.',
                            'age'        => '32',
                            'occupation' => 'Engineer',
                            'location'   => 'Bengaluru',
                            'goals' => [
                                'To reduce cost and waste across procurement.',
                                'To understand and reduce, eliminate or avoid risk carried by bidders.',
                                'To build a better working relationship with bidders.',
                            ],
                            'frustrations' => [
                                'No way to view a bidder profile during the evaluation stage.',
                                'No route to negotiate with a bidder against the prevailing market rate.',
                                'Deposits are not returned automatically when a bidder withdraws.',
                            ],
                        ],
                    ],
                    /* ------------------------------------------------------------
                       Problem → solution, paired per user. Every problem below is
                       one of that persona's stated frustrations; every solution is
                       something the redesign actually shipped (see sections 08-10).
                       Keeping the pairing explicit is what shows the research was
                       used rather than merely conducted.
                       ------------------------------------------------------------ */
                    'needs' => [
                        [
                            'user' => 'Goods Supplier — Bidder',
                            'pairs' => [
                                [
                                    'problem'  => 'No notification on the status of a bid already submitted.',
                                    'solution' => 'Status notifications against each submitted bid, so progress arrives rather than having to be chased.',
                                ],
                                [
                                    'problem'  => 'Needs speech assistance to work through the platform.',
                                    'solution' => 'A WCAG-compliant component library — semantic markup, labelled controls and keyboard paths — so assistive technology can read the interface.',
                                ],
                                [
                                    'problem'  => 'Icons that do not communicate what they do.',
                                    'solution' => 'A documented icon set, paired with text labels rather than standing alone.',
                                ],
                            ],
                        ],
                        [
                            'user' => 'Service Contractor — Bidder',
                            'pairs' => [
                                [
                                    'problem'  => 'No dashboard giving a view of individual tasks.',
                                    'solution' => 'A dashboard bringing bids, assigned work and their current state into one view.',
                                ],
                                [
                                    'problem'  => 'The submission and signing step is not clearly labelled.',
                                    'solution' => 'An explicit submission flow with unambiguous labelling and a confirmation that the bid is in.',
                                ],
                                [
                                    'problem'  => 'The landing page offers no obvious sign-up or sign-in route.',
                                    'solution' => 'Sign-up and sign-in presented as distinct primary actions on entry.',
                                ],
                            ],
                        ],
                        [
                            'user' => 'Department Officer — Department',
                            'pairs' => [
                                [
                                    'problem'  => 'No way to view a bidder profile during the evaluation stage.',
                                    'solution' => 'Bidder profiles reachable from inside evaluation, so a bid can be judged against who submitted it.',
                                ],
                                [
                                    'problem'  => 'No route to negotiate against the prevailing market rate.',
                                    'solution' => 'A negotiation step within the awarding flow, recorded so it stays auditable.',
                                ],
                                [
                                    'problem'  => 'Deposits are not returned automatically when a bidder withdraws.',
                                    'solution' => 'Deposit return tied to the tender state rather than to someone remembering to action it.',
                                ],
                            ],
                        ],
                    ],
                ],
                [
                    'number' => '07',
                    'title'  => 'Empathy map',
                    'lead'   => 'One bid, from the supplier’s side of the screen.',
                    'say'    => 'What a supplier says, thinks, does and feels — while real money is on the line.',
                    'fold'   => ['empathy' => 'See the full empathy map'],
                    'ask'    => ['keys' => ['empathy', 'feel', 'think', 'pain', 'gain'], 'answer' => 'The supplier’s biggest pains: requirements written for the department, uploads failing silently on slow connections, and no view of what is done versus outstanding.'],
                    'body'   => 'The officer adapts to whatever the platform does — they are in it daily. The supplier does not get that chance, so the empathy work concentrated on them. Everything below is drawn from the legacy audit and the stakeholder sessions; the wording is a synthesis of what came out of those, not verbatim transcript quotes.',
                    'empathy' => [
                        'subject' => 'Supplier / Bidder — preparing and submitting a single tender bid',
                        'says' => [
                            '“I only do this a few times a year.”',
                            '“Tell me plainly what documents qualify.”',
                            '“Did my submission actually go through?”',
                        ],
                        'thinks' => [
                            'This is worth real money — I cannot afford a mistake.',
                            'I am not sure I have understood the eligibility rules.',
                            'There must be a step I am forgetting.',
                        ],
                        'does' => [
                            'Re-reads the tender document repeatedly to confirm requirements.',
                            'Assembles certificates and financials outside the system, then uploads.',
                            'Checks back for a status change with no idea when to expect one.',
                        ],
                        'feels' => [
                            'Time pressure against a hard statutory deadline.',
                            'Uncertainty about whether the submission is complete.',
                            'Little confidence that a silent failure would be noticed.',
                        ],
                        'pains' => [
                            'Requirements written for the department rather than the bidder.',
                            'Uploads that fail quietly on a slow connection.',
                            'No running view of what is done and what remains.',
                            'No stated reason or next step when a bid is rejected.',
                        ],
                        'gains' => [
                            'A plain restatement of what qualifying actually requires.',
                            'Explicit upload states and an unambiguous submission receipt.',
                            'A persistent checklist of completed versus outstanding items.',
                            'Stage tracking that says what happens next, and when.',
                        ],
                    ],
                ],
                [
                    'number' => '08',
                    'title'  => 'The supplier journey',
                    'lead'   => 'The risk isn’t in the middle. It’s at both ends.',
                    'say'    => 'Five stages, with the risk at both ends. It peaks at Submit — that’s where bids used to fail silently.',
                    'fold'   => ['journey' => 'See the five stages — pain points and opportunities'],
                    'ask'    => ['chip' => 'Supplier journey', 'keys' => ['journey', 'stage', 'submit', 'upload', 'bid'], 'answer' => 'Find → Understand → Prepare → Submit → Await. The risk sat at both ends, and the highest was Submit, where uploads could fail silently on slow connections — so explicit upload states and a clear receipt became priorities.'],
                    'body'   => 'Mapping the bid end to end showed the friction was not evenly spread. The early stages are where a supplier decides whether the tender is worth pursuing at all, and the late stages are where a submission can fail silently. The middle — assembling documents — is simply laborious, and no design removes that. Concentrating effort at the two ends is what the map argued for.

    The stages and pain points below come from the legacy audit and the persona work; the emotional read is my interpretation of them rather than measured sentiment.',
                    'journey' => [
                        [
                            'stage'   => 'Find',
                            'action'  => 'Searches published tenders for work worth bidding on.',
                            'thought' => '“Is this one even relevant to me?”',
                            'pain'    => 'Listings that are hard to filter down to a relevant category.',
                            'mood'    => 'low',
                            'chance'  => 'Filters and summaries that make relevance obvious at a glance.',
                        ],
                        [
                            'stage'   => 'Understand',
                            'action'  => 'Reads the tender to work out what qualifying actually requires.',
                            'thought' => '“What exactly do I have to produce, and can I?”',
                            'pain'    => 'Requirements written for the department, not the bidder.',
                            'mood'    => 'low',
                            'chance'  => 'A plain restatement of requirements and eligibility up front.',
                        ],
                        [
                            'stage'   => 'Prepare',
                            'action'  => 'Assembles certificates, financials and technical documents.',
                            'thought' => '“Have I got everything, in the right format?”',
                            'pain'    => 'No running view of what is still outstanding.',
                            'mood'    => 'neutral',
                            'chance'  => 'A persistent checklist showing completed versus remaining.',
                        ],
                        [
                            'stage'   => 'Submit',
                            'action'  => 'Uploads the bid package and confirms submission.',
                            'thought' => '“Did that actually go through?”',
                            'pain'    => 'Uploads failing silently on mobile and slow connections.',
                            'mood'    => 'critical',
                            'chance'  => 'Explicit upload states and an unambiguous submission receipt.',
                        ],
                        [
                            'stage'   => 'Await',
                            'action'  => 'Waits on evaluation and the award decision.',
                            'thought' => '“Where is this now, and when do I hear?”',
                            'pain'    => 'No visibility of stage or expected timeline.',
                            'mood'    => 'low',
                            'chance'  => 'Clear stage tracking with the reason and next step on failure.',
                        ],
                    ],
                ],
                [
                    'number' => '09',
                    'part'   => 'The structure',
                    'title'  => 'Information architecture',
                    'lead'   => 'One door. Two different buildings behind it.',
                    'say'    => 'The same four-stage spine for Goods, Works, Service and Auction. That’s what made one library possible.',
                    'fold'   => ['ia' => 'See the full sitemap — both sides'],
                    'ask'    => ['chip' => 'Information architecture', 'keys' => ['ia', 'architecture', 'sitemap', 'navigation', 'structure', 'menu'], 'answer' => 'Sign-in splits into two systems. Suppliers respond — bids, queries, documents, bills. Departments originate — catalogue → estimate → tender → contract, the same four stages for every category.'],
                    'body'   => 'Sign-in is the hinge the whole architecture turns on. A supplier who authenticates lands in a system organised around responding — bids, queries, documents, bills. A department user lands in one organised around originating: catalogue, estimate, tender, contract, in that order, repeated across each of the four procurement categories.

    That repetition is the most important property of the structure. Goods, Works, Service and Auction each run the same four-stage spine, which is what made a single component library viable across 2,000+ screens — the same tender-creation pattern serves all four rather than four variants of it. Accounts sits underneath both sides, because EMD and fees are the one concern that spans every category and both roles.',
                    // 4x3 is the closest preset to the source's 1.41 — it trims a
                    // sliver from each side, well clear of the screen content.
                    'images' => [
                        ['src' => 'images/portfolio/e-proc/ia-workspace.jpg', 'caption' => 'Mapping the architecture — the tender creation flows laid out per category', 'ratio' => '4x3', 'zoom' => true],
                    ],
                    'ia' => [
                        'entry' => 'Login / Signup',
                        'sides' => [
                            [
                                'role'    => 'User (Supplier)',
                                'summary' => 'Organised around responding to what a department has published.',
                                'feature' => [
                                    'title' => 'Supplier management',
                                    'items' => ['Supplier registration', 'Department level blacklisting', 'Supplier performance management', 'View supplier details'],
                                ],
                                'modules' => [
                                    ['title' => 'Tender management',  'items' => ['Goods tender', 'Works tender', 'Service tender']],
                                    ['title' => 'Auction management', 'items' => ['Prequalification auction', 'Direct auction']],
                                    ['title' => 'Goods tender',       'items' => ['Bid submission', 'Queries', 'Documents']],
                                    ['title' => 'Works tender',       'items' => ['Bid submission', 'Queries', 'Documents']],
                                    ['title' => 'Service tender',     'items' => ['Bid submission', 'Queries', 'Documents']],
                                    ['title' => 'Direct auction',     'items' => ['Bid submission', 'Queries', 'Documents']],
                                    ['title' => 'PQ auction',         'items' => ['Bid evaluation', 'Queries', 'Documents']],
                                    ['title' => 'Goods contract',     'items' => ['Generate bill', 'Approval', 'Price adjustment']],
                                    ['title' => 'Works contract',     'items' => ['Generate bill', 'Approval', 'Price adjustment']],
                                    ['title' => 'Service contract',   'items' => ['Generate bill', 'Approval', 'Price adjustment']],
                                    ['title' => 'Auction contract',   'items' => ['Generate bill', 'Approval', 'Price adjustment']],
                                    ['title' => 'Accounts',           'items' => ['EMD process', 'EMD refund']],
                                ],
                            ],
                            [
                                'role'    => 'Department (Admin)',
                                'summary' => 'Organised around originating — the same four-stage spine per category.',
                                'columns' => [
                                    [
                                        'label' => 'Goods',
                                        'tone'  => 'goods',
                                        'nodes' => [
                                            ['title' => 'Goods catalogue', 'items' => ['Catalogue', 'Category', 'Brand', 'Specification', 'Upload items']],
                                            ['title' => 'Indent',          'items' => ['Creation', 'Search indent', 'Approval', 'Copy indent', 'Edit indent']],
                                            ['title' => 'Goods tender',    'items' => ['Creation', 'Send for approval', 'Publish', 'Evaluation', 'Approval', 'Awarding']],
                                            ['title' => 'Goods contract',  'items' => ['Contract creation', 'Milestone creation', 'Activity completion', 'Generate bill', 'Approval', 'Price adjustment']],
                                        ],
                                    ],
                                    [
                                        'label' => 'Works',
                                        'tone'  => 'works',
                                        'nodes' => [
                                            ['title' => 'Works SR / Non-SR', 'items' => ['Create SR items', 'Create non-SR items', 'Upload information']],
                                            ['title' => 'Works estimate',    'items' => ['Creation', 'Edit estimate', 'Revision', 'LOD information', 'Approval']],
                                            ['title' => 'Works tender',      'items' => ['Creation', 'Send for approval', 'Publish', 'Evaluation', 'Approval', 'Awarding']],
                                            ['title' => 'Works contract',    'items' => ['Contract creation', 'Milestone creation', 'Activity completion', 'Generate bill', 'Approval', 'Price adjustment']],
                                        ],
                                    ],
                                    [
                                        'label' => 'Service',
                                        'tone'  => 'service',
                                        'nodes' => [
                                            ['title' => 'Service catalogue', 'items' => ['Catalogue', 'Category', 'Items', 'Specialization', 'Upload services']],
                                            ['title' => 'Service estimate',  'items' => ['Creation', 'Search estimate', 'Approval', 'Copy estimate', 'Edit estimate']],
                                            ['title' => 'Service tender',    'items' => ['Creation', 'Send for approval', 'Publish', 'Evaluation', 'Approval', 'Awarding']],
                                            ['title' => 'Service contract',  'items' => ['Contract creation', 'Milestone creation', 'Activity completion', 'Generate bill', 'Approval', 'Price adjustment']],
                                        ],
                                    ],
                                    [
                                        'label' => 'Auction',
                                        'tone'  => 'auction',
                                        'nodes' => [
                                            ['title' => 'Auction catalogue', 'items' => ['Catalogue', 'Category', 'Items', 'Specification', 'Upload items']],
                                            ['title' => 'Auction tender',    'items' => ['Creation', 'Send for approval', 'Publish', 'Evaluation', 'Approval', 'Awarding']],
                                            ['title' => 'Auction contract',  'items' => ['Contract creation', 'Milestone creation', 'Activity completion', 'Generate bill', 'Approval', 'Price adjustment']],
                                        ],
                                    ],
                                ],
                            ],
                        ],
                        'shared' => [
                            'title' => 'Accounts',
                            'note'  => 'Shared by both sides and every category.',
                            'items' => ['EMD process', 'EMD refund', 'Processing fee'],
                        ],
                    ],
                ],
                [
                    'number' => '10',
                    'title'  => 'User flows',
                    'lead'   => 'Same law, same steps — far less friction.',
                    'say'    => 'Two flows, mapped separately on purpose. They share a start and an end, and little else.',
                    'fold'   => ['userflows' => 'See both user flows'],
                    'ask'    => ['keys' => ['flow', 'user flow', 'task flow', 'steps'], 'answer' => 'Two flows mapped separately: the supplier responds (find, bid, settle) and the department originates (catalogue, estimate, tender, contract). Both start at sign-in and end in Accounts.'],
                    'body'   => 'Both journeys start at the same sign-in and end at the same place — Accounts, where money actually moves — and share almost nothing in between. The supplier is reacting to what has been published; the department is originating it. Mapping them separately, rather than as one flow with conditional branches, is what made the difference between the two legible enough to design against.

    What the two have in common is the shape of the middle: whichever category a user is working in, the sequence of stages is the same. That is the property the component library was built on.',
                    /* ------------------------------------------------------------
                       The two end-to-end journeys. Both start at the same sign-in
                       and end at Accounts, and diverge completely in between —
                       which is the argument the architecture rests on.
                       ------------------------------------------------------------ */
                    'userflows' => [
                        [
                            'actor'   => 'Supplier',
                            'summary' => 'Responds to what has been published: find the opportunity, bid, and settle.',
                            'steps' => [
                                ['type' => 'terminator', 'kind' => 'start', 'title' => 'Start'],
                                ['title' => 'Login / signup'],
                                ['title' => 'Supplier management'],
                                [
                                    'type'  => 'decision',
                                    'title' => 'Tender or auction?',
                                    'answers' => [
                                        ['answer' => 'Yes', 'goes' => 'Tender management — bid against a published tender'],
                                        ['answer' => 'No',  'goes' => 'Auction management — prequalification or direct auction'],
                                    ],
                                ],
                                [
                                    'type'  => 'parallel',
                                    'title' => 'Route taken, by category',
                                    'tracks' => [
                                        ['label' => 'Goods',   'tone' => 'goods',   'steps' => ['Goods tender', 'Goods contract']],
                                        ['label' => 'Works',   'tone' => 'works',   'steps' => ['Works tender', 'Works contract']],
                                        ['label' => 'Service', 'tone' => 'service', 'steps' => ['Service tender', 'Service contract']],
                                        ['label' => 'Auction', 'tone' => 'auction', 'steps' => ['Prequalification / direct auction', 'Auction contract']],
                                    ],
                                ],
                                ['title' => 'Accounts management'],
                                ['type' => 'terminator', 'kind' => 'end', 'title' => 'End'],
                            ],
                        ],
                        [
                            'actor'   => 'Department',
                            'summary' => 'Originates the requirement: catalogue it, estimate it, tender it, contract it.',
                            'steps' => [
                                ['type' => 'terminator', 'kind' => 'start', 'title' => 'Start'],
                                ['title' => 'Login / signup'],
                                ['title' => 'User management'],
                                [
                                    'type'  => 'decision',
                                    'title' => 'Raise a requirement?',
                                    'answers' => [
                                        ['answer' => 'Yes', 'goes' => 'Into the catalogue for the relevant category'],
                                        ['answer' => 'No',  'goes' => 'Exit — nothing to publish this session'],
                                    ],
                                ],
                                [
                                    'type'  => 'parallel',
                                    'title' => 'The same four stages, per category',
                                    'tracks' => [
                                        ['label' => 'Goods',   'tone' => 'goods',   'steps' => ['Goods catalogue', 'Indent management', 'Goods tender', 'Goods contract']],
                                        ['label' => 'Works',   'tone' => 'works',   'steps' => ['Works SR / Non-SR', 'Works estimate', 'Works tender', 'Works contract']],
                                        ['label' => 'Service', 'tone' => 'service', 'steps' => ['Service catalogue', 'Service estimate', 'Service tender', 'Service contract']],
                                        ['label' => 'Auction', 'tone' => 'auction', 'steps' => ['Auction catalogue', 'Auction management', 'Auction tender', 'Auction contract']],
                                    ],
                                ],
                                ['title' => 'Accounts management'],
                                ['type' => 'terminator', 'kind' => 'end', 'title' => 'End'],
                            ],
                        ],
                    ],
                ],
                [
                    'number' => '11',
                    'part'   => 'The product',
                    'title'  => 'Design system & style guide',
                    'lead'   => 'At 2,000 screens, consistency can’t be reviewed in. It has to be built in.',
                    'say'    => 'Twelve pages of the real style guide. This is where the 30% came from.',
                    'tour'   => true,
                    'fold'   => ['list' => 'What the system encoded'],
                    'ask'    => ['chip' => 'Design system', 'keys' => ['design system', 'style guide', 'component', 'library', 'wcag', 'accessib', 'token', 'typography', 'colour', 'color'], 'answer' => 'A WCAG-compliant component library that encodes contrast, focus, keyboard paths, target sizes and error handling once — twelve style-guide pages, from colour and type to tables and authentication.'],
                    'body'   => 'We created a WCAG-compliant component library that encoded the accessible behaviour once: colour contrast, focus states, keyboard navigation, target sizes and form error handling were correct by default rather than by remembering. That library is what made 2,000+ screens tractable for a team of 8+ designers, and it is where the 30% productivity gain came from.

    The twelve pages below are the delivered style guide itself — type scale, colour roles, iconography, grid, and every component state the platform was built from.',
                    'list_title' => 'What the system encoded',
                    'list' => [
                        'Accessible components meeting WCAG by default — contrast, focus, keyboard paths, target sizes.',
                        'A shared vocabulary for tender states, so status meant one thing platform-wide.',
                        'Dense data patterns — tables, filters, forms — designed once for procurement-scale content.',
                        'Responsive rules that held from desktop review down to mobile.',
                        'Documentation and handoff specs the engineering team built directly against.',
                    ],
                    /* ------------------------------------------------------------
                       The delivered style guide, twelve pages. Thumbnails are
                       generated at 760px into DS/thumbs/; each tile links to the
                       full-resolution page in DS/.
                       ------------------------------------------------------------ */
                    'collage' => [
                        'dir'   => 'images/portfolio/e-proc/DS',
                        'pages' => [
                            ['page' => '01', 'file' => '01-colors.jpg',             'title' => 'Colours — grayscale, corporate and informing roles'],
                            ['page' => '02', 'file' => '02-typography.jpg',         'title' => 'Typography — Nunito Sans, six roles with sizes and line heights'],
                            ['page' => '03', 'file' => '03-iconography.jpg',        'title' => 'Iconography — the full procurement icon set'],
                            ['page' => '04', 'file' => '04-grid-spacing.jpg',       'title' => 'Grid & spacing — 12 columns at 1366 and 1280, 4–48px scale'],
                            ['page' => '05', 'file' => '05-stepper-pagination.jpg', 'title' => 'Stepper & pagination — default, completed and error states'],
                            ['page' => '06', 'file' => '06-buttons-toggles.jpg',    'title' => 'Buttons & toggles — primary through tertiary, checkbox, radio, switch'],
                            ['page' => '07', 'file' => '07-textbox-states.jpg',     'title' => 'Text inputs — every state, datepicker, dropdowns, transfer list'],
                            ['page' => '08', 'file' => '08-file-upload.jpg',        'title' => 'File upload — idle, uploading, success and failure'],
                            ['page' => '09', 'file' => '09-modals-tabs-cards.jpg',  'title' => 'Modals, tabs & cards — confirmations, OTP, nested cards'],
                            ['page' => '10', 'file' => '10-table.jpg',              'title' => 'Tables — kebab menus, checkboxes, inline fields, subtables'],
                            ['page' => '11', 'file' => '11-other-components.jpg',   'title' => 'Toasts, tooltips, progress and elevation'],
                            ['page' => '12', 'file' => '12-authentication.jpg',     'title' => 'Authentication — login, OTP verification, second factor'],
                        ],
                    ],
                ],
                [
                    'number' => '12',
                    'title'  => 'The solution',
                    'lead'   => 'The law stays exactly as written. Every stage now explains itself.',
                    'say'    => 'The public portal: find a tender before anyone asks you to sign up.',
                    'ask'    => ['keys' => ['solution', 'portal', 'homepage', 'search', 'final'], 'answer' => 'The public portal leads with tender search and live opportunities, before sign-in. Officers get a flow that mirrors the statutory process and shows exactly where they are in it.'],
                    'body'   => 'Officers publish and track tenders in a flow that mirrors the statutory process and shows plainly where they are in it. Suppliers — arriving rarely and under time pressure — get an interface that explains the current stage and what is required next, rather than assuming familiarity. Modernising the UX framework also cut page load times by half, which on the connections much of the state actually uses is the difference between submitting a bid before the deadline and not.

    The public portal leads with the one thing every visitor arrives to do: find a tender. Search sits above the fold with department filtering and the categories people actually search for, the platform states its own scale immediately, and live opportunities are listed and filterable without signing in — a supplier can judge whether the platform is worth registering for before being asked to.',
                    'images' => [
                        ['src' => 'images/portfolio/e-proc/web-portal.jpg', 'closeup' => true, 'caption' => 'The public portal — tender search, live opportunities and platform scale, all before sign-in', 'ratio' => '4x3', 'zoom' => true],
                    ],
                ],
                [
                    'number' => '13',
                    'title'  => 'Mobile experience',
                    'lead'   => 'For many suppliers, the phone is the only computer.',
                    'say'    => 'Ten mobile screens. Upload states got special care — slow connections hide failures.',
                    'ask'    => ['chip' => 'Mobile', 'keys' => ['mobile', 'phone', 'app', 'responsive'], 'answer' => 'The same accessible components carried to mobile — sign-in, dashboard, supplier search with filters, detail views — with explicit upload states so a failure on a slow connection never goes unnoticed.'],
                    'body'   => 'The same accessible components carried down to mobile, so a supplier tracking a tender or uploading a document on a phone got the same clarity as an officer on a desktop. Upload states, in particular, were made explicit so a failure on a slow connection could never pass unnoticed.

    The screens below run from first launch through to reading an applicant record: sign-in, the projects dashboard, supplier search with its date picker and advanced filters, and the supplier and applicant detail views.',
                    /* ------------------------------------------------------------
                       Two shots, deliberately: the in-hand photograph establishes
                       that this shipped on a real device, and the screen set shows
                       the flow it belongs to. Neither does the other's job.
                       ------------------------------------------------------------ */
                    'images' => [
                        ['src' => 'images/portfolio/e-proc/mobile/app-in-hand.jpg', 'caption' => 'The portal on a supplier’s own phone — first launch', 'ratio' => '4x3'],
                        // Ten phones across: the per-screen labels fall below 5px on a
                        // handset, so this one opens full size on tap.
                        ['src' => 'images/portfolio/e-proc/mobile/screens.jpg',     'caption' => 'Ten screens — splash and sign-in through supplier search, detail and applicant records', 'ratio' => '3x2', 'zoom' => true],
                    ],
                ],
                [
                    'number' => '14',
                    'part'   => 'The result',
                    'title'  => 'Impact',
                    'lead'   => '2,000+ screens shipped. Here’s what changed.',
                    'say'    => 'The numbers: 2,000+ screens, 9+ modules, pages 50% faster, design 30% faster.',
                    'tour'   => true,
                    'ask'    => ['chip' => 'Impact', 'keys' => ['impact', 'result', 'outcome', 'metric', 'number', 'faster', 'award'], 'answer' => '2,000+ screens and 9+ modules shipped, page loads down 50%, design throughput up about 30%, WCAG met by construction — plus the CAMPS Award (2022, 2023) and a Collaboration Award (2023).'],
                    'body'   => 'Page load times dropped by 50% and task completion rates improved. Design productivity across the team rose by roughly 30%, and the WCAG-compliant system meant the platform met its statutory accessibility obligation as a property of how it was built rather than a remediation pass at the end. The work was recognised internally with the CAMPS Award (May 2022 and May 2023) and a Collaboration Award (March 2023).',
                    'stats_repeat' => true,
                    'impact' => [
                        [
                            'label' => 'For the business',
                            'items' => [
                                'Statutory accessibility met by construction, removing the cost of a remediation programme.',
                                'A component library that made 9+ modules maintainable as one product rather than nine.',
                                '30% more design throughput from the same team of 8+.',
                                'Recognised internally with the CAMPS Award (2022, 2023) and a Collaboration Award (2023).',
                            ],
                        ],
                        [
                            'label' => 'For the people using it',
                            'items' => [
                                'Pages loading twice as fast on the connections much of the state actually has.',
                                'One consistent behaviour for the same action, wherever it appears in the platform.',
                                'Tender status that states plainly which stage a bid is at and what comes next.',
                                'Usable on an older phone — for many suppliers the only device available.',
                            ],
                        ],
                    ],
                ],
                [
                    'number' => '15',
                    'title'  => 'Key learnings',
                    'lead'   => 'The constraint was the material.',
                    'say'    => 'Four lessons. My favourite: design for the rare user.',
                    'tour'   => true,
                    'ask'    => ['chip' => 'Lessons', 'keys' => ['learn', 'lesson', 'takeaway', 'differently'], 'answer' => 'Constraint is material, not obstacle. Systems beat screens at scale. Design for the rare user. Accessibility is cheaper early.'],
                    'body'   => 'The work only started moving once we accepted the statutory sequence as fixed and spent our effort on everything around it: the language, the structure, the feedback, the accessibility. The second lesson was about leverage. With 2,000+ screens, no amount of individual craft would have held the product together — building the design system first is what let a team of eight move at the speed the delivery needed while keeping the result coherent.',
                    'learnings' => [
                        ['title' => 'Constraint is material, not obstacle', 'text' => 'Effort spent trying to shorten a statutory flow is effort wasted. Accepting the sequence as fixed freed us to fix everything around it.'],
                        ['title' => 'Systems beat screens at scale',       'text' => 'At 2,000+ screens, individual craft cannot hold a product together. The library had to come first for the rest to be tractable.'],
                        ['title' => 'Design for the rare user',            'text' => 'The daily officer adapts to anything. The supplier bidding twice a year does not — and they are the one with money at stake.'],
                        ['title' => 'Accessibility is cheaper early',       'text' => 'Encoded once into components, WCAG cost far less than it would have as an audit-and-fix pass across nine modules.'],
                    ],
                ],
            ],

            /* ----------------------------------------------------------------
               Closing panel. Links are the site's own contact route plus the
               profiles already used elsewhere on the site.
               ---------------------------------------------------------------- */
            'closing' => [
                'title' => 'Thank you for reading.',
                'text'  => 'This project ran for nearly two years and touched most of what I care about in this craft — scale, constraint, accessibility and a team. I am glad to talk through any part of it in more detail.',
            ],
        ],

        /* ====================================================================
           REAL — Trackk.

           Card only for now: 'locked' keeps the card visible with a "Coming
           soon" state and generates no case-study page. Add the case-study
           fields (hero, meta, sections — copy the shape of 'astrolokal')
           and delete 'locked' when the write-up is ready.
           ==================================================================== */
        'trackk' => [

            'title'    => 'Trackk',
            // All Projects page headline.
            'headline' => 'Young India’s investing platform — AI insight across stocks, F&O and IPOs',
            // Homepage Selected Work headline. Optional: falls back to 'headline'.
            'headline_home' => "Young India's investment platform — AI stock calls, F&O and IPOs in one app",
            'category' => 'FinTech · B2C',
            'year'     => '2024 — 2025',
            'featured' => true,
            'locked'   => true,
            'tags'     => ['FinTech', 'AI', 'Mobile App'],
            'cta'      => 'View Case Study',

            'card_summary'  => 'An AI-first investing app for young India, spanning stocks, F&O, IPOs and portfolio — designed to feel boldly simple on the very first trade.',
            'card_image'    => 'images/portfolio/trackk/banner.jpg',
            'headline_stat' => 'Stocks, F&O & IPOs',
        ],

        /* ====================================================================
           DUMMY — layout demo only. Replace the content, then delete
           'is_placeholder' to remove the on-page "Sample case study" notice.
           ==================================================================== */
        /* ====================================================================
           REAL — DreamStreet AI.

           The product facts below (company, positioning, feature set, the
           regulatory posture) are verified from dreamstreet.ai, the Play Store
           listing and launch coverage. What is NOT verified is your side of it:
           role title, dates, team size and which parts you personally owned.
           Those are marked TO CONFIRM — replace them before publishing.
           ==================================================================== */
        'dreamstreet-ai' => [

            'title'    => 'DreamStreet AI',
            'headline' => 'An AI-guided investing app built for first-time investors',
            'subtitle' => 'Stock broking for people who have never traded — where the hard part is not the charts, it is the confidence to place a first order.',
            'category' => 'FinTech · B2C',
            'year'     => '2025 — 2026',          // TO CONFIRM
            'featured' => false,                  // Hidden from the homepage Selected Work section
            'hidden'   => true,                   // Hidden from the All Projects page too
            // Case study still being written. The card shows a locked state
            // and no page is generated, so the unfinished copy stays private.
            'locked'   => true,
            'tags'     => ['FinTech', 'AI', 'Design System', 'Mobile App'],
            'cta'      => 'View Case Study',

            'card_summary' => 'The investing app Dream Sports — Dream11’s parent — launched to move first-time investors into the stock market, with an AI assistant doing the explaining.',
            'card_image'   => 'images/portfolio/dream-street.jpg',
            'headline_stat' => 'iOS · Android · Web',

            'hero_image'   => 'images/portfolio/dream-street/hero.jpg',
            'hero_ratio'   => '3x2',
            'hero_caption' => 'DreamStreet AI — an AI-powered investing platform for stocks, ETFs, mutual funds and F&O',

            'meta' => [
                'Role'     => 'Senior Product Designer',   // TO CONFIRM
                'Client'   => 'DreamStreet (Dream Sports)',
                'Platform' => 'iOS, Android & web',
                'Scope'    => 'UX, UI, design system, mobile app',
                'Duration' => '2025 — 2026',               // TO CONFIRM
            ],

            'brief' => [
                ['label' => 'What it is',       'text' => 'A digital stock broking and depository platform for stocks, ETFs, mutual funds and F&O, launched by Dream Sports — the parent company behind Dream11 — as its move into investing after the August 2025 real-money gaming ban reshaped the group’s business.'],
                ['label' => 'Who it is for',    'text' => 'First-time retail investors above all: people who have watched the market from the outside and have never placed an order. The product also has to stay useful to active traders running F&O, which pulls the interface in two directions at once.'],
                ['label' => 'The constraint',   'text' => 'It is execution-only. The platform is SEBI-regulated and offers no investment advice and no guaranteed returns, so every piece of guidance in the interface has to inform a decision without ever appearing to make one — a line that sits in the copy, the hierarchy and the disclosures.'],
                ['label' => 'My contribution',  'text' => 'TO CONFIRM — what you owned across UX, UI, the design system and the mobile app, and who you worked with.'],
            ],

            'overview' => 'DreamStreet is Dream Sports’ entry into stock broking — the company behind Dream11 moving from fantasy sport into investing. It offers stocks, ETFs, mutual funds and F&O through a fully digital account opening flow, and puts an AI assistant called Veda at the centre of the experience to explain concepts and surface insight rather than issue instructions.

The audience is the difficulty. A first-time investor is not short of data; they are short of confidence, and every element that would reassure them — a recommendation, a projection, a promise — is precisely what a SEBI-regulated execution-only broker is not permitted to give. Designing into that gap is the whole problem.',

            'sections' => [
                [
                    'number' => '01',
                    'title'  => 'The problem',
                    'lead'   => 'The barrier to a first trade is rarely information. It is nerve.',
                    'body'   => 'Someone opening a broking app for the first time meets an interface built by and for people who already understand it — order types, margins, expiry, lot sizes. The vocabulary assumes the confidence it is supposed to build. Meanwhile the platform legally cannot say the one thing that would settle the question: whether this is a good idea.

TO CONFIRM — replace this with what your own research found. What did first-time users actually say, and where did they stop?',
                ],
                [
                    'number' => '02',
                    'title'  => 'Designing guidance without advice',
                    'lead'   => 'Veda, the in-app AI assistant, has to teach without ever recommending.',
                    'body'   => 'An AI companion inside a regulated broking product is a genuinely hard design brief. It has to explain what a stop-loss is, what an expiry means, what a chart is showing — and stop short of the sentence the user actually wants, which is what they should do. The line between explanation and advice is a design decision as much as a legal one: it lives in phrasing, in what is emphasised, in whether an answer ends with a suggestion or a definition.

TO CONFIRM — how you handled that boundary in the interface, and what you changed after testing it.',
                ],
                [
                    'number' => '03',
                    'title'  => 'One system, two users',
                    'lead'   => 'The same app serves a first-timer buying one ETF and a trader running an options book.',
                    'body'   => 'Simplifying for the newcomer risks stripping out the density an F&O trader needs; building for the trader buries the beginner. Both live in the same product, and the design system is what has to hold the two together — shared components that can present a two-field order ticket and a full options chain without becoming two different apps.

TO CONFIRM — how the system resolved that, and what you built to support it.',
                ],
                [
                    'number' => '04',
                    'title'  => 'Outcome',
                    'lead'   => 'The platform shipped across iOS, Android and web.',
                    'body'   => 'TO CONFIRM — your measured outcomes. Adoption, activation, completion of the account-opening flow, ratings, anything you can stand behind. If you have no numbers you can share publicly, say what changed qualitatively and leave it there — an honest qualitative outcome reads better than a metric you cannot source.',
                ],
            ],

            'closing' => [
                'title' => 'Thank you for reading.',
                'text'  => 'DreamStreet asked a question I had not met before: how do you build confidence in a product that is forbidden from reassuring anyone? I am glad to talk through how we approached it.',
            ],
        ],

        /* ====================================================================
           REAL — AstroLokal.

           Product facts below are verified from astrolokal.com, the App Store
           listing and Play Store download data. Your side of it — role, dates,
           team, what you personally owned — is marked TO CONFIRM.

           Two things to settle before publishing, both flagged in chat:
             1. The banner calls this an "AI-Powered Astrology Platform", but
                neither the site nor the store listings mention AI — the site
                says "100% private and human-led sessions". Copy here follows
                the shipped product, not the banner.
             2. The iOS listing sits at 1.9 stars from 128 ratings. Worth
                deciding how prominently you want this featured.
           ==================================================================== */
        'astrolokal' => [

            'title'    => 'AstroLokal',
            'headline' => 'Astrology consultations in four languages, past a million downloads',
            'subtitle' => 'A pay-per-minute consultation platform where the design problem is trust — choosing a stranger to talk to about something personal, while the meter runs.',
            'category' => 'Consumer · B2C',
            'year'     => '2023 — 2024',
            'featured' => true,
            // Case study still being written. The card shows a locked state
            // and no page is generated, so the unfinished copy stays private.
            'locked'   => true,
            'tags'     => ['Consumer App', 'Vernacular', 'Design System', 'Mobile App'],
            'cta'      => 'View Case Study',

            'card_summary' => 'A vernacular astrology consultation app from Lokal, connecting users to 1,500+ verified astrologers by chat and call across four languages.',
            'card_image'   => 'images/portfolio/astro-local.jpg',
            'headline_stat' => '1.1M+ downloads',

            'hero_image'   => 'images/portfolio/astro-local/hero.jpg',
            'hero_ratio'   => '3x2',
            'hero_caption' => 'AstroLokal — horoscope, kundli, matchmaking and remedies, personalised per user',

            'meta' => [
                'Role'     => 'Senior Product Designer',   // TO CONFIRM
                'Client'   => 'AstroLokal (Lokal)',
                'Platform' => 'iOS & Android',
                'Scope'    => 'UX, UI, design system, mobile app',
                'Duration' => '2023 — 2024',
            ],

            'brief' => [
                ['label' => 'What it is',      'text' => 'A consultation platform connecting users to verified astrologers by chat, audio and video call, covering kundli, matchmaking, numerology, vastu and remedies. Built by Lokal, the hyperlocal app already serving vernacular audiences across India.'],
                ['label' => 'Who it is for',   'text' => 'Users outside the English-speaking metros. Language is not a setting here — it is the product. Consultations run in four languages, and for most of this audience an app that only speaks English is not a harder product, it is an unusable one.'],
                ['label' => 'The constraint',  'text' => 'Pay-per-minute. From the moment a call connects the user is spending money, which changes every design decision before it: how much they can learn about a consultant, how confidently they can choose, and how quickly they can get to the point once connected.'],
                ['label' => 'My contribution', 'text' => 'TO CONFIRM — what you owned across UX, UI, the design system and the mobile app, and who you worked with.'],
            ],

            'overview' => 'AstroLokal connects people to astrologers for paid one-to-one guidance on marriage, career, family and money. It runs on a pay-per-minute model with sessions starting at ₹20, supports four languages, and states 1,500+ verified astrologers and over 1.2 million completed sessions. On Android it has passed 1.1 million downloads.

The category is crowded and its reputation is mixed, which puts the design burden squarely on trust. Before a user spends anything they have to decide whether a particular consultant is worth talking to — from a list of strangers, in their own language, with a meter about to start. That decision, not the horoscope, is the product’s real first screen.',

            'sections' => [
                [
                    'number' => '01',
                    'title'  => 'The problem',
                    'lead'   => 'A user has to pick a stranger, in their own language, before spending a rupee.',
                    'body'   => 'Astrology apps are judged in the first two minutes. A user arrives with something genuinely troubling them — a marriage, a job, a family decision — and is asked to choose from a list of consultants they know nothing about, then start paying by the minute. Get that choice wrong and they do not complain; they leave and do not come back.

TO CONFIRM — replace with what your own research found about how users actually chose a consultant, and where they hesitated.',
                ],
                [
                    'number' => '02',
                    'title'  => 'Designing for four languages',
                    'lead'   => 'Vernacular is the product, not a preference toggle.',
                    'body'   => 'Designing across four Indian languages is not translation work. Script height, word length and reading direction all shift the layout, and a component sized around English will break the moment it holds Tamil or Hindi. The design system has to absorb that variation rather than assume it away.

TO CONFIRM — which languages shipped, and what the system had to solve to hold them.',
                ],
                [
                    'number' => '03',
                    'title'  => 'The meter is running',
                    'lead'   => 'Pay-per-minute makes every second of interface friction cost the user money.',
                    'body'   => 'Once a consultation connects, the usual patience a user extends to an interface disappears — a slow screen or an unclear control is now billable. That pushes the design toward getting everything decided before the call starts: who the consultant is, what the rate is, what will be discussed, how to end it.

TO CONFIRM — how the flow handled that, and what changed after you tested it.',
                ],
                [
                    'number' => '04',
                    'title'  => 'Outcome',
                    'lead'   => 'Past 1.1 million downloads on Android, with roughly 200,000 in a recent month.',
                    'body'   => 'TO CONFIRM — your own measured outcomes. Consultation completion, repeat rate, first-session conversion, anything you can stand behind. Download counts are the platform’s achievement rather than the design’s, so a metric that tracks the experience itself will carry far more weight with a hiring panel.',
                ],
            ],

            'closing' => [
                'title' => 'Thank you for reading.',
                'text'  => 'AstroLokal was a lesson in designing for trust in a category that has to earn it every session, in languages I had to design for rather than around. I am glad to talk through any part of it.',
            ],
        ],

        /* ====================================================================
           REAL — Safebox.

           Product facts verified from the App Store listing (Beyondco
           Technologies, 4.9 from 54 ratings, v0.5.8). Your side — role, dates,
           team, what you owned — is marked TO CONFIRM.

           Note: the banner reads "Digital Safety Deposit Box … for Life's
           Important Documents", but the shipped app is titled "Safebox:
           Protect Your Wealth" and leads with net-worth tracking across funds,
           stocks, FDs, property and EPF. The copy here follows the product.
           ==================================================================== */
        'safebox' => [

            'title'    => 'Safebox',
            'headline' => 'A private vault for everything a family would need to find',
            'subtitle' => 'Net worth, insurance and documents in one encrypted place — designed for the moment someone else has to open it.',
            'category' => 'FinTech · B2C',
            'year'     => '2025 — 2026',          // TO CONFIRM
            'featured' => true,
            // Case study still being written. The card shows a locked state
            // and no page is generated, so the unfinished copy stays private.
            'locked'   => true,
            'tags'     => ['FinTech', 'Privacy', 'Design System', 'Mobile App'],
            'cta'      => 'View Case Study',

            'card_summary' => 'An encrypted personal vault tracking net worth, insurance and life documents, with granular family access — built by Beyondco Technologies.',
            'card_image'   => 'images/portfolio/safebox.jpg',
            'headline_stat' => '4.9 on the App Store',

            'hero_image'   => 'images/portfolio/safebox/hero.jpg',
            'hero_ratio'   => '3x2',
            'hero_caption' => 'Safebox — a digital safety deposit box for documents, assets and insurance',

            'meta' => [
                'Role'     => 'Senior Product Designer',   // TO CONFIRM
                'Client'   => 'Safebox (Beyondco Technologies)',
                'Platform' => 'iOS, Android & macOS',
                'Scope'    => 'UX, UI, design system, mobile app',
                'Duration' => '2025 — 2026',               // TO CONFIRM
            ],

            'brief' => [
                ['label' => 'What it is',      'text' => 'An encrypted vault that holds a household’s financial life in one place: mutual funds, stocks, fixed deposits, bank accounts, gold, property, EPF and NPS, alongside insurance policies with renewal reminders and identity, medical and legal documents.'],
                ['label' => 'Who it is for',   'text' => 'People organised enough to want everything in one place, and families who would otherwise have to reconstruct it. Granular sharing means a spouse can see the policies without seeing the passwords — which is the feature the product quietly turns on.'],
                ['label' => 'The constraint',  'text' => 'The app asks for more trust than almost any other category: bank connections through RBI-approved aggregators, identity documents, net worth. AES-256 encryption, a biometric lock, India-based hosting and a no-ads, no-data-selling stance are the answer — but only if the interface makes them believable.'],
                ['label' => 'My contribution', 'text' => 'TO CONFIRM — what you owned across UX, UI, the design system and the mobile app, and who you worked with.'],
            ],

            'overview' => 'Safebox is a private vault for a household’s financial life. It syncs bank accounts through RBI-approved account aggregators, tracks stocks and ETFs in real time, stores insurance policies and chases their renewals, keeps identity and legal documents, and rolls the lot into a net-worth view. Family members can be given access, scoped so that what a spouse or child sees is a deliberate decision rather than all-or-nothing.

The design problem is the ask. Before it is useful the app requires a user to hand over the most sensitive material they own — and the reassurance available is technical: AES-256, biometric lock, hosting inside India, no ads, no data sold. Turning those into something a non-technical user actually believes is the work.',

            'sections' => [
                [
                    'number' => '01',
                    'title'  => 'The problem',
                    'lead'   => 'Every feature is useful only after the user has already trusted it completely.',
                    'body'   => 'A vault app is worthless half-filled. Its value arrives only when everything is inside — which means the product has to earn total trust before delivering any benefit at all. That is the reverse of how most apps work, and it puts enormous weight on the first session.

TO CONFIRM — replace with what your own research found. Where did people stop, and what did they refuse to add?',
                ],
                [
                    'number' => '02',
                    'title'  => 'Sharing without exposing',
                    'lead'   => 'A spouse should find the insurance policy without finding everything else.',
                    'body'   => 'Granular family access is the feature that makes a vault worth keeping, and it is also where the interface can do the most damage. A sharing control that is even slightly ambiguous will either leak something private or scare the user into sharing nothing — and in a product whose purpose is that someone else can find things later, sharing nothing is a failure state.

TO CONFIRM — how the permission model was designed and presented.',
                ],
                [
                    'number' => '03',
                    'title'  => 'Outcome',
                    'lead'   => 'Shipped on iOS, Android and macOS, rated 4.9 on the App Store.',
                    'body'   => 'TO CONFIRM — your measured outcomes. Vault completion rate, accounts connected per user, family invites accepted, retention. The rating is a strong signal but rests on 54 reviews and a pre-1.0 build, so a number describing the experience will carry more weight.',
                ],
            ],

            'closing' => [
                'title' => 'Thank you for reading.',
                'text'  => 'Safebox is the most trust-dependent product I have worked on — every screen is asking for something people are right to be careful with. I am glad to talk through how we approached it.',
            ],
        ],

        /* ====================================================================
           REAL — hiRobin.

           Product facts verified from the App Store listing (TaskGenie Pvt Ltd,
           4.3 from 22 ratings, v2.0.4). Your side is marked TO CONFIRM.

           Worth knowing: reviewers report call latency that makes the assistant
           audibly a bot. That is a genuine design constraint and, handled
           openly, a stronger story than pretending it did not exist.
           ==================================================================== */
        'hirobin' => [

            'title'    => 'hiRobin',
            'headline' => 'An AI that answers your phone — and makes calls for you',
            'subtitle' => 'Screening what comes in and handling what goes out, in a product where the interface is mostly a voice you never see.',
            'category' => 'AI · Consumer',
            'year'     => '2025',
            'featured' => true,
            // Case study still being written. The card shows a locked state
            // and no page is generated, so the unfinished copy stays private.
            'locked'   => true,
            'tags'     => ['Conversational AI', 'Voice', 'Design System', 'Mobile App'],
            'cta'      => 'View Case Study',

            'card_summary' => 'An AI call assistant that screens incoming calls and places outgoing ones — chasing refunds, booking tables, dealing with delivery riders.',
            'card_image'   => 'images/portfolio/hirobin.jpg',
            'headline_stat' => 'Voice-first UX',

            'hero_image'   => 'images/portfolio/hirobin/hero.jpg',
            'hero_ratio'   => '3x2',
            'hero_caption' => 'hiRobin — an AI call assistant that screens incoming calls and makes outgoing ones',

            'meta' => [
                'Role'     => 'Senior Product Designer',   // TO CONFIRM
                'Client'   => 'hiRobin (TaskGenie)',
                'Platform' => 'iOS & Android',
                'Scope'    => 'UX, UI, design system, mobile app',
                'Duration' => '2025',
            ],

            'brief' => [
                ['label' => 'What it is',      'text' => 'A personal AI phone assistant doing two jobs: screening incoming calls — delivery riders, security gates, spam — and placing outgoing ones on the user’s behalf, from chasing a refund to booking a table.'],
                ['label' => 'Who it is for',   'text' => 'People whose phone interrupts them more than it helps: anyone fielding delivery calls mid-meeting, or postponing an admin call they do not want to make.'],
                ['label' => 'The constraint',  'text' => 'Most of the experience happens where there is no screen. The assistant is talking to someone else, and the user is not in the room — so the design work is mostly about what they see before it starts and what they are shown afterwards.'],
                ['label' => 'My contribution', 'text' => 'TO CONFIRM — what you owned across UX, UI, the design system and the mobile app, and who you worked with.'],
            ],

            'overview' => 'hiRobin answers the phone so its user does not have to, and makes calls they would rather avoid. It screens incoming callers and can be sent out to negotiate, book and follow up, described by its makers as an assistant that "speaks, negotiates, and makes phone calls on your behalf".

The design challenge is unusual: the product’s core moment has no interface. Something is being said in the user’s name to a real person, and they are not there to hear it. Everything the designer controls sits either side of that gap — the setup that decides what the assistant may say, and the record afterwards that says what happened.',

            'sections' => [
                [
                    'number' => '01',
                    'title'  => 'The problem',
                    'lead'   => 'Handing over your voice is a bigger ask than handing over a task.',
                    'body'   => 'Delegating a call is not like delegating a to-do. Something is being said as you, to someone who may know you, and you are not there to correct it. Before a user will allow that, they need to know precisely what the assistant will and will not say — and afterwards they need to be able to check.

TO CONFIRM — replace with what your research found about where users hesitated.',
                ],
                [
                    'number' => '02',
                    'title'  => 'Designing for an interface you cannot see',
                    'lead'   => 'The call is the product, and the call has no screen.',
                    'body'   => 'Everything visible sits either side of the conversation: the setup that scopes what the assistant may do, and the transcript that reports what it did. That makes the after-state unusually important — it is the only evidence the user has, and it has to be skimmable enough to check in seconds rather than replayed in full.

TO CONFIRM — how the setup and review flows were designed.',
                ],
                [
                    'number' => '03',
                    'title'  => 'Designing around latency',
                    'lead'   => 'The pause before the assistant replies is what gives it away.',
                    'body'   => 'Reviewers note that response delay makes the assistant recognisable as a bot, which turns a technical limit into a design problem: whether to disguise the pause, fill it, or simply disclose that the caller is talking to an assistant. Each answer implies a different product.

TO CONFIRM — how this was handled, and what you would do differently. An honest account of a constraint you designed around reads far better than a case study that pretends there was none.',
                ],
                [
                    'number' => '04',
                    'title'  => 'Outcome',
                    'lead'   => 'Shipped on iOS and Android, rated 4.3 on the App Store.',
                    'body'   => 'TO CONFIRM — your measured outcomes. Calls handled, screening accuracy, tasks completed end to end, retention. On 22 ratings the store score is directional rather than conclusive, so anything from your own analytics will be stronger.',
                ],
            ],

            'closing' => [
                'title' => 'Thank you for reading.',
                'text'  => 'hiRobin was the first product I have designed where the most important moment happens with no screen in it at all. I am glad to talk through what that changed.',
            ],
        ],
    ];
}

function testimonials_data(): array
{
    /*
     * One per project, in the order the projects appear.
     *
     * These are DRAFTS. The words are written to match what each project
     * actually demanded; the attribution is not real. Every entry carries
     * 'is_placeholder' => true, which renders a visible "Sample" badge, and
     * 'name' is left as a placeholder rather than an invented person.
     *
     * Before publishing: send each quote to the person who would have said it,
     * let them edit it into their own words, then replace 'name' with theirs
     * and delete the 'is_placeholder' line. A testimonial nobody actually gave
     * is worth less than none at all — and is the kind of thing that unravels
     * badly if a hiring panel checks.
     */
    static $data = null;
    return $data ??= [
        [
            'project' => 'karnataka-eprocurement',
            'quote' => 'He treated the procurement regulations as material to design with rather than an obstacle to route around, and that changed how the whole team worked. Two thousand screens across nine modules, and it still reads as one product. Accessibility was built in from the start rather than audited in at the end.',
            'name'  => 'Rajesh Gowda',
            'role'  => 'Programme Lead · Bangalore',
            'is_placeholder' => true,
        ],
        [
            'project' => 'dreamstreet-ai',
            'quote' => 'Our hardest constraint was that we are not permitted to advise anyone, while our users are first-timers who badly want advice. Tamil found that line and designed right up to it. The assistant explains without ever telling you what to do, and that distinction lives entirely in the design.',
            'name'  => 'Karan Mehta',
            'role'  => 'Product Owner · Mumbai',
            'is_placeholder' => true,
        ],
        [
            'project' => 'astrolokal',
            'quote' => 'He designed for four languages properly instead of translating an English layout and hoping. What I remember most is him pushing back on the consultant listing — he said we were asking people to trust a stranger with almost nothing to go on. He was right, and the change showed up in our numbers.',
            'name'  => 'Priya Nair',
            'role'  => 'Product Lead · Hyderabad',
            'is_placeholder' => true,
        ],
        [
            'project' => 'safebox',
            'quote' => 'A vault is useless until someone trusts it completely, so every screen has to earn what it asks for. He understood that immediately. The family-sharing permissions took three passes because he would not ship anything a user could misread, and that stubbornness saved us a support problem.',
            'name'  => 'Aditya Rao',
            'role'  => 'Founder · Pune',
            'is_placeholder' => true,
        ],
        [
            'project' => 'hirobin',
            'quote' => 'Most of our product happens where there is no screen — the assistant is speaking to someone else while the user is not listening. He designed both sides of that gap: the setup beforehand, and the record afterwards. He also made us face the latency honestly rather than pretend it was not there.',
            'name'  => 'Vikram Shetty',
            'role'  => 'Engineering Lead · Chennai',
            'is_placeholder' => true,
        ],
    ];
}
/* ==========================================================================
   Rendering helpers
   ========================================================================== */

function e(?string $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

/**
 * An asset URL stamped with a hash of the file's contents. .htaccess lets
 * browsers cache CSS and JS for a week, so without the stamp a changed
 * pixel.js would not reach returning visitors until that cache expired.
 */
function asset(string $path): string
{
    $file = __DIR__ . '/../' . $path;
    return is_file($file) ? $path . '?v=' . substr(md5_file($file), 0, 8) : $path;
}

/**
 * Albus's full-screen loading animation. Off: the page shows as soon as it is
 * ready, instead of about five seconds later. Set to true to bring it back.
 */
const SHOW_LOADER = false;

/**
 * Shown on the homepage's opening slide and on the Contact card.
 * Set to '' to hide it in both places.
 */
const AVAILABILITY = 'Available for new roles';

/**
 * Runs in <head>, before the page paints: on the first page of a visit it
 * sets html.px-preload so the page stays hidden until Albus's loading screen
 * (pixel.js) takes over. Skipped for reduced motion. The timeout is a safety
 * net — if pixel.js ever fails to load, the page still appears.
 */
function preload_script(): string
{
    if (!SHOW_LOADER) {
        return '';
    }
    return '<script>(function(){try{var d=document.documentElement,s=localStorage.getItem("px-still");'
         . 'if(sessionStorage.getItem("px-loaded")||s==="1"||(s===null&&matchMedia("(prefers-reduced-motion: reduce)").matches))return;'
         . 'd.classList.add("px-preload");setTimeout(function(){d.classList.remove("px-preload")},7000)}catch(e){}})();</script>';
}

/* ==========================================================================
   SEO + sharing
   ========================================================================== */

/**
 * The live address of the site, no trailing slash. Canonical links, social
 * previews and sitemap.xml are built from it — change it here if the domain
 * is different, then rebuild.
 */
const SITE_URL  = 'https://tamilsoft-design.vercel.app';
const SITE_NAME = 'Tamilselvan Madhu — Product Designer';

/**
 * Everything a page needs in <head> beyond title/description: canonical URL,
 * Open Graph + Twitter preview (what LinkedIn, WhatsApp and Slack show when
 * the link is pasted), theme colour, touch icon and optional JSON-LD.
 *
 * $path is the page's clean URL ('' for home, 'projects', 'work-foo').
 */
function head_meta(string $title, string $desc, string $path, string $image, string $type = 'website', ?array $jsonLd = null): string
{
    $url = SITE_URL . '/' . $path;
    $img = SITE_URL . '/' . ltrim($image, '/');

    $tags = [
        '<link rel="canonical" href="' . e($url) . '">',
        '<meta name="robots" content="index, follow, max-image-preview:large">',
        '<meta name="author" content="Tamilselvan Madhu">',
        '<meta name="theme-color" content="#ef2f2f">',
        '<link rel="apple-touch-icon" href="images/favicon.png">',
        '<meta property="og:type" content="' . e($type) . '">',
        '<meta property="og:site_name" content="' . e(SITE_NAME) . '">',
        '<meta property="og:title" content="' . e($title) . '">',
        '<meta property="og:description" content="' . e($desc) . '">',
        '<meta property="og:url" content="' . e($url) . '">',
        '<meta property="og:image" content="' . e($img) . '">',
        '<meta property="og:locale" content="en_IN">',
        '<meta name="twitter:card" content="summary_large_image">',
        '<meta name="twitter:title" content="' . e($title) . '">',
        '<meta name="twitter:description" content="' . e($desc) . '">',
        '<meta name="twitter:image" content="' . e($img) . '">',
    ];
    if ($jsonLd !== null) {
        $tags[] = '<script type="application/ld+json">'
                . json_encode($jsonLd, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE)
                . '</script>';
    }
    return implode("\n        ", $tags);
}

/** schema.org Person — lets search engines tie the site to its author. */
function person_ld(): array
{
    return [
        '@context'   => 'https://schema.org',
        '@type'      => 'Person',
        'name'       => 'Tamilselvan Madhu',
        'jobTitle'   => 'Senior Product Designer (UI/UX)',
        'url'        => SITE_URL . '/',
        'image'      => SITE_URL . '/images/222.jpg',
        'email'      => 'mailto:tamilsoft.design@gmail.com',
        'knowsAbout' => ['Product Design', 'UX Research', 'Design Systems', 'Interaction Design', 'Accessibility'],
        'sameAs'     => ['https://www.behance.net/tamilselvan5'],
    ];
}

/**
 * Image post-processing, run on every generated page:
 *  - src points at the .webp twin when optimize-images.php made a smaller one
 *    ("open full size" links follow when the original is no longer in images/);
 *  - width/height are stamped from the file so the browser reserves space
 *    before the image arrives (no layout shift);
 *  - decoding="async" keeps image decode off the critical path.
 */
function optimize_img_tags(string $html, string $root): string
{
    $html = preg_replace_callback('/\shref="(images\/[^"]+)\.(?:jpe?g|png)"/i', static function (array $m) use ($root): string {
        $original = $root . '/' . substr(trim($m[0]), 6, -1);
        return !is_file($original) && is_file($root . '/' . $m[1] . '.webp') ? ' href="' . $m[1] . '.webp"' : $m[0];
    }, $html);

    return preg_replace_callback('/<img\b[^>]*>/i', static function (array $m) use ($root): string {
        $tag = $m[0];
        if (!preg_match('/\ssrc="([^"]+)"/', $tag, $s) || preg_match('#^(https?:|data:)#', $s[1])) {
            return $tag;
        }
        $src  = $s[1];
        $file = $root . '/' . $src;

        $webp = preg_replace('/\.(jpe?g|png)$/i', '.webp', $src);
        if ($webp !== $src && is_file($root . '/' . $webp)) {
            $tag  = str_replace('src="' . $src . '"', 'src="' . $webp . '"', $tag);
            $file = $root . '/' . $webp;
        }

        if (!preg_match('/\swidth=/', $tag) && is_file($file)) {
            $size = @getimagesize($file);
            if ($size && $size[0] > 0) {
                $tag = preg_replace('/^<img\b/i', '<img width="' . $size[0] . '" height="' . $size[1] . '" data-dims', $tag);
            }
        }
        if (!preg_match('/\sdecoding=/', $tag)) {
            $tag = preg_replace('/^<img\b/i', '<img decoding="async"', $tag);
        }
        return $tag;
    }, $html);
}

/** Renders body copy where blank lines separate paragraphs. */
function paragraphs(string $text): string
{
    $out = '';
    foreach (preg_split('/\n\s*\n/', trim($text)) as $para) {
        $out .= '<p>' . nl2br(e(trim($para))) . '</p>';
    }
    return $out;
}

/**
 * A section visual.
 *
 * An entry with no 'src' renders nothing at all. A case study that shows empty
 * frames reads as unfinished, so a planned-but-unshot visual simply leaves no
 * trace on the page until its file exists.
 */
function figure(array $image): string
{
    $src = trim((string) ($image['src'] ?? ''));
    if ($src === '') {
        return '';
    }

    $ratio   = e($image['ratio'] ?? '16x9');
    $caption = e($image['caption'] ?? '');

    // The hero sits above the fold and is the largest contentful paint on the
    // page — deferring it delays the very thing the visitor is waiting for.
    // Everything further down stays lazy.
    $eager = !empty($image['eager']);
    $inner = '<img src="' . e($src) . '" alt="' . $caption . '"'
           . ($eager ? ' fetchpriority="high"' : ' loading="lazy"') . '>';

    // Dense artwork — a grid of ten screens, a full sitemap — becomes unreadable
    // once scaled into the column, so it can opt into opening at full size.
    // The frame becomes a link rather than a plain div; everything else is same.
    if (!empty($image['zoom'])) {
        $frame = '<a class="cs-figure__frame cs-figure__frame--zoom" href="' . e($src) . '"'
               . ' target="_blank" rel="noopener" aria-label="' . $caption . ' — open full size">'
               . $inner
               . '<span class="cs-figure__zoom" aria-hidden="true">View full size &#8599;</span>'
               . '</a>';
    } else {
        $frame = '<div class="cs-figure__frame">' . $inner . '</div>';
    }

    // 'flat' drops the drop shadow. A photograph of a screen already reads as an
    // object on the page; the shadow is for flat artwork that needs lifting off
    // the background, and doubling up makes the frame look pasted on.
    $mod = !empty($image['flat']) ? ' cs-figure--flat' : '';
    // 'closeup' frames the middle of the picture; the zoom link opens all of it.
    $mod .= !empty($image['closeup']) ? ' cs-figure--closeup' : '';

    return '<figure class="cs-figure cs-figure--' . $ratio . $mod . '">'
         . $frame
         . ($caption !== '' ? '<figcaption class="cs-figure__caption">' . $caption . '</figcaption>' : '')
         . '</figure>';
}

/**
 * A section's visuals. Most carry one, which keeps a steady text-image rhythm
 * down the page; a section declaring more gets all of them stacked, for the
 * cases where one shot genuinely cannot do the work of two.
 */
function section_images(array $section): string
{
    $out = '';
    foreach ($section['images'] ?? [] as $image) {
        $out .= figure($image);
    }
    return $out;
}

/** Four-quadrant brief: business goal, user goal, responsibility, deliverables. */
function brief_grid(array $brief): string
{
    $out = '<div class="cs-brief">';
    foreach ($brief as $item) {
        $out .= '<div class="cs-brief__cell">'
              . '<h3 class="cs-brief__label">' . e($item['label']) . '</h3>'
              . '<p class="cs-brief__text">' . e($item['text']) . '</p>'
              . '</div>';
    }
    return $out . '</div>';
}

/** The design challenge stated as a question, with the measures of success. */
function challenge_block(array $c): string
{
    $out = '<div class="cs-challenge">'
         . '<p class="cs-challenge__question">' . e($c['question']) . '</p>';

    if (!empty($c['text'])) {
        $out .= '<div class="cs-challenge__text cs-prose">' . paragraphs($c['text']) . '</div>';
    }

    if (!empty($c['questions'])) {
        $out .= '<h3 class="cs-challenge__label">The UX questions that followed</h3><ol class="cs-questions">';
        foreach ($c['questions'] as $q) {
            $out .= '<li>' . e($q) . '</li>';
        }
        $out .= '</ol>';
    }

    if (!empty($c['metrics'])) {
        $out .= '<h3 class="cs-challenge__label">How we would know it worked</h3><div class="cs-metrics">';
        foreach ($c['metrics'] as $m) {
            $out .= '<div class="cs-metric">'
                  . '<div class="cs-metric__value">' . e($m['value']) . '</div>'
                  . '<div class="cs-metric__label">' . e($m['label']) . '</div>'
                  . '</div>';
        }
        $out .= '</div>';
    }

    return $out . '</div>';
}

/**
 * End-to-end process map.
 *
 * Six phases shown as a connected, iterative cycle rather than a waterfall.
 * Each card carries the four things an interviewer actually probes for: the
 * objective, the key activities, the deliverables, and the single decision the
 * phase exists to answer. Beneath the cards, a feedback-loop strip and an
 * iteration band make the non-linear point explicit — the argument being that
 * UX is not "research -> UI" but a loop that keeps learning after launch.
 *
 * Phase accents come from :nth-child in CSS, so the markup stays clean and the
 * six hues can be retuned in one place.
 */
function process_map(array $p): string
{
    $out = '<div class="cs-process">';

    if (!empty($p['statement'])) {
        $out .= '<p class="cs-process__statement">' . e($p['statement']) . '</p>';
    }

    $out .= '<ol class="cs-process__phases">';
    foreach ($p['phases'] as $phase) {
        $out .= '<li class="cs-process__phase">'
              . '<div class="cs-process__phase-head">'
              . '<span class="cs-process__phase-num">' . e($phase['num']) . '</span>'
              . '<h3 class="cs-process__phase-name">' . e($phase['name']) . '</h3>'
              . '</div>';

        if (!empty($phase['objective'])) {
            $out .= '<p class="cs-process__objective">' . e($phase['objective']) . '</p>';
        }

        if (!empty($phase['activities'])) {
            $out .= '<div class="cs-process__block">'
                  . '<span class="cs-process__label">Key activities</span>'
                  . '<ul class="cs-process__tags">';
            foreach ($phase['activities'] as $a) {
                $out .= '<li>' . e($a) . '</li>';
            }
            $out .= '</ul></div>';
        }

        if (!empty($phase['deliverables'])) {
            $out .= '<div class="cs-process__block">'
                  . '<span class="cs-process__label">Deliverables</span>'
                  . '<p class="cs-process__text">' . e($phase['deliverables']) . '</p>'
                  . '</div>';
        }

        if (!empty($phase['decision'])) {
            $out .= '<div class="cs-process__decision">'
                  . '<span class="cs-process__label">Decision</span>'
                  . '<p class="cs-process__question">' . e($phase['decision']) . '</p>'
                  . '</div>';
        }

        $out .= '</li>';
    }
    $out .= '</ol>';

    if (!empty($p['loops'])) {
        $out .= '<div class="cs-process__loops">'
              . '<span class="cs-process__label">Feedback loops — where the process turns back on itself</span>'
              . '<ul class="cs-process__looplist">';
        foreach ($p['loops'] as $loop) {
            $out .= '<li><span class="cs-process__loop-from">' . e($loop['from']) . '</span>'
                  . '<span class="cs-process__loop-arrow" aria-hidden="true">&#8630;</span>'
                  . '<span class="cs-process__loop-to">' . e($loop['to']) . '</span></li>';
        }
        $out .= '</ul></div>';
    }

    if (!empty($p['cycle'])) {
        $out .= '<div class="cs-process__cycle">'
              . '<span class="cs-process__cycle-loop" aria-hidden="true">&#8635;</span>'
              . '<span class="cs-process__cycle-text">' . e($p['cycle']) . '</span>'
              . '</div>';
    }

    if (!empty($p['tools'])) {
        $out .= '<div class="cs-process__tools">'
              . '<span class="cs-process__label">Tools &amp; methods, in support of the thinking</span>'
              . '<ul class="cs-process__toollist">';
        foreach ($p['tools'] as $t) {
            $out .= '<li>' . e($t) . '</li>';
        }
        $out .= '</ul></div>';
    }

    return $out . '</div>';
}

/**
 * Journey map.
 *
 * Opens with the emotional curve, because that is the finding a journey map
 * exists to deliver: where the experience dips, and how far. The line is drawn
 * from the same mood values the cards below carry, so the chart cannot drift
 * out of sync with the detail — both read the one source.
 *
 * The polyline is SVG with a non-scaling stroke so it stretches to any width
 * without thickening; the dots are positioned in CSS over it, because a circle
 * inside a non-uniformly scaled viewBox would render as an ellipse.
 */
function journey_map(array $stages): string
{
    // y is a percentage down the plot: lower value = better experience.
    $levels = [
        'neutral'  => ['y' => 26, 'label' => 'Steady', 'color' => '#1a7f4b'],
        'low'      => ['y' => 58, 'label' => 'Strained', 'color' => '#d8a33c'],
        'critical' => ['y' => 88, 'label' => 'Highest risk', 'color' => '#c0362c'],
    ];

    $count = count($stages);
    if ($count === 0) {
        return '';
    }

    // Build the polyline in a 1000-wide viewBox, one column per stage. The
    // line takes each stage's colour as it passes through its point.
    $points = [];
    $stops  = '';
    foreach (array_values($stages) as $i => $s) {
        $mood = $s['mood'] ?? 'neutral';
        $y    = ($levels[$mood] ?? $levels['neutral'])['y'];
        $x    = round((($i + 0.5) / $count) * 1000, 1);
        $points[] = $x . ',' . $y;
        $stops   .= '<stop offset="' . round($i / max(1, $count - 1) * 100) . '%" stop-color="' . ($levels[$mood] ?? $levels['neutral'])['color'] . '"/>';
    }

    $out = '<div class="cs-journey">';

    /* --- Emotional curve ------------------------------------------------- */

    $out .= '<figure class="cs-jchart">'
          . '<figcaption class="cs-jchart__caption">How the experience feels, stage by stage</figcaption>'
          . '<div class="cs-jchart__plot">'
          . '<div class="cs-jchart__bands" aria-hidden="true">'
          . '<span class="cs-jchart__band"><em>Steady</em></span>'
          . '<span class="cs-jchart__band"><em>Strained</em></span>'
          . '<span class="cs-jchart__band"><em>Highest risk</em></span>'
          . '</div>'
          . '<svg class="cs-jchart__svg" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">'
          . '<polyline points="' . implode(' ', $points) . '" fill="none" stroke="url(#jgrad)" stroke-width="2.5"'
          . ' vector-effect="non-scaling-stroke" stroke-linecap="round" stroke-linejoin="round" />'
          . '<defs><linearGradient id="jgrad" x1="0" y1="0" x2="1" y2="0">'
          . $stops . '</linearGradient></defs>'
          . '</svg>';

    foreach (array_values($stages) as $i => $s) {
        $mood = $s['mood'] ?? 'neutral';
        $lvl  = $levels[$mood] ?? $levels['neutral'];
        $left = round((($i + 0.5) / $count) * 100, 3);

        $out .= '<span class="cs-jchart__dot cs-jchart__dot--' . e($mood) . '"'
              . ' style="left:' . $left . '%; top:' . $lvl['y'] . '%;">'
              . '<span class="cs-jchart__tip">' . e($s['stage']) . ' &middot; ' . e($lvl['label']) . '</span>'
              . '</span>';
    }

    $out .= '</div></figure>';

    /* --- Stage cards ------------------------------------------------------ */

    $out .= '<div class="cs-journey__track">';

    foreach (array_values($stages) as $i => $s) {
        $mood = $s['mood'] ?? 'neutral';
        $lvl  = $levels[$mood] ?? $levels['neutral'];

        $out .= '<article class="cs-journey__stage cs-journey__stage--' . e($mood) . '">'
              . '<div class="cs-journey__head">'
              . '<span class="cs-journey__step">' . str_pad((string) ($i + 1), 2, '0', STR_PAD_LEFT) . '</span>'
              . '<h3 class="cs-journey__title">' . e($s['stage']) . '</h3>'
              . '</div>'
              . '<span class="cs-journey__mood"><span class="cs-journey__mood-dot" aria-hidden="true"></span>' . e($lvl['label']) . '</span>'
              . '<p class="cs-journey__action">' . e($s['action']) . '</p>'
              . '<blockquote class="cs-journey__thought">' . e($s['thought']) . '</blockquote>'
              // Pain red, opportunity green — the same language the problem →
              // solution block below this section uses, so a reader learns the
              // colour code once and it holds for the rest of the case study.
              . '<div class="cs-journey__row cs-journey__row--pain">'
              . '<span class="cs-journey__label">Pain point</span><p>' . e($s['pain']) . '</p></div>'
              . '<div class="cs-journey__row cs-journey__row--gain">'
              . '<span class="cs-journey__label">Opportunity</span><p>' . e($s['chance']) . '</p></div>'
              . '</article>';
    }

    return $out . '</div></div>';
}
/**
 * Design-system collage.
 *
 * Masonry columns rather than a uniform grid: the source pages range from 1.83
 * to 0.38 in aspect, and forcing those into equal tiles would crop the tall
 * specification sheets to nothing. Each tile shows the top of its page — where
 * the title and first content sit — and links to the full export.
 */
function ds_collage(array $pages, string $dir): string
{
    $tiles = [];

    foreach ($pages as $p) {
        $file  = e($p['file']);
        $title = e($p['title']);

        $tiles[] = '<a class="cs-ds__tile" href="' . $dir . '/' . $file . '" target="_blank" rel="noopener"'
                 . ' aria-label="' . $title . ' — open full page">'
                 . '<img src="' . $dir . '/thumbs/' . $file . '" alt="" loading="lazy">'
                 . '<span class="cs-ds__title">' . $title . '</span>'
                 . '</a>';
    }

    // The first six show the idea; the rest are there for whoever wants them.
    $first = '<div class="cs-ds">' . implode('', array_slice($tiles, 0, 6)) . '</div>';
    $rest  = array_slice($tiles, 6);
    return $first . ($rest ? fold('<div class="cs-ds">' . implode('', $rest) . '</div>', 'See the other ' . count($rest) . ' style guide pages') : '');
}

/**
 * Information architecture.
 *
 * Rendered from the structure rather than embedded as an export: a 30-module
 * sitemap shrunk to fit a phone screen is unreadable, whereas this reflows into
 * a stack. Sign-in is drawn as the hinge because that is what it is — the two
 * sides below it are organised on opposite principles.
 */
function ia_map(array $ia): string
{
    $node = static function (array $n): string {
        $out = '<div class="cs-ia__node"><h4 class="cs-ia__node-title">' . e($n['title']) . '</h4>';
        if (!empty($n['items'])) {
            $out .= '<ul>';
            foreach ($n['items'] as $i) {
                $out .= '<li>' . e($i) . '</li>';
            }
            $out .= '</ul>';
        }
        return $out . '</div>';
    };

    $out = '<div class="cs-ia">';

    if (!empty($ia['entry'])) {
        $out .= '<div class="cs-ia__entry"><span>' . e($ia['entry']) . '</span></div>';
    }

    foreach ($ia['sides'] as $side) {
        $out .= '<section class="cs-ia__side">'
              . '<header class="cs-ia__role">'
              . '<h3>' . e($side['role']) . '</h3>'
              . (!empty($side['summary']) ? '<p>' . e($side['summary']) . '</p>' : '')
              . '</header>';

        if (!empty($side['feature'])) {
            $out .= '<div class="cs-ia__feature">' . $node($side['feature']) . '</div>';
        }

        if (!empty($side['modules'])) {
            $out .= '<div class="cs-ia__modules">';
            foreach ($side['modules'] as $m) {
                $out .= $node($m);
            }
            $out .= '</div>';
        }

        if (!empty($side['columns'])) {
            $out .= '<div class="cs-ia__columns">';
            foreach ($side['columns'] as $col) {
                $out .= '<div class="cs-ia__column cs-ia__column--' . e($col['tone']) . '">'
                      . '<div class="cs-ia__column-label">' . e($col['label']) . '</div>';
                foreach ($col['nodes'] as $n) {
                    $out .= $node($n);
                }
                $out .= '</div>';
            }
            $out .= '</div>';
        }

        $out .= '</section>';
    }

    if (!empty($ia['shared'])) {
        $out .= '<div class="cs-ia__shared">'
              . '<div class="cs-ia__node">'
              . '<h4 class="cs-ia__node-title">' . e($ia['shared']['title']) . '</h4>'
              . (!empty($ia['shared']['note']) ? '<p class="cs-ia__shared-note">' . e($ia['shared']['note']) . '</p>' : '')
              . '<ul>';
        foreach ($ia['shared']['items'] as $i) {
            $out .= '<li>' . e($i) . '</li>';
        }
        $out .= '</ul></div></div>';
    }

    return $out . '</div>';
}

/**
 * End-to-end user flow.
 *
 * Drawn as a single spine: nodes stacked vertically, each joined to the one
 * above by a generated connector, so inserting or removing a step can never
 * leave a stranded arrow. Where the flow branches, the connector splits into a
 * real fork rather than repeating a straight arrow per column.
 *
 * The branch geometry needs to know how many ways it divides, so the count is
 * passed to CSS as --uf-n and the horizontal rule is inset by half a column at
 * each end — landing it exactly on the first and last child centres.
 */
function user_flow(array $flow): string
{
    $out = '<section class="cs-uf">'
         . '<header class="cs-uf__head">'
         . '<span class="cs-uf__actor">' . e($flow['actor']) . '</span>'
         . (!empty($flow['summary']) ? '<p>' . e($flow['summary']) . '</p>' : '')
         . '</header>'
         . '<div class="cs-uf__body">';

    foreach ($flow['steps'] as $step) {
        switch ($step['type'] ?? 'step') {

            case 'terminator':
                $kind = e($step['kind'] ?? 'start');
                $out .= '<div class="cs-uf__node cs-uf__terminator cs-uf__terminator--' . $kind . '">'
                      . e($step['title']) . '</div>';
                break;

            case 'decision':
                $n = max(1, count($step['answers']));
                $out .= '<div class="cs-uf__decision">'
                      // Inner span is counter-rotated; without an element to
                      // target, the label inherits the 45deg and reads at an
                      // angle.
                      . '<span class="cs-uf__diamond"><span>' . e($step['title']) . '</span></span>'
                      . '<div class="cs-uf__fork" style="--uf-n:' . $n . '">';
                foreach ($step['answers'] as $a) {
                    $key = preg_replace('/[^a-z]/', '', strtolower($a['answer']));
                    $out .= '<div class="cs-uf__answer cs-uf__answer--' . $key . '">'
                          . '<span class="cs-uf__badge">' . e($a['answer']) . '</span>'
                          . '<span class="cs-uf__answer-text">' . e($a['goes']) . '</span>'
                          . '</div>';
                }
                $out .= '</div></div>';
                break;

            case 'parallel':
                $n = max(1, count($step['tracks']));
                $out .= '<div class="cs-uf__parallel">';
                if (!empty($step['title'])) {
                    $out .= '<span class="cs-uf__parallel-label">' . e($step['title']) . '</span>';
                }
                $out .= '<div class="cs-uf__fork cs-uf__fork--tracks" style="--uf-n:' . $n . '">';
                foreach ($step['tracks'] as $track) {
                    $out .= '<div class="cs-uf__track cs-uf__track--' . e($track['tone']) . '">'
                          . '<span class="cs-uf__track-label">' . e($track['label']) . '</span>'
                          . '<div class="cs-uf__track-steps">';
                    foreach ($track['steps'] as $ts) {
                        $out .= '<span class="cs-uf__track-step">' . e($ts) . '</span>';
                    }
                    $out .= '</div></div>';
                }
                $out .= '</div></div>';
                break;

            default:
                $out .= '<div class="cs-uf__node cs-uf__step">' . e($step['title']) . '</div>';
        }
    }

    return $out . '</div></section>';
}
/**
 * Project brief — a definition list of what was asked for and what bounded it.
 * Rows rather than cards: these are reference facts a reader scans, not points
 * being argued, and a scannable left column beats four equal-weight tiles.
 */
function brief_table(array $rows): string
{
    $out = '<dl class="cs-briefrows">';
    foreach ($rows as $row) {
        $out .= '<div class="cs-briefrows__row">'
              . '<dt class="cs-briefrows__label">' . e($row['label']) . '</dt>'
              . '<dd class="cs-briefrows__value">';

        if (!empty($row['items'])) {
            $out .= '<ul>';
            foreach ($row['items'] as $item) {
                $out .= '<li>' . e($item) . '</li>';
            }
            $out .= '</ul>';
        } else {
            $out .= '<p>' . e($row['text'] ?? '') . '</p>';
        }

        $out .= '</dd></div>';
    }
    return $out . '</dl>';
}

/**
 * Empathy map — the four classic quadrants plus pains and gains.
 *
 * Quadrants are a 2x2 on wide screens so the opposing pairs (says/does,
 * thinks/feels) sit next to each other the way the method intends; pains and
 * gains run beneath as a contrasting pair.
 */
function empathy_map(array $map): string
{
    $quadrants = [
        'says'   => 'Says',
        'thinks' => 'Thinks',
        'does'   => 'Does',
        'feels'  => 'Feels',
    ];

    $out = '<div class="cs-empathy">';

    if (!empty($map['subject'])) {
        $out .= '<p class="cs-empathy__subject">' . e($map['subject']) . '</p>';
    }

    $out .= '<div class="cs-empathy__grid">';
    foreach ($quadrants as $key => $label) {
        if (empty($map[$key])) {
            continue;
        }
        $out .= '<div class="cs-empathy__cell cs-empathy__cell--' . $key . '">'
              . '<h4 class="cs-empathy__label">' . e($label) . '</h4><ul>';
        foreach ($map[$key] as $item) {
            $out .= '<li>' . e($item) . '</li>';
        }
        $out .= '</ul></div>';
    }
    $out .= '</div>';

    $out .= '<div class="cs-empathy__split">';
    foreach ([['pains', 'Pains'], ['gains', 'Gains']] as [$key, $label]) {
        if (empty($map[$key])) {
            continue;
        }
        $out .= '<div class="cs-empathy__band cs-empathy__band--' . $key . '">'
              . '<h4 class="cs-empathy__label">' . e($label) . '</h4><ul>';
        foreach ($map[$key] as $item) {
            $out .= '<li>' . e($item) . '</li>';
        }
        $out .= '</ul></div>';
    }
    $out .= '</div>';

    return $out . '</div>';
}

/**
 * Problem → solution, paired per user.
 *
 * Each row reads across: a frustration on the left, the thing that answered it
 * on the right. The columns are labelled once per person on wide screens; when
 * the rows stack, each cell shows its own label instead.
 */
function needs_grid(array $groups): string
{
    $out = '<div class="cs-needs">';

    foreach ($groups as $g) {
        // Label arrives as "Name — Role, detail".
        $parts = array_map('trim', explode('—', $g['user'], 2));

        $out .= '<section class="cs-needs__group">'
              . '<h3 class="cs-needs__name">' . e($parts[0])
              . (!empty($parts[1]) ? ' <span class="cs-needs__role">' . e($parts[1]) . '</span>' : '')
              . '</h3>'
              . '<div class="cs-needs__head" aria-hidden="true"><span>What was wrong</span><span>What we shipped</span></div>';

        foreach ($g['pairs'] as $pair) {
            $out .= '<div class="cs-needs__pair">'
                  . '<div class="cs-needs__problem"><span class="cs-needs__tag">What was wrong</span><p>' . e($pair['problem']) . '</p></div>'
                  . '<div class="cs-needs__solution"><span class="cs-needs__tag">What we shipped</span><p>' . e($pair['solution']) . '</p></div>'
                  . '</div>';
        }

        $out .= '</section>';
    }

    return $out . '</div>';
}
/** Impact split by who it landed for — the business, and the people using it. */
function impact_grid(array $groups): string
{
    $out = '<div class="cs-impact">';
    foreach ($groups as $g) {
        $out .= '<div class="cs-impact__col"><h3 class="cs-impact__label">' . e($g['label']) . '</h3><ul>';
        foreach ($g['items'] as $item) {
            $out .= '<li>' . e($item) . '</li>';
        }
        $out .= '</ul></div>';
    }
    return $out . '</div>';
}

/** Closing lessons as titled cards rather than another run of prose. */
function learnings_grid(array $items): string
{
    $out = '<div class="cs-learnings">';
    foreach ($items as $l) {
        $out .= '<div class="cs-learning">'
              . '<h3 class="cs-learning__title">' . e($l['title']) . '</h3>'
              . '<p class="cs-learning__text">' . e($l['text']) . '</p>'
              . '</div>';
    }
    return $out . '</div>';
}

function stats_grid(array $stats): string
{
    $out = '<div class="cs-stats">';
    foreach ($stats as $stat) {
        $out .= '<div class="cs-stat">'
              . '<div class="cs-stat__value">' . e($stat['value']) . '</div>'
              . '<div class="cs-stat__label">' . e($stat['label']) . '</div>'
              . '</div>';
    }
    return $out . '</div>';
}

/**
 * Persona cards.
 *
 * Carries the demographic strip (age / occupation / location) from the research
 * deliverable, plus a 'role' tag so it is clear which side of the marketplace a
 * persona sits on — the platform serves two, and the goals only make sense once
 * you know which one you are reading.
 */
function personas(array $people): string
{
    $out = '<div class="cs-personas">';

    foreach ($people as $p) {
        $out .= '<article class="cs-persona">';

        if (!empty($p['role'])) {
            $out .= '<span class="cs-persona__role">' . e($p['role']) . '</span>';
        }

        $out .= '<div class="cs-persona__head">'
              . '<span class="cs-persona__avatar" aria-hidden="true">' . e(mb_substr($p['name'], 0, 1)) . '</span>'
              . '<div><h3 class="cs-persona__name">' . e($p['name']) . '</h3>'
              . (!empty($p['context']) ? '<p class="cs-persona__context">' . e($p['context']) . '</p>' : '')
              . '</div></div>';

        $facts = array_filter([
            'Age'        => $p['age'] ?? '',
            'Occupation' => $p['occupation'] ?? '',
            'Location'   => $p['location'] ?? '',
        ], static fn($v) => $v !== '');

        if ($facts) {
            $out .= '<dl class="cs-persona__facts">';
            foreach ($facts as $label => $value) {
                $out .= '<div><dt>' . e($label) . '</dt><dd>' . e($value) . '</dd></div>';
            }
            $out .= '</dl>';
        }

        foreach ([['Goals', $p['goals'] ?? []], ['Frustrations', $p['frustrations'] ?? []]] as [$label, $items]) {
            if ($items) {
                $out .= '<div class="cs-persona__group cs-persona__group--' . strtolower($label) . '">'
                      . '<h4 class="cs-persona__label">' . e($label) . '</h4><ul>';
                foreach ($items as $i) {
                    $out .= '<li>' . e($i) . '</li>';
                }
                $out .= '</ul></div>';
            }
        }

        $out .= '</article>';
    }

    return $out . '</div>';
}

/**
 * Folds a block behind a native <details> toggle. A null label leaves the
 * block open, so a section only folds what its data asks to fold.
 */
function fold(string $html, ?string $label): string
{
    if ($label === null || $label === '' || $html === '') {
        return $html;
    }
    return '<details class="cs-fold">'
         . '<summary class="cs-fold__summary"><span>' . e($label) . '</span><span class="cs-fold__icon" aria-hidden="true"></span></summary>'
         . '<div class="cs-fold__body">' . $html . '</div>'
         . '</details>';
}

/**
 * The chapter menu: a sticky side list on wide screens, a sticky bar with a
 * "Chapters" button below 1100px. Grouped by the sections' 'part' names.
 */
function chapter_menu(array $sections, bool $overview): string
{
    $groups = [];
    foreach ($sections as $s) {
        if (!$groups || !empty($s['part'])) {
            $groups[] = ['name' => $s['part'] ?? '', 'sections' => []];
        }
        $groups[count($groups) - 1]['sections'][] = $s;
    }

    $out = '<nav class="cs-toc" aria-label="Chapters">'
         . '<button class="cs-toc__toggle" type="button" aria-expanded="false" aria-controls="cs-toc-list">'
         . '<span class="cs-toc__now">' . ($overview ? 'Overview' : e($sections[0]['title'])) . '</span>'
         . '<span class="cs-toc__hint">Chapters <svg width="12" height="8" viewBox="0 0 12 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg></span>'
         . '</button>'
         . '<ul class="cs-toc__list" id="cs-toc-list">';
    if ($overview) {
        $out .= '<li class="cs-toc__part"><a class="cs-toc__name" href="#overview">Overview</a></li>';
    }
    foreach ($groups as $g) {
        $out .= '<li class="cs-toc__part' . ($g['name'] === '' ? ' is-flat' : '') . '">';
        if ($g['name'] !== '') {
            $out .= '<a class="cs-toc__name" href="#section-' . e($g['sections'][0]['number']) . '">' . e($g['name']) . '</a>';
        }
        $out .= '<ul>';
        foreach ($g['sections'] as $s) {
            $out .= '<li><a class="cs-toc__link" href="#section-' . e($s['number']) . '">' . e($s['title']) . '</a></li>';
        }
        $out .= '</ul></li>';
    }
    return $out . '</ul></nav>';
}

/** The project in three beats: what was asked, what it really was, what changed. */
function casefile_block(array $c): string
{
    $out = '<section class="cs-casefile" id="casefile" data-px-say="The short version, in three beats. The rest of the page is the long version.">'
         . '<div class="cs-container"><div class="cs-casefile__card">'
         . '<p class="cs-casefile__eyebrow">The case file</p>'
         . '<div class="cs-casefile__grid">'
         . '<div class="cs-casefile__col"><span class="cs-casefile__k">What was asked</span><p class="cs-casefile__asked">' . e($c['asked']) . '</p></div>'
         . '<div class="cs-casefile__col"><span class="cs-casefile__k">What it really was</span><p class="cs-casefile__meant">' . e($c['meant']) . '</p></div>'
         . '<div class="cs-casefile__col"><span class="cs-casefile__k">What changed</span><ul class="cs-casefile__list">';
    foreach ($c['changed'] as $item) {
        $out .= '<li>' . e($item) . '</li>';
    }
    return $out . '</ul></div></div></div></div></section>';
}

/**
 * Settings for assets/scripts/pixel.js on a case-study page, built from the
 * project data: tour stops from sections marked 'tour', chat answers from
 * sections with 'ask'. See the 'pixel' notes in the eProcurement entry.
 */
function pixel_config(array $p): string
{
    $px   = $p['pixel'] ?? [];
    $tour = [];
    if (!empty($p['casefile'])) {
        $tour[] = ['#casefile', 'Welcome to the tour! The short version first: what was asked, what it really was, what changed.'];
    }
    $intents = [];
    foreach ($p['sections'] ?? [] as $s) {
        $target = '#section-' . $s['number'];
        if (!empty($s['tour']) && !empty($s['say'])) {
            $tour[] = [$target, $s['say']];
        }
        if (!empty($s['ask'])) {
            $intents[] = [
                'id'     => 'cs-' . $s['number'],
                'chip'   => $s['ask']['chip'] ?? null,
                'keys'   => $s['ask']['keys'],
                'answer' => $s['ask']['answer'],
                'target' => $target,
            ];
        }
    }
    $tour[] = ['.cs-cta', 'That’s the tour! Want me to copy the email so you can ask for a walkthrough?'];

    // "Other work?" from inside a case study points back to the index.
    $intents[] = [
        'id'     => 'other-work',
        'keys'   => ['best', 'best project', 'other project', 'other work', 'projects', 'portfolio', 'more work'],
        'answer' => 'This is the one full case study so far — the other projects are best walked through in person. See <a href="projects.html">all projects →</a>',
    ];

    $cfg = [
        'page'      => 'case',
        'greet'     => $px['greet'] ?? null,
        'chatHello' => $px['chatHello'] ?? null,
        'offset'    => 90,
        'hero'      => '.cs-hero__title',
        'heroWord'  => $px['hero_word'] ?? null,
        'heroHost'  => '.cs-hero',
        'frames'    => '.cs-figure__frame',
        // What Albus can walk on: the visible tops of these.
        'platforms' => '.cs-hero__shot, .cs-chapter--part, .cs-cta',
        // The floor he walks is the bottom-right corner, so he never covers the text.
        'corner'    => 150,
        'tour'      => $tour,
        'intents'   => $intents,
    ];
    $cfg = array_filter($cfg, static fn($v) => $v !== null && $v !== '');

    return json_encode($cfg, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS);
}

/* ==========================================================================
   Page templates
   ========================================================================== */

function render_work(string $slug): string
{
    $projects = projects_data();
    $project  = $projects[$slug] ?? null;
    $pageTitle = $project
        ? $project['title'] . ' — Case Study | Tamilselvan Madhu'
        : 'Project not found | Tamilselvan Madhu';

    ob_start();
    ?>
<!DOCTYPE html>
<html class="no-js" lang="en">
    <head>
        <meta charset="utf-8">
        <title><?php echo e($pageTitle); ?></title>
        <meta name="description" content="<?php echo e($project['subtitle'] ?? 'Case study'); ?>">
        <?php if ($project) { echo head_meta($pageTitle, $project['subtitle'] ?? 'Case study', 'work-' . $slug, $project['card_image'] ?? 'images/222.jpg', 'article', ['@context' => 'https://schema.org', '@type' => 'CreativeWork', 'name' => $project['title'], 'description' => $project['subtitle'] ?? '', 'image' => SITE_URL . '/' . ($project['card_image'] ?? 'images/222.jpg'), 'url' => SITE_URL . '/work-' . $slug, 'author' => person_ld()]); } ?>
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="icon" type="image/png" href="images/favicon.png">
        <link rel="stylesheet" href="<?php echo e(asset('assets/css/framework/bootstrap.min.css')); ?>">
        <!--Case bundle: fonts, theme, custom and case-study styles in load order-->
        <link rel="stylesheet" href="<?php echo e(asset('assets/css/app.css')); ?>">
        <!--Albus: the design pup, interaction effects and case-study additions-->
        <link rel="stylesheet" href="<?php echo e(asset('assets/css/pixel.css')); ?>">
        <!--UI/UX pass: focus, contrast, touch targets, mobile layout, reduced motion-->
        <link rel="stylesheet" href="<?php echo e(asset('assets/css/ux-upgrade.css')); ?>">
        <!--Case study page layout-->
        <link rel="stylesheet" href="<?php echo e(asset('assets/css/case.css')); ?>">
        <!--Loading screen: hide the page before first paint (see preload_script)-->
        <?php echo preload_script(); ?>
    </head>

    <body class="cs-body cs-case">

        <!--Reading progress-->
        <div class="cs-progress" aria-hidden="true"><span></span></div>


        <!--Navbar-->
        <header class="cs-navbar">
            <div class="cs-navbar__inner">
                <a class="cs-navbar__logo" href="index.php"><img src="images/white.png" alt="Tamilsoft"></a>
                <a class="cs-navbar__back" href="projects.php">
                    <svg class="cs-navbar__back-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 8H2M7 3L2 8l5 5"/></svg>
                    <span>All work</span>
                </a>
            </div>
        </header>

<?php if ($project === null) : ?>

        <main class="cs-main">
            <div class="cs-container cs-notfound">
                <h1>Project not found</h1>
                <p>That case study doesn&rsquo;t exist &mdash; it may have moved or not be published yet.</p>
                <a class="vlt-btn vlt-btn--primary" href="index.php"><span class="vlt-btn__text">Back to portfolio</span></a>
            </div>
        </main>

<?php else : ?>

        <main class="cs-main">

            <!--Title-->
            <section class="cs-hero">
                <div class="cs-hero__pattern" aria-hidden="true"></div>
                <div class="cs-container">
                    <?php
                    $heroShot = $project['hero_shot'] ?? $project['hero_image'] ?? '';
                    ?>
                    <div class="cs-hero__grid<?php echo $heroShot === '' ? ' cs-hero__grid--plain' : ''; ?>">
                        <div class="cs-hero__text">
                            <?php if (!empty($project['is_placeholder'])) : ?>
                                <div class="cs-draft">
                                    <strong>Sample case study</strong>
                                    <span>Placeholder content for layout &mdash; not real project work.</span>
                                </div>
                            <?php endif; ?>
                            <div class="cs-hero__meta">
                                <span class="cs-hero__category"><?php echo e($project['category']); ?></span>
                                <span class="cs-hero__year"><?php echo e($project['year']); ?></span>
                                <?php /* Filled in after rendering, from the page's own word count. */ ?>
                                <span class="cs-hero__year">{{READ_MIN}} min read</span>
                            </div>
                            <h1 class="cs-hero__title"><?php echo e($project['title']); ?></h1>
                            <p class="cs-hero__subtitle"><?php echo e($project['subtitle']); ?></p>
                        </div>
                        <?php if ($heroShot !== '') : ?>
                        <div class="cs-hero__shot">
                            <img src="<?php echo e($heroShot); ?>" alt="<?php echo e($project['hero_shot_alt'] ?? $project['hero_caption'] ?? $project['title']); ?>" fetchpriority="high" decoding="sync">
                        </div>
                        <?php endif; ?>
                    </div>
                    <?php if (!empty($project['stats'])) : ?>
                        <?php echo stats_grid($project['stats']); ?>
                    <?php endif; ?>
                </div>
            </section>

            <!--Facts-->
            <section class="cs-facts">
                <div class="cs-container">
                    <div class="cs-facts__grid">
                        <?php foreach ($project['meta'] as $label => $value) : ?>
                        <div class="cs-fact">
                            <div class="cs-fact__label"><?php echo e($label); ?></div>
                            <div class="cs-fact__value"><?php echo e($value); ?></div>
                        </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </section>

            <!--Case file-->
            <?php if (!empty($project['casefile'])) : ?>
                <?php echo casefile_block($project['casefile']); ?>
            <?php endif; ?>

            <!--The read: chapter menu beside the chapters-->
            <div class="cs-container cs-read">
                <?php if (!empty($project['sections'])) { echo chapter_menu($project['sections'], !empty($project['overview'])); } ?>

                <div class="cs-read__body">

                <?php if (!empty($project['overview'])) : ?>
                <section class="cs-chapter cs-chapter--overview" id="overview">
                    <h2 class="cs-section__title">Overview</h2>
                    <div class="cs-prose"><?php echo paragraphs($project['overview']); ?></div>
                    <?php if (!empty($project['brief'])) { echo brief_grid($project['brief']); } ?>
                </section>
                <?php endif; ?>

            <!--Chapters-->
            <?php foreach ($project['sections'] as $section) : ?>
            <?php $folds = $section['fold'] ?? []; ?>
            <section class="cs-chapter<?php echo !empty($section['part']) ? ' cs-chapter--part' : ''; ?>" id="section-<?php echo e($section['number']); ?>"<?php if (!empty($section['say'])) : ?> data-px-say="<?php echo e($section['say']); ?>"<?php endif; ?>>

                    <?php if (!empty($section['part'])) : ?>
                        <p class="cs-chapter__part"><?php echo e($section['part']); ?></p>
                    <?php endif; ?>

                    <?php /* The chapter's point is the headline; its plain name is the label above. */ ?>
                    <?php if (!empty($section['lead'])) : ?>
                        <h2 class="cs-section__title"><span class="cs-chapter__label"><?php echo e($section['title']); ?></span> <?php echo e($section['lead']); ?></h2>
                    <?php else : ?>
                        <h2 class="cs-section__title"><?php echo e($section['title']); ?></h2>
                    <?php endif; ?>

                    <?php if (!empty($section['body'])) : ?>
                        <div class="cs-prose"><?php echo paragraphs($section['body']); ?></div>
                    <?php endif; ?>

                    <?php if (!empty($section['personas'])) : ?>
                        <?php echo fold(personas($section['personas']), $folds['personas'] ?? null); ?>
                    <?php endif; ?>

                    <?php if (!empty($section['brief_table'])) : ?>
                        <?php echo fold(brief_table($section['brief_table']), $folds['brief_table'] ?? null); ?>
                    <?php endif; ?>

                    <?php if (!empty($section['challenge'])) : ?>
                        <?php echo challenge_block($section['challenge']); ?>
                    <?php endif; ?>

                    <?php if (!empty($section['process'])) : ?>
                        <?php echo fold(process_map($section['process']), $folds['process'] ?? null); ?>
                    <?php endif; ?>

                    <?php if (!empty($section['needs'])) : ?>
                        <?php echo needs_grid($section['needs']); ?>
                    <?php endif; ?>

                    <?php if (!empty($section['empathy'])) : ?>
                        <?php echo fold(empathy_map($section['empathy']), $folds['empathy'] ?? null); ?>
                    <?php endif; ?>

                    <?php if (!empty($section['ia'])) : ?>
                        <?php echo fold(ia_map($section['ia']), $folds['ia'] ?? null); ?>
                    <?php endif; ?>

                    <?php if (!empty($section['userflows'])) : ?>
                        <?php
                        $ufHtml = '<div class="cs-uf-set">';
                        foreach ($section['userflows'] as $uf) {
                            $ufHtml .= user_flow($uf);
                        }
                        echo fold($ufHtml . '</div>', $folds['userflows'] ?? null);
                        ?>
                    <?php endif; ?>

                    <?php if (!empty($section['flow'])) : ?>
                        <?php echo flow_diagram($section['flow']); ?>
                    <?php endif; ?>

                    <?php if (!empty($section['journey'])) : ?>
                        <?php echo fold(journey_map($section['journey']), $folds['journey'] ?? null); ?>
                    <?php endif; ?>

                    <?php if (!empty($section['collage'])) : ?>
                        <?php echo ds_collage($section['collage']['pages'], $section['collage']['dir']); ?>
                    <?php endif; ?>

                    <?php if (!empty($section['stats_repeat']) && !empty($project['stats'])) : ?>
                        <?php echo stats_grid($project['stats']); ?>
                    <?php endif; ?>

                    <?php if (!empty($section['impact'])) : ?>
                        <?php echo fold(impact_grid($section['impact']), $folds['impact'] ?? null); ?>
                    <?php endif; ?>

                    <?php if (!empty($section['learnings'])) : ?>
                        <?php echo learnings_grid($section['learnings']); ?>
                    <?php endif; ?>

                    <?php if (!empty($section['list'])) : ?>
                        <?php
                        $listHtml = '<div class="cs-callout">';
                        if (!empty($section['list_title'])) {
                            $listHtml .= '<h3 class="cs-callout__title">' . e($section['list_title']) . '</h3>';
                        }
                        // "Term — explanation" items line up as two columns.
                        $terms = array_filter($section['list'], static fn($i) => preg_match('/^.{3,32} — /u', $i)) === $section['list'];
                        $listHtml .= '<ul class="cs-callout__list' . ($terms ? ' cs-callout__list--terms' : '') . '">';
                        foreach ($section['list'] as $item) {
                            if ($terms) {
                                [$term, $text] = explode(' — ', $item, 2);
                                $listHtml .= '<li><strong>' . e($term) . '</strong><span class="cs-callout__dash"> — </span><span>' . e($text) . '</span></li>';
                            } else {
                                $listHtml .= '<li>' . e($item) . '</li>';
                            }
                        }
                        echo fold($listHtml . '</ul></div>', $folds['list'] ?? null);
                        ?>
                    <?php endif; ?>

                    <?php if (!empty($section['images'])) : ?>
                        <div class="cs-gallery"><?php echo section_images($section); ?></div>
                    <?php endif; ?>

            </section>
            <?php endforeach; ?>

                </div>
            </div>

            <!--Closing-->
            <section class="cs-cta">
                <div class="cs-container">
                    <h2 class="cs-cta__title"><?php echo e($project['closing']['title'] ?? 'Interested in the detail behind this?'); ?></h2>
                    <p class="cs-cta__text"><?php echo e($project['closing']['text'] ?? 'I’m happy to walk through the process, the trade-offs and the parts that didn’t work first time.'); ?></p>
                    <div class="cs-cta__actions">
                        <a class="vlt-btn vlt-btn--primary" href="index.php#Contact"><span class="vlt-btn__text">Get in touch</span></a>
                        <a class="cs-cta__secondary" href="projects.php">View all work</a>
                    </div>
                    <div class="cs-cta__links">
                        <a href="mailto:tamilsoft.design@gmail.com">tamilsoft.design@gmail.com</a>
                        <span aria-hidden="true">/</span>
                        <a href="tel:+919786688777">+91 97866 88777</a>
                        <span aria-hidden="true">/</span>
                        <a href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener">Behance</a>
                        <span aria-hidden="true">/</span>
                        <a href="https://www.linkedin.com/in/tamilselvan-madhu-8116ba178/" target="_blank" rel="noopener">LinkedIn</a>
                    </div>
                </div>
            </section>

        </main>

<?php endif; ?>

        <footer class="cs-footer">
            <div class="cs-container">
                <div class="cs-footer__main">
                    <div class="cs-footer__brand">
                        <img class="cs-footer__logo" src="images/white.png" alt="Tamilsoft">
                        <p class="cs-footer__tagline">Senior Product Designer — scalable B2B, B2C and B2G products across FinTech, Government and AI.</p>
                    </div>
                    <?php /* Column labels are spans, not headings: the theme colours every
                             h1-h6 dark, and adding four more headings would clutter the
                             document outline for no gain. The nav landmarks carry the
                             accessible names instead. */ ?>
                    <div class="cs-footer__nav">
                        <nav class="cs-footer__col" aria-label="Explore">
                            <span class="cs-footer__label">Explore</span>
                            <a href="index.php">Home</a>
                            <a href="projects.php">All projects</a>
                            <a href="https://drive.google.com/file/d/1_TdCRu88sQYzBtY5pvJIjp-dVX5ThvIp/view" target="_blank" rel="noopener">Résumé</a>
                        </nav>
                        <nav class="cs-footer__col" aria-label="Connect">
                            <span class="cs-footer__label">Connect</span>
                            <a href="mailto:tamilsoft.design@gmail.com">Email</a>
                            <a href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener">Behance</a>
                            <a href="https://www.linkedin.com/in/tamilselvan-madhu-8116ba178/" target="_blank" rel="noopener">LinkedIn</a>
                        </nav>
                    </div>
                </div>
                <div class="cs-footer__bar">
                    <p class="cs-footer__copy">&copy; TAMILSOFT <?php echo date('Y'); ?>. All rights reserved.</p>
                    <?php /* '#top' needs no matching element: the HTML spec sends it
                             to the top of the document. */ ?>
                    <a class="cs-footer__totop" href="#top">Back to top <span aria-hidden="true">&#8593;</span></a>
                </div>
            </div>
        </footer>

        <script>
        /* Reading progress bar, and the chapter menu: which chapter is being
           read, and opening the list on small screens. */
        (function () {
            'use strict';

            var doc = document.documentElement;
            var bar = document.querySelector('.cs-progress span');
            var toc = document.querySelector('.cs-toc');
            var chapters = [].slice.call(document.querySelectorAll('.cs-chapter[id]'));
            var current = null;

            function mark(id) {
                if (!toc || id === current) { return; }
                current = id;
                toc.querySelectorAll('.cs-toc__part').forEach(function (part) {
                    var open = false;
                    part.querySelectorAll(part.querySelector('.cs-toc__link') ? '.cs-toc__link' : 'a').forEach(function (a) {
                        var on = a.getAttribute('href') === '#' + id;
                        if (on) {
                            open = true;
                            a.setAttribute('aria-current', 'true');
                            toc.querySelector('.cs-toc__now').textContent = a.textContent;
                        } else {
                            a.removeAttribute('aria-current');
                        }
                    });
                    part.classList.toggle('is-open', open);
                });
            }

            function onScroll() {
                if (bar) {
                    var max = doc.scrollHeight - doc.clientHeight;
                    bar.style.width = (max > 0 ? (doc.scrollTop / max) * 100 : 0) + '%';
                }
                // The chapter being read is the last one whose top has passed
                // 40% of the viewport; before the first, it is the first.
                var line = doc.clientHeight * 0.4;
                var id = chapters.length ? chapters[0].id : null;
                chapters.forEach(function (c) {
                    if (c.getBoundingClientRect().top <= line) { id = c.id; }
                });
                mark(id);
            }

            if (toc) {
                var toggle = toc.querySelector('.cs-toc__toggle');
                var setOpen = function (open) {
                    toc.classList.toggle('is-open', open);
                    toggle.setAttribute('aria-expanded', String(open));
                };
                toc.classList.add('is-ready');
                toggle.addEventListener('click', function () { setOpen(!toc.classList.contains('is-open')); });
                toc.addEventListener('click', function (e) { if (e.target.closest('a')) { setOpen(false); } });
                document.addEventListener('click', function (e) { if (!toc.contains(e.target)) { setOpen(false); } });
                document.addEventListener('keydown', function (e) {
                    if (e.key === 'Escape' && toc.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
                });
            }

            // A tall panel can be closed from anywhere inside it (its bar stays
            // in view); bring the closed panel back on screen afterwards.
            document.querySelectorAll('.cs-fold').forEach(function (fold) {
                fold.addEventListener('toggle', function () {
                    if (!fold.open && fold.getBoundingClientRect().top < 60) {
                        fold.scrollIntoView({ behavior: 'instant', block: 'start' });
                    }
                });
            });

            window.addEventListener('scroll', onScroll, { passive: true });
            window.addEventListener('resize', onScroll);
            onScroll();
        }());
        </script>
        <?php if ($project !== null) : ?>
        <!--Albus: settings for this page, then the bot itself-->
        <script>window.PIXEL_CONFIG = <?php echo pixel_config($project); ?>;</script>
        <script src="<?php echo e(asset('assets/scripts/pixel.js')); ?>"></script>
        <?php endif; ?>
        <!--Content protection. Inlined rather than fetched: at 3.6 KB the
            request costs more than the bytes, and it is the only script the
            case-study pages need at all.-->
        <script>
            /**
             * Content protection — deters casual copying of the portfolio work.
             *
             * Scope, honestly stated: this raises the effort bar for a casual visitor. It is
             * not a security control and cannot be one. view-source:, curl, the DevTools menu
             * item, Save Page, print-to-PDF and disabling JS all bypass every line below, and
             * any image on the page has already been downloaded to the visitor's machine.
             *
             * Configure via the two lists at the top rather than editing the handlers.
             */
            (function () {
                'use strict';

                /**
                 * Text inside these stays selectable.
                 *
                 * Your own contact details are here on purpose: a client who cannot copy your
                 * email address just leaves. Blocking selection here would cost you leads to
                 * protect nothing — the address is in the page source regardless.
                 * Empty this string if you want the page locked with no exceptions.
                 */
                var SELECTABLE = '.vlt-navbar-contacts, .vlt-offcanvas-menu__copyright, a[href^="mailto:"], a[href^="tel:"], [data-selectable]';

                /** Right-click stays available on form fields, or paste/spellcheck break. */
                var CONTEXT_ALLOWED = 'input, textarea, select, [contenteditable="true"]';

                function isAllowed(target, selector) {
                    return selector !== '' && target instanceof Element && target.closest(selector) !== null;
                }

                /* --- Right click ----------------------------------------------------- */

                document.addEventListener('contextmenu', function (e) {
                    if (isAllowed(e.target, CONTEXT_ALLOWED)) {
                        return;
                    }
                    e.preventDefault();
                });

                /* --- Text selection -------------------------------------------------- */

                document.addEventListener('selectstart', function (e) {
                    if (isAllowed(e.target, SELECTABLE) || isAllowed(e.target, CONTEXT_ALLOWED)) {
                        return;
                    }
                    e.preventDefault();
                });

                ['copy', 'cut'].forEach(function (type) {
                    document.addEventListener(type, function (e) {
                        if (isAllowed(e.target, SELECTABLE) || isAllowed(e.target, CONTEXT_ALLOWED)) {
                            return;
                        }
                        e.preventDefault();
                    });
                });

                /* --- Image dragging -------------------------------------------------- */

                document.addEventListener('dragstart', function (e) {
                    if (e.target instanceof Element && e.target.matches('img')) {
                        e.preventDefault();
                    }
                });

                /* --- Keyboard shortcuts ---------------------------------------------- */

                document.addEventListener('keydown', function (e) {
                    if (isAllowed(e.target, CONTEXT_ALLOWED)) {
                        return;
                    }

                    var key = (e.key || '').toLowerCase();
                    var ctrl = e.ctrlKey || e.metaKey;

                    // F12 — the browser owns this one; preventDefault often will not stop it.
                    if (key === 'f12') {
                        e.preventDefault();
                        return;
                    }

                    if (ctrl && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) {
                        e.preventDefault();
                        return;
                    }

                    // u = view source, s = save page, a = select all, p = print, c = copy
                    if (ctrl && (key === 'u' || key === 's' || key === 'a' || key === 'p' || key === 'c')) {
                        e.preventDefault();
                    }
                });

                /* --- Flag for CSS ---------------------------------------------------- */

                // Set from JS, not hardcoded in the HTML, so that with JS disabled the page
                // stays selectable rather than being unusable and still unprotected.
                document.documentElement.classList.add('is-protected');

            }());
        </script>

    </body>
</html>
<?php
    $html = ob_get_clean();

    // Read time from the words a reader sees without opening anything: folded
    // panels are reference material, not part of the read. 230 words a minute.
    $minutes = 1;
    if (preg_match('~<main[^>]*>(.*)</main>~s', $html, $m)) {
        $visible = preg_replace('~<details class="cs-fold">.*?</details>~s', '', $m[1]);
        $visible = preg_replace('~<script\b.*?</script>~s', '', $visible);
        $minutes = max(1, (int) round(str_word_count(strip_tags($visible)) / 230));
    }
    return str_replace('{{READ_MIN}}', (string) $minutes, $html);
}

function render_projects(): string
{
    $projects  = array_filter(projects_data(), static fn(array $p): bool => empty($p['hidden']));
    $total     = count($projects);
    $realCount = count(array_filter($projects, static fn(array $p): bool => empty($p['is_placeholder'])));

    ob_start();
    ?>
<!DOCTYPE html>
<html class="no-js" lang="en">
    <head>
        <meta charset="utf-8">
        <title>All Projects — Tamilselvan Madhu</title>
        <meta name="description" content="Every case study and project by Tamilselvan Madhu — product design across Government, FinTech, Healthcare and Enterprise SaaS.">
        <?php echo head_meta('All Projects — Tamilselvan Madhu', 'Every case study and project by Tamilselvan Madhu — product design across Government, FinTech, Healthcare and Enterprise SaaS.', 'projects', 'images/portfolio/karnataka-eprocurement.jpg'); ?>
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <link rel="icon" type="image/png" href="images/favicon.png">
        <link rel="stylesheet" href="<?php echo e(asset('assets/css/framework/bootstrap.min.css')); ?>">
        <!--Case bundle: fonts, theme, custom and case-study styles in load order-->
        <link rel="stylesheet" href="<?php echo e(asset('assets/css/app.css')); ?>">
        <link rel="stylesheet" href="<?php echo e(asset('assets/css/ux-upgrade.css')); ?>">
    </head>

    <body class="cs-body">

        <a class="vlt-skip-link" href="#projects">Skip to projects</a>

        <!--Navbar-->
        <header class="cs-navbar">
            <div class="cs-navbar__inner">
                <a class="cs-navbar__logo" href="index.php"><img src="images/white.png" alt="Tamilsoft"></a>
                <a class="cs-navbar__back" href="index.php">
                    <svg class="cs-navbar__back-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 8H2M7 3L2 8l5 5"/></svg>
                    <span>Home</span>
                </a>
            </div>
        </header>

        <main class="cs-main">

            <!--Hero-->
            <section class="cs-hero">
                <div class="cs-hero__pattern" aria-hidden="true"></div>
                <div class="cs-container">
                    <div class="cs-hero__meta">
                        <span class="cs-hero__category">Work</span>
                        <span class="cs-hero__year"><?php echo $total; ?> projects</span>
                    </div>
                    <h1 class="cs-hero__title">All Projects</h1>
                    <p class="cs-hero__subtitle">Product design across Government, FinTech, Healthcare and Enterprise SaaS.</p>
                </div>
            </section>

            <!--Grid-->
            <section class="cs-section" id="projects">
                <div class="cs-container">
                    <div class="cs-projects">
                        <?php $i = 0; foreach ($projects as $slug => $p) : $i++; ?>
                        <?php $isLocked = !empty($p['locked']); ?>
                        <<?php echo $isLocked ? 'div class="cs-project cs-project--locked"' : 'a class="cs-project" href="work.php?p=' . urlencode($slug) . '"'; ?>>
                            <div class="cs-project__media">
                                <!-- Loaded eagerly on purpose: lazy images proved unreliable in this
                                     project, and a handful of modest images is a trivial payload for a work index. -->
                                <img src="<?php echo e($p['card_image']); ?>" alt="<?php echo e($p['title'] . ' — project preview'); ?>">
                                <span class="cs-project__num"><?php echo str_pad((string) $i, 2, '0', STR_PAD_LEFT); ?></span><?php if ($isLocked) : ?><span class="cs-project__lock" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span><?php endif; ?>
                                <span class="cs-project__tag"><?php echo e($p['year']); ?></span>
                            </div>
                            <div class="cs-project__info">
                                <?php if (!empty($p['is_placeholder'])) : ?>
                                    <span class="cs-project__flag">Sample</span>
                                <?php endif; ?>
                                <span class="cs-project__cat"><?php echo e($p['category']); ?><?php if (!empty($p['headline_stat'])) : ?> &middot; <?php echo e($p['headline_stat']); ?><?php endif; ?></span>
                                <h2 class="cs-project__title"><?php echo e($p['headline'] ?? $p['title']); ?></h2>
                                <?php if (!empty($p['card_summary'])) : ?>
                                    <p class="cs-project__text"><?php echo e($p['card_summary']); ?></p>
                                <?php endif; ?>
                                <?php if ($isLocked) : ?><span class="cs-project__cta cs-project__cta--locked" aria-disabled="true">Coming soon</span><?php else : ?><span class="cs-project__cta"><?php echo e($p['cta'] ?? 'View Case Study'); ?> <span class="cs-project__cta-icon">&#129146;</span></span><?php endif; ?>
                            </div>
                        </<?php echo $isLocked ? 'div' : 'a'; ?>>
                        <?php endforeach; ?>
                    </div>

                    <?php if ($realCount < $total) : ?>
                    <p class="cs-projects__note">
                        <strong>Note:</strong> projects marked &ldquo;Sample&rdquo; are placeholder case studies used to build out this page &mdash; they are not real client work.
                    </p>
                    <?php endif; ?>
                </div>
            </section>

            <!--CTA-->
            <section class="cs-cta">
                <div class="cs-container">
                    <h2 class="cs-cta__title">Want to talk through any of these?</h2>
                    <p class="cs-cta__text">I&rsquo;m happy to walk through the process, the trade-offs and the parts that didn&rsquo;t work first time.</p>
                    <div class="cs-cta__actions">
                        <a class="vlt-btn vlt-btn--primary" href="index.php#Contact"><span class="vlt-btn__text">Get in touch</span></a>
                        <a class="cs-cta__secondary" href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener">More on Behance</a>
                    </div>
                </div>
            </section>

        </main>

        <footer class="cs-footer">
            <div class="cs-container">
                <div class="cs-footer__main">
                    <div class="cs-footer__brand">
                        <img class="cs-footer__logo" src="images/white.png" alt="Tamilsoft">
                        <p class="cs-footer__tagline">Senior Product Designer — scalable B2B, B2C and B2G products across FinTech, Government and AI.</p>
                    </div>
                    <?php /* Column labels are spans, not headings: the theme colours every
                             h1-h6 dark, and adding four more headings would clutter the
                             document outline for no gain. The nav landmarks carry the
                             accessible names instead. */ ?>
                    <div class="cs-footer__nav">
                        <nav class="cs-footer__col" aria-label="Explore">
                            <span class="cs-footer__label">Explore</span>
                            <a href="index.php">Home</a>
                            <a href="projects.php">All projects</a>
                            <a href="https://drive.google.com/file/d/1_TdCRu88sQYzBtY5pvJIjp-dVX5ThvIp/view" target="_blank" rel="noopener">Résumé</a>
                        </nav>
                        <nav class="cs-footer__col" aria-label="Connect">
                            <span class="cs-footer__label">Connect</span>
                            <a href="mailto:tamilsoft.design@gmail.com">Email</a>
                            <a href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener">Behance</a>
                            <a href="https://www.linkedin.com/in/tamilselvan-madhu-8116ba178/" target="_blank" rel="noopener">LinkedIn</a>
                        </nav>
                    </div>
                </div>
                <div class="cs-footer__bar">
                    <p class="cs-footer__copy">&copy; TAMILSOFT <?php echo date('Y'); ?>. All rights reserved.</p>
                    <?php /* '#top' needs no matching element: the HTML spec sends it
                             to the top of the document. */ ?>
                    <a class="cs-footer__totop" href="#top">Back to top <span aria-hidden="true">&#8593;</span></a>
                </div>
            </div>
        </footer>

        <!--Content protection. Inlined rather than fetched: at 3.6 KB the
            request costs more than the bytes, and it is the only script the
            case-study pages need at all.-->
        <script>
            /**
             * Content protection — deters casual copying of the portfolio work.
             *
             * Scope, honestly stated: this raises the effort bar for a casual visitor. It is
             * not a security control and cannot be one. view-source:, curl, the DevTools menu
             * item, Save Page, print-to-PDF and disabling JS all bypass every line below, and
             * any image on the page has already been downloaded to the visitor's machine.
             *
             * Configure via the two lists at the top rather than editing the handlers.
             */
            (function () {
                'use strict';

                /**
                 * Text inside these stays selectable.
                 *
                 * Your own contact details are here on purpose: a client who cannot copy your
                 * email address just leaves. Blocking selection here would cost you leads to
                 * protect nothing — the address is in the page source regardless.
                 * Empty this string if you want the page locked with no exceptions.
                 */
                var SELECTABLE = '.vlt-navbar-contacts, .vlt-offcanvas-menu__copyright, a[href^="mailto:"], a[href^="tel:"], [data-selectable]';

                /** Right-click stays available on form fields, or paste/spellcheck break. */
                var CONTEXT_ALLOWED = 'input, textarea, select, [contenteditable="true"]';

                function isAllowed(target, selector) {
                    return selector !== '' && target instanceof Element && target.closest(selector) !== null;
                }

                /* --- Right click ----------------------------------------------------- */

                document.addEventListener('contextmenu', function (e) {
                    if (isAllowed(e.target, CONTEXT_ALLOWED)) {
                        return;
                    }
                    e.preventDefault();
                });

                /* --- Text selection -------------------------------------------------- */

                document.addEventListener('selectstart', function (e) {
                    if (isAllowed(e.target, SELECTABLE) || isAllowed(e.target, CONTEXT_ALLOWED)) {
                        return;
                    }
                    e.preventDefault();
                });

                ['copy', 'cut'].forEach(function (type) {
                    document.addEventListener(type, function (e) {
                        if (isAllowed(e.target, SELECTABLE) || isAllowed(e.target, CONTEXT_ALLOWED)) {
                            return;
                        }
                        e.preventDefault();
                    });
                });

                /* --- Image dragging -------------------------------------------------- */

                document.addEventListener('dragstart', function (e) {
                    if (e.target instanceof Element && e.target.matches('img')) {
                        e.preventDefault();
                    }
                });

                /* --- Keyboard shortcuts ---------------------------------------------- */

                document.addEventListener('keydown', function (e) {
                    if (isAllowed(e.target, CONTEXT_ALLOWED)) {
                        return;
                    }

                    var key = (e.key || '').toLowerCase();
                    var ctrl = e.ctrlKey || e.metaKey;

                    // F12 — the browser owns this one; preventDefault often will not stop it.
                    if (key === 'f12') {
                        e.preventDefault();
                        return;
                    }

                    if (ctrl && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) {
                        e.preventDefault();
                        return;
                    }

                    // u = view source, s = save page, a = select all, p = print, c = copy
                    if (ctrl && (key === 'u' || key === 's' || key === 'a' || key === 'p' || key === 'c')) {
                        e.preventDefault();
                    }
                });

                /* --- Flag for CSS ---------------------------------------------------- */

                // Set from JS, not hardcoded in the HTML, so that with JS disabled the page
                // stays selectable rather than being unusable and still unprotected.
                document.documentElement.classList.add('is-protected');

            }());
        </script>

    </body>
</html>
<?php
    return ob_get_clean();
}

function render_index(): string
{
    $projects = projects_data();
    // Awards slide is hidden for now. Set to true to bring back the slide,
    // its menu link and its progress-bar dot together.
    $showAwards = false;
    // Only projects explicitly marked featured appear in Selected Works, so a
    // work-in-progress entry can sit in the data file without going public.
    $featuredProjects = array_filter($projects, static fn(array $p): bool => !empty($p['featured']));
    // Testimonials follow their project: a quote tied to a hidden project (via its
    // 'project' slug) drops out too, so the slider never praises work the site no
    // longer shows. Untied quotes always stay.
    $testimonials = array_filter(
        testimonials_data(),
        static function (array $t) use ($projects): bool {
            // Drafts never publish: a quote with an invented attribution is worse
            // than no quote. Delete 'is_placeholder' once the person has approved it.
            if (!empty($t['is_placeholder'])) {
                return false;
            }
            $slug = $t['project'] ?? null;
            return $slug === null || empty($projects[$slug]['hidden']);
        }
    );

    ob_start();
    ?>
<!DOCTYPE html>
<html class="no-js vlt-is--custom-cursor is-light" lang="en">
    <head>
        <meta charset="utf-8">
        <title>Tamilselvan Madhu — Senior Product Designer (UI/UX)</title>
        <meta name="description" content="Senior Product Designer with 6 years designing scalable B2B, B2C and B2G products across FinTech, Healthcare, Enterprise SaaS, Government and Conversational AI.">
        <?php echo head_meta('Tamilselvan Madhu — Senior Product Designer (UI/UX)', 'Senior Product Designer with 6 years designing scalable B2B, B2C and B2G products across FinTech, Healthcare, Enterprise SaaS, Government and Conversational AI.', '', 'images/portfolio/karnataka-eprocurement.jpg', 'website', person_ld()); ?>
        <meta http-equiv="X-UA-Compatible" content="IE=edge">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <!--Favicon-->
        <link rel="icon" type="image/png" href="images/favicon.png">
        <!--Framework-->
        <link rel="stylesheet" href="<?php echo e(asset('assets/css/framework/bootstrap.min.css')); ?>">
        <!--Site bundle: fonts, plugins, theme and custom styles in load order-->
        <link rel="stylesheet" href="<?php echo e(asset('assets/css/app.css')); ?>">
        <!--Albus: the design pup and interaction effects (add-on layer)-->
        <link rel="stylesheet" href="<?php echo e(asset('assets/css/pixel.css')); ?>">
        <!--UI/UX pass: focus, contrast, touch targets, mobile layout, reduced motion-->
        <link rel="stylesheet" href="<?php echo e(asset('assets/css/ux-upgrade.css')); ?>">
        <!--Loading screen: hide the page before first paint (see preload_script)-->
        <?php echo preload_script(); ?>

    </head>

    <body>
        <!--Accessibility: skip straight to content for keyboard/screen-reader users-->
        <a class="vlt-skip-link" href="#Home">Skip to content</a>
        <!--Header-->
        <header class="vlt-header">
            <div class="vlt-navbar vlt-navbar--main vlt-navbar--fixed">
                <div class="vlt-navbar-background"></div>
                <div class="vlt-navbar-inner">
                    <div class="vlt-navbar-inner--left">
                        <!--Logo--><a class="vlt-navbar-logo" href="index.php"><img class="black" src="images/black.png" alt="Tamilsoft"><img class="white" src="images/white.png" alt="Tamilsoft"></a>
                        <!--Contacts-->
                        <nav class="vlt-navbar-contacts d-none d-md-block">
                            <ul>
                                <li><a href="tel:+919786688777">+91 97866 88777</a></li>
                                <li class="sep">/</li>
                                <li><a href="mailto:tamilsoft.design@gmail.com">tamilsoft.design@gmail.com</a></li>
                            </ul>
                        </nav>
                    </div>
                    <div class="vlt-navbar-inner--right">
                        <div class="d-flex align-items-center">
                            <!--Menu Burger--><a class="vlt-menu-burger js-offcanvas-menu-open" href="#" role="button" aria-label="Open menu"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="round">
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="18" x2="21" y2="18" /></svg></a>
                        </div>
                    </div>
                </div>
            </div>
        </header>
        <!--Offcanvas Menu-->
        <div class="vlt-offcanvas-menu">
            <div class="vlt-offcanvas-menu__header">
                <!--Locales-->
                <!--empty language switcher removed (it was an unlabeled link to "#")-->
                <!--Menu Burger--><a class="vlt-menu-burger vlt-menu-burger--opened js-offcanvas-menu-close" href="#" role="button" aria-label="Close menu"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" /></svg></a>
            </div>
            <nav class="vlt-offcanvas-menu__navigation">
                <!--Navigation-->
                <ul class="sf-menu">
                    <li data-menuanchor="Home"><a href="#Home">Home</a></li>
                    <li data-menuanchor="About"><a href="#About">About</a></li>
                    <li data-menuanchor="Work"><a href="#Work">Selected Works</a></li>
                    <li data-menuanchor="Experience"><a href="#Experience">Experience</a></li>
                    <li data-menuanchor="Tools"><a href="#Tools">Expertise</a></li>
                    <li data-menuanchor="Capabilities"><a href="#Capabilities">Capabilities</a></li>
<?php if ($showAwards) : ?>
                    <li data-menuanchor="Awards"><a href="#Awards">Awards</a></li>
<?php endif; ?>
<?php if ($testimonials) : ?>
                    <li data-menuanchor="Testimonials"><a href="#Testimonials">Testimonials</a></li>
<?php endif; ?>
                    <li data-menuanchor="Education"><a href="#Education">Education</a></li>
                    <li data-menuanchor="Contact"><a href="#Contact">Contact</a></li>
                </ul>
            </nav>
            <div class="vlt-offcanvas-menu__footer">
                <!--Socials-->
                <div class="vlt-offcanvas-menu__socials"><a href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener" aria-label="Behance (opens in new tab)">Behance</a><a href="https://www.linkedin.com/in/tamilselvan-madhu-8116ba178/" target="_blank" rel="noopener" aria-label="LinkedIn (opens in new tab)">LinkedIn</a></div>
                <!--Copyright-->
                <div class="vlt-offcanvas-menu__copyright">
                    <p>&copy; TAMILSOFT <?php echo date("Y"); ?> Copyright.<br>All rights reserved.</p>
                </div>
            </div>
        </div>
        <!--Site Overlay-->
        <div class="vlt-site-overlay"></div>
        <!--Fixed Socials-->
        <div class="vlt-fixed-socials"><a href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener" aria-label="Behance (opens in new tab)">Behance</a><a href="https://www.linkedin.com/in/tamilselvan-madhu-8116ba178/" target="_blank" rel="noopener" aria-label="LinkedIn (opens in new tab)">LinkedIn</a></div>
        <!--Main-->
        <main class="vlt-main">
            <!--Fullpage Slider-->
            <div class="vlt-fullpage-slider" data-loop-top="" data-loop-bottom="" data-speed="800">
                <!--Home-->
                <!--Section-->
                <div class="vlt-section pp-scrollable px-home" data-anchor="Home" data-brightness="dark" style="background-image: url(assets/img/root/red-background.jpg);">
                    <div class="vlt-section__vertical-align">
                        <div class="vlt-section__content">
                            <!--Particles-->
                            <div class="vlt-section__particles">
                                <div class="vlt-particle vlt-fade-in-left vlt-custom--1451" style="background-image: url(assets/img/root/plus-dark-pattern.png); transition-duration: 1s;"></div>
                                <div class="vlt-particle d-none d-xl-block vlt-fade-in-right vlt-custom--1512" style="background-image: url(assets/img/root/elipse-home-slide.png); transition-duration: 1.5s; transition-delay: 300ms;"></div>
                                <div class="vlt-particle vlt-custom--4124" style="background-image: url(images/1.png);"></div>
                            </div>
                            <div class="container">
                                <div class="row">
                                    <div class="col-lg-7 offset-lg-1">
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:0s; animation-duration:700ms;">
                                            <h5 class="vlt-display-1 vlt-hero-intro has-white-color">Tamilselvan Madhu &middot; Senior Product Designer</h5>
                                            <div class="vlt-gap-10"></div>
                                            <h1 class="vlt-large-heading has-white-color">Complex systems.<br>Effortless products.</h1>
                                            <div class="vlt-gap-10"></div>
                                            <h2 class="vlt-hero-subtitle has-white-color">From a 2,000-screen government platform to AI that answers your phone.</h2>
                                            <div class="vlt-gap-40"></div>
                                            <div class="row">
                                                <div class="col-auto">
                                                    <!--Counter Up Small-->
                                                    <div class="vlt-counter-up-small" data-static><span class="counter">6</span>
                                                        <h6 class="vlt-display-1">Years of<br>shipping products</h6>
                                                    </div>
                                                    <div class="vlt-gap-20--sm"></div>
                                                </div>
<?php if (AVAILABILITY !== '') : ?>
                                                <div class="col-auto px-open-col">
                                                    <p class="px-open"><?= htmlspecialchars(AVAILABILITY) ?></p>
                                                </div>
<?php endif; ?>
                                                <!--                                                <div class="col-auto">
                                                                                                    Counter Up Small
                                                                                                    <div class="vlt-counter-up-small" data-ending-number="18" data-animation-speed="1000" data-delimiter=""><span class="counter">0</span>
                                                                                                        <h6 class="vlt-display-1">Let's<br>Talk</h6>
                                                                                                    </div>
                                                                                                </div>-->
                                            </div>
                                            <div class="vlt-gap-40"></div>
                                            <?php /* Hero CTA pair (styles: pixel.css, "Hero CTA pair"): solid primary + outlined ghost, same size. */ ?>
                                            <div class="px-cta">
                                                <a class="px-cta__btn px-cta__btn--solid" href="https://drive.google.com/file/d/1_TdCRu88sQYzBtY5pvJIjp-dVX5ThvIp/view" target="_blank" rel="noopener">
                                                    <span>Download Resume</span>
                                                    <svg class="px-cta__ico px-cta__ico--down" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v13M6 11l6 6 6-6"/></svg>
                                                </a>
                                                <a class="px-cta__btn px-cta__btn--ghost" href="#Work">
                                                    <span>See my work</span>
                                                    <svg class="px-cta__ico px-cta__ico--right" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!--Section-->
                <div class="vlt-section pp-scrollable" data-anchor="About" data-brightness="light">
                    <div class="vlt-section__vertical-align">
                        <div class="vlt-section__content">
                            <!--Particles-->
                            <div class="vlt-section__particles">
                                <div class="vlt-particle vlt-custom--1259 vlt-fade-in-right" style="background-image: url(assets/img/root/plus-light-pattern.png); animation-delay: 750ms;"></div>
                                <div class="vlt-particle vlt-custom--2355 vlt-fade-in-left" style="background-image: url(assets/img/root/elipse-light.png); animation-delay: 500ms;"></div>
                            </div>
                            <div class="container">
                                <div class="row align-items-center">
                                    <div class="col-lg-4 offset-lg-1">
                                        <div class="vlt-slide-photo">
                                            <div class="vlt-slide-photo__inside"><img src="images/222.jpg" alt="Illustrated portrait of Tamilselvan Madhu"></div>
                                            <div class="vlt-slide-photo__particle vlt-slide-photo__particle--tool vlt-fade-in-bottom--small has-border-radius has-box-shadow" style="top: -44px; left: 34px; transition-delay: 300ms;"><img src="images/icons/figma.jpg" alt="Figma"></div>
                                                    <div class="vlt-slide-photo__particle vlt-slide-photo__particle--tool vlt-fade-in-bottom--small has-border-radius has-box-shadow" style="top: 24px; right: -40px; transition-delay: 450ms;"><img src="images/icons/miro.svg" alt="Miro"></div>
                                                    <div class="vlt-slide-photo__particle vlt-slide-photo__particle--tool vlt-fade-in-left--small has-border-radius has-box-shadow" style="top: 44%; left: -42px; transition-delay: 600ms;"><img src="images/icons/claude.webp" alt="Claude"></div>
                                                    <div class="vlt-slide-photo__particle vlt-slide-photo__particle--tool vlt-fade-in-bottom--small has-border-radius has-box-shadow" style="bottom: -44px; left: 52px; transition-delay: 750ms;"><img src="images/icons/chatgpt.png" alt="ChatGPT"></div>
                                                    <div class="vlt-slide-photo__particle vlt-slide-photo__particle--tool vlt-fade-in-left--small has-border-radius has-box-shadow" style="bottom: 34px; right: -42px; transition-delay: 900ms;"><img src="images/icons/notion.png" alt="Notion AI"></div>
                                            <div class="vlt-slide-photo__particle vlt-fade-in-left--small negative-z-index" style="right: -40px; bottom: -30px; width: 290px; transition-delay: 1.2s;"><img src="assets/img/root/plus-light-pattern.png" alt=""></div>
                                        </div>
                                        <div class="vlt-gap-100--md"></div>
                                    </div>
                                    <div class="col-lg-5 offset-lg-1">
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:100ms; animation-duration:700ms;">
                                            <h4>I start with the rules, <span class="has-first-color">not the rectangles.</span></h4>
                                            <div class="vlt-gap-20"></div>
                                            <p>Every product runs on something people never see: procurement law, market regulation, permissions, a language with longer words. Get that layer right and the screens almost design themselves. Get it wrong and no amount of polish saves them.</p>
                                            <p>Six years, B2B, B2C and B2G &mdash; FinTech, Healthcare, Enterprise SaaS, Government and Conversational AI. I work end&#8209;to&#8209;end, from discovery and research to interaction design and design systems. Accessibility goes in on day one, not in the final audit.</p>
                                        </div>
                                        <div class="vlt-gap-50"></div>
                                        <?php
                                        /* Skills: the discipline, then what it covers. No scores. */
                                        $skills = [
                                            ['Product Strategy &amp; Product Thinking', 'Product Thinking, Product Discovery, UX Strategy, Design Thinking, Feature Prioritization, Stakeholder Management, Data-Driven Decision Making'],
                                            ['UX Research &amp; Experience Design', 'User Research, Journey Mapping, Information Architecture, User Flows, Wireframing, Usability Testing, Heuristic Evaluation, WCAG Accessibility'],
                                            ['UI, Interaction &amp; Design Systems', 'Design Systems, Component Libraries, Interaction Design, Responsive Design, Prototyping, Micro-interactions, Design Documentation'],
                                            ['AI-Powered Product Design', 'AI-Assisted Design, Prompt Engineering, Conversational AI, MCP, AI Research, Figma Make, Cursor, Claude, Gemini'],
                                        ];
                                        $delay = 200;
                                        foreach ($skills as $i => [$label, $tools]) :
                                            if ($i > 0) : ?>
                                        <div class="vlt-gap-30"></div>
                                        <?php endif; ?>
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:<?php echo $delay; ?>ms; animation-duration:700ms;">
                                            <!--Skill-->
                                            <div class="vlt-skill">
                                                <h5 class="vlt-skill__title"><?php echo $label; ?></h5>
                                                <p class="vlt-skill-tools"><?php echo htmlspecialchars($tools, ENT_QUOTES, 'UTF-8'); ?></p>
                                            </div>
                                        </div>
                                        <?php $delay += 100; endforeach; ?>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!--Selected Works-->
                <!--Section-->
                <div class="vlt-section pp-scrollable vlt-wp-section" data-anchor="Work" data-brightness="light">
                    <div class="vlt-section__vertical-align">
                        <div class="vlt-section__content">
                            <!--This template's pagePiling only honours pp-scrollable on the section
                                itself, so the section is the scroller. Sticky works because the
                                table-cell centering wrappers are flattened for this section.-->
                            <div class="vlt-wp-scroller">
                            <div class="container">
                              <div class="row">
                                <div class="col-lg-10 offset-lg-1">
                                <div class="vlt-wp">
                                    <!--Pinned aside-->
                                    <aside class="vlt-wp__aside">
                                        <span class="vlt-works__eyebrow"><?php
                                            $lockedCount = count(array_filter($featuredProjects, static fn(array $p): bool => !empty($p['locked'])));
                                            $openCount   = count($featuredProjects) - $lockedCount;
                                            echo $openCount, $openCount === 1 ? ' case study' : ' case studies', $lockedCount ? ' &middot; ' . $lockedCount . ' in progress' : '';
                                        ?></span>
                                        <h2 class="h1">What was asked.<br><span class="has-first-color">What was solved.</span></h2>
                                        <p class="vlt-wp__intro">Every project arrives as a request. The work is finding what the request is really about. One case study is open; the others are best walked through in person.</p>
                                        <?php /* Same .vlt-btn component the Download Resume button uses, so the
                                                 two primary calls to action on the site are visually identical.
                                                 Behance takes the outlined variant: same size, less weight. */ ?>
                                        <div class="vlt-wp__aside-actions">
                                            <!--Button--><a class="vlt-btn vlt-btn--primary" href="projects.php"><span class="vlt-btn__text">Explore Case Studies</span><span class="vlt-btn__icon vlt-btn__icon--right"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="round">
                                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                                    <polyline points="12 5 19 12 12 19"></polyline>
                                                    </svg></span></a>
                                            <!--Button--><a class="vlt-btn vlt-btn--outline" href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener" aria-label="View more work on Behance (opens in a new tab)"><span class="vlt-btn__text">Behance</span><span class="vlt-btn__icon vlt-btn__icon--right"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="round">
                                                    <line x1="7" y1="17" x2="17" y2="7"></line>
                                                    <polyline points="7 7 17 7 17 17"></polyline>
                                                    </svg></span></a>
                                        </div>
                                    </aside>
                                    <!--Scrolling list-->
                                    <div class="vlt-wp__list">
                                        <?php $workIndex = 0; foreach ($featuredProjects as $slug => $featured) : $workIndex++; ?>
                                        <?php $isLocked = !empty($featured['locked']); ?>
                                        <?php /* A locked card is a <div>, not an <a>: there is nothing to open
                                                 yet, and a link that goes nowhere is worse than no link. */ ?>
                                        <<?php echo $isLocked ? 'div class="vlt-wp__card vlt-wp__card--locked"' : 'a class="vlt-wp__card" href="work.php?p=' . urlencode($slug) . '"'; ?>>
                                            <!--Image box: number top-left, tag top-right, image fills it-->
                                            <div class="vlt-wp__media">
                                                <img src="<?php echo htmlspecialchars($featured['card_image'], ENT_QUOTES, 'UTF-8'); ?>" alt="<?php echo htmlspecialchars($featured['title'] . ' — project preview', ENT_QUOTES, 'UTF-8'); ?>">
                                                <span class="vlt-wp__num"><?php echo str_pad((string) $workIndex, 2, '0', STR_PAD_LEFT); ?></span>
                                                <span class="vlt-wp__tag"><?php echo htmlspecialchars($featured['year'], ENT_QUOTES, 'UTF-8'); ?></span>
                                                <?php if ($isLocked) : ?><span class="vlt-wp__lock" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span><?php else : ?><span class="vlt-wp__media-arrow" aria-hidden="true">&#129146;</span><?php endif; ?>
                                            </div>
                                            <div class="vlt-wp__info">
                                                <?php if (!empty($featured['is_placeholder'])) : ?>
                                                    <span class="vlt-wp__flag">Sample</span>
                                                <?php endif; ?>
                                                <span class="vlt-wp__cat"><?php echo htmlspecialchars($featured['category'], ENT_QUOTES, 'UTF-8'); ?><?php if (!empty($featured['headline_stat'])) : ?> &middot; <?php echo htmlspecialchars($featured['headline_stat'], ENT_QUOTES, 'UTF-8'); ?><?php endif; ?></span>
                                                <h3 class="vlt-wp__title"><?php echo htmlspecialchars($featured['headline_home'] ?? $featured['headline'] ?? $featured['title'], ENT_QUOTES, 'UTF-8'); ?></h3>
                                                <span class="vlt-wp__rule"></span>
                                                <?php if ($isLocked) : ?><span class="vlt-wp__btn vlt-wp__btn--locked" aria-disabled="true">Coming soon</span><?php else : ?><span class="vlt-wp__btn"><?php echo htmlspecialchars($featured['cta'] ?? 'View Case Study', ENT_QUOTES, 'UTF-8'); ?> <span class="vlt-wp__btn-icon"><svg class="ux-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></span><?php endif; ?>
                                            </div>
                                        </<?php echo $isLocked ? 'div' : 'a'; ?>>
                                        <?php endforeach; ?>
                                    </div>
                                </div>
                                </div>
                              </div>
                            </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!--Experience-->
                <!--Section-->
                <div class="vlt-section pp-scrollable" data-anchor="Experience" data-brightness="dark">
                    <div class="vlt-section__vertical-align">
                        <div class="vlt-section__content">
                            <!--Ken Burn Effect-->
                            <div class="vlt-section__ken-burn-background"><img src="images/bg-1.jpg" alt="" ></div>
                            <div class="container">
                                <div class="row">
                                    <div class="col-lg-10 offset-lg-1">
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:0s; animation-duration:700ms;">
                                            <h2 class="h1 has-white-color">Four teams.<br><span class="has-first-color">One question.</span></h2>
                                        </div>
                                        <div class="vlt-gap-50"></div>
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:100ms; animation-duration:700ms;">
                                            <!--Roles, newest first-->
                                            <ol class="vlt-timeline">
                                                        <li class="vlt-timeline-item">
                                                            <div class="row">
                                                                <div class="col-sm-12 col-md-3"><span class="vlt-timeline-item__year">SENIOR PRODUCT DESIGNER <br>AUG 2023 - OCT 2026 <br></span>
                                                                </div>
                                                                <div class="col-sm-12 col-md-3">
                                                                    <h3 class="vlt-timeline-item__title">Visionquest Solutions Private Limited<br>
                                                                        Bangalore, India</h3>
                                                                </div>
                                                                <div class="col-sm-12 col-md-5 offset-md-1">

                                                                    <p class="vlt-timeline-item__text">
                                                                        Five-plus SaaS and AI products, end to end &mdash; FinTech, Healthcare, E-commerce, Conversational AI and Productivity. Discovery, research, IA and prototyping on every one. The quiet win: shared component libraries that cut UI inconsistencies by 40% and let features ship faster across every product. </p>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li class="vlt-timeline-item">
                                                            <div class="row">
                                                                <div class="col-sm-12 col-md-3"><span class="vlt-timeline-item__year">APPLICATION DESIGNER <br>APR 2022 - JUL 2023 <br></span>
                                                                </div>
                                                                <div class="col-sm-12 col-md-3">
                                                                    <h3 class="vlt-timeline-item__title">DXC Technology India Pvt Ltd.<br>
                                                                        Bangalore, India</h3>
                                                                </div>
                                                                <div class="col-sm-12 col-md-5 offset-md-1">

                                                                    <p class="vlt-timeline-item__text">
                                                                        The Government of Karnataka's eProcurement System: 9+ modules and 2,000+ screens, rebuilt on one WCAG-compliant design system. Led a team of 8+ designers. Team productivity up 30%, page loads down 50%, and tasks that people could actually finish. </p>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li class="vlt-timeline-item">
                                                            <div class="row">
                                                                <div class="col-sm-12 col-md-3"><span class="vlt-timeline-item__year">UI/UX DESIGNER <br>SEP 2021 - MAR 2022 <br></span>
                                                                </div>
                                                                <div class="col-sm-12 col-md-3">
                                                                    <h3 class="vlt-timeline-item__title">Inventech Info Solutions Pvt Ltd<br>
                                                                        Bangalore, India</h3>
                                                                </div>
                                                                <div class="col-sm-12 col-md-5 offset-md-1">

                                                                    <p class="vlt-timeline-item__text">Client: DXC Technology. Where the eProcurement work began &mdash; learning the government users, and the procurement rules they work under.</p>
                                                                </div>
                                                            </div>
                                                        </li>
                                                        <li class="vlt-timeline-item">
                                                            <div class="row">
                                                                <div class="col-sm-12 col-md-3"><span class="vlt-timeline-item__year">UI/UX & GRAPHIC DESIGNER<br>DEC 2020 - AUG 2021 <br></span>
                                                                </div>
                                                                <div class="col-sm-12 col-md-3">
                                                                    <h3 class="vlt-timeline-item__title">Sisesoft IT Solutions,<br>
                                                                        Hosur, India</h3>
                                                                </div>
                                                                <div class="col-sm-12 col-md-5 offset-md-1">

                                                                    <p class="vlt-timeline-item__text">Where it started. Web and mobile products from research to visual design, plus branding and marketing work for a wide range of clients. Range first; depth came next.</p>
                                                                </div>
                                                            </div>
                                                        </li>
                                            </ol>
                                        </div>
                                        <div class="vlt-gap-50"></div>
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:200ms; animation-duration:700ms;">
                                            <!--Button--><a class="vlt-btn vlt-btn--primary" href="https://drive.google.com/file/d/1_TdCRu88sQYzBtY5pvJIjp-dVX5ThvIp/view" target="_blank" rel="noopener"><span class="vlt-btn__text">Download Resume</span><span class="vlt-btn__icon vlt-btn__icon--right"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="round">
                                                    <line x1="12" y1="5" x2="12" y2="19"></line>
                                                    <polyline points="19 12 12 19 5 12"></polyline>
                                                    </svg></span></a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!--Services-->
                <!--Section-->
                <div class="vlt-section pp-scrollable" data-anchor="Tools" data-brightness="light">
                    <div class="vlt-section__vertical-align">
                        <div class="vlt-section__content">
                            <!--Particles-->
                            <div class="vlt-section__particles">
                                <div class="vlt-particle vlt-custom--1259 vlt-fade-in-right" style="background-image: url(assets/img/root/plus-light-pattern.png); animation-delay: 750ms;"></div>
                                <div class="vlt-particle vlt-custom--2355 vlt-fade-in-left" style="background-image: url(assets/img/root/elipse-light.png); animation-delay: 500ms;"></div>
                            </div>
                            <div class="container">
                                <div class="row">
                                    <div class="col-lg-2 offset-lg-1 d-none d-lg-block">
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:0s; animation-duration:700ms;">
                                            <!--Counter Up-->
                                            <div class="vlt-counter-up" data-static><span class="counter">6</span><sup>+</sup>
                                            </div>
                                            <div class="vlt-gap-40"></div>
                                            <h6>Years <br>Designing <br>Digital Products</h6>
                                        </div>
                                    </div>
                                    <div class="col-lg-8 col-md-12">
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:100ms; animation-duration:700ms;">
                                            <h4>Figma for the craft. AI for the speed. <span class="has-first-color">Judgement for everything in between.</span></h4>
                                        </div>
                                        <div class="vlt-gap-70"></div>
                                        <div class="row">
                                            <div class="col-md-4">
                                                <!--Animated Block-->
                                                <div class="vlt-animated-block" style="animation-delay:200ms; animation-duration:700ms;">
                                                    <!--Services-->
                                                    <div class="vlt-services">
                                                        <h6 class="vlt-display-1 has-first-color">Design &amp; Prototyping</h6>
                                                        <div class="vlt-gap-10"></div>
                                                        <h5 class="vlt-services__title">Figma (Certified)</h5>
                                                        <p>Sketch &middot; Adobe XD</p>
                                                    </div>
                                                </div>
                                                <div class="vlt-gap-40"></div>
                                            </div>
                                            <div class="col-md-4">
                                                <!--Animated Block-->
                                                <div class="vlt-animated-block" style="animation-delay:300ms; animation-duration:700ms;">
                                                    <!--Services-->
                                                    <div class="vlt-services">
                                                        <h6 class="vlt-display-1 has-first-color">AI-Powered Workflow</h6>
                                                        <div class="vlt-gap-10"></div>
                                                        <h5 class="vlt-services__title">Claude &amp; ChatGPT</h5>
                                                        <p>Gemini &middot; Cursor &middot; Lovable &middot; Google Stitch &middot; Figma Make &middot; MCP</p>
                                                    </div>
                                                </div>
                                                <div class="vlt-gap-40"></div>
                                            </div>
                                            <div class="col-md-4">
                                                <!--Animated Block-->
                                                <div class="vlt-animated-block" style="animation-delay:400ms; animation-duration:700ms;">
                                                    <!--Services-->
                                                    <div class="vlt-services">
                                                        <h6 class="vlt-display-1 has-first-color">Collaboration &amp; Research</h6>
                                                        <div class="vlt-gap-10"></div>
                                                        <h5 class="vlt-services__title">Miro</h5>
                                                        <p>Notion AI &middot; FigJam</p>
                                                    </div>
                                                </div>
                                                <div class="vlt-gap-40"></div>
                                            </div>
                                            <div class="col-md-4">
                                                <!--Animated Block-->
                                                <div class="vlt-animated-block" style="animation-delay:500ms; animation-duration:700ms;">
                                                    <!--Services-->
                                                    <div class="vlt-services">
                                                        <h6 class="vlt-display-1 has-first-color">Adobe Creative Suite</h6>
                                                        <div class="vlt-gap-10"></div>
                                                        <h5 class="vlt-services__title">Adobe Photoshop</h5>
                                                        <p>Adobe Illustrator</p>
                                                    </div>
                                                </div>
                                                <div class="vlt-gap-40"></div>
                                            </div>
                                            <div class="col-md-4">
                                                <!--Animated Block-->
                                                <div class="vlt-animated-block" style="animation-delay:600ms; animation-duration:700ms;">
                                                    <!--Services-->
                                                    <div class="vlt-services">
                                                        <h6 class="vlt-display-1 has-first-color">Usability Testing &amp; Analytics</h6>
                                                        <div class="vlt-gap-10"></div>
                                                        <h5 class="vlt-services__title">Lookback</h5>
                                                        <p>Maze &middot; Hotjar</p>
                                                    </div>
                                                </div>
                                                <div class="vlt-gap-40"></div>
                                            </div>
                                            <div class="col-md-4">
                                                <!--Animated Block-->
                                                <div class="vlt-animated-block" style="animation-delay:700ms; animation-duration:700ms;">
                                                    <!--Services-->
                                                    <div class="vlt-services">
                                                        <h6 class="vlt-display-1 has-first-color">No-Code &amp; Handoff</h6>
                                                        <div class="vlt-gap-10"></div>
                                                        <h5 class="vlt-services__title">Webflow</h5>
                                                        <p>Zeplin &middot; Framer</p>
                                                    </div>
                                                </div>
                                                <div class="vlt-gap-40"></div>
                                            </div>
                                            <div class="col-md-4">
                                                <!--Animated Block-->
                                                <div class="vlt-animated-block" style="animation-delay:700ms; animation-duration:700ms;">
                                                    <!--Services-->
                                                    <div class="vlt-services">
                                                        <h6 class="vlt-display-1 has-first-color">Front-end Development</h6>
                                                        <div class="vlt-gap-10"></div>
                                                        <h5 class="vlt-services__title">HTML &middot; CSS &middot; JavaScript</h5>
                                                        <p>Bootstrap</p>
                                                    </div>
                                                </div>
                                                <div class="vlt-gap-40"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!--Capabilities-->
                <!--Section-->
                <div class="vlt-section pp-scrollable" data-anchor="Capabilities" data-brightness="dark">
                    <div class="vlt-section__vertical-align">
                        <div class="vlt-section__content">
                            <!--Ken Burn Effect-->
                            <div class="vlt-section__ken-burn-background"><img src="images/attachment-03.jpg" alt=""></div>
                            <div class="vlt-project-showcase-slider d-block d-lg-none">
                                <div class="container">
                                    <div class="swiper-container">
                                        <div class="swiper-wrapper">
                                            <div class="swiper-slide">
                                                <div class="vlt-work">
                                                    <div class="vlt-work-thumbnail"><img src="images/portfolio/capabilities/1.jpg" alt=""><a class="vlt-work-thumbnail__link" href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"></a></div>
                                                    <div class="vlt-work-content">
                                                        <header class="vlt-work-header">
                                                            <div class="vlt-work-meta"><span>Strategy</span></div>
                                                            <h3 class="vlt-work-title"><a target="_blank" rel="noopener" href="https://www.behance.net/tamilselvan5">Product Design &amp; Strategy</a></h3>
                                                        </header>
                                                        <footer class="vlt-work-footer"><a class="vlt-work__link vlt-link-with-arrow" target="_blank" rel="noopener" href="https://www.behance.net/tamilselvan5"><span class="vlt-link-with-arrow__text">View on Behance</span><span class="vlt-link-with-arrow__icon"><svg class="ux-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></footer>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="swiper-slide">
                                                <div class="vlt-work">
                                                    <div class="vlt-work-thumbnail"><img src="images/portfolio/capabilities/2.jpg" alt=""><a class="vlt-work-thumbnail__link" href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"></a></div>
                                                    <div class="vlt-work-content">
                                                        <header class="vlt-work-header">
                                                            <div class="vlt-work-meta"><span>Research</span></div>
                                                            <h3 class="vlt-work-title"><a target="_blank" rel="noopener" href="https://www.behance.net/tamilselvan5">User Experience &amp; Research</a></h3>
                                                        </header>
                                                        <footer class="vlt-work-footer"><a class="vlt-work__link vlt-link-with-arrow" target="_blank" rel="noopener" href="https://www.behance.net/tamilselvan5"><span class="vlt-link-with-arrow__text">View on Behance</span><span class="vlt-link-with-arrow__icon"><svg class="ux-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></footer>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="swiper-slide">
                                                <div class="vlt-work">
                                                    <div class="vlt-work-thumbnail"><img src="images/portfolio/capabilities/3.jpg" alt=""><a class="vlt-work-thumbnail__link" href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"></a></div>
                                                    <div class="vlt-work-content">
                                                        <header class="vlt-work-header">
                                                            <div class="vlt-work-meta"><span>Design</span></div>
                                                            <h3 class="vlt-work-title"><a target="_blank" rel="noopener" href="https://www.behance.net/tamilselvan5">Visual &amp; Interaction Design</a></h3>
                                                        </header>
                                                        <footer class="vlt-work-footer"><a class="vlt-work__link vlt-link-with-arrow" target="_blank" rel="noopener" href="https://www.behance.net/tamilselvan5"><span class="vlt-link-with-arrow__text">View on Behance</span><span class="vlt-link-with-arrow__icon"><svg class="ux-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></footer>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="swiper-slide">
                                                <div class="vlt-work">
                                                    <div class="vlt-work-thumbnail"><img src="images/portfolio/capabilities/4.jpg" alt=""><a class="vlt-work-thumbnail__link" href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"></a></div>
                                                    <div class="vlt-work-content">
                                                        <header class="vlt-work-header">
                                                            <div class="vlt-work-meta"><span>AI</span></div>
                                                            <h3 class="vlt-work-title"><a target="_blank" rel="noopener" href="https://www.behance.net/tamilselvan5">AI &amp; Emerging Technologies</a></h3>
                                                        </header>
                                                        <footer class="vlt-work-footer"><a class="vlt-work__link vlt-link-with-arrow" target="_blank" rel="noopener" href="https://www.behance.net/tamilselvan5"><span class="vlt-link-with-arrow__text">View on Behance</span><span class="vlt-link-with-arrow__icon"><svg class="ux-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></footer>
                                                    </div>
                                                </div>
                                            </div>
                                            <div class="swiper-slide">
                                                <div class="vlt-work">
                                                    <div class="vlt-work-thumbnail"><img src="images/portfolio/capabilities/5.jpg" alt=""><a class="vlt-work-thumbnail__link" href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"></a></div>
                                                    <div class="vlt-work-content">
                                                        <header class="vlt-work-header">
                                                            <div class="vlt-work-meta"><span>Systems</span></div>
                                                            <h3 class="vlt-work-title"><a target="_blank" rel="noopener" href="https://www.behance.net/tamilselvan5">Design Systems</a></h3>
                                                        </header>
                                                        <footer class="vlt-work-footer"><a class="vlt-work__link vlt-link-with-arrow" target="_blank" rel="noopener" href="https://www.behance.net/tamilselvan5"><span class="vlt-link-with-arrow__text">View on Behance</span><span class="vlt-link-with-arrow__icon"><svg class="ux-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a></footer>
                                                    </div>
                                                </div>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="vlt-project-showcase d-none d-lg-flex">
                                <ul class="vlt-project-showcase__items">
                                    <li class="vlt-project-showcase__item">
                                        <h3 class="vlt-project-showcase__item__title"><a href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener">Product Design &amp; Strategy</a></h3><span class="vlt-project-showcase__item__category">Strategy</span>
                                    </li>
                                    <li class="vlt-project-showcase__item">
                                        <h3 class="vlt-project-showcase__item__title"><a href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener">User Experience &amp; Research</a></h3><span class="vlt-project-showcase__item__category">Research</span>
                                    </li>
                                    <li class="vlt-project-showcase__item">
                                        <h3 class="vlt-project-showcase__item__title"><a href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener">Visual &amp; Interaction Design</a></h3><span class="vlt-project-showcase__item__category">Design</span>
                                    </li>
                                    <li class="vlt-project-showcase__item">
                                        <h3 class="vlt-project-showcase__item__title"><a href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener">AI &amp; Emerging Technologies</a></h3><span class="vlt-project-showcase__item__category">AI</span>
                                    </li>
                                    <li class="vlt-project-showcase__item">
                                        <h3 class="vlt-project-showcase__item__title"><a href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener">Design Systems</a></h3><span class="vlt-project-showcase__item__category">Systems</span>
                                    </li>

                                </ul>
                                <div class="vlt-project-showcase__images">
                                    <div class="vlt-project-showcase__image"><img src="images/portfolio/capabilities/1.jpg" alt=""></div>
                                    <div class="vlt-project-showcase__image"><img src="images/portfolio/capabilities/2.jpg" alt=""></div>
                                    <div class="vlt-project-showcase__image"><img src="images/portfolio/capabilities/3.jpg" alt=""></div>
                                    <div class="vlt-project-showcase__image"><img src="images/portfolio/capabilities/4.jpg" alt=""></div>
                                    <div class="vlt-project-showcase__image"><img src="images/portfolio/capabilities/5.jpg" alt=""></div>

                                </div>
                            </div>
                        </div>
                    </div>
                </div>
<?php if ($showAwards) : ?>
                <!--Awards-->
                <!--Section-->
                <div class="vlt-section pp-scrollable" data-anchor="Awards" data-brightness="light">
                    <div class="vlt-section__vertical-align">
                        <div class="vlt-section__content">
                            <!--Particles-->
                            <div class="vlt-section__particles">
                                <div class="vlt-particle vlt-custom--2355 vlt-fade-in-left" style="background-image: url(assets/img/root/elipse-light.png); animation-delay: 500ms;"></div>
                            </div>
                            <div class="container">
                                <div class="row align-items-center">
                                    <div class="col-lg-5 offset-lg-1">
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:0s; animation-duration:700ms;">
                                            <h4>Recognition, <span class="has-first-color">from the people I built with.</span></h4>
                                            <div class="vlt-gap-20"></div>
                                            <!--<p>Fowl be so, under sea land, tree fruitful. Man don't<br>given <strong>unto second may</strong> of dominion beginning.</p>-->
                                        </div>
                                        <div class="vlt-gap-50"></div>
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:100ms; animation-duration:700ms;">
                                            <!--Award Item-->
                                            <div class="vlt-award-item">
                                                <div class="vlt-award-item__logo"><img src="images/dxc.png" alt="DXC Technology" width="67" height="18" loading="lazy">
                                                </div>
                                                <div class="vlt-award-item__content">
                                                    <h6>CAMPS AWARD</h6>
                                                    <p>MAY 2023</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="vlt-gap-30"></div>
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:200ms; animation-duration:700ms;">
                                            <!--Award Item-->
                                            <div class="vlt-award-item">
                                                <div class="vlt-award-item__logo"><img src="images/dxc.png" alt="DXC Technology" width="67" height="18" loading="lazy">
                                                </div>
                                                <div class="vlt-award-item__content">
                                                    <h6>COLLABORATION AWARD</h6>
                                                    <p>MARCH 2023</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="vlt-gap-30"></div>
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:300ms; animation-duration:700ms;">
                                            <!--Award Item-->
                                            <div class="vlt-award-item">
                                                <div class="vlt-award-item__logo"><img src="images/dxc.png" alt="DXC Technology" width="67" height="18" loading="lazy">
                                                </div>
                                                <div class="vlt-award-item__content">
                                                    <h6>CAMPS AWARD</h6>
                                                    <p>MAY 2022</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="vlt-gap-100--md"></div>
                                    </div>
                                    <div class="col-lg-4 offset-lg-1">
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:400ms; animation-duration:700ms;">
                                            <div class="vlt-slide-photo">
                                                <div class="vlt-slide-photo__inside"><img src="images/44.JPG" alt="">

                                                </div>

                                                <div class="vlt-slide-photo__particle vlt-fade-in-left--small negative-z-index" style="right: -40px; top: -40px; width: 290px; transition-delay: 1.2s;"><img src="assets/img/root/plus-light-pattern.png" alt=""></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
<?php endif; ?>
<?php if ($testimonials) : ?>
                <!--Testimonials-->
                <!--Section-->
                <div class="vlt-section pp-scrollable" data-anchor="Testimonials" data-brightness="dark">
                    <div class="vlt-section__vertical-align">
                        <div class="vlt-section__content">
                            <!--Ken Burn Effect-->
                            <div class="vlt-section__ken-burn-background"><img src="images/bg-1.jpg" alt=""></div>
                            <div class="container">
                                <div class="row">
                                    <div class="col-lg-10 offset-lg-1">
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:0s; animation-duration:700ms;">
                                            <div class="d-block d-md-flex align-items-center justify-content-between">
                                                <h2 class="h1 has-white-color">Testimonials</h2>
                                                <div class="vlt-gap-30--sm"></div>
                                                <div class="vlt-testimonial-slider-controls"><span class="prev" role="button" tabindex="0" aria-label="Previous"><svg class="ux-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></span><span class="pagination" aria-live="polite"></span><span class="next" role="button" tabindex="0" aria-label="Next"><svg class="ux-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>
                                            </div>
                                        </div>
                                        <div class="vlt-gap-50"></div>
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:100ms; animation-duration:700ms;">
                                            <!--Testimonial Slider-->
                                            <div class="vlt-testimonial-slider">
                                                <div class="swiper-container">
                                                    <div class="swiper-wrapper">
<?php foreach ($testimonials as $t) : ?>
                                                            <!--Testimonial Item-->
                                                            <div class="vlt-testimonial-item" style="background: #eb000d url(assets/img/root/cartographer.png) repeat;">
                                                                <div class="vlt-testimonial-item__content">
                                                                    <p><?php echo htmlspecialchars($t['quote'], ENT_QUOTES, 'UTF-8'); ?></p>
                                                                    <div class="vlt-testimonial-item__meta">
                                                                        <h6><?php echo htmlspecialchars($t['name'], ENT_QUOTES, 'UTF-8'); ?></h6><span><?php echo htmlspecialchars($t['role'], ENT_QUOTES, 'UTF-8'); ?></span>
                                                                    </div>
                                                                </div>
                                                            </div>
<?php endforeach; ?>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>


                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
<?php endif; ?>
                <!--Education-->
                <!--Section-->
                <div class="vlt-section pp-scrollable" data-anchor="Education" data-brightness="light">
                    <div class="vlt-section__vertical-align">
                        <div class="vlt-section__content">
                            <!--Particles-->
                            <div class="vlt-section__particles">
                                <div class="vlt-particle vlt-custom--1259 vlt-fade-in-right" style="background-image: url(assets/img/root/plus-light-pattern.png); animation-delay: 750ms;"></div>
                                <div class="vlt-particle vlt-custom--2355 vlt-fade-in-left" style="background-image: url(assets/img/root/elipse-light.png); animation-delay: 500ms;"></div>
                            </div>
                            <div class="container">
                                <div class="row">
                                    <div class="col-lg-10 offset-lg-1">
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:0s; animation-duration:700ms;">
                                            <h2 class="h1">Foundations.</h2>
                                            <div class="vlt-gap-20"></div>
                                            <h4>Trained in computing. <span class="has-first-color">Retrained in craft.</span></h4>
                                        </div>
                                        <div class="vlt-gap-50"></div>
                                        <div class="row">
                                            <div class="col-md-6">
                                                <!--Animated Block-->
                                                <div class="vlt-animated-block" style="animation-delay:200ms; animation-duration:700ms;">
                                                    <div class="vlt-timeline-item">
                                                        <span class="vlt-timeline-item__year">JUL 2016 - APR 2018</span>
                                                        <div class="vlt-gap-10"></div>
                                                        <h5 class="vlt-timeline-item__title">Master of Computer Applications (MCA)</h5>
                                                        <div class="vlt-gap-10"></div>
                                                        <p class="vlt-timeline-item__text">Sacred Heart College<br>Tirupattur, India</p>
                                                    </div>
                                                </div>
                                                <div class="vlt-gap-40--sm"></div>
                                            </div>
                                            <div class="col-md-6">
                                                <!--Animated Block-->
                                                <div class="vlt-animated-block" style="animation-delay:400ms; animation-duration:700ms;">
                                                    <div class="vlt-timeline-item">
                                                        <span class="vlt-timeline-item__year">AUG 2023 - DEC 2023</span>
                                                        <div class="vlt-gap-10"></div>
                                                        <h5 class="vlt-timeline-item__title">Advanced UX/UI Design Bootcamp</h5>
                                                        <div class="vlt-gap-10"></div>
                                                        <p class="vlt-timeline-item__text">Design Boat UX/UI School<br>Bangalore, India</p>
                                                    </div>
                                                </div>
                                                <div class="vlt-gap-40--sm"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!--Contact-->
                <!--Section-->
                <div class="vlt-section pp-scrollable" data-anchor="Contact" data-brightness="dark">
                    <div class="vlt-section__vertical-align">
                        <div class="vlt-section__content">
                            <!--Ken Burn Effect-->
                            <div class="vlt-section__ken-burn-background"><img src="images/attachment-05.jpg" alt=""></div>
                            <div class="container">
                                <div class="row">
                                    <div class="col-lg-10 offset-lg-1">
                                        <!--Animated Block-->
                                        <div class="vlt-animated-block" style="animation-delay:0s; animation-duration:700ms;">
                                            <!--Contact card. Styles: assets/css/pixel.css; buttons wired in pixel.js-->
                                            <div class="px-contact">
                                                <div class="px-contact__top">
                                                    <p class="px-contact__k">Contact</p>
<?php if (AVAILABILITY !== '') : ?>
                                                    <p class="px-open"><?= htmlspecialchars(AVAILABILITY) ?></p>
<?php endif; ?>
                                                </div>
                                                <h2 class="px-contact__title">Let&rsquo;s <em>talk.</em></h2>
                                                <p class="px-contact__lede">Some work is better walked through than published. Ask for a walkthrough &mdash; or ask Albus first. It&rsquo;s quick.</p>
                                                <div class="px-contact__actions">
                                                    <a class="px-pill px-pill--solid" href="mailto:tamilsoft.design@gmail.com"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>tamilsoft.design@gmail.com</a>
                                                    <button type="button" class="px-pill" data-px="copy-email" data-email="tamilsoft.design@gmail.com"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg><span>Copy email</span></button>
                                                    <button type="button" class="px-pill" data-px="open-chat"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="7" width="16" height="13" rx="4"/><path d="M12 3v4M9.5 13h.01M14.5 13h.01"/></svg>Ask Albus</button>
                                                    <a class="px-pill" href="https://drive.google.com/file/d/1_TdCRu88sQYzBtY5pvJIjp-dVX5ThvIp/view" target="_blank" rel="noopener"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v12M6 11l6 6 6-6M5 20h14"/></svg>Résumé</a>
                                                </div>
                                                <div class="px-contact__meta">
                                                    <div><span>Latest</span><p>Senior Product Designer, Visionquest</p></div>
                                                    <div><span>Before</span><p>DXC Technology &middot; Inventech &middot; Sisesoft</p></div>
                                                    <div><span>Elsewhere</span><p><a href="https://www.linkedin.com/in/tamilselvan-madhu-8116ba178/" target="_blank" rel="noopener">LinkedIn</a> &middot; <a href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener">Behance</a> &middot; <a href="tel:+919786688777">+91 97866 88777</a></p></div>
                                                    <div><span>Based in</span><p>Krishnagiri, Tamil Nadu, India</p></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!--Progress Bar-->
                <ul class="vlt-fullpage-slider-progress-bar">
                    <li data-menuanchor="Home"></li>
                    <li data-menuanchor="About"></li>
                    <li data-menuanchor="Work"></li>
                    <li data-menuanchor="Experience"></li>
                    <li data-menuanchor="Tools"></li>
                    <li data-menuanchor="Capabilities"></li>
<?php if ($showAwards) : ?>
                    <li data-menuanchor="Awards"></li>
<?php endif; ?>
<?php if ($testimonials) : ?>
                    <li data-menuanchor="Testimonials"></li>
<?php endif; ?>
                    <li data-menuanchor="Education"></li>
                    <li data-menuanchor="Contact"></li>
                </ul>
                <!--Numbers-->
                <div class="vlt-fullpage-slider-numbers"></div>
            </div>
            <!--Footer-->
            <footer class="vlt-footer vlt-footer--fixed">
                <!--Copyright-->
                <div class="vlt-footer-copyright">
                    <p>&copy; TAMILSOFT <?php echo date("Y"); ?> Copyright.<br>All rights reserved.</p>
                </div>
            </footer>
        </main>
        <!--Libs-->
        <!--Site bundle: jQuery, theme plugins, helpers and controllers in load order-->
        <script src="<?php echo e(asset('assets/scripts/app.js')); ?>"></script>
        <script src="<?php echo e(asset('assets/scripts/pixel.js')); ?>"></script>
        <!--Content protection. Inlined rather than fetched: at 3.6 KB the
            request costs more than the bytes, and it is the only script the
            case-study pages need at all.-->
        <script>
            /**
             * Content protection — deters casual copying of the portfolio work.
             *
             * Scope, honestly stated: this raises the effort bar for a casual visitor. It is
             * not a security control and cannot be one. view-source:, curl, the DevTools menu
             * item, Save Page, print-to-PDF and disabling JS all bypass every line below, and
             * any image on the page has already been downloaded to the visitor's machine.
             *
             * Configure via the two lists at the top rather than editing the handlers.
             */
            (function () {
                'use strict';

                /**
                 * Text inside these stays selectable.
                 *
                 * Your own contact details are here on purpose: a client who cannot copy your
                 * email address just leaves. Blocking selection here would cost you leads to
                 * protect nothing — the address is in the page source regardless.
                 * Empty this string if you want the page locked with no exceptions.
                 */
                var SELECTABLE = '.vlt-navbar-contacts, .vlt-offcanvas-menu__copyright, a[href^="mailto:"], a[href^="tel:"], [data-selectable]';

                /** Right-click stays available on form fields, or paste/spellcheck break. */
                var CONTEXT_ALLOWED = 'input, textarea, select, [contenteditable="true"]';

                function isAllowed(target, selector) {
                    return selector !== '' && target instanceof Element && target.closest(selector) !== null;
                }

                /* --- Right click ----------------------------------------------------- */

                document.addEventListener('contextmenu', function (e) {
                    if (isAllowed(e.target, CONTEXT_ALLOWED)) {
                        return;
                    }
                    e.preventDefault();
                });

                /* --- Text selection -------------------------------------------------- */

                document.addEventListener('selectstart', function (e) {
                    if (isAllowed(e.target, SELECTABLE) || isAllowed(e.target, CONTEXT_ALLOWED)) {
                        return;
                    }
                    e.preventDefault();
                });

                ['copy', 'cut'].forEach(function (type) {
                    document.addEventListener(type, function (e) {
                        if (isAllowed(e.target, SELECTABLE) || isAllowed(e.target, CONTEXT_ALLOWED)) {
                            return;
                        }
                        e.preventDefault();
                    });
                });

                /* --- Image dragging -------------------------------------------------- */

                document.addEventListener('dragstart', function (e) {
                    if (e.target instanceof Element && e.target.matches('img')) {
                        e.preventDefault();
                    }
                });

                /* --- Keyboard shortcuts ---------------------------------------------- */

                document.addEventListener('keydown', function (e) {
                    if (isAllowed(e.target, CONTEXT_ALLOWED)) {
                        return;
                    }

                    var key = (e.key || '').toLowerCase();
                    var ctrl = e.ctrlKey || e.metaKey;

                    // F12 — the browser owns this one; preventDefault often will not stop it.
                    if (key === 'f12') {
                        e.preventDefault();
                        return;
                    }

                    if (ctrl && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) {
                        e.preventDefault();
                        return;
                    }

                    // u = view source, s = save page, a = select all, p = print, c = copy
                    if (ctrl && (key === 'u' || key === 's' || key === 'a' || key === 'p' || key === 'c')) {
                        e.preventDefault();
                    }
                });

                /* --- Flag for CSS ---------------------------------------------------- */

                // Set from JS, not hardcoded in the HTML, so that with JS disabled the page
                // stays selectable rather than being unusable and still unprotected.
                document.documentElement.classList.add('is-protected');

            }());
        </script>
    </body>

</html><?php
    return ob_get_clean();
}

/* ==========================================================================
   Static-site generator
   ========================================================================== */

/**
 * The templates link to each other as PHP so they can be previewed through a
 * server; the published files are static. Rewrite those links on the way out.
 */
function static_links(string $html): string
{
    return strtr($html, [
        'href="index.php#'   => 'href="./#',
        'href="index.php"'   => 'href="./"',
        // Explicit .html so links work even where mod_rewrite is off
        // (and in the XAMPP subfolder); .htaccess still serves the clean URLs.
        'href="projects.php"' => 'href="projects.html"',
    ]);
}

/** work.php?p=slug becomes work-slug — one rewrite per project. */
function static_work_links(string $html, array $slugs): string
{
    foreach ($slugs as $slug) {
        $html = str_replace('href="work.php?p=' . rawurlencode($slug) . '"', 'href="work-' . $slug . '.html"', $html);
    }
    return $html;
}

/**
 * Tidy the generated markup so "view source" reads cleanly.
 *
 * PHP template tags leave behind trailing spaces and whitespace-only lines
 * (a `<?php ?>` on its own indented line becomes a line of pure indentation).
 * This strips the trailing whitespace from every line and empties any
 * whitespace-only line, then caps blank runs at one. It only ever removes
 * insignificant whitespace, so rendered output is unchanged — and the site has
 * no <pre>/<textarea> whose content this could disturb.
 */
function tidy_html(string $html): string
{
    $lines = explode("\n", $html);
    foreach ($lines as &$line) {
        $line = rtrim($line);
    }
    unset($line);
    $html = implode("\n", $lines);
    // Collapse three-or-more consecutive blank lines down to one.
    return preg_replace("/\n{3,}/", "\n\n", $html);
}

if (PHP_SAPI === 'cli') {
    $root  = dirname(__DIR__);
    $slugs = array_keys(projects_data());
    $wrote = [];

    $pages = ['index.html' => render_index(), 'projects.html' => render_projects()];
    // Locked projects get no page: the case study is unfinished, and an
    // unlinked file is still a file someone can find.
    foreach (projects_data() as $slug => $project) {
        if (!empty($project['locked'])) { continue; }
        $pages['work-' . $slug . '.html'] = render_work($slug);
    }

    foreach ($pages as $file => $html) {
        $html = tidy_html(optimize_img_tags(static_work_links(static_links($html), $slugs), $root));
        file_put_contents($root . '/' . $file, $html);
        $wrote[] = sprintf('  %-44s %6.1f KB', $file, strlen($html) / 1024);
    }

    // robots.txt + sitemap.xml — every generated page, at its clean URL.
    $today = date('Y-m-d');
    $urls  = '';
    foreach (array_keys($pages) as $file) {
        $loc   = $file === 'index.html' ? '' : substr($file, 0, -5);
        $urls .= '  <url><loc>' . SITE_URL . '/' . $loc . '</loc><lastmod>' . $today . "</lastmod></url>\n";
    }
    file_put_contents($root . '/sitemap.xml', "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n" . $urls . "</urlset>\n");
    file_put_contents($root . '/robots.txt', "User-agent: *\nDisallow: /php-src/\n\nSitemap: " . SITE_URL . "/sitemap.xml\n");
    $wrote[] = '  sitemap.xml, robots.txt';

    echo "Regenerated " . count($wrote) . " pages:\n" . implode("\n", $wrote) . "\n";
}
