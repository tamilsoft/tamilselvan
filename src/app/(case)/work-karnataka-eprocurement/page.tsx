import Link from "next/link";
import { JsonLd, SiteNavbar, SiteFooter, pageMetadata, PERSON_JSON_LD, SHARE_IMAGE, SITE_URL } from "@/components/site";
import { Albus, ChapterMenu, type ChapterPart } from "@/components/client";
import type { AlbusConfig } from "@/lib/albus";

const TITLE = "Karnataka eProcurement System — Case Study | Tamilselvan Madhu";
const DESCRIPTION =
  "Rebuilding how a state government buys — 2,000+ screens and 9 modules on one accessible design system.";

export const metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/work-karnataka-eprocurement",
  type: "article",
});

export default function KarnatakaCaseStudy() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: "Karnataka eProcurement System",
          description: DESCRIPTION,
          image: SHARE_IMAGE,
          url: `${SITE_URL}/work-karnataka-eprocurement`,
          author: PERSON_JSON_LD,
        }}
      />
      {/* Reading progress: ChapterMenu sets the width as the page scrolls. */}
      <div className="cs-progress" aria-hidden="true">
        <span></span>
      </div>
      <SiteNavbar backHref="/projects" backLabel="All work" />
      <main className="cs-main">
        <CaseHero />
        <CaseFacts />
        <CaseFile />
        {/* The read: chapter menu beside the chapters */}
        <div className="cs-container cs-read">
          <ChapterMenu parts={CHAPTER_PARTS} />
          <div className="cs-read__body">
            <Chapters />
          </div>
        </div>
        <CaseClosing />
      </main>
      <SiteFooter />
      <Albus config={ALBUS_CONFIG} />
    </>
  );
}

/* ======================================================================
   Hero
   ====================================================================== */

function CaseHero() {
  return (
    <section className="cs-hero">
      <div className="cs-hero__pattern" aria-hidden="true"></div>
      <div className="cs-container">
        <div className="cs-hero__grid">
          <div className="cs-hero__text">
            <div className="cs-hero__meta">
              <span className="cs-hero__category">Government · B2G</span>
              {" "}
              <span className="cs-hero__year">2021 — 2023</span>
              {" "}
              <span className="cs-hero__year">18 min read</span>
            </div>
            <h1 className="cs-hero__title">Karnataka eProcurement System</h1>
            <p className="cs-hero__subtitle">
              Rebuilding how a state government buys — 2,000+ screens and 9 modules on one accessible design system.
            </p>
          </div>
          <div className="cs-hero__shot">
            <img width="1429" height="1101" data-dims="" src="/assets/images/projects/karnataka-eprocurement/web-portal.webp" alt="The Karnataka eProcurement portal open on a laptop" fetchPriority="high" decoding="sync" />
          </div>
        </div>
        <div className="cs-stats">
          <div className="cs-stat">
            <div className="cs-stat__value">2,000+</div>
            <div className="cs-stat__label">Screens redesigned</div>
          </div>
          <div className="cs-stat">
            <div className="cs-stat__value">9+</div>
            <div className="cs-stat__label">Modules delivered</div>
          </div>
          <div className="cs-stat">
            <div className="cs-stat__value">50%</div>
            <div className="cs-stat__label">Faster page loads</div>
          </div>
          <div className="cs-stat">
            <div className="cs-stat__value">30%</div>
            <div className="cs-stat__label">Design productivity</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   Facts
   ====================================================================== */

function CaseFacts() {
  return (
    <section className="cs-facts">
      <div className="cs-container">
        <div className="cs-facts__grid">
          <div className="cs-fact">
            <div className="cs-fact__label">Role</div>
            <div className="cs-fact__value">Lead Application Designer</div>
          </div>
          <div className="cs-fact">
            <div className="cs-fact__label">Client</div>
            <div className="cs-fact__value">Government of Karnataka</div>
          </div>
          <div className="cs-fact">
            <div className="cs-fact__label">Employer</div>
            <div className="cs-fact__value">DXC Technology</div>
          </div>
          <div className="cs-fact">
            <div className="cs-fact__label">Team</div>
            <div className="cs-fact__value">8+ designers</div>
          </div>
          <div className="cs-fact">
            <div className="cs-fact__label">Duration</div>
            <div className="cs-fact__value">Sep 2021 — Jul 2023</div>
          </div>
          <div className="cs-fact">
            <div className="cs-fact__label">Platform</div>
            <div className="cs-fact__value">Web &amp; mobile</div>
          </div>
          <div className="cs-fact">
            <div className="cs-fact__label">Tools</div>
            <div className="cs-fact__value">Figma, Adobe XD, Zeplin</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   Case file
   ====================================================================== */

function CaseFile() {
  return (
    <section className="cs-casefile" id="casefile" data-px-say="The short version, in three beats. The rest of the page is the long version.">
      <div className="cs-container">
        <div className="cs-casefile__card">
          <p className="cs-casefile__eyebrow">The case file</p>
          <div className="cs-casefile__grid">
            <div className="cs-casefile__col">
              <span className="cs-casefile__k">What was asked</span>
              <p className="cs-casefile__asked">Redesign the state’s tender portal.</p>
            </div>
            <div className="cs-casefile__col">
              <span className="cs-casefile__k">What it really was</span>
              <p className="cs-casefile__meant">
                Nine separately-built modules spoke nine dialects of the same procurement law — on a platform every supplier in the state has to use, often from an old phone on a slow connection.
              </p>
            </div>
            <div className="cs-casefile__col">
              <span className="cs-casefile__k">What changed</span>
              <ul className="cs-casefile__list">
                <li>2,000+ screens on one WCAG-compliant design system</li>
                <li>Pages loading 50% faster on real-world connections</li>
                <li>A team of 8+ designers, about 30% more productive</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   Chapters, in reading order
   ====================================================================== */

/** Every chapter of the case study, in reading order. */
function Chapters() {
  return (
    <>
      <Overview />
      <ProjectBrief />
      <ProblemStatement />
      <DesignChallenge />
      <HowIWork />
      <Research />
      <Personas />
      <EmpathyMap />
      <SupplierJourney />
      <InformationArchitecture />
      <UserFlows />
      <DesignSystem />
      <Solution />
      <MobileExperience />
      <Impact />
      <KeyLearnings />
    </>
  );
}

/* ======================================================================
   Chapter: Overview
   ====================================================================== */

/** Chapter: Overview */
function Overview() {
  return (
    <section className="cs-chapter cs-chapter--overview" id="overview">
      <h2 className="cs-section__title">Overview</h2>
      <div className="cs-prose">
        <p>
          The Karnataka eProcurement System is the single channel through which state departments publish tenders and suppliers bid for public contracts. It carries real public money, and its users are not enthusiasts — they are procurement officers working to statutory deadlines and suppliers who may log in only a handful of times a year, often from older devices and unreliable connections.
        </p>
        <p>
          Between September 2021 and July 2023 at DXC Technology, I led the end-to-end UX redesign and delivery of the platform: more than 2,000 screens across 9+ modules, rebuilt on a scalable, WCAG-compliant design system, with a team of 8+ designers.
        </p>
      </div>
      <div className="cs-brief">
        <div className="cs-brief__cell">
          <h3 className="cs-brief__label">Business goal</h3>
          <p className="cs-brief__text">
            Move state procurement onto a platform that is transparent and auditable by design, and that meets the government’s statutory accessibility obligation as a property of the build rather than a remediation pass.
          </p>
        </div>
        <div className="cs-brief__cell">
          <h3 className="cs-brief__label">User goal</h3>
          <p className="cs-brief__text">
            Let an officer publish a compliant tender without rework, and let a supplier — often bidding a handful of times a year — submit a complete bid before the deadline without guessing at what is required.
          </p>
        </div>
        <div className="cs-brief__cell">
          <h3 className="cs-brief__label">My responsibility</h3>
          <p className="cs-brief__text">
            Led the end-to-end UX for the redesign as Lead Application Designer: research and audit, information architecture, flows, the design system, and design QA through delivery, directing a team of 8+ designers.
          </p>
        </div>
        <div className="cs-brief__cell">
          <h3 className="cs-brief__label">Deliverables</h3>
          <p className="cs-brief__text">
            A WCAG-compliant component library, 2,000+ redesigned screens across 9+ modules, restructured IA and navigation, responsive web and mobile patterns, and handoff documentation the engineering team built against.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   Chapter: ProjectBrief
   ====================================================================== */

/** Chapter: The rules were set before the first screen was drawn. */
function ProjectBrief() {
  return (
    <section className="cs-chapter cs-chapter--part" id="section-01" data-px-say="The brief. Notice how much of it is fixed by law, not by taste.">
      <p className="cs-chapter__part">The problem</p>
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">Project brief</span>
        {" "}The rules were set before the first screen was drawn.
      </h2>
      <div className="cs-prose">
        <p>
          A public procurement platform is not a product with a roadmap its designers control. The requirements arrive from statute and from the departments that operate it, and the measures of success are set before the first screen is drawn. Stating those up front is what makes the rest of the decisions in this case study legible.
        </p>
      </div>
      <dl className="cs-briefrows">
        <div className="cs-briefrows__row">
          <dt className="cs-briefrows__label">Client requirements</dt>
          <dd className="cs-briefrows__value">
            <ul>
              <li>Modernise the platform the state publishes all public tenders through.</li>
              <li>Meet WCAG accessibility as a delivery requirement, not a later remediation.</li>
              <li>Unify 9+ modules that had each been commissioned and built separately.</li>
              <li>Hold every step mandated by procurement regulation intact.</li>
            </ul>
          </dd>
        </div>
        <div className="cs-briefrows__row">
          <dt className="cs-briefrows__label">Business goals</dt>
          <dd className="cs-briefrows__value">
            <ul>
              <li>Procurement that is transparent and auditable by construction.</li>
              <li>A platform maintainable as one product rather than nine.</li>
              <li>Design throughput that could sustain 2,000+ screens.</li>
            </ul>
          </dd>
        </div>
        <div className="cs-briefrows__row">
          <dt className="cs-briefrows__label">Primary users</dt>
          <dd className="cs-briefrows__value">
            <ul>
              <li>Procurement officers publishing and evaluating tenders daily, to statutory deadlines.</li>
              <li>Suppliers bidding occasionally, often on older devices and slow connections.</li>
            </ul>
          </dd>
        </div>
        <div className="cs-briefrows__row">
          <dt className="cs-briefrows__label">Success criteria</dt>
          <dd className="cs-briefrows__value">
            <ul>
              <li>WCAG compliance built into components rather than retrofitted.</li>
              <li>One consistent behaviour for the same action across every module.</li>
              <li>Measurably faster page loads on real-world connections.</li>
              <li>Higher design throughput across a team of 8+.</li>
            </ul>
          </dd>
        </div>
        <div className="cs-briefrows__row">
          <dt className="cs-briefrows__label">Constraints</dt>
          <dd className="cs-briefrows__value">
            <ul>
              <li>The statutory sequence was fixed — no step could be removed or reordered.</li>
              <li>Terminology was set by regulation, not chosen for clarity.</li>
              <li>Legacy patterns across nine modules had to be reconciled, not discarded.</li>
              <li>Older hardware and low bandwidth across the state set the performance floor.</li>
            </ul>
          </dd>
        </div>
      </dl>
    </section>
  );
}

/* ======================================================================
   Chapter: ProblemStatement
   ====================================================================== */

/** Chapter: You can’t simplify a law. You can simplify everything around it. */
function ProblemStatement() {
  return (
    <section className="cs-chapter" id="section-02" data-px-say="Every step exists for a legal reason. Skip one and the tender can be challenged.">
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">Problem statement</span>
        {" "}You can’t simplify a law. You can simplify everything around it.
      </h2>
      <div className="cs-prose">
        <p>
          The flow could not be shortened for its own sake: a step skipped is a tender that can be legally challenged. Accessibility was not a quality bar to aspire to but a statutory obligation. And the system had grown module by module over years, each addition carrying its own patterns, until the same action looked and behaved differently depending on where in the platform you met it.
        </p>
      </div>
      <div className="cs-callout">
        <h3 className="cs-callout__title">What made it hard</h3>
        <ul className="cs-callout__list cs-callout__list--terms">
          <li>
            <strong>Legal exactness</strong>
            <span className="cs-callout__dash">—</span>
            <span>every flow had to hold up to procurement regulation and audit.</span>
          </li>
          <li>
            <strong>Statutory accessibility</strong>
            <span className="cs-callout__dash">—</span>
            <span>WCAG compliance was a delivery requirement, not a stretch goal.</span>
          </li>
          <li>
            <strong>Infrequent, high-stakes use</strong>
            <span className="cs-callout__dash">—</span>
            <span>suppliers bid rarely, under deadline, with money at stake.</span>
          </li>
          <li>
            <strong>Scale</strong>
            <span className="cs-callout__dash">—</span>
            <span>9+ modules and 2,000+ screens had to feel like one product.</span>
          </li>
          <li>
            <strong>Real-world conditions</strong>
            <span className="cs-callout__dash">—</span>
            <span>older hardware and low bandwidth across the state.</span>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ======================================================================
   Chapter: DesignChallenge
   ====================================================================== */

/** Chapter: One question ran the whole project. */
function DesignChallenge() {
  return (
    <section className="cs-chapter" id="section-03" data-px-say="This is the question everything else on the page answers.">
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">The design challenge</span>
        {" "}One question ran the whole project.
      </h2>
      <div className="cs-challenge">
        <p className="cs-challenge__question">
          How do you make a legally rigid, 2,000-screen government platform feel navigable to someone who uses it twice a year — without removing a single step the law requires?
        </p>
        <div className="cs-challenge__text cs-prose">
          <p>
            Every simplification a designer would normally reach for was unavailable. The steps could not be reduced, the sequence could not be reordered, and the terminology was fixed by regulation. What remained was everything around the process: how clearly each stage announced itself, how consistently the same action behaved across 9+ modules, how well the system held up on an old device over a slow connection, and whether accessibility was built in or bolted on.
          </p>
        </div>
        <h3 className="cs-challenge__label">The UX questions that followed</h3>
        <ol className="cs-questions">
          <li>How does a platform explain its own stage to someone with no chance to learn it?</li>
          <li>How does one action behave identically across nine separately-built modules?</li>
          <li>How does a mandatory step read as purposeful rather than as an obstacle?</li>
          <li>How does accessibility become a property of the system rather than a checklist?</li>
        </ol>
        <h3 className="cs-challenge__label">How we would know it worked</h3>
        <div className="cs-metrics">
          <div className="cs-metric">
            <div className="cs-metric__value">WCAG</div>
            <div className="cs-metric__label">Compliance built into components by default, not retrofitted</div>
          </div>
          <div className="cs-metric">
            <div className="cs-metric__value">50%</div>
            <div className="cs-metric__label">Reduction in page load time on the connections the state actually uses</div>
          </div>
          <div className="cs-metric">
            <div className="cs-metric__value">30%</div>
            <div className="cs-metric__label">Gain in design throughput across a team of 8+</div>
          </div>
          <div className="cs-metric">
            <div className="cs-metric__value">1</div>
            <div className="cs-metric__label">Consistent behaviour for the same action across every module</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   Chapter: HowIWork
   ====================================================================== */

/** Chapter: The method behind every decision on this page. */
function HowIWork() {
  return (
    <section className="cs-chapter" id="section-04" data-px-say="The process is folded away. Open it if you like methods; skip it if you like outcomes.">
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">How I work — end to end</span>
        {" "}The method behind every decision on this page.
      </h2>
      <div className="cs-prose">
        <p>
          UX is not &quot;research, then UI&quot;. It is a loop that holds four things in tension at once — the business problem, real user evidence, design thinking and technical feasibility — and keeps learning after launch. The six phases below are how I move a product from a business problem to measurable user value; the sections that follow walk the Karnataka platform through exactly these steps.
        </p>
      </div>
      <div className="cs-process">
        <p className="cs-process__statement">
          I solve product problems by balancing user needs, business objectives and technical feasibility.
        </p>
        <ol className="cs-process__phases">
          <li className="cs-process__phase">
            <div className="cs-process__phase-head">
              <span className="cs-process__phase-num">01</span>
              <h3 className="cs-process__phase-name">Discover</h3>
            </div>
            <p className="cs-process__objective">
              Understand the business problem, the users, the goals and the constraints before a single screen is drawn.
            </p>
            <div className="cs-process__block">
              <span className="cs-process__label">Key activities</span>
              <ul className="cs-process__tags">
                <li>Business requirements</li>
                <li>Stakeholder discussions</li>
                <li>Project goals</li>
                <li>User &amp; stakeholder definition</li>
                <li>Timeline &amp; constraints</li>
                <li>Problem discovery</li>
                <li>Research planning</li>
              </ul>
            </div>
            <div className="cs-process__block">
              <span className="cs-process__label">Deliverables</span>
              <p className="cs-process__text">Project brief, goals, constraints and an initial problem statement.</p>
            </div>
            <div className="cs-process__decision">
              <span className="cs-process__label">Decision</span>
              <p className="cs-process__question">What problem are we actually trying to solve?</p>
            </div>
          </li>
          <li className="cs-process__phase">
            <div className="cs-process__phase-head">
              <span className="cs-process__phase-num">02</span>
              <h3 className="cs-process__phase-name">Research</h3>
            </div>
            <p className="cs-process__objective">Understand real behaviour, needs and pain points from evidence rather than assumption.</p>
            <div className="cs-process__block">
              <span className="cs-process__label">Key activities</span>
              <ul className="cs-process__tags">
                <li>User interviews</li>
                <li>Surveys</li>
                <li>Observation</li>
                <li>Qualitative research</li>
                <li>Quantitative research</li>
                <li>Analytics</li>
                <li>Competitor benchmarking</li>
                <li>Heuristic evaluation</li>
              </ul>
            </div>
            <div className="cs-process__block">
              <span className="cs-process__label">Deliverables</span>
              <p className="cs-process__text">Research findings, behavioural patterns and the competitive landscape.</p>
            </div>
            <div className="cs-process__decision">
              <span className="cs-process__label">Decision</span>
              <p className="cs-process__question">What evidence do we actually have?</p>
            </div>
          </li>
          <li className="cs-process__phase">
            <div className="cs-process__phase-head">
              <span className="cs-process__phase-num">03</span>
              <h3 className="cs-process__phase-name">Define &amp; synthesise</h3>
            </div>
            <p className="cs-process__objective">Turn research into insight — who we are solving for, and which problem is worth solving.</p>
            <div className="cs-process__block">
              <span className="cs-process__label">Key activities</span>
              <ul className="cs-process__tags">
                <li>Research analysis</li>
                <li>Affinity mapping</li>
                <li>Personas</li>
                <li>Empathy mapping</li>
                <li>Motivation mapping</li>
                <li>Pain points</li>
                <li>Problem statement</li>
                <li>Opportunities</li>
                <li>User stories</li>
              </ul>
            </div>
            <div className="cs-process__block">
              <span className="cs-process__label">Deliverables</span>
              <p className="cs-process__text">Personas, insights, pain points, a sharpened problem statement and opportunities.</p>
            </div>
            <div className="cs-process__decision">
              <span className="cs-process__label">Decision</span>
              <p className="cs-process__question">Which problem is worth solving?</p>
            </div>
          </li>
          <li className="cs-process__phase">
            <div className="cs-process__phase-head">
              <span className="cs-process__phase-num">04</span>
              <h3 className="cs-process__phase-name">Structure &amp; ideate</h3>
            </div>
            <p className="cs-process__objective">
              Define how the product and its information should work before deciding how it should look.
            </p>
            <div className="cs-process__block">
              <span className="cs-process__label">Key activities</span>
              <ul className="cs-process__tags">
                <li>Ideation</li>
                <li>Whiteboarding</li>
                <li>Mind mapping</li>
                <li>Card sorting</li>
                <li>Information architecture</li>
                <li>Sitemap</li>
                <li>Navigation</li>
                <li>User flow</li>
                <li>Task flow</li>
                <li>Journey mapping</li>
              </ul>
            </div>
            <div className="cs-process__block">
              <span className="cs-process__label">Deliverables</span>
              <p className="cs-process__text">Information architecture, sitemap, navigation, user and task flows, journey maps.</p>
            </div>
            <div className="cs-process__decision">
              <span className="cs-process__label">Decision</span>
              <p className="cs-process__question">How should the experience work?</p>
            </div>
          </li>
          <li className="cs-process__phase">
            <div className="cs-process__phase-head">
              <span className="cs-process__phase-num">05</span>
              <h3 className="cs-process__phase-name">Design &amp; validate</h3>
            </div>
            <p className="cs-process__objective">Turn the structure into an intuitive interface — and prove it works before it ships.</p>
            <div className="cs-process__block">
              <span className="cs-process__label">Key activities</span>
              <ul className="cs-process__tags">
                <li>Wireframing</li>
                <li>Interaction design</li>
                <li>Visual design</li>
                <li>Design system</li>
                <li>Responsive design</li>
                <li>Prototyping</li>
                <li>Usability testing</li>
                <li>Accessibility / WCAG</li>
                <li>UX laws</li>
                <li>Iteration</li>
                <li>Hi-fi prototype</li>
              </ul>
            </div>
            <div className="cs-process__block">
              <span className="cs-process__label">Deliverables</span>
              <p className="cs-process__text">Wireframes, UI, components, a working prototype and usability findings.</p>
            </div>
            <div className="cs-process__decision">
              <span className="cs-process__label">Decision</span>
              <p className="cs-process__question">Does this work for users, the business and engineering?</p>
            </div>
          </li>
          <li className="cs-process__phase">
            <div className="cs-process__phase-head">
              <span className="cs-process__phase-num">06</span>
              <h3 className="cs-process__phase-name">Deliver &amp; measure</h3>
            </div>
            <p className="cs-process__objective">Ship the validated design faithfully, then understand its real-world impact.</p>
            <div className="cs-process__block">
              <span className="cs-process__label">Key activities</span>
              <ul className="cs-process__tags">
                <li>Developer handoff</li>
                <li>Design documentation</li>
                <li>Engineering collaboration</li>
                <li>Design QA</li>
                <li>Cross-platform validation</li>
                <li>A/B testing</li>
                <li>Product analytics</li>
                <li>Success metrics</li>
                <li>User feedback</li>
                <li>Continuous improvement</li>
              </ul>
            </div>
            <div className="cs-process__block">
              <span className="cs-process__label">Deliverables</span>
              <p className="cs-process__text">Production-ready design, QA sign-off, performance insights and product metrics.</p>
            </div>
            <div className="cs-process__decision">
              <span className="cs-process__label">Decision</span>
              <p className="cs-process__question">Was it built right — and did it create measurable value?</p>
            </div>
          </li>
        </ol>
        <div className="cs-process__loops">
          <span className="cs-process__label">Feedback loops — where the process turns back on itself</span>
          <ul className="cs-process__looplist">
            <li>
              <span className="cs-process__loop-from">Usability testing</span>
              <span className="cs-process__loop-arrow" aria-hidden="true">&#8630;</span>
              <span className="cs-process__loop-to">Research / Define</span>
            </li>
            <li>
              <span className="cs-process__loop-from">Product analytics</span>
              <span className="cs-process__loop-arrow" aria-hidden="true">&#8630;</span>
              <span className="cs-process__loop-to">Define</span>
            </li>
            <li>
              <span className="cs-process__loop-from">Design QA</span>
              <span className="cs-process__loop-arrow" aria-hidden="true">&#8630;</span>
              <span className="cs-process__loop-to">Design</span>
            </li>
            <li>
              <span className="cs-process__loop-from">Post-launch feedback</span>
              <span className="cs-process__loop-arrow" aria-hidden="true">&#8630;</span>
              <span className="cs-process__loop-to">Research</span>
            </li>
            <li>
              <span className="cs-process__loop-from">A/B testing</span>
              <span className="cs-process__loop-arrow" aria-hidden="true">&#8630;</span>
              <span className="cs-process__loop-to">Design / Validate</span>
            </li>
          </ul>
        </div>
        <div className="cs-process__cycle">
          <span className="cs-process__cycle-loop" aria-hidden="true">&#8635;</span>
          <span className="cs-process__cycle-text">Learn → Measure → Iterate → Improve</span>
        </div>
        <div className="cs-process__tools">
          <span className="cs-process__label">Tools &amp; methods, in support of the thinking</span>
          <ul className="cs-process__toollist">
            <li>Figma</li>
            <li>FigJam / Miro</li>
            <li>Storybook</li>
            <li>Design systems</li>
            <li>WCAG</li>
            <li>HTML / CSS</li>
            <li>Agile / Scrum</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   Chapter: Research
   ====================================================================== */

/** Chapter: Two sides of one marketplace, wanting opposite things. */
function Research() {
  return (
    <section className="cs-chapter cs-chapter--part" id="section-05" data-px-say="Departments want control. Bidders want clarity. Same system.">
      <p className="cs-chapter__part">The people</p>
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">Research &amp; discovery</span>
        {" "}Two sides of one marketplace, wanting opposite things.
      </h2>
      <div className="cs-prose">
        <p>
          A department publishes a requirement as a quotation or a tender. Bidders respond against it, the department evaluates, and a contract is awarded. Both sides use the same system, but they want opposite things from it: the department wants control, comparability and a defensible audit trail, while the bidder wants to understand what is being asked and prove they can supply it.
        </p>
        <p>
          Research covered both sides — the departments that run procurement across the state, and the bidders who supply them — and produced the three personas that follow. What it changed was the framing: this was not one product with two user types bolted on, but a marketplace whose two halves had to be designed against each other.
        </p>
      </div>
      <dl className="cs-briefrows">
        <div className="cs-briefrows__row">
          <dt className="cs-briefrows__label">What is procured</dt>
          <dd className="cs-briefrows__value">
            <ul>
              <li>Goods — equipment such as furniture, fittings and hardware.</li>
              <li>Works — construction, and the materials that go into it.</li>
              <li>Services — manpower supplied against a defined requirement.</li>
            </ul>
          </dd>
        </div>
        <div className="cs-briefrows__row">
          <dt className="cs-briefrows__label">The two sides</dt>
          <dd className="cs-briefrows__value">
            <ul>
              <li>Department — raises the requirement, publishes it, evaluates the responses and awards.</li>
              <li>Bidder — finds relevant tenders, proves eligibility, submits, and waits on the outcome.</li>
            </ul>
          </dd>
        </div>
        <div className="cs-briefrows__row">
          <dt className="cs-briefrows__label">Departments served</dt>
          <dd className="cs-briefrows__value">
            <ul>
              <li>Krishna Bhagya Jala Nigam Limited</li>
              <li>Karnataka Residential Educational Institutions Society</li>
              <li>Karnataka Road Development Corporation Limited</li>
              <li>Bangalore Electricity Supply Company Limited</li>
              <li>Centre for e-Governance</li>
              <li>Sarva Shiksha Abhiyan</li>
              <li>and other state departments and agencies across Karnataka.</li>
            </ul>
          </dd>
        </div>
      </dl>
      <div className="cs-gallery">
        <figure className="cs-figure cs-figure--3x2 cs-figure--flat">
          <div className="cs-figure__frame">
            <img decoding="async" width="1536" height="1025" data-dims="" src="/assets/images/projects/karnataka-eprocurement/research-critique.webp" alt="Design critique board — component consistency, accessibility, forms, tables, error prevention and feedback" loading="lazy" />
          </div>
          <figcaption className="cs-figure__caption">
            Design critique board — component consistency, accessibility, forms, tables, error prevention and feedback
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ======================================================================
   Chapter: Personas
   ====================================================================== */

/** Chapter: A bidder who logs in a few times a year. An officer who works in it every day. */
function Personas() {
  return (
    <section className="cs-chapter" id="section-06" data-px-say="Three personas, nine fixes. Every “what was wrong” has a “what we shipped”.">
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">Who we designed for</span>
        {" "}A bidder who logs in a few times a year. An officer who works in it every day.
      </h2>
      <div className="cs-prose">
        <p>
          Three personas came out of the research: two on the bidder side, where the needs differ sharply between a proprietor supplying goods and a consultant supplying manpower, and one on the department side. The bidder personas pull toward clarity and assistance; the department persona pulls toward control, evaluation and risk. Every goal and frustration below is taken from the research deliverable rather than written for this page.
        </p>
      </div>
      <div className="cs-personas">
        <article className="cs-persona">
          <span className="cs-persona__role">Bidder</span>
          <div className="cs-persona__head">
            <span className="cs-persona__avatar" aria-hidden="true">G</span>
            <div>
              <h3 className="cs-persona__name">Goods Supplier</h3>
              <p className="cs-persona__context">Supplies goods in bulk and wants a bigger share of government work.</p>
            </div>
          </div>
          <dl className="cs-persona__facts">
            <div>
              <dt>Age</dt>
              <dd>34</dd>
            </div>
            <div>
              <dt>Occupation</dt>
              <dd>Sole proprietor</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Bengaluru</dd>
            </div>
          </dl>
          <div className="cs-persona__group cs-persona__group--goals">
            <h4 className="cs-persona__label">Goals</h4>
            <ul>
              <li>A platform where she can supply bulk items such as furniture.</li>
              <li>To expand her presence on government projects.</li>
              <li>To be able to demonstrate the quality of her materials.</li>
            </ul>
          </div>
          <div className="cs-persona__group cs-persona__group--frustrations">
            <h4 className="cs-persona__label">Frustrations</h4>
            <ul>
              <li>No notification on the status of a bid she has submitted.</li>
              <li>Needs speech assistance to work through the platform.</li>
              <li>Icons that do not communicate what they do.</li>
            </ul>
          </div>
        </article>
        <article className="cs-persona">
          <span className="cs-persona__role">Bidder</span>
          <div className="cs-persona__head">
            <span className="cs-persona__avatar" aria-hidden="true">S</span>
            <div>
              <h3 className="cs-persona__name">Service Contractor</h3>
              <p className="cs-persona__context">Supplies manpower against service tenders and manages the people behind them.</p>
            </div>
          </div>
          <dl className="cs-persona__facts">
            <div>
              <dt>Age</dt>
              <dd>28</dd>
            </div>
            <div>
              <dt>Occupation</dt>
              <dd>Consultant</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Bengaluru</dd>
            </div>
          </dl>
          <div className="cs-persona__group cs-persona__group--goals">
            <h4 className="cs-persona__label">Goals</h4>
            <ul>
              <li>To supply labour matched to what a given tender requires.</li>
              <li>To keep track of the employees and labourers assigned to a job.</li>
              <li>To manage the finances tied to each bid.</li>
            </ul>
          </div>
          <div className="cs-persona__group cs-persona__group--frustrations">
            <h4 className="cs-persona__label">Frustrations</h4>
            <ul>
              <li>No dashboard giving a view of individual tasks.</li>
              <li>The submission and signing step is not clearly labelled.</li>
              <li>The landing page does not offer obvious sign-up and sign-in routes.</li>
            </ul>
          </div>
        </article>
        <article className="cs-persona">
          <span className="cs-persona__role">Department</span>
          <div className="cs-persona__head">
            <span className="cs-persona__avatar" aria-hidden="true">D</span>
            <div>
              <h3 className="cs-persona__name">Department Officer</h3>
              <p className="cs-persona__context">Publishes tenders and evaluates the bids that come back against them.</p>
            </div>
          </div>
          <dl className="cs-persona__facts">
            <div>
              <dt>Age</dt>
              <dd>32</dd>
            </div>
            <div>
              <dt>Occupation</dt>
              <dd>Engineer</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>Bengaluru</dd>
            </div>
          </dl>
          <div className="cs-persona__group cs-persona__group--goals">
            <h4 className="cs-persona__label">Goals</h4>
            <ul>
              <li>To reduce cost and waste across procurement.</li>
              <li>To understand and reduce, eliminate or avoid risk carried by bidders.</li>
              <li>To build a better working relationship with bidders.</li>
            </ul>
          </div>
          <div className="cs-persona__group cs-persona__group--frustrations">
            <h4 className="cs-persona__label">Frustrations</h4>
            <ul>
              <li>No way to view a bidder profile during the evaluation stage.</li>
              <li>No route to negotiate with a bidder against the prevailing market rate.</li>
              <li>Deposits are not returned automatically when a bidder withdraws.</li>
            </ul>
          </div>
        </article>
      </div>
      <div className="cs-needs">
        <section className="cs-needs__group">
          <h3 className="cs-needs__name">
            Goods Supplier{" "}
            <span className="cs-needs__role">Bidder</span>
          </h3>
          <div className="cs-needs__head" aria-hidden="true">
            <span>What was wrong</span>
            <span>What we shipped</span>
          </div>
          <div className="cs-needs__pair">
            <div className="cs-needs__problem">
              <span className="cs-needs__tag">What was wrong</span>
              <p>No notification on the status of a bid already submitted.</p>
            </div>
            <div className="cs-needs__solution">
              <span className="cs-needs__tag">What we shipped</span>
              <p>
                Status notifications against each submitted bid, so progress arrives rather than having to be chased.
              </p>
            </div>
          </div>
          <div className="cs-needs__pair">
            <div className="cs-needs__problem">
              <span className="cs-needs__tag">What was wrong</span>
              <p>Needs speech assistance to work through the platform.</p>
            </div>
            <div className="cs-needs__solution">
              <span className="cs-needs__tag">What we shipped</span>
              <p>
                A WCAG-compliant component library — semantic markup, labelled controls and keyboard paths — so assistive technology can read the interface.
              </p>
            </div>
          </div>
          <div className="cs-needs__pair">
            <div className="cs-needs__problem">
              <span className="cs-needs__tag">What was wrong</span>
              <p>Icons that do not communicate what they do.</p>
            </div>
            <div className="cs-needs__solution">
              <span className="cs-needs__tag">What we shipped</span>
              <p>A documented icon set, paired with text labels rather than standing alone.</p>
            </div>
          </div>
        </section>
        <section className="cs-needs__group">
          <h3 className="cs-needs__name">
            Service Contractor{" "}
            <span className="cs-needs__role">Bidder</span>
          </h3>
          <div className="cs-needs__head" aria-hidden="true">
            <span>What was wrong</span>
            <span>What we shipped</span>
          </div>
          <div className="cs-needs__pair">
            <div className="cs-needs__problem">
              <span className="cs-needs__tag">What was wrong</span>
              <p>No dashboard giving a view of individual tasks.</p>
            </div>
            <div className="cs-needs__solution">
              <span className="cs-needs__tag">What we shipped</span>
              <p>A dashboard bringing bids, assigned work and their current state into one view.</p>
            </div>
          </div>
          <div className="cs-needs__pair">
            <div className="cs-needs__problem">
              <span className="cs-needs__tag">What was wrong</span>
              <p>The submission and signing step is not clearly labelled.</p>
            </div>
            <div className="cs-needs__solution">
              <span className="cs-needs__tag">What we shipped</span>
              <p>
                An explicit submission flow with unambiguous labelling and a confirmation that the bid is in.
              </p>
            </div>
          </div>
          <div className="cs-needs__pair">
            <div className="cs-needs__problem">
              <span className="cs-needs__tag">What was wrong</span>
              <p>The landing page offers no obvious sign-up or sign-in route.</p>
            </div>
            <div className="cs-needs__solution">
              <span className="cs-needs__tag">What we shipped</span>
              <p>Sign-up and sign-in presented as distinct primary actions on entry.</p>
            </div>
          </div>
        </section>
        <section className="cs-needs__group">
          <h3 className="cs-needs__name">
            Department Officer{" "}
            <span className="cs-needs__role">Department</span>
          </h3>
          <div className="cs-needs__head" aria-hidden="true">
            <span>What was wrong</span>
            <span>What we shipped</span>
          </div>
          <div className="cs-needs__pair">
            <div className="cs-needs__problem">
              <span className="cs-needs__tag">What was wrong</span>
              <p>No way to view a bidder profile during the evaluation stage.</p>
            </div>
            <div className="cs-needs__solution">
              <span className="cs-needs__tag">What we shipped</span>
              <p>
                Bidder profiles reachable from inside evaluation, so a bid can be judged against who submitted it.
              </p>
            </div>
          </div>
          <div className="cs-needs__pair">
            <div className="cs-needs__problem">
              <span className="cs-needs__tag">What was wrong</span>
              <p>No route to negotiate against the prevailing market rate.</p>
            </div>
            <div className="cs-needs__solution">
              <span className="cs-needs__tag">What we shipped</span>
              <p>A negotiation step within the awarding flow, recorded so it stays auditable.</p>
            </div>
          </div>
          <div className="cs-needs__pair">
            <div className="cs-needs__problem">
              <span className="cs-needs__tag">What was wrong</span>
              <p>Deposits are not returned automatically when a bidder withdraws.</p>
            </div>
            <div className="cs-needs__solution">
              <span className="cs-needs__tag">What we shipped</span>
              <p>Deposit return tied to the tender state rather than to someone remembering to action it.</p>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

/* ======================================================================
   Chapter: EmpathyMap
   ====================================================================== */

/** Chapter: One bid, from the supplier’s side of the screen. */
function EmpathyMap() {
  return (
    <section className="cs-chapter" id="section-07" data-px-say="What a supplier says, thinks, does and feels — while real money is on the line.">
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">Empathy map</span>
        {" "}One bid, from the supplier’s side of the screen.
      </h2>
      <div className="cs-prose">
        <p>
          The officer adapts to whatever the platform does — they are in it daily. The supplier does not get that chance, so the empathy work concentrated on them. Everything below is drawn from the legacy audit and the stakeholder sessions; the wording is a synthesis of what came out of those, not verbatim transcript quotes.
        </p>
      </div>
      <div className="cs-empathy">
        <p className="cs-empathy__subject">Supplier / Bidder — preparing and submitting a single tender bid</p>
        <div className="cs-empathy__grid">
          <div className="cs-empathy__cell cs-empathy__cell--says">
            <h4 className="cs-empathy__label">Says</h4>
            <ul>
              <li>“I only do this a few times a year.”</li>
              <li>“Tell me plainly what documents qualify.”</li>
              <li>“Did my submission actually go through?”</li>
            </ul>
          </div>
          <div className="cs-empathy__cell cs-empathy__cell--thinks">
            <h4 className="cs-empathy__label">Thinks</h4>
            <ul>
              <li>This is worth real money — I cannot afford a mistake.</li>
              <li>I am not sure I have understood the eligibility rules.</li>
              <li>There must be a step I am forgetting.</li>
            </ul>
          </div>
          <div className="cs-empathy__cell cs-empathy__cell--does">
            <h4 className="cs-empathy__label">Does</h4>
            <ul>
              <li>Re-reads the tender document repeatedly to confirm requirements.</li>
              <li>Assembles certificates and financials outside the system, then uploads.</li>
              <li>Checks back for a status change with no idea when to expect one.</li>
            </ul>
          </div>
          <div className="cs-empathy__cell cs-empathy__cell--feels">
            <h4 className="cs-empathy__label">Feels</h4>
            <ul>
              <li>Time pressure against a hard statutory deadline.</li>
              <li>Uncertainty about whether the submission is complete.</li>
              <li>Little confidence that a silent failure would be noticed.</li>
            </ul>
          </div>
        </div>
        <div className="cs-empathy__split">
          <div className="cs-empathy__band cs-empathy__band--pains">
            <h4 className="cs-empathy__label">Pains</h4>
            <ul>
              <li>Requirements written for the department rather than the bidder.</li>
              <li>Uploads that fail quietly on a slow connection.</li>
              <li>No running view of what is done and what remains.</li>
              <li>No stated reason or next step when a bid is rejected.</li>
            </ul>
          </div>
          <div className="cs-empathy__band cs-empathy__band--gains">
            <h4 className="cs-empathy__label">Gains</h4>
            <ul>
              <li>A plain restatement of what qualifying actually requires.</li>
              <li>Explicit upload states and an unambiguous submission receipt.</li>
              <li>A persistent checklist of completed versus outstanding items.</li>
              <li>Stage tracking that says what happens next, and when.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   Chapter: SupplierJourney
   ====================================================================== */

/** Chapter: The risk isn’t in the middle. It’s at both ends. */
function SupplierJourney() {
  return (
    <section className="cs-chapter" id="section-08" data-px-say="Five stages, with the risk at both ends. It peaks at Submit — that’s where bids used to fail silently.">
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">The supplier journey</span>
        {" "}The risk isn’t in the middle. It’s at both ends.
      </h2>
      <div className="cs-prose">
        <p>
          Mapping the bid end to end showed the friction was not evenly spread. The early stages are where a supplier decides whether the tender is worth pursuing at all, and the late stages are where a submission can fail silently. The middle — assembling documents — is simply laborious, and no design removes that. Concentrating effort at the two ends is what the map argued for.
        </p>
        <p>
          The stages and pain points below come from the legacy audit and the persona work; the emotional read is my interpretation of them rather than measured sentiment.
        </p>
      </div>
      <div className="cs-journey">
        <figure className="cs-jchart">
          <figcaption className="cs-jchart__caption">How the experience feels, stage by stage</figcaption>
          <div className="cs-jchart__plot">
            <div className="cs-jchart__bands" aria-hidden="true">
              <span className="cs-jchart__band">
                <em>Steady</em>
              </span>
              <span className="cs-jchart__band">
                <em>Strained</em>
              </span>
              <span className="cs-jchart__band">
                <em>Highest risk</em>
              </span>
            </div>
            <svg className="cs-jchart__svg" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <polyline points="100,58 300,58 500,26 700,88 900,58" fill="none" stroke="url(#jgrad)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
              <defs>
                <linearGradient id="jgrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#d8a33c" />
                  <stop offset="25%" stopColor="#d8a33c" />
                  <stop offset="50%" stopColor="#1a7f4b" />
                  <stop offset="75%" stopColor="#c0362c" />
                  <stop offset="100%" stopColor="#d8a33c" />
                </linearGradient>
              </defs>
            </svg>
            <span className="cs-jchart__dot cs-jchart__dot--low" style={{ left: "10%", top: "58%" }}>
              <span className="cs-jchart__tip">Find &middot; Strained</span>
            </span>
            <span className="cs-jchart__dot cs-jchart__dot--low" style={{ left: "30%", top: "58%" }}>
              <span className="cs-jchart__tip">Understand &middot; Strained</span>
            </span>
            <span className="cs-jchart__dot cs-jchart__dot--neutral" style={{ left: "50%", top: "26%" }}>
              <span className="cs-jchart__tip">Prepare &middot; Steady</span>
            </span>
            <span className="cs-jchart__dot cs-jchart__dot--critical" style={{ left: "70%", top: "88%" }}>
              <span className="cs-jchart__tip">Submit &middot; Highest risk</span>
            </span>
            <span className="cs-jchart__dot cs-jchart__dot--low" style={{ left: "90%", top: "58%" }}>
              <span className="cs-jchart__tip">Await &middot; Strained</span>
            </span>
          </div>
        </figure>
        <div className="cs-journey__track">
          <article className="cs-journey__stage cs-journey__stage--low">
            <div className="cs-journey__head">
              <span className="cs-journey__step">01</span>
              <h3 className="cs-journey__title">Find</h3>
            </div>
            <span className="cs-journey__mood">
              <span className="cs-journey__mood-dot" aria-hidden="true"></span>
              Strained
            </span>
            <p className="cs-journey__action">Searches published tenders for work worth bidding on.</p>
            <blockquote className="cs-journey__thought">“Is this one even relevant to me?”</blockquote>
            <div className="cs-journey__row cs-journey__row--pain">
              <span className="cs-journey__label">Pain point</span>
              <p>Listings that are hard to filter down to a relevant category.</p>
            </div>
            <div className="cs-journey__row cs-journey__row--gain">
              <span className="cs-journey__label">Opportunity</span>
              <p>Filters and summaries that make relevance obvious at a glance.</p>
            </div>
          </article>
          <article className="cs-journey__stage cs-journey__stage--low">
            <div className="cs-journey__head">
              <span className="cs-journey__step">02</span>
              <h3 className="cs-journey__title">Understand</h3>
            </div>
            <span className="cs-journey__mood">
              <span className="cs-journey__mood-dot" aria-hidden="true"></span>
              Strained
            </span>
            <p className="cs-journey__action">Reads the tender to work out what qualifying actually requires.</p>
            <blockquote className="cs-journey__thought">“What exactly do I have to produce, and can I?”</blockquote>
            <div className="cs-journey__row cs-journey__row--pain">
              <span className="cs-journey__label">Pain point</span>
              <p>Requirements written for the department, not the bidder.</p>
            </div>
            <div className="cs-journey__row cs-journey__row--gain">
              <span className="cs-journey__label">Opportunity</span>
              <p>A plain restatement of requirements and eligibility up front.</p>
            </div>
          </article>
          <article className="cs-journey__stage cs-journey__stage--neutral">
            <div className="cs-journey__head">
              <span className="cs-journey__step">03</span>
              <h3 className="cs-journey__title">Prepare</h3>
            </div>
            <span className="cs-journey__mood">
              <span className="cs-journey__mood-dot" aria-hidden="true"></span>
              Steady
            </span>
            <p className="cs-journey__action">Assembles certificates, financials and technical documents.</p>
            <blockquote className="cs-journey__thought">“Have I got everything, in the right format?”</blockquote>
            <div className="cs-journey__row cs-journey__row--pain">
              <span className="cs-journey__label">Pain point</span>
              <p>No running view of what is still outstanding.</p>
            </div>
            <div className="cs-journey__row cs-journey__row--gain">
              <span className="cs-journey__label">Opportunity</span>
              <p>A persistent checklist showing completed versus remaining.</p>
            </div>
          </article>
          <article className="cs-journey__stage cs-journey__stage--critical">
            <div className="cs-journey__head">
              <span className="cs-journey__step">04</span>
              <h3 className="cs-journey__title">Submit</h3>
            </div>
            <span className="cs-journey__mood">
              <span className="cs-journey__mood-dot" aria-hidden="true"></span>
              Highest risk
            </span>
            <p className="cs-journey__action">Uploads the bid package and confirms submission.</p>
            <blockquote className="cs-journey__thought">“Did that actually go through?”</blockquote>
            <div className="cs-journey__row cs-journey__row--pain">
              <span className="cs-journey__label">Pain point</span>
              <p>Uploads failing silently on mobile and slow connections.</p>
            </div>
            <div className="cs-journey__row cs-journey__row--gain">
              <span className="cs-journey__label">Opportunity</span>
              <p>Explicit upload states and an unambiguous submission receipt.</p>
            </div>
          </article>
          <article className="cs-journey__stage cs-journey__stage--low">
            <div className="cs-journey__head">
              <span className="cs-journey__step">05</span>
              <h3 className="cs-journey__title">Await</h3>
            </div>
            <span className="cs-journey__mood">
              <span className="cs-journey__mood-dot" aria-hidden="true"></span>
              Strained
            </span>
            <p className="cs-journey__action">Waits on evaluation and the award decision.</p>
            <blockquote className="cs-journey__thought">“Where is this now, and when do I hear?”</blockquote>
            <div className="cs-journey__row cs-journey__row--pain">
              <span className="cs-journey__label">Pain point</span>
              <p>No visibility of stage or expected timeline.</p>
            </div>
            <div className="cs-journey__row cs-journey__row--gain">
              <span className="cs-journey__label">Opportunity</span>
              <p>Clear stage tracking with the reason and next step on failure.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   Chapter: InformationArchitecture
   ====================================================================== */

/** Chapter: One door. Two different buildings behind it. */
function InformationArchitecture() {
  return (
    <section className="cs-chapter cs-chapter--part" id="section-09" data-px-say="The same four-stage spine for Goods, Works, Service and Auction. That’s what made one library possible.">
      <p className="cs-chapter__part">The structure</p>
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">Information architecture</span>
        {" "}One door. Two different buildings behind it.
      </h2>
      <div className="cs-prose">
        <p>
          Sign-in is the hinge the whole architecture turns on. A supplier who authenticates lands in a system organised around responding — bids, queries, documents, bills. A department user lands in one organised around originating: catalogue, estimate, tender, contract, in that order, repeated across each of the four procurement categories.
        </p>
        <p>
          That repetition is the most important property of the structure. Goods, Works, Service and Auction each run the same four-stage spine, which is what made a single component library viable across 2,000+ screens — the same tender-creation pattern serves all four rather than four variants of it. Accounts sits underneath both sides, because EMD and fees are the one concern that spans every category and both roles.
        </p>
      </div>
      <div className="cs-ia">
        <div className="cs-ia__entry">
          <span>Login / Signup</span>
        </div>
        <section className="cs-ia__side">
          <header className="cs-ia__role">
            <h3>User (Supplier)</h3>
            <p>Organised around responding to what a department has published.</p>
          </header>
          <div className="cs-ia__feature">
            <div className="cs-ia__node">
              <h4 className="cs-ia__node-title">Supplier management</h4>
              <ul>
                <li>Supplier registration</li>
                <li>Department level blacklisting</li>
                <li>Supplier performance management</li>
                <li>View supplier details</li>
              </ul>
            </div>
          </div>
          <div className="cs-ia__modules">
            <div className="cs-ia__node">
              <h4 className="cs-ia__node-title">Tender management</h4>
              <ul>
                <li>Goods tender</li>
                <li>Works tender</li>
                <li>Service tender</li>
              </ul>
            </div>
            <div className="cs-ia__node">
              <h4 className="cs-ia__node-title">Auction management</h4>
              <ul>
                <li>Prequalification auction</li>
                <li>Direct auction</li>
              </ul>
            </div>
            <div className="cs-ia__node">
              <h4 className="cs-ia__node-title">Goods tender</h4>
              <ul>
                <li>Bid submission</li>
                <li>Queries</li>
                <li>Documents</li>
              </ul>
            </div>
            <div className="cs-ia__node">
              <h4 className="cs-ia__node-title">Works tender</h4>
              <ul>
                <li>Bid submission</li>
                <li>Queries</li>
                <li>Documents</li>
              </ul>
            </div>
            <div className="cs-ia__node">
              <h4 className="cs-ia__node-title">Service tender</h4>
              <ul>
                <li>Bid submission</li>
                <li>Queries</li>
                <li>Documents</li>
              </ul>
            </div>
            <div className="cs-ia__node">
              <h4 className="cs-ia__node-title">Direct auction</h4>
              <ul>
                <li>Bid submission</li>
                <li>Queries</li>
                <li>Documents</li>
              </ul>
            </div>
            <div className="cs-ia__node">
              <h4 className="cs-ia__node-title">PQ auction</h4>
              <ul>
                <li>Bid evaluation</li>
                <li>Queries</li>
                <li>Documents</li>
              </ul>
            </div>
            <div className="cs-ia__node">
              <h4 className="cs-ia__node-title">Goods contract</h4>
              <ul>
                <li>Generate bill</li>
                <li>Approval</li>
                <li>Price adjustment</li>
              </ul>
            </div>
            <div className="cs-ia__node">
              <h4 className="cs-ia__node-title">Works contract</h4>
              <ul>
                <li>Generate bill</li>
                <li>Approval</li>
                <li>Price adjustment</li>
              </ul>
            </div>
            <div className="cs-ia__node">
              <h4 className="cs-ia__node-title">Service contract</h4>
              <ul>
                <li>Generate bill</li>
                <li>Approval</li>
                <li>Price adjustment</li>
              </ul>
            </div>
            <div className="cs-ia__node">
              <h4 className="cs-ia__node-title">Auction contract</h4>
              <ul>
                <li>Generate bill</li>
                <li>Approval</li>
                <li>Price adjustment</li>
              </ul>
            </div>
            <div className="cs-ia__node">
              <h4 className="cs-ia__node-title">Accounts</h4>
              <ul>
                <li>EMD process</li>
                <li>EMD refund</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="cs-ia__side">
          <header className="cs-ia__role">
            <h3>Department (Admin)</h3>
            <p>Organised around originating — the same four-stage spine per category.</p>
          </header>
          <div className="cs-ia__columns">
            <div className="cs-ia__column cs-ia__column--goods">
              <div className="cs-ia__column-label">Goods</div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Goods catalogue</h4>
                <ul>
                  <li>Catalogue</li>
                  <li>Category</li>
                  <li>Brand</li>
                  <li>Specification</li>
                  <li>Upload items</li>
                </ul>
              </div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Indent</h4>
                <ul>
                  <li>Creation</li>
                  <li>Search indent</li>
                  <li>Approval</li>
                  <li>Copy indent</li>
                  <li>Edit indent</li>
                </ul>
              </div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Goods tender</h4>
                <ul>
                  <li>Creation</li>
                  <li>Send for approval</li>
                  <li>Publish</li>
                  <li>Evaluation</li>
                  <li>Approval</li>
                  <li>Awarding</li>
                </ul>
              </div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Goods contract</h4>
                <ul>
                  <li>Contract creation</li>
                  <li>Milestone creation</li>
                  <li>Activity completion</li>
                  <li>Generate bill</li>
                  <li>Approval</li>
                  <li>Price adjustment</li>
                </ul>
              </div>
            </div>
            <div className="cs-ia__column cs-ia__column--works">
              <div className="cs-ia__column-label">Works</div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Works SR / Non-SR</h4>
                <ul>
                  <li>Create SR items</li>
                  <li>Create non-SR items</li>
                  <li>Upload information</li>
                </ul>
              </div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Works estimate</h4>
                <ul>
                  <li>Creation</li>
                  <li>Edit estimate</li>
                  <li>Revision</li>
                  <li>LOD information</li>
                  <li>Approval</li>
                </ul>
              </div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Works tender</h4>
                <ul>
                  <li>Creation</li>
                  <li>Send for approval</li>
                  <li>Publish</li>
                  <li>Evaluation</li>
                  <li>Approval</li>
                  <li>Awarding</li>
                </ul>
              </div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Works contract</h4>
                <ul>
                  <li>Contract creation</li>
                  <li>Milestone creation</li>
                  <li>Activity completion</li>
                  <li>Generate bill</li>
                  <li>Approval</li>
                  <li>Price adjustment</li>
                </ul>
              </div>
            </div>
            <div className="cs-ia__column cs-ia__column--service">
              <div className="cs-ia__column-label">Service</div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Service catalogue</h4>
                <ul>
                  <li>Catalogue</li>
                  <li>Category</li>
                  <li>Items</li>
                  <li>Specialization</li>
                  <li>Upload services</li>
                </ul>
              </div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Service estimate</h4>
                <ul>
                  <li>Creation</li>
                  <li>Search estimate</li>
                  <li>Approval</li>
                  <li>Copy estimate</li>
                  <li>Edit estimate</li>
                </ul>
              </div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Service tender</h4>
                <ul>
                  <li>Creation</li>
                  <li>Send for approval</li>
                  <li>Publish</li>
                  <li>Evaluation</li>
                  <li>Approval</li>
                  <li>Awarding</li>
                </ul>
              </div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Service contract</h4>
                <ul>
                  <li>Contract creation</li>
                  <li>Milestone creation</li>
                  <li>Activity completion</li>
                  <li>Generate bill</li>
                  <li>Approval</li>
                  <li>Price adjustment</li>
                </ul>
              </div>
            </div>
            <div className="cs-ia__column cs-ia__column--auction">
              <div className="cs-ia__column-label">Auction</div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Auction catalogue</h4>
                <ul>
                  <li>Catalogue</li>
                  <li>Category</li>
                  <li>Items</li>
                  <li>Specification</li>
                  <li>Upload items</li>
                </ul>
              </div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Auction tender</h4>
                <ul>
                  <li>Creation</li>
                  <li>Send for approval</li>
                  <li>Publish</li>
                  <li>Evaluation</li>
                  <li>Approval</li>
                  <li>Awarding</li>
                </ul>
              </div>
              <div className="cs-ia__node">
                <h4 className="cs-ia__node-title">Auction contract</h4>
                <ul>
                  <li>Contract creation</li>
                  <li>Milestone creation</li>
                  <li>Activity completion</li>
                  <li>Generate bill</li>
                  <li>Approval</li>
                  <li>Price adjustment</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <div className="cs-ia__shared">
          <div className="cs-ia__node">
            <h4 className="cs-ia__node-title">Accounts</h4>
            <p className="cs-ia__shared-note">Shared by both sides and every category.</p>
            <ul>
              <li>EMD process</li>
              <li>EMD refund</li>
              <li>Processing fee</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="cs-gallery">
        <figure className="cs-figure cs-figure--4x3">
          <a className="cs-figure__frame cs-figure__frame--zoom" href="/assets/images/projects/karnataka-eprocurement/ia-workspace.webp" target="_blank" rel="noopener" aria-label="Mapping the architecture — the tender creation flows laid out per category — open full size">
            <img decoding="async" width="1440" height="1019" data-dims="" src="/assets/images/projects/karnataka-eprocurement/ia-workspace.webp" alt="Mapping the architecture — the tender creation flows laid out per category" loading="lazy" />
            <span className="cs-figure__zoom" aria-hidden="true">View full size &#8599;</span>
          </a>
          <figcaption className="cs-figure__caption">Mapping the architecture — the tender creation flows laid out per category</figcaption>
        </figure>
      </div>
      <div className="cs-prose">
        <p>
          Restructured, the same content reads as two portals over one set of shared services. Category becomes a filter inside each section rather than a module of its own, each role opens on a dashboard of its pending work, and the concerns that span both sides — payments, documents, digital signatures, notifications and the audit trail — are built once underneath.
        </p>
      </div>
      <figure className="cs-figure cs-uf-overview" style={{ margin: "2.5rem 0" }}>
        <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch", background: "#f8f7fc", border: "1px solid #e6e6ec", borderRadius: "8px", padding: "8px 4px" }}>
          <svg style={{ display: "block", width: "100%", minWidth: "760px", height: "auto" }} viewBox="0 0 960 780" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="eprocurement-ia-title eprocurement-ia-desc">
            <title id="eprocurement-ia-title">e-Procurement information architecture</title>
            <desc id="eprocurement-ia-desc">
              Sitemap with a supplier portal, a role-based department portal and shared services such as payments, documents, signatures, notifications and audit.
            </desc>
            <rect width="100%" height="100%" fill="#f8f7fc" />
            <rect x="16" y="104" width="304" height="600" rx="8" fill="#efecf8" stroke="rgba(30,26,51,0.12)" />
            <text x="32" y="124" fill="#4e4870" fontSize="8" fontWeight="500" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.18em">SUPPLIER PORTAL</text>
            <rect x="328" y="104" width="304" height="600" rx="8" fill="#efecf8" stroke="rgba(30,26,51,0.12)" />
            <text x="344" y="124" fill="#4e4870" fontSize="8" fontWeight="500" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.18em">DEPARTMENT PORTAL</text>
            <rect x="640" y="104" width="304" height="600" rx="8" fill="#efecf8" stroke="rgba(30,26,51,0.12)" />
            <text x="656" y="124" fill="#4e4870" fontSize="8" fontWeight="500" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.18em">SHARED SERVICES</text>
            <line x1="480" y1="64" x2="480" y2="88" stroke="#4e4870" strokeWidth="1" />
            <line x1="168" y1="88" x2="792" y2="88" stroke="#4e4870" strokeWidth="1" />
            <line x1="168" y1="88" x2="168" y2="136" stroke="#4e4870" strokeWidth="1" />
            <line x1="48" y1="184" x2="48" y2="584" stroke="#4e4870" strokeWidth="1" />
            <line x1="48" y1="224" x2="64" y2="224" stroke="#4e4870" strokeWidth="1" />
            <line x1="48" y1="284" x2="64" y2="284" stroke="#4e4870" strokeWidth="1" />
            <line x1="48" y1="344" x2="64" y2="344" stroke="#4e4870" strokeWidth="1" />
            <line x1="48" y1="404" x2="64" y2="404" stroke="#4e4870" strokeWidth="1" />
            <line x1="48" y1="464" x2="64" y2="464" stroke="#4e4870" strokeWidth="1" />
            <line x1="48" y1="524" x2="64" y2="524" stroke="#4e4870" strokeWidth="1" />
            <line x1="48" y1="584" x2="64" y2="584" stroke="#4e4870" strokeWidth="1" />
            <line x1="480" y1="88" x2="480" y2="136" stroke="#4e4870" strokeWidth="1" />
            <line x1="360" y1="184" x2="360" y2="644" stroke="#4e4870" strokeWidth="1" />
            <line x1="360" y1="224" x2="376" y2="224" stroke="#4e4870" strokeWidth="1" />
            <line x1="360" y1="284" x2="376" y2="284" stroke="#4e4870" strokeWidth="1" />
            <line x1="360" y1="344" x2="376" y2="344" stroke="#4e4870" strokeWidth="1" />
            <line x1="360" y1="404" x2="376" y2="404" stroke="#4e4870" strokeWidth="1" />
            <line x1="360" y1="464" x2="376" y2="464" stroke="#4e4870" strokeWidth="1" />
            <line x1="360" y1="524" x2="376" y2="524" stroke="#4e4870" strokeWidth="1" />
            <line x1="360" y1="584" x2="376" y2="584" stroke="#4e4870" strokeWidth="1" />
            <line x1="360" y1="644" x2="376" y2="644" stroke="#4e4870" strokeWidth="1" />
            <line x1="792" y1="88" x2="792" y2="136" stroke="#4e4870" strokeWidth="1" />
            <line x1="672" y1="184" x2="672" y2="464" stroke="#4e4870" strokeWidth="1" />
            <line x1="672" y1="224" x2="688" y2="224" stroke="#4e4870" strokeWidth="1" />
            <line x1="672" y1="284" x2="688" y2="284" stroke="#4e4870" strokeWidth="1" />
            <line x1="672" y1="344" x2="688" y2="344" stroke="#4e4870" strokeWidth="1" />
            <line x1="672" y1="404" x2="688" y2="404" stroke="#4e4870" strokeWidth="1" />
            <line x1="672" y1="464" x2="688" y2="464" stroke="#4e4870" strokeWidth="1" />
            <rect x="380" y="16" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="380" y="16" width="200" height="48" rx="6" fill="rgba(90,50,196,0.08)" stroke="#5a32c4" />
            <text x="480" y="38" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">e-Procurement</text>
            <text x="480" y="53" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">role-based sign-in</text>
            <rect x="32" y="136" width="272" height="48" rx="6" fill="#f8f7fc" />
            <rect x="32" y="136" width="272" height="48" rx="6" fill="#fff" stroke="#1e1a33" strokeWidth="1.2" />
            <text x="168" y="158" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Supplier portal</text>
            <text x="168" y="173" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">registered suppliers</text>
            <rect x="64" y="200" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="64" y="200" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="76" y="221" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Dashboard</text>
            <text x="76" y="236" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">tasks · deadlines · alerts</text>
            <rect x="268" y="208" width="28" height="12" rx="2" fill="none" stroke="rgba(78,72,112,0.45)" strokeWidth="0.8" />
            <text x="282" y="217" fill="#4e4870" fontSize="7" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.08em">NEW</text>
            <rect x="64" y="260" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="64" y="260" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="76" y="281" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Registration &amp; profile</text>
            <text x="76" y="296" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">documents · bank · DSC · categories</text>
            <rect x="64" y="320" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="64" y="320" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="76" y="341" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Opportunities</text>
            <text x="76" y="356" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">tenders · auctions · saved alerts</text>
            <rect x="64" y="380" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="64" y="380" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="76" y="401" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">My bids</text>
            <text x="76" y="416" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">drafts · queries · results</text>
            <rect x="64" y="440" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="64" y="440" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="76" y="461" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Contracts</text>
            <text x="76" y="476" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">LoA · milestones · amendments</text>
            <rect x="64" y="500" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="64" y="500" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="76" y="521" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Bills &amp; payments</text>
            <text x="76" y="536" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">bills · EMD · PBG refunds</text>
            <rect x="64" y="560" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="64" y="560" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="76" y="581" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Help &amp; grievances</text>
            <text x="76" y="596" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">tickets · award appeals</text>
            <rect x="268" y="568" width="28" height="12" rx="2" fill="none" stroke="rgba(78,72,112,0.45)" strokeWidth="0.8" />
            <text x="282" y="577" fill="#4e4870" fontSize="7" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.08em">NEW</text>
            <rect x="344" y="136" width="272" height="48" rx="6" fill="#f8f7fc" />
            <rect x="344" y="136" width="272" height="48" rx="6" fill="#fff" stroke="#1e1a33" strokeWidth="1.2" />
            <text x="480" y="158" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Department portal</text>
            <text x="480" y="173" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">menus by role</text>
            <rect x="376" y="200" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="376" y="200" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="388" y="221" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Dashboard</text>
            <text x="388" y="236" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">tasks by role · approvals</text>
            <rect x="580" y="208" width="28" height="12" rx="2" fill="none" stroke="rgba(78,72,112,0.45)" strokeWidth="0.8" />
            <text x="594" y="217" fill="#4e4870" fontSize="7" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.08em">NEW</text>
            <rect x="376" y="260" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="376" y="260" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="388" y="281" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Masters</text>
            <text x="388" y="296" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">catalogues · users · hierarchy</text>
            <rect x="376" y="320" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="376" y="320" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="388" y="341" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Requisitions</text>
            <text x="388" y="356" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">indent · estimate · budget</text>
            <rect x="376" y="380" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="376" y="380" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="388" y="401" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Tenders</text>
            <text x="388" y="416" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">publish · pre-bid · evaluate · award</text>
            <rect x="376" y="440" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="376" y="440" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="388" y="461" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Auctions</text>
            <text x="388" y="476" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">lots · PQ · live auction</text>
            <rect x="376" y="500" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="376" y="500" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="388" y="521" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Contracts</text>
            <text x="388" y="536" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">milestones · GRN · MB · amendments</text>
            <rect x="376" y="560" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="376" y="560" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="388" y="581" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Supplier management</text>
            <text x="388" y="596" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">approvals · blacklist · rating</text>
            <rect x="376" y="620" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="376" y="620" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="388" y="641" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Reports</text>
            <text x="388" y="656" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">spend · cycle time · audit</text>
            <rect x="580" y="628" width="28" height="12" rx="2" fill="none" stroke="rgba(78,72,112,0.45)" strokeWidth="0.8" />
            <text x="594" y="637" fill="#4e4870" fontSize="7" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.08em">NEW</text>
            <rect x="656" y="136" width="272" height="48" rx="6" fill="#f8f7fc" />
            <rect x="656" y="136" width="272" height="48" rx="6" fill="#fff" stroke="#1e1a33" strokeWidth="1.2" />
            <text x="792" y="158" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Shared services</text>
            <text x="792" y="173" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">built once, used by both</text>
            <rect x="688" y="200" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="688" y="200" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="700" y="221" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Accounts &amp; payments</text>
            <text x="700" y="236" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">fees · EMD · bills · PBG</text>
            <rect x="688" y="260" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="688" y="260" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="700" y="281" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Document vault</text>
            <text x="700" y="296" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">versions · templates</text>
            <rect x="892" y="268" width="28" height="12" rx="2" fill="none" stroke="rgba(78,72,112,0.45)" strokeWidth="0.8" />
            <text x="906" y="277" fill="#4e4870" fontSize="7" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.08em">NEW</text>
            <rect x="688" y="320" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="688" y="320" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="700" y="341" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Digital signature</text>
            <text x="700" y="356" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">DSC on bids · LoA · contracts</text>
            <rect x="892" y="328" width="28" height="12" rx="2" fill="none" stroke="rgba(78,72,112,0.45)" strokeWidth="0.8" />
            <text x="906" y="337" fill="#4e4870" fontSize="7" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.08em">NEW</text>
            <rect x="688" y="380" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="688" y="380" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="700" y="401" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Notifications</text>
            <text x="700" y="416" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">email · SMS · in-app</text>
            <rect x="892" y="388" width="28" height="12" rx="2" fill="none" stroke="rgba(78,72,112,0.45)" strokeWidth="0.8" />
            <text x="906" y="397" fill="#4e4870" fontSize="7" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.08em">NEW</text>
            <rect x="688" y="440" width="240" height="48" rx="6" fill="#f8f7fc" />
            <rect x="688" y="440" width="240" height="48" rx="6" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="700" y="461" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif">Audit trail &amp; search</text>
            <text x="700" y="476" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">every change · global search</text>
            <rect x="892" y="448" width="28" height="12" rx="2" fill="none" stroke="rgba(78,72,112,0.45)" strokeWidth="0.8" />
            <text x="906" y="457" fill="#4e4870" fontSize="7" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.08em">NEW</text>
            <line x1="32" y1="724" x2="928" y2="724" stroke="rgba(30,26,51,0.10)" strokeWidth="0.8" />
            <text x="32" y="744" fill="#4e4870" fontSize="8" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.14em">LEGEND</text>
            <rect x="32" y="756" width="28" height="14" rx="2" fill="rgba(90,50,196,0.08)" stroke="#5a32c4" />
            <text x="68" y="766" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Platform root</text>
            <rect x="184" y="756" width="28" height="14" rx="2" fill="#fff" stroke="#1e1a33" strokeWidth="1.2" />
            <text x="220" y="766" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Portal</text>
            <rect x="296" y="756" width="28" height="14" rx="2" fill="#fff" stroke="rgba(30,26,51,0.45)" strokeWidth="0.8" />
            <text x="332" y="766" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Menu section · sub-pages in mono</text>
            <rect x="528" y="757" width="28" height="12" rx="2" fill="none" stroke="rgba(78,72,112,0.45)" strokeWidth="0.8" />
            <text x="542" y="766" fill="#4e4870" fontSize="7" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.08em">NEW</text>
            <text x="564" y="766" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Not in the original IA</text>
          </svg>
        </div>
        <figcaption className="cs-figure__caption">
          The restructured architecture: a supplier portal, a role-based department portal and shared services. Sections tagged New were not in the original map.
        </figcaption>
      </figure>
    </section>
  );
}

/* ======================================================================
   Chapter: UserFlows
   ====================================================================== */

/** Chapter: Same law, same steps — far less friction. */
function UserFlows() {
  return (
    <section className="cs-chapter" id="section-10" data-px-say="Two flows, mapped separately on purpose. They share a start and an end, and little else.">
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">User flows</span>
        {" "}Same law, same steps — far less friction.
      </h2>
      <div className="cs-prose">
        <p>
          Both journeys start at the same sign-in and end at the same place — Accounts, where money actually moves — and share almost nothing in between. The supplier is reacting to what has been published; the department is originating it. Mapping them separately, rather than as one flow with conditional branches, is what made the difference between the two legible enough to design against.
        </p>
        <p>
          What the two have in common is the shape of the middle: whichever category a user is working in, the sequence of stages is the same. That is the property the component library was built on.
        </p>
      </div>
      <figure className="cs-figure cs-uf-overview" style={{ margin: "2.5rem 0" }}>
        <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch", background: "#f6f6f9", border: "1px solid #e6e6ec", borderRadius: "8px", padding: "8px 4px" }}>
          <svg style={{ display: "block", width: "100%", minWidth: "760px", height: "auto" }} viewBox="0 56 1100 444" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="eprocurement-two-roles-title eprocurement-two-roles-desc">
            <title id="eprocurement-two-roles-title">Two roles, one spine</title>
            <desc id="eprocurement-two-roles-desc">
              Swimlane of the Karnataka eProcurement platform: departments move a requirement through catalogue, estimate, tender and contract; suppliers find the published tender, bid and bill; both share sign-in and Accounts.
            </desc>
            <defs>
              <marker id="uf-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#4a4a54" />
              </marker>
              <marker id="uf-arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#c3323a" />
              </marker>
            </defs>
            <rect y="56" width="1100" height="444" fill="#f6f6f9" />
            {/* Lane dividers */}
            <line x1="40" y1="80" x2="1080" y2="80" stroke="rgba(16,16,20,0.22)" strokeWidth="1" />
            <line x1="40" y1="200" x2="1080" y2="200" stroke="rgba(16,16,20,0.10)" strokeWidth="1" />
            <line x1="40" y1="300" x2="1080" y2="300" stroke="rgba(16,16,20,0.10)" strokeWidth="1" />
            <line x1="40" y1="420" x2="1080" y2="420" stroke="rgba(16,16,20,0.22)" strokeWidth="1" />
            <line x1="160" y1="80" x2="160" y2="420" stroke="rgba(16,16,20,0.22)" strokeWidth="1" />
            {/* Lane labels */}
            <text x="56" y="144" fill="#4a4a54" fontSize="9" fontFamily="'Geist Mono', monospace" letterSpacing="0.18em">DEPARTMENT</text>
            <text x="56" y="254" fill="#4a4a54" fontSize="9" fontFamily="'Geist Mono', monospace" letterSpacing="0.18em">PLATFORM</text>
            <text x="56" y="364" fill="#4a4a54" fontSize="9" fontFamily="'Geist Mono', monospace" letterSpacing="0.18em">SUPPLIER</text>
            {/* Spine bracket over the four department stages */}
            <path d="M 312,112 V 104 H 900 V 112" fill="none" stroke="rgba(16,16,20,0.30)" strokeWidth="0.8" />
            <rect x="440" y="96" width="332" height="16" fill="#f6f6f9" />
            <text x="606" y="107" fill="#5b5b66" fontSize="8" fontFamily="'Geist Mono', monospace" textAnchor="middle" letterSpacing="0.14em">SAME 4 STAGES · GOODS · WORKS · SERVICE · AUCTION</text>
            {/* Arrows (drawn before boxes) */}
            {/* Sign in → Catalogue (department side) */}
            <path d="M 232,226 V 156 Q 232,148 240,148 H 312" fill="none" stroke="#4a4a54" strokeWidth="1.2" markerEnd="url(#uf-arrow)" />
            {/* Sign in → Find tender (supplier side) */}
            <path d="M 232,274 V 352 Q 232,360 240,360 H 624" fill="none" stroke="#4a4a54" strokeWidth="1.2" markerEnd="url(#uf-arrow)" />
            {/* Department spine */}
            <line x1="432" y1="148" x2="468" y2="148" stroke="#4a4a54" strokeWidth="1.2" markerEnd="url(#uf-arrow)" />
            <line x1="588" y1="148" x2="624" y2="148" stroke="#4a4a54" strokeWidth="1.2" markerEnd="url(#uf-arrow)" />
            <line x1="744" y1="148" x2="780" y2="148" stroke="#4a4a54" strokeWidth="1.2" markerEnd="url(#uf-arrow)" />
            {/* Tender → Find tender: the handoff between roles */}
            <line x1="684" y1="172" x2="684" y2="336" stroke="#c3323a" strokeWidth="1.4" markerEnd="url(#uf-arrow-accent)" />
            {/* Supplier steps */}
            <line x1="744" y1="360" x2="780" y2="360" stroke="#4a4a54" strokeWidth="1.2" markerEnd="url(#uf-arrow)" />
            <line x1="900" y1="360" x2="936" y2="360" stroke="#4a4a54" strokeWidth="1.2" markerEnd="url(#uf-arrow)" />
            {/* Contract → Accounts */}
            <path d="M 900,148 H 988 Q 996,148 996,156 V 226" fill="none" stroke="#4a4a54" strokeWidth="1.2" markerEnd="url(#uf-arrow)" />
            {/* Bill → Accounts */}
            <line x1="996" y1="336" x2="996" y2="274" stroke="#4a4a54" strokeWidth="1.2" markerEnd="url(#uf-arrow)" />
            {/* Arrow labels */}
            <rect x="692" y="244" width="64" height="12" rx="2" fill="#f6f6f9" />
            <text x="724" y="253" fill="#c3323a" fontSize="8" fontFamily="'Geist Mono', monospace" textAnchor="middle" letterSpacing="0.08em">PUBLISHED</text>
            <rect x="1004" y="176" width="52" height="12" rx="2" fill="#f6f6f9" />
            <text x="1030" y="185" fill="#4a4a54" fontSize="8" fontFamily="'Geist Mono', monospace" textAnchor="middle" letterSpacing="0.08em">EMD</text>
            <rect x="1004" y="300" width="52" height="12" rx="2" fill="#f6f6f9" />
            <text x="1030" y="309" fill="#4a4a54" fontSize="8" fontFamily="'Geist Mono', monospace" textAnchor="middle" letterSpacing="0.08em">PAYMENT</text>
            {/* Platform: Sign in */}
            <rect x="180" y="226" width="104" height="48" rx="6" fill="rgba(16,16,20,0.05)" stroke="#4a4a54" strokeWidth="1" />
            <text x="232" y="248" fill="#101014" fontSize="12" fontWeight="600" fontFamily="'Manrope', sans-serif" textAnchor="middle">Sign in</text>
            <text x="232" y="262" fill="#5b5b66" fontSize="9" fontFamily="'Geist Mono', monospace" textAnchor="middle">login / signup</text>
            {/* Department: Catalogue */}
            <rect x="312" y="124" width="120" height="48" rx="6" fill="#ffffff" stroke="#101014" strokeWidth="1" />
            <text x="372" y="146" fill="#101014" fontSize="12" fontWeight="600" fontFamily="'Manrope', sans-serif" textAnchor="middle">Catalogue</text>
            <text x="372" y="160" fill="#5b5b66" fontSize="9" fontFamily="'Geist Mono', monospace" textAnchor="middle">raise requirement</text>
            {/* Department: Estimate */}
            <rect x="468" y="124" width="120" height="48" rx="6" fill="#ffffff" stroke="#101014" strokeWidth="1" />
            <text x="528" y="146" fill="#101014" fontSize="12" fontWeight="600" fontFamily="'Manrope', sans-serif" textAnchor="middle">Estimate</text>
            <text x="528" y="160" fill="#5b5b66" fontSize="9" fontFamily="'Geist Mono', monospace" textAnchor="middle">indent · SR</text>
            {/* Department: Tender (focal) */}
            <rect x="624" y="124" width="120" height="48" rx="6" fill="rgba(195,50,58,0.08)" stroke="#c3323a" strokeWidth="1" />
            <text x="684" y="146" fill="#101014" fontSize="12" fontWeight="600" fontFamily="'Manrope', sans-serif" textAnchor="middle">Tender</text>
            <text x="684" y="160" fill="#5b5b66" fontSize="9" fontFamily="'Geist Mono', monospace" textAnchor="middle">statutory steps</text>
            {/* Department: Contract */}
            <rect x="780" y="124" width="120" height="48" rx="6" fill="#ffffff" stroke="#101014" strokeWidth="1" />
            <text x="840" y="146" fill="#101014" fontSize="12" fontWeight="600" fontFamily="'Manrope', sans-serif" textAnchor="middle">Contract</text>
            <text x="840" y="160" fill="#5b5b66" fontSize="9" fontFamily="'Geist Mono', monospace" textAnchor="middle">award · terms</text>
            {/* Platform: Accounts */}
            <rect x="936" y="226" width="120" height="48" rx="6" fill="rgba(16,16,20,0.05)" stroke="#4a4a54" strokeWidth="1" />
            <text x="996" y="248" fill="#101014" fontSize="12" fontWeight="600" fontFamily="'Manrope', sans-serif" textAnchor="middle">Accounts</text>
            <text x="996" y="262" fill="#5b5b66" fontSize="9" fontFamily="'Geist Mono', monospace" textAnchor="middle">EMD · fees</text>
            {/* Supplier: Find tender */}
            <rect x="624" y="336" width="120" height="48" rx="6" fill="#ffffff" stroke="#101014" strokeWidth="1" />
            <text x="684" y="358" fill="#101014" fontSize="12" fontWeight="600" fontFamily="'Manrope', sans-serif" textAnchor="middle">Find tender</text>
            <text x="684" y="372" fill="#5b5b66" fontSize="9" fontFamily="'Geist Mono', monospace" textAnchor="middle">search · filter</text>
            {/* Supplier: Submit bid */}
            <rect x="780" y="336" width="120" height="48" rx="6" fill="#ffffff" stroke="#101014" strokeWidth="1" />
            <text x="840" y="358" fill="#101014" fontSize="12" fontWeight="600" fontFamily="'Manrope', sans-serif" textAnchor="middle">Submit bid</text>
            <text x="840" y="372" fill="#5b5b66" fontSize="9" fontFamily="'Geist Mono', monospace" textAnchor="middle">docs · queries</text>
            {/* Supplier: Bill & approval */}
            <rect x="936" y="336" width="120" height="48" rx="6" fill="#ffffff" stroke="#101014" strokeWidth="1" />
            <text x="996" y="358" fill="#101014" fontSize="12" fontWeight="600" fontFamily="'Manrope', sans-serif" textAnchor="middle">Bill &amp; approval</text>
            <text x="996" y="372" fill="#5b5b66" fontSize="9" fontFamily="'Geist Mono', monospace" textAnchor="middle">price adjustment</text>
            {/* Legend */}
            <line x1="40" y1="440" x2="1080" y2="440" stroke="rgba(16,16,20,0.10)" strokeWidth="0.8" />
            <text x="40" y="460" fill="#4a4a54" fontSize="8" fontFamily="'Geist Mono', monospace" letterSpacing="0.18em">LEGEND</text>
            <rect x="40" y="472" width="14" height="10" rx="2" fill="#ffffff" stroke="#101014" strokeWidth="1" />
            <text x="60" y="480" fill="#4a4a54" fontSize="9" fontFamily="'Manrope', sans-serif">Role step</text>
            <rect x="148" y="472" width="14" height="10" rx="2" fill="rgba(16,16,20,0.05)" stroke="#4a4a54" strokeWidth="1" />
            <text x="168" y="480" fill="#4a4a54" fontSize="9" fontFamily="'Manrope', sans-serif">Shared by both roles</text>
            <rect x="296" y="472" width="14" height="10" rx="2" fill="rgba(195,50,58,0.08)" stroke="#c3323a" strokeWidth="1" />
            <text x="316" y="480" fill="#4a4a54" fontSize="9" fontFamily="'Manrope', sans-serif">One pattern, reused across all 4 categories</text>
            <line x1="552" y1="477" x2="580" y2="477" stroke="#c3323a" strokeWidth="1.4" markerEnd="url(#uf-arrow-accent)" />
            <text x="588" y="480" fill="#4a4a54" fontSize="9" fontFamily="'Manrope', sans-serif">Handoff between roles</text>
          </svg>
        </div>
        <figcaption className="cs-figure__caption">
          Two roles, one spine: departments originate a tender, suppliers respond to it, and both meet at sign-in and Accounts.
        </figcaption>
      </figure>
      <div className="cs-uf-set">
        <section className="cs-uf">
          <header className="cs-uf__head">
            <span className="cs-uf__actor">Supplier</span>
            <p>Responds to what has been published: find the opportunity, bid, and settle.</p>
          </header>
          <div className="cs-uf__body">
            <div className="cs-uf__node cs-uf__terminator cs-uf__terminator--start">Start</div>
            <div className="cs-uf__node cs-uf__step">Login / signup</div>
            <div className="cs-uf__node cs-uf__step">Supplier management</div>
            <div className="cs-uf__decision">
              <span className="cs-uf__diamond">
                <span>Tender or auction?</span>
              </span>
              <div className="cs-uf__fork" style={{ "--uf-n": "2" }}>
                <div className="cs-uf__answer cs-uf__answer--yes">
                  <span className="cs-uf__badge">Yes</span>
                  <span className="cs-uf__answer-text">Tender management — bid against a published tender</span>
                </div>
                <div className="cs-uf__answer cs-uf__answer--no">
                  <span className="cs-uf__badge">No</span>
                  <span className="cs-uf__answer-text">Auction management — prequalification or direct auction</span>
                </div>
              </div>
            </div>
            <div className="cs-uf__parallel">
              <span className="cs-uf__parallel-label">Route taken, by category</span>
              <div className="cs-uf__fork cs-uf__fork--tracks" style={{ "--uf-n": "4" }}>
                <div className="cs-uf__track cs-uf__track--goods">
                  <span className="cs-uf__track-label">Goods</span>
                  <div className="cs-uf__track-steps">
                    <span className="cs-uf__track-step">Goods tender</span>
                    <span className="cs-uf__track-step">Goods contract</span>
                  </div>
                </div>
                <div className="cs-uf__track cs-uf__track--works">
                  <span className="cs-uf__track-label">Works</span>
                  <div className="cs-uf__track-steps">
                    <span className="cs-uf__track-step">Works tender</span>
                    <span className="cs-uf__track-step">Works contract</span>
                  </div>
                </div>
                <div className="cs-uf__track cs-uf__track--service">
                  <span className="cs-uf__track-label">Service</span>
                  <div className="cs-uf__track-steps">
                    <span className="cs-uf__track-step">Service tender</span>
                    <span className="cs-uf__track-step">Service contract</span>
                  </div>
                </div>
                <div className="cs-uf__track cs-uf__track--auction">
                  <span className="cs-uf__track-label">Auction</span>
                  <div className="cs-uf__track-steps">
                    <span className="cs-uf__track-step">Prequalification / direct auction</span>
                    <span className="cs-uf__track-step">Auction contract</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="cs-uf__node cs-uf__step">Accounts management</div>
            <div className="cs-uf__node cs-uf__terminator cs-uf__terminator--end">End</div>
          </div>
        </section>
        <section className="cs-uf">
          <header className="cs-uf__head">
            <span className="cs-uf__actor">Department</span>
            <p>Originates the requirement: catalogue it, estimate it, tender it, contract it.</p>
          </header>
          <div className="cs-uf__body">
            <div className="cs-uf__node cs-uf__terminator cs-uf__terminator--start">Start</div>
            <div className="cs-uf__node cs-uf__step">Login / signup</div>
            <div className="cs-uf__node cs-uf__step">User management</div>
            <div className="cs-uf__decision">
              <span className="cs-uf__diamond">
                <span>Raise a requirement?</span>
              </span>
              <div className="cs-uf__fork" style={{ "--uf-n": "2" }}>
                <div className="cs-uf__answer cs-uf__answer--yes">
                  <span className="cs-uf__badge">Yes</span>
                  <span className="cs-uf__answer-text">Into the catalogue for the relevant category</span>
                </div>
                <div className="cs-uf__answer cs-uf__answer--no">
                  <span className="cs-uf__badge">No</span>
                  <span className="cs-uf__answer-text">Exit — nothing to publish this session</span>
                </div>
              </div>
            </div>
            <div className="cs-uf__parallel">
              <span className="cs-uf__parallel-label">The same four stages, per category</span>
              <div className="cs-uf__fork cs-uf__fork--tracks" style={{ "--uf-n": "4" }}>
                <div className="cs-uf__track cs-uf__track--goods">
                  <span className="cs-uf__track-label">Goods</span>
                  <div className="cs-uf__track-steps">
                    <span className="cs-uf__track-step">Goods catalogue</span>
                    <span className="cs-uf__track-step">Indent management</span>
                    <span className="cs-uf__track-step">Goods tender</span>
                    <span className="cs-uf__track-step">Goods contract</span>
                  </div>
                </div>
                <div className="cs-uf__track cs-uf__track--works">
                  <span className="cs-uf__track-label">Works</span>
                  <div className="cs-uf__track-steps">
                    <span className="cs-uf__track-step">Works SR / Non-SR</span>
                    <span className="cs-uf__track-step">Works estimate</span>
                    <span className="cs-uf__track-step">Works tender</span>
                    <span className="cs-uf__track-step">Works contract</span>
                  </div>
                </div>
                <div className="cs-uf__track cs-uf__track--service">
                  <span className="cs-uf__track-label">Service</span>
                  <div className="cs-uf__track-steps">
                    <span className="cs-uf__track-step">Service catalogue</span>
                    <span className="cs-uf__track-step">Service estimate</span>
                    <span className="cs-uf__track-step">Service tender</span>
                    <span className="cs-uf__track-step">Service contract</span>
                  </div>
                </div>
                <div className="cs-uf__track cs-uf__track--auction">
                  <span className="cs-uf__track-label">Auction</span>
                  <div className="cs-uf__track-steps">
                    <span className="cs-uf__track-step">Auction catalogue</span>
                    <span className="cs-uf__track-step">Auction management</span>
                    <span className="cs-uf__track-step">Auction tender</span>
                    <span className="cs-uf__track-step">Auction contract</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="cs-uf__node cs-uf__step">Accounts management</div>
            <div className="cs-uf__node cs-uf__terminator cs-uf__terminator--end">End</div>
          </div>
        </section>
      </div>
      <div className="cs-prose">
        <p>
          Drawn as decision flows, each journey makes its branches explicit. Every decision asks a question with a labelled yes and no, the tender and auction paths rejoin at a single ranking step, and the outcomes that used to stop — a rejected registration or bill, a failed tender, a losing bid — loop back or close out instead of dead-ending.
        </p>
      </div>
      <figure className="cs-figure cs-uf-overview" style={{ margin: "2.5rem 0" }}>
        <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch", background: "#f8f7fc", border: "1px solid #e6e6ec", borderRadius: "8px", padding: "8px 4px" }}>
          <svg style={{ display: "block", width: "100%", minWidth: "760px", height: "auto" }} viewBox="0 0 960 1660" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="eprocurement-supplier-title eprocurement-supplier-desc">
            <title id="eprocurement-supplier-title">Supplier flow: registration to payment</title>
            <desc id="eprocurement-supplier-desc">
              A supplier registers, is approved, bids in a tender or auction, and if ranked first accepts the award, delivers, bills and is paid; losing bidders get their EMD refunded.
            </desc>
            <defs>
              <marker id="supplier-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#4e4870" />
              </marker>
            </defs>
            <rect width="100%" height="100%" fill="#f8f7fc" />
            <rect x="16" y="8" width="928" height="376" rx="8" fill="#efecf8" stroke="rgba(30,26,51,0.12)" strokeWidth="1" />
            <text x="64" y="28" fill="#4e4870" fontSize="8" fontWeight="500" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.18em">ONBOARDING</text>
            <rect x="16" y="392" width="928" height="456" rx="8" fill="#efecf8" stroke="rgba(30,26,51,0.12)" strokeWidth="1" />
            <text x="64" y="412" fill="#4e4870" fontSize="8" fontWeight="500" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.18em">BIDDING</text>
            <rect x="16" y="856" width="928" height="268" rx="8" fill="#efecf8" stroke="rgba(30,26,51,0.12)" strokeWidth="1" />
            <text x="64" y="876" fill="#4e4870" fontSize="8" fontWeight="500" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.18em">AWARD</text>
            <rect x="16" y="1132" width="928" height="452" rx="8" fill="#efecf8" stroke="rgba(30,26,51,0.12)" strokeWidth="1" />
            <text x="64" y="1152" fill="#4e4870" fontSize="8" fontWeight="500" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.18em">CONTRACT &amp; PAYMENT</text>
            <path d="M480,68 L480,104" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M480,152 L480,192" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M568,232 L668,232" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M768,208 L768,136 A8,8 0 0 0 760,128 L580,128" fill="none" stroke="#4e4870" strokeWidth="1.2" strokeDasharray="5,4" markerEnd="url(#supplier-arrow)" />
            <path d="M480,272 L480,312" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M480,360 L480,408" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M392,448 L248,448 A8,8 0 0 0 240,456 L240,524" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M568,448 L712,448 A8,8 0 0 1 720,456 L720,508" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M240,572 L240,612" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M240,660 L240,700" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M240,748 L240,788" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M240,836 L240,904 A8,8 0 0 0 248,912 L392,912" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M720,588 L720,628" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M808,548 L880,548 A8,8 0 0 1 888,556 L888,748 A8,8 0 0 1 880,756 L820,756" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M720,676 L720,732" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M720,780 L720,818 A8,8 0 0 1 712,826 L488,826 A8,8 0 0 0 480,834 L480,872" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M568,912 L668,912" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M480,952 L480,988" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M480,1036 L480,1068" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M480,1116 L480,1156" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M480,1204 L480,1236" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M480,1284 L480,1320" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M392,1360 L300,1360" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M200,1336 L200,1268 A8,8 0 0 1 208,1260 L380,1260" fill="none" stroke="#4e4870" strokeWidth="1.2" strokeDasharray="5,4" markerEnd="url(#supplier-arrow)" />
            <path d="M480,1400 L480,1436" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M480,1484 L480,1516" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#supplier-arrow)" />
            <path d="M768,936 L768,1532 A8,8 0 0 1 760,1540 L568,1540" fill="none" stroke="#4e4870" strokeWidth="1.2" strokeDasharray="5,4" markerEnd="url(#supplier-arrow)" />
            <rect x="608" y="212" width="20" height="12" rx="2" fill="#f8f7fc" />
            <text x="618" y="221" fill="#c42b2b" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">NO</text>
            <rect x="488" y="286" width="28" height="12" rx="2" fill="#f8f7fc" />
            <text x="502" y="295" fill="#1d7f45" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">YES</text>
            <rect x="294" y="428" width="44" height="12" rx="2" fill="#f8f7fc" />
            <text x="316" y="437" fill="#5b5577" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">TENDER</text>
            <rect x="620" y="428" width="48" height="12" rx="2" fill="#f8f7fc" />
            <text x="644" y="437" fill="#5b5577" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">AUCTION</text>
            <rect x="728" y="602" width="28" height="12" rx="2" fill="#f8f7fc" />
            <text x="742" y="611" fill="#1d7f45" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">YES</text>
            <rect x="838" y="528" width="20" height="12" rx="2" fill="#f8f7fc" />
            <text x="848" y="537" fill="#c42b2b" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">NO</text>
            <rect x="608" y="892" width="20" height="12" rx="2" fill="#f8f7fc" />
            <text x="618" y="901" fill="#c42b2b" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">NO</text>
            <rect x="488" y="964" width="28" height="12" rx="2" fill="#f8f7fc" />
            <text x="502" y="973" fill="#1d7f45" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">YES</text>
            <rect x="336" y="1340" width="20" height="12" rx="2" fill="#f8f7fc" />
            <text x="346" y="1349" fill="#c42b2b" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">NO</text>
            <rect x="488" y="1412" width="28" height="12" rx="2" fill="#f8f7fc" />
            <text x="502" y="1421" fill="#1d7f45" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">YES</text>
            <rect x="392" y="20" width="176" height="48" rx="20" fill="#f8f7fc" />
            <rect x="392" y="20" width="176" height="48" rx="20" fill="rgba(90,50,196,0.08)" stroke="#5a32c4" strokeWidth="1" />
            <text x="480" y="48" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Register / sign in</text>
            <rect x="380" y="104" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="380" y="104" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="480" y="126" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Complete profile</text>
            <text x="480" y="141" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">documents · bank · DSC</text>
            <polygon points="480,192 568,232 480,272 392,232" fill="#f5b400" />
            <text x="480" y="229" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Registration</text>
            <text x="480" y="243" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">approved?</text>
            <rect x="668" y="208" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="668" y="208" width="200" height="48" rx="6" fill="rgba(30,26,51,0.02)" stroke="rgba(30,26,51,0.35)" strokeWidth="1" strokeDasharray="4,3" />
            <text x="768" y="230" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Fix and resubmit</text>
            <text x="768" y="245" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">flagged documents</text>
            <rect x="380" y="312" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="380" y="312" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="480" y="334" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Supplier dashboard</text>
            <text x="480" y="349" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">alerts · deadlines</text>
            <polygon points="480,408 568,448 480,488 392,448" fill="#f5b400" />
            <text x="480" y="445" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Tender or</text>
            <text x="480" y="459" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">auction?</text>
            <rect x="140" y="524" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="140" y="524" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="240" y="546" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Find tender</text>
            <text x="240" y="561" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">goods · works · services</text>
            <rect x="140" y="612" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="140" y="612" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="240" y="634" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Pay fee and EMD</text>
            <text x="240" y="649" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">download documents</text>
            <rect x="140" y="700" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="140" y="700" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="240" y="722" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Pre-bid queries</text>
            <text x="240" y="737" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">read corrigenda</text>
            <rect x="140" y="788" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="140" y="788" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="240" y="810" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Submit bid</text>
            <text x="240" y="825" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">technical + financial</text>
            <polygon points="720,508 808,548 720,588 632,548" fill="#f5b400" />
            <text x="720" y="545" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Pre-qualification</text>
            <text x="720" y="559" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">required?</text>
            <rect x="620" y="628" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="620" y="628" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="720" y="650" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Submit PQ documents</text>
            <text x="720" y="665" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">await shortlist</text>
            <rect x="620" y="732" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="620" y="732" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="720" y="754" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Join live auction</text>
            <text x="720" y="769" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">pay EMD · place bids</text>
            <polygon points="480,872 568,912 480,952 392,912" fill="#f5b400" />
            <text x="480" y="909" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Ranked</text>
            <text x="480" y="923" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">L1 / H1?</text>
            <rect x="668" y="888" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="668" y="888" width="200" height="48" rx="6" fill="rgba(30,26,51,0.02)" stroke="rgba(30,26,51,0.35)" strokeWidth="1" strokeDasharray="4,3" />
            <text x="768" y="910" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">EMD refunded</text>
            <text x="768" y="925" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">automatic</text>
            <rect x="380" y="988" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="380" y="988" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="480" y="1010" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Accept LoA</text>
            <text x="480" y="1025" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">performance security</text>
            <rect x="380" y="1068" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="380" y="1068" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="480" y="1090" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Sign contract</text>
            <text x="480" y="1105" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">digital signature</text>
            <rect x="380" y="1156" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="380" y="1156" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="480" y="1178" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Deliver / execute</text>
            <text x="480" y="1193" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">goods · works · services</text>
            <rect x="380" y="1236" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="380" y="1236" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="480" y="1264" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Raise bill</text>
            <polygon points="480,1320 568,1360 480,1400 392,1360" fill="#f5b400" />
            <text x="480" y="1357" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Bill</text>
            <text x="480" y="1371" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">approved?</text>
            <rect x="100" y="1336" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="100" y="1336" width="200" height="48" rx="6" fill="rgba(30,26,51,0.02)" stroke="rgba(30,26,51,0.35)" strokeWidth="1" strokeDasharray="4,3" />
            <text x="200" y="1358" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Correct bill</text>
            <text x="200" y="1373" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">resubmit</text>
            <rect x="380" y="1436" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="380" y="1436" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="480" y="1458" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Payment received</text>
            <text x="480" y="1473" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">PBG released</text>
            <rect x="392" y="1516" width="176" height="48" rx="20" fill="#f8f7fc" />
            <rect x="392" y="1516" width="176" height="48" rx="20" fill="rgba(90,50,196,0.08)" stroke="#5a32c4" strokeWidth="1" />
            <text x="480" y="1544" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Done</text>
            <line x1="32" y1="1604" x2="928" y2="1604" stroke="rgba(30,26,51,0.10)" strokeWidth="0.8" />
            <text x="32" y="1624" fill="#4e4870" fontSize="8" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.14em">LEGEND</text>
            <rect x="32" y="1636" width="28" height="14" rx="7" fill="rgba(90,50,196,0.08)" stroke="#5a32c4" />
            <text x="68" y="1646" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Start / end</text>
            <rect x="172" y="1636" width="28" height="14" rx="2" fill="#fff" stroke="#1e1a33" />
            <text x="208" y="1646" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Step</text>
            <polygon points="296,1643 310,1636 324,1643 310,1650" fill="#f5b400" />
            <text x="332" y="1646" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Decision</text>
            <rect x="424" y="1636" width="28" height="14" rx="2" fill="rgba(30,26,51,0.02)" stroke="rgba(30,26,51,0.35)" strokeDasharray="4,3" />
            <text x="460" y="1646" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Recovery step</text>
            <line x1="584" y1="1643" x2="612" y2="1643" stroke="#4e4870" strokeWidth="1.2" strokeDasharray="5,4" markerEnd="url(#supplier-arrow)" />
            <text x="620" y="1646" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Return path</text>
            <text x="728" y="1646" fill="#1d7f45" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.06em">YES</text>
            <text x="756" y="1646" fill="#c42b2b" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.06em">NO</text>
            <text x="780" y="1646" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Branch outcome</text>
          </svg>
        </div>
        <figcaption className="cs-figure__caption">
          Supplier flow: register and get approved, bid in a tender or auction, then accept the award, deliver, bill and get paid. Losing bidders receive their EMD back automatically.
        </figcaption>
      </figure>
      <figure className="cs-figure cs-uf-overview" style={{ margin: "2.5rem 0" }}>
        <div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch", background: "#f8f7fc", border: "1px solid #e6e6ec", borderRadius: "8px", padding: "8px 4px" }}>
          <svg style={{ display: "block", width: "100%", minWidth: "760px", height: "auto" }} viewBox="0 0 960 1632" xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="eprocurement-department-title eprocurement-department-desc">
            <title id="eprocurement-department-title">Department flow: need to closed contract</title>
            <desc id="eprocurement-department-desc">
              A department checks the catalogue, raises and approves a requisition, buys by tender or disposes by auction, awards, runs the contract, verifies bills, pays and closes.
            </desc>
            <defs>
              <marker id="department-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#4e4870" />
              </marker>
            </defs>
            <rect width="100%" height="100%" fill="#f8f7fc" />
            <rect x="16" y="8" width="928" height="396" rx="8" fill="#efecf8" stroke="rgba(30,26,51,0.12)" strokeWidth="1" />
            <text x="64" y="28" fill="#4e4870" fontSize="8" fontWeight="500" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.18em">NEED &amp; APPROVAL</text>
            <rect x="16" y="412" width="928" height="456" rx="8" fill="#efecf8" stroke="rgba(30,26,51,0.12)" strokeWidth="1" />
            <text x="64" y="432" fill="#4e4870" fontSize="8" fontWeight="500" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.18em">TENDER / AUCTION</text>
            <rect x="16" y="876" width="928" height="216" rx="8" fill="#efecf8" stroke="rgba(30,26,51,0.12)" strokeWidth="1" />
            <text x="64" y="896" fill="#4e4870" fontSize="8" fontWeight="500" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.18em">AWARD</text>
            <rect x="16" y="1100" width="928" height="456" rx="8" fill="#efecf8" stroke="rgba(30,26,51,0.12)" strokeWidth="1" />
            <text x="64" y="1120" fill="#4e4870" fontSize="8" fontWeight="500" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.18em">CONTRACT &amp; PAYMENT</text>
            <path d="M480,68 L480,108" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M568,148 L668,148" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M768,172 L768,244 A8,8 0 0 1 760,252 L580,252" fill="none" stroke="#4e4870" strokeWidth="1.2" strokeDasharray="5,4" markerEnd="url(#department-arrow)" />
            <path d="M480,188 L480,228" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M480,276 L480,316" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M392,356 L300,356" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M200,332 L200,260 A8,8 0 0 1 208,252 L380,252" fill="none" stroke="#4e4870" strokeWidth="1.2" strokeDasharray="5,4" markerEnd="url(#department-arrow)" />
            <path d="M480,396 L480,428" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M392,468 L248,468 A8,8 0 0 0 240,476 L240,544" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M568,468 L712,468 A8,8 0 0 1 720,476 L720,544" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M240,592 L240,632" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M240,680 L240,720" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M240,768 L240,808" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M720,592 L720,632" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M720,680 L720,720" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M240,856 L240,888 A8,8 0 0 0 248,896 L476,896" fill="none" stroke="#4e4870" strokeWidth="1.2" />
            <path d="M720,768 L720,888 A8,8 0 0 1 712,896 L484,896" fill="none" stroke="#4e4870" strokeWidth="1.2" />
            <path d="M480,900 L480,920" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M392,960 L300,960" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M100,960 L48,960 A8,8 0 0 1 40,952 L40,576 A8,8 0 0 1 48,568 L140,568" fill="none" stroke="#4e4870" strokeWidth="1.2" strokeDasharray="5,4" markerEnd="url(#department-arrow)" />
            <path d="M480,1000 L480,1036" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M480,1084 L480,1124" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M480,1172 L480,1204" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M480,1252 L480,1288" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M568,1328 L668,1328" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M768,1304 L768,1236 A8,8 0 0 0 760,1228 L580,1228" fill="none" stroke="#4e4870" strokeWidth="1.2" strokeDasharray="5,4" markerEnd="url(#department-arrow)" />
            <path d="M480,1368 L480,1404" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <path d="M480,1452 L480,1488" fill="none" stroke="#4e4870" strokeWidth="1.2" markerEnd="url(#department-arrow)" />
            <rect x="608" y="128" width="20" height="12" rx="2" fill="#f8f7fc" />
            <text x="618" y="137" fill="#c42b2b" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">NO</text>
            <rect x="488" y="202" width="28" height="12" rx="2" fill="#f8f7fc" />
            <text x="502" y="211" fill="#1d7f45" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">YES</text>
            <rect x="336" y="336" width="20" height="12" rx="2" fill="#f8f7fc" />
            <text x="346" y="345" fill="#c42b2b" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">NO</text>
            <rect x="488" y="406" width="28" height="12" rx="2" fill="#f8f7fc" />
            <text x="502" y="415" fill="#1d7f45" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">YES</text>
            <rect x="278" y="448" width="76" height="12" rx="2" fill="#f8f7fc" />
            <text x="316" y="457" fill="#5b5577" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">BUY · TENDER</text>
            <rect x="600" y="448" width="88" height="12" rx="2" fill="#f8f7fc" />
            <text x="644" y="457" fill="#5b5577" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">SELL · AUCTION</text>
            <rect x="336" y="940" width="20" height="12" rx="2" fill="#f8f7fc" />
            <text x="346" y="949" fill="#c42b2b" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">NO</text>
            <rect x="48" y="758" width="60" height="12" rx="2" fill="#f8f7fc" />
            <text x="78" y="767" fill="#5b5577" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">RE-TENDER</text>
            <rect x="488" y="1012" width="28" height="12" rx="2" fill="#f8f7fc" />
            <text x="502" y="1021" fill="#1d7f45" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">YES</text>
            <rect x="608" y="1308" width="20" height="12" rx="2" fill="#f8f7fc" />
            <text x="618" y="1317" fill="#c42b2b" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">NO</text>
            <rect x="488" y="1380" width="28" height="12" rx="2" fill="#f8f7fc" />
            <text x="502" y="1389" fill="#1d7f45" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle" letterSpacing="0.06em">YES</text>
            <rect x="392" y="20" width="176" height="48" rx="20" fill="#f8f7fc" />
            <rect x="392" y="20" width="176" height="48" rx="20" fill="rgba(90,50,196,0.08)" stroke="#5a32c4" strokeWidth="1" />
            <text x="480" y="42" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Sign in</text>
            <text x="480" y="57" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">role-based workspace</text>
            <polygon points="480,108 568,148 480,188 392,148" fill="#f5b400" />
            <text x="480" y="145" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Item in</text>
            <text x="480" y="159" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">catalogue?</text>
            <rect x="668" y="124" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="668" y="124" width="200" height="48" rx="6" fill="rgba(30,26,51,0.02)" stroke="rgba(30,26,51,0.35)" strokeWidth="1" strokeDasharray="4,3" />
            <text x="768" y="146" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Request item</text>
            <text x="768" y="161" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">admin adds to catalogue</text>
            <rect x="380" y="228" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="380" y="228" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="480" y="250" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Raise requisition</text>
            <text x="480" y="265" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">indent · works estimate</text>
            <polygon points="480,316 568,356 480,396 392,356" fill="#f5b400" />
            <text x="480" y="353" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Budget</text>
            <text x="480" y="367" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">approved?</text>
            <rect x="100" y="332" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="100" y="332" width="200" height="48" rx="6" fill="rgba(30,26,51,0.02)" stroke="rgba(30,26,51,0.35)" strokeWidth="1" strokeDasharray="4,3" />
            <text x="200" y="360" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Revise requisition</text>
            <polygon points="480,428 568,468 480,508 392,468" fill="#f5b400" />
            <text x="480" y="465" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Buy or</text>
            <text x="480" y="479" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">dispose?</text>
            <rect x="140" y="544" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="140" y="544" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="240" y="566" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Create tender</text>
            <text x="240" y="581" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">goods · works · services</text>
            <rect x="140" y="632" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="140" y="632" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="240" y="654" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Approve and publish</text>
            <text x="240" y="669" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">NIT · corrigenda</text>
            <rect x="140" y="720" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="140" y="720" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="240" y="742" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Pre-bid meeting</text>
            <text x="240" y="757" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">answer queries</text>
            <rect x="140" y="808" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="140" y="808" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="240" y="830" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Open bids</text>
            <text x="240" y="845" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">technical, then financial</text>
            <rect x="620" y="544" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="620" y="544" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="720" y="566" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Create auction lot</text>
            <text x="720" y="581" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">reserve price</text>
            <rect x="620" y="632" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="620" y="632" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="720" y="654" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Shortlist PQ bidders</text>
            <text x="720" y="669" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">if required</text>
            <rect x="620" y="720" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="620" y="720" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="720" y="742" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Run live auction</text>
            <text x="720" y="757" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">rank bidders</text>
            <circle cx="480" cy="896" r="4" fill="#1e1a33" />
            <polygon points="480,920 568,960 480,1000 392,960" fill="#f5b400" />
            <text x="480" y="957" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Valid L1 / H1</text>
            <text x="480" y="971" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">found?</text>
            <rect x="100" y="936" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="100" y="936" width="200" height="48" rx="6" fill="rgba(30,26,51,0.02)" stroke="rgba(30,26,51,0.35)" strokeWidth="1" strokeDasharray="4,3" />
            <text x="200" y="964" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Cancel or re-tender</text>
            <rect x="380" y="1036" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="380" y="1036" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="480" y="1058" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Issue LoA</text>
            <text x="480" y="1073" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">collect performance security</text>
            <rect x="380" y="1124" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="380" y="1124" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="480" y="1146" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Create contract</text>
            <text x="480" y="1161" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">milestones · price adjustment</text>
            <rect x="380" y="1204" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="380" y="1204" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="480" y="1226" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Inspect / measure</text>
            <text x="480" y="1241" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">GRN · measurement book</text>
            <polygon points="480,1288 568,1328 480,1368 392,1328" fill="#f5b400" />
            <text x="480" y="1325" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Bill</text>
            <text x="480" y="1339" fill="#111111" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">verified?</text>
            <rect x="668" y="1304" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="668" y="1304" width="200" height="48" rx="6" fill="rgba(30,26,51,0.02)" stroke="rgba(30,26,51,0.35)" strokeWidth="1" strokeDasharray="4,3" />
            <text x="768" y="1326" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Return to supplier</text>
            <text x="768" y="1341" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">with remarks</text>
            <rect x="380" y="1404" width="200" height="48" rx="6" fill="#f8f7fc" />
            <rect x="380" y="1404" width="200" height="48" rx="6" fill="#ffffff" stroke="#1e1a33" strokeWidth="1" />
            <text x="480" y="1426" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Pay and release</text>
            <text x="480" y="1441" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">bill · losing EMDs · PBG</text>
            <rect x="392" y="1488" width="176" height="48" rx="20" fill="#f8f7fc" />
            <rect x="392" y="1488" width="176" height="48" rx="20" fill="rgba(90,50,196,0.08)" stroke="#5a32c4" strokeWidth="1" />
            <text x="480" y="1510" fill="#1e1a33" fontSize="12" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">Close contract</text>
            <text x="480" y="1525" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif" textAnchor="middle">rate supplier</text>
            <line x1="32" y1="1576" x2="928" y2="1576" stroke="rgba(30,26,51,0.10)" strokeWidth="0.8" />
            <text x="32" y="1596" fill="#4e4870" fontSize="8" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.14em">LEGEND</text>
            <rect x="32" y="1608" width="28" height="14" rx="7" fill="rgba(90,50,196,0.08)" stroke="#5a32c4" />
            <text x="68" y="1618" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Start / end</text>
            <rect x="172" y="1608" width="28" height="14" rx="2" fill="#fff" stroke="#1e1a33" />
            <text x="208" y="1618" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Step</text>
            <polygon points="296,1615 310,1608 324,1615 310,1622" fill="#f5b400" />
            <text x="332" y="1618" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Decision</text>
            <rect x="424" y="1608" width="28" height="14" rx="2" fill="rgba(30,26,51,0.02)" stroke="rgba(30,26,51,0.35)" strokeDasharray="4,3" />
            <text x="460" y="1618" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Recovery step</text>
            <line x1="584" y1="1615" x2="612" y2="1615" stroke="#4e4870" strokeWidth="1.2" strokeDasharray="5,4" markerEnd="url(#department-arrow)" />
            <text x="620" y="1618" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Return path</text>
            <text x="728" y="1618" fill="#1d7f45" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.06em">YES</text>
            <text x="756" y="1618" fill="#c42b2b" fontSize="8" fontWeight="600" fontFamily="'Manrope', system-ui, sans-serif" letterSpacing="0.06em">NO</text>
            <text x="780" y="1618" fill="#4e4870" fontSize="9" fontFamily="'Manrope', system-ui, sans-serif">Branch outcome</text>
          </svg>
        </div>
        <figcaption className="cs-figure__caption">
          Department flow: check the catalogue, raise and approve a requisition, tender to buy or auction to dispose, award, run the contract, verify bills, pay and close.
        </figcaption>
      </figure>
    </section>
  );
}

/* ======================================================================
   Chapter: DesignSystem
   ====================================================================== */

/** Chapter: At 2,000 screens, consistency can’t be reviewed in. It has to be built in. */
function DesignSystem() {
  return (
    <section className="cs-chapter cs-chapter--part" id="section-11" data-px-say="Twelve pages of the real style guide. This is where the 30% came from.">
      <p className="cs-chapter__part">The product</p>
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">Design system &amp; style guide</span>
        {" "}At 2,000 screens, consistency can’t be reviewed in. It has to be built in.
      </h2>
      <div className="cs-prose">
        <p>
          We created a WCAG-compliant component library that encoded the accessible behaviour once: colour contrast, focus states, keyboard navigation, target sizes and form error handling were correct by default rather than by remembering. That library is what made 2,000+ screens tractable for a team of 8+ designers, and it is where the 30% productivity gain came from.
        </p>
        <p>
          The twelve pages below are the delivered style guide itself — type scale, colour roles, iconography, grid, and every component state the platform was built from.
        </p>
      </div>
      <div className="cs-ds">
        <a className="cs-ds__tile" href="/assets/images/projects/karnataka-eprocurement/design-system/01-colors.webp" target="_blank" rel="noopener" aria-label="Colours — grayscale, corporate and informing roles — open full page">
          <img decoding="async" width="1366" height="746" data-dims="" src="/assets/images/projects/karnataka-eprocurement/design-system/01-colors.webp" alt="" loading="lazy" />
          <span className="cs-ds__title">Colours — grayscale, corporate and informing roles</span>
        </a>
        <a className="cs-ds__tile" href="/assets/images/projects/karnataka-eprocurement/design-system/02-typography.webp" target="_blank" rel="noopener" aria-label="Typography — Nunito Sans, six roles with sizes and line heights — open full page">
          <img decoding="async" width="1366" height="1011" data-dims="" src="/assets/images/projects/karnataka-eprocurement/design-system/02-typography.webp" alt="" loading="lazy" />
          <span className="cs-ds__title">Typography — Nunito Sans, six roles with sizes and line heights</span>
        </a>
        <a className="cs-ds__tile" href="/assets/images/projects/karnataka-eprocurement/design-system/03-iconography.webp" target="_blank" rel="noopener" aria-label="Iconography — the full procurement icon set — open full page">
          <img decoding="async" width="1366" height="1055" data-dims="" src="/assets/images/projects/karnataka-eprocurement/design-system/03-iconography.webp" alt="" loading="lazy" />
          <span className="cs-ds__title">Iconography — the full procurement icon set</span>
        </a>
        <a className="cs-ds__tile" href="/assets/images/projects/karnataka-eprocurement/design-system/04-grid-spacing.webp" target="_blank" rel="noopener" aria-label="Grid &amp; spacing — 12 columns at 1366 and 1280, 4–48px scale — open full page">
          <img decoding="async" width="1366" height="1545" data-dims="" src="/assets/images/projects/karnataka-eprocurement/design-system/04-grid-spacing.webp" alt="" loading="lazy" />
          <span className="cs-ds__title">Grid &amp; spacing — 12 columns at 1366 and 1280, 4–48px scale</span>
        </a>
        <a className="cs-ds__tile" href="/assets/images/projects/karnataka-eprocurement/design-system/05-stepper-pagination.webp" target="_blank" rel="noopener" aria-label="Stepper &amp; pagination — default, completed and error states — open full page">
          <img decoding="async" width="1366" height="1112" data-dims="" src="/assets/images/projects/karnataka-eprocurement/design-system/05-stepper-pagination.webp" alt="" loading="lazy" />
          <span className="cs-ds__title">Stepper &amp; pagination — default, completed and error states</span>
        </a>
        <a className="cs-ds__tile" href="/assets/images/projects/karnataka-eprocurement/design-system/06-buttons-toggles.webp" target="_blank" rel="noopener" aria-label="Buttons &amp; toggles — primary through tertiary, checkbox, radio, switch — open full page">
          <img decoding="async" width="1366" height="1211" data-dims="" src="/assets/images/projects/karnataka-eprocurement/design-system/06-buttons-toggles.webp" alt="" loading="lazy" />
          <span className="cs-ds__title">Buttons &amp; toggles — primary through tertiary, checkbox, radio, switch</span>
        </a>
      </div>
      <div className="cs-ds">
        <a className="cs-ds__tile" href="/assets/images/projects/karnataka-eprocurement/design-system/07-textbox-states.webp" target="_blank" rel="noopener" aria-label="Text inputs — every state, datepicker, dropdowns, transfer list — open full page">
          <img decoding="async" width="1366" height="3550" data-dims="" src="/assets/images/projects/karnataka-eprocurement/design-system/07-textbox-states.webp" alt="" loading="lazy" />
          <span className="cs-ds__title">Text inputs — every state, datepicker, dropdowns, transfer list</span>
        </a>
        <a className="cs-ds__tile" href="/assets/images/projects/karnataka-eprocurement/design-system/08-file-upload.webp" target="_blank" rel="noopener" aria-label="File upload — idle, uploading, success and failure — open full page">
          <img decoding="async" width="1366" height="848" data-dims="" src="/assets/images/projects/karnataka-eprocurement/design-system/08-file-upload.webp" alt="" loading="lazy" />
          <span className="cs-ds__title">File upload — idle, uploading, success and failure</span>
        </a>
        <a className="cs-ds__tile" href="/assets/images/projects/karnataka-eprocurement/design-system/09-modals-tabs-cards.webp" target="_blank" rel="noopener" aria-label="Modals, tabs &amp; cards — confirmations, OTP, nested cards — open full page">
          <img decoding="async" width="1366" height="2355" data-dims="" src="/assets/images/projects/karnataka-eprocurement/design-system/09-modals-tabs-cards.webp" alt="" loading="lazy" />
          <span className="cs-ds__title">Modals, tabs &amp; cards — confirmations, OTP, nested cards</span>
        </a>
        <a className="cs-ds__tile" href="/assets/images/projects/karnataka-eprocurement/design-system/10-table.webp" target="_blank" rel="noopener" aria-label="Tables — kebab menus, checkboxes, inline fields, subtables — open full page">
          <img decoding="async" width="1366" height="3198" data-dims="" src="/assets/images/projects/karnataka-eprocurement/design-system/10-table.webp" alt="" loading="lazy" />
          <span className="cs-ds__title">Tables — kebab menus, checkboxes, inline fields, subtables</span>
        </a>
        <a className="cs-ds__tile" href="/assets/images/projects/karnataka-eprocurement/design-system/11-other-components.webp" target="_blank" rel="noopener" aria-label="Toasts, tooltips, progress and elevation — open full page">
          <img decoding="async" width="1366" height="848" data-dims="" src="/assets/images/projects/karnataka-eprocurement/design-system/11-other-components.webp" alt="" loading="lazy" />
          <span className="cs-ds__title">Toasts, tooltips, progress and elevation</span>
        </a>
        <a className="cs-ds__tile" href="/assets/images/projects/karnataka-eprocurement/design-system/12-authentication.webp" target="_blank" rel="noopener" aria-label="Authentication — login, OTP verification, second factor — open full page">
          <img decoding="async" width="1366" height="1770" data-dims="" src="/assets/images/projects/karnataka-eprocurement/design-system/12-authentication.webp" alt="" loading="lazy" />
          <span className="cs-ds__title">Authentication — login, OTP verification, second factor</span>
        </a>
      </div>
      <div className="cs-callout">
        <h3 className="cs-callout__title">What the system encoded</h3>
        <ul className="cs-callout__list">
          <li>
            Accessible components meeting WCAG by default — contrast, focus, keyboard paths, target sizes.
          </li>
          <li>A shared vocabulary for tender states, so status meant one thing platform-wide.</li>
          <li>
            Dense data patterns — tables, filters, forms — designed once for procurement-scale content.
          </li>
          <li>Responsive rules that held from desktop review down to mobile.</li>
          <li>Documentation and handoff specs the engineering team built directly against.</li>
        </ul>
      </div>
    </section>
  );
}

/* ======================================================================
   Chapter: Solution
   ====================================================================== */

/** Chapter: The law stays exactly as written. Every stage now explains itself. */
function Solution() {
  return (
    <section className="cs-chapter" id="section-12" data-px-say="The public portal: find a tender before anyone asks you to sign up.">
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">The solution</span>
        {" "}The law stays exactly as written. Every stage now explains itself.
      </h2>
      <div className="cs-prose">
        <p>
          Officers publish and track tenders in a flow that mirrors the statutory process and shows plainly where they are in it. Suppliers — arriving rarely and under time pressure — get an interface that explains the current stage and what is required next, rather than assuming familiarity. Modernising the UX framework also cut page load times by half, which on the connections much of the state actually uses is the difference between submitting a bid before the deadline and not.
        </p>
        <p>
          The public portal leads with the one thing every visitor arrives to do: find a tender. Search sits above the fold with department filtering and the categories people actually search for, the platform states its own scale immediately, and live opportunities are listed and filterable without signing in — a supplier can judge whether the platform is worth registering for before being asked to.
        </p>
      </div>
      <div className="cs-gallery">
        <figure className="cs-figure cs-figure--4x3 cs-figure--closeup">
          <a className="cs-figure__frame cs-figure__frame--zoom" href="/assets/images/projects/karnataka-eprocurement/web-portal.webp" target="_blank" rel="noopener" aria-label="The public portal — tender search, live opportunities and platform scale, all before sign-in — open full size">
            <img decoding="async" width="1429" height="1101" data-dims="" src="/assets/images/projects/karnataka-eprocurement/web-portal.webp" alt="The public portal — tender search, live opportunities and platform scale, all before sign-in" loading="lazy" />
            <span className="cs-figure__zoom" aria-hidden="true">View full size &#8599;</span>
          </a>
          <figcaption className="cs-figure__caption">
            The public portal — tender search, live opportunities and platform scale, all before sign-in
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ======================================================================
   Chapter: MobileExperience
   ====================================================================== */

/** Chapter: For many suppliers, the phone is the only computer. */
function MobileExperience() {
  return (
    <section className="cs-chapter" id="section-13" data-px-say="Ten mobile screens. Upload states got special care — slow connections hide failures.">
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">Mobile experience</span>
        {" "}For many suppliers, the phone is the only computer.
      </h2>
      <div className="cs-prose">
        <p>
          The same accessible components carried down to mobile, so a supplier tracking a tender or uploading a document on a phone got the same clarity as an officer on a desktop. Upload states, in particular, were made explicit so a failure on a slow connection could never pass unnoticed.
        </p>
        <p>
          The screens below run from first launch through to reading an applicant record: sign-in, the projects dashboard, supplier search with its date picker and advanced filters, and the supplier and applicant detail views.
        </p>
      </div>
      <div className="cs-gallery">
        <figure className="cs-figure cs-figure--4x3">
          <div className="cs-figure__frame">
            <img decoding="async" width="1800" height="1350" data-dims="" src="/assets/images/projects/karnataka-eprocurement/mobile/app-in-hand.webp" alt="The portal on a supplier’s own phone — first launch" loading="lazy" />
          </div>
          <figcaption className="cs-figure__caption">The portal on a supplier’s own phone — first launch</figcaption>
        </figure>
        <figure className="cs-figure cs-figure--3x2">
          <a className="cs-figure__frame cs-figure__frame--zoom" href="/assets/images/projects/karnataka-eprocurement/mobile/screens.webp" target="_blank" rel="noopener" aria-label="Ten screens — splash and sign-in through supplier search, detail and applicant records — open full size">
            <img decoding="async" width="1536" height="1024" data-dims="" src="/assets/images/projects/karnataka-eprocurement/mobile/screens.webp" alt="Ten screens — splash and sign-in through supplier search, detail and applicant records" loading="lazy" />
            <span className="cs-figure__zoom" aria-hidden="true">View full size &#8599;</span>
          </a>
          <figcaption className="cs-figure__caption">Ten screens — splash and sign-in through supplier search, detail and applicant records</figcaption>
        </figure>
      </div>
    </section>
  );
}

/* ======================================================================
   Chapter: Impact
   ====================================================================== */

/** Chapter: 2,000+ screens shipped. Here’s what changed. */
function Impact() {
  return (
    <section className="cs-chapter cs-chapter--part" id="section-14" data-px-say="The numbers: 2,000+ screens, 9+ modules, pages 50% faster, design 30% faster.">
      <p className="cs-chapter__part">The result</p>
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">Impact</span>
        {" "}2,000+ screens shipped. Here’s what changed.
      </h2>
      <div className="cs-prose">
        <p>
          Page load times dropped by 50% and task completion rates improved. Design productivity across the team rose by roughly 30%, and the WCAG-compliant system meant the platform met its statutory accessibility obligation as a property of how it was built rather than a remediation pass at the end. The work was recognised internally with the CAMPS Award (May 2022 and May 2023) and a Collaboration Award (March 2023).
        </p>
      </div>
      <div className="cs-stats">
        <div className="cs-stat">
          <div className="cs-stat__value">2,000+</div>
          <div className="cs-stat__label">Screens redesigned</div>
        </div>
        <div className="cs-stat">
          <div className="cs-stat__value">9+</div>
          <div className="cs-stat__label">Modules delivered</div>
        </div>
        <div className="cs-stat">
          <div className="cs-stat__value">50%</div>
          <div className="cs-stat__label">Faster page loads</div>
        </div>
        <div className="cs-stat">
          <div className="cs-stat__value">30%</div>
          <div className="cs-stat__label">Design productivity</div>
        </div>
      </div>
      <div className="cs-impact">
        <div className="cs-impact__col">
          <h3 className="cs-impact__label">For the business</h3>
          <ul>
            <li>
              Statutory accessibility met by construction, removing the cost of a remediation programme.
            </li>
            <li>A component library that made 9+ modules maintainable as one product rather than nine.</li>
            <li>30% more design throughput from the same team of 8+.</li>
            <li>Recognised internally with the CAMPS Award (2022, 2023) and a Collaboration Award (2023).</li>
          </ul>
        </div>
        <div className="cs-impact__col">
          <h3 className="cs-impact__label">For the people using it</h3>
          <ul>
            <li>Pages loading twice as fast on the connections much of the state actually has.</li>
            <li>One consistent behaviour for the same action, wherever it appears in the platform.</li>
            <li>Tender status that states plainly which stage a bid is at and what comes next.</li>
            <li>Usable on an older phone — for many suppliers the only device available.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   Chapter: KeyLearnings
   ====================================================================== */

/** Chapter: The constraint was the material. */
function KeyLearnings() {
  return (
    <section className="cs-chapter" id="section-15" data-px-say="Four lessons. My favourite: design for the rare user.">
      <h2 className="cs-section__title">
        <span className="cs-chapter__label">Key learnings</span>
        {" "}The constraint was the material.
      </h2>
      <div className="cs-prose">
        <p>
          The work only started moving once we accepted the statutory sequence as fixed and spent our effort on everything around it: the language, the structure, the feedback, the accessibility. The second lesson was about leverage. With 2,000+ screens, no amount of individual craft would have held the product together — building the design system first is what let a team of eight move at the speed the delivery needed while keeping the result coherent.
        </p>
      </div>
      <div className="cs-learnings">
        <div className="cs-learning">
          <h3 className="cs-learning__title">Constraint is material, not obstacle</h3>
          <p className="cs-learning__text">
            Effort spent trying to shorten a statutory flow is effort wasted. Accepting the sequence as fixed freed us to fix everything around it.
          </p>
        </div>
        <div className="cs-learning">
          <h3 className="cs-learning__title">Systems beat screens at scale</h3>
          <p className="cs-learning__text">
            At 2,000+ screens, individual craft cannot hold a product together. The library had to come first for the rest to be tractable.
          </p>
        </div>
        <div className="cs-learning">
          <h3 className="cs-learning__title">Design for the rare user</h3>
          <p className="cs-learning__text">
            The daily officer adapts to anything. The supplier bidding twice a year does not — and they are the one with money at stake.
          </p>
        </div>
        <div className="cs-learning">
          <h3 className="cs-learning__title">Accessibility is cheaper early</h3>
          <p className="cs-learning__text">
            Encoded once into components, WCAG cost far less than it would have as an audit-and-fix pass across nine modules.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   Closing
   ====================================================================== */

function CaseClosing() {
  return (
    <section className="cs-cta">
      <div className="cs-container">
        <h2 className="cs-cta__title">Thank you for reading.</h2>
        <p className="cs-cta__text">
          This project ran for nearly two years and touched most of what I care about in this craft — scale, constraint, accessibility and a team. I am glad to talk through any part of it in more detail.
        </p>
        <div className="cs-cta__actions">
          <a className="vlt-btn vlt-btn--primary" href="./#Contact">
            <span className="vlt-btn__text">Get in touch</span>
          </a>
          {" "}
          <Link className="cs-cta__secondary" href="/projects">View all work</Link>
        </div>
        <div className="cs-cta__links">
          <a href="mailto:tamilsoft.design@gmail.com">tamilsoft.design@gmail.com</a>
          {" "}
          <span aria-hidden="true">/</span>
          {" "}
          <a href="tel:+919786688777">+91 97866 88777</a>
          {" "}
          <span aria-hidden="true">/</span>
          {" "}
          <a href="https://www.behance.net/tamilselvan5" target="_blank" rel="noopener">Behance</a>
          {" "}
          <span aria-hidden="true">/</span>
          {" "}
          <a href="https://www.linkedin.com/in/tamilselvan-madhu-8116ba178/" target="_blank" rel="noopener">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}

/* ======================================================================
   Data: chapter menu and Albus
   ====================================================================== */

/** The chapter menu: parts, and the chapters inside each. */
const CHAPTER_PARTS: ChapterPart[] = [
  {
    name: "Overview",
    href: "#overview",
  },
  {
    name: "The problem",
    href: "#section-01",
    chapters: [
      {
        id: "section-01",
        title: "Project brief",
      },
      {
        id: "section-02",
        title: "Problem statement",
      },
      {
        id: "section-03",
        title: "The design challenge",
      },
      {
        id: "section-04",
        title: "How I work — end to end",
      },
    ],
  },
  {
    name: "The people",
    href: "#section-05",
    chapters: [
      {
        id: "section-05",
        title: "Research & discovery",
      },
      {
        id: "section-06",
        title: "Who we designed for",
      },
      {
        id: "section-07",
        title: "Empathy map",
      },
      {
        id: "section-08",
        title: "The supplier journey",
      },
    ],
  },
  {
    name: "The structure",
    href: "#section-09",
    chapters: [
      {
        id: "section-09",
        title: "Information architecture",
      },
      {
        id: "section-10",
        title: "User flows",
      },
    ],
  },
  {
    name: "The product",
    href: "#section-11",
    chapters: [
      {
        id: "section-11",
        title: "Design system & style guide",
      },
      {
        id: "section-12",
        title: "The solution",
      },
      {
        id: "section-13",
        title: "Mobile experience",
      },
    ],
  },
  {
    name: "The result",
    href: "#section-14",
    chapters: [
      {
        id: "section-14",
        title: "Impact",
      },
      {
        id: "section-15",
        title: "Key learnings",
      },
    ],
  },
];

/** Albus on this case study: greeting, tour stops and project-specific answers. */
const ALBUS_CONFIG: AlbusConfig = {
  page: "case",
  greet:
    "Hi! I’m Albus 👋 This case study takes about 18 minutes to read — or one minute with my tour. Want it?",
  chatHello:
    "Hi! I’m Albus 👋 Ask me anything about this project — the brief, the personas, the design system, the impact — and I’ll take you to that part.",
  offset: 90,
  hero: ".cs-hero__title",
  heroWord: "Karnataka",
  heroHost: ".cs-hero",
  frames: ".cs-figure__frame",
  platforms: ".cs-hero__shot, .cs-chapter--part, .cs-cta",
  corner: 150,
  tour: [
    [
      "#casefile",
      "Welcome to the tour! The short version first: what was asked, what it really was, what changed.",
    ],
    [
      "#section-01",
      "The brief. Notice how much of it is fixed by law, not by taste.",
    ],
    [
      "#section-02",
      "Every step exists for a legal reason. Skip one and the tender can be challenged.",
    ],
    [
      "#section-05",
      "Departments want control. Bidders want clarity. Same system.",
    ],
    [
      "#section-06",
      "Three personas, nine fixes. Every “what was wrong” has a “what we shipped”.",
    ],
    [
      "#section-11",
      "Twelve pages of the real style guide. This is where the 30% came from.",
    ],
    [
      "#section-14",
      "The numbers: 2,000+ screens, 9+ modules, pages 50% faster, design 30% faster.",
    ],
    ["#section-15", "Four lessons. My favourite: design for the rare user."],
    [
      ".cs-cta",
      "That’s the tour! Want me to copy the email so you can ask for a walkthrough?",
    ],
  ],
  intents: [
    {
      id: "cs-01",
      chip: "The brief",
      keys: ["brief", "requirement", "goal", "scope", "constraint", "asked"],
      answer:
        "Modernise the platform the state publishes every tender through: meet WCAG as a delivery requirement, unify 9+ separately-built modules, and keep every step procurement law mandates.",
      target: "#section-01",
    },
    {
      id: "cs-02",
      chip: "What made it hard?",
      keys: ["problem", "hard", "difficult", "why", "challenge"],
      answer:
        "Legal exactness, statutory accessibility, suppliers who bid rarely and under deadline, 2,000+ screens that had to feel like one product — and older phones on slow connections.",
      target: "#section-02",
    },
    {
      id: "cs-04",
      chip: "His process",
      keys: [
        "process",
        "method",
        "approach",
        "how do you work",
        "how does he work",
        "phases",
      ],
      answer:
        "Six phases — Discover, Research, Define, Structure, Design & validate, Deliver & measure — with feedback loops from usability testing, analytics and design QA back into the work.",
      target: "#section-04",
    },
    {
      id: "cs-05",
      chip: "Research",
      keys: ["research", "discovery", "department", "marketplace", "interview"],
      answer:
        "Research covered both sides — the departments that run procurement and the bidders who supply them. The big shift: treat it as a two-sided marketplace, with each side designed against the other.",
      target: "#section-05",
    },
    {
      id: "cs-06",
      chip: "The personas",
      keys: ["persona", "user", "who", "bidder", "supplier", "officer"],
      answer:
        "Three: a Goods Supplier and a Service Contractor on the bidder side, and a Department Officer. Each frustration maps to a shipped fix — bid-status notifications, a task dashboard, bidder profiles inside evaluation.",
      target: "#section-06",
    },
    {
      id: "cs-07",
      chip: null,
      keys: ["empathy", "feel", "think", "pain", "gain"],
      answer:
        "The supplier’s biggest pains: requirements written for the department, uploads failing silently on slow connections, and no view of what is done versus outstanding.",
      target: "#section-07",
    },
    {
      id: "cs-08",
      chip: "Supplier journey",
      keys: ["journey", "stage", "submit", "upload", "bid"],
      answer:
        "Find → Understand → Prepare → Submit → Await. The risk sat at both ends, and the highest was Submit, where uploads could fail silently on slow connections — so explicit upload states and a clear receipt became priorities.",
      target: "#section-08",
    },
    {
      id: "cs-09",
      chip: "Information architecture",
      keys: [
        "ia",
        "architecture",
        "sitemap",
        "navigation",
        "structure",
        "menu",
      ],
      answer:
        "Sign-in splits into two systems. Suppliers respond — bids, queries, documents, bills. Departments originate — catalogue → estimate → tender → contract, the same four stages for every category.",
      target: "#section-09",
    },
    {
      id: "cs-10",
      chip: null,
      keys: ["flow", "user flow", "task flow", "steps"],
      answer:
        "Two flows mapped separately: the supplier responds (find, bid, settle) and the department originates (catalogue, estimate, tender, contract). Both start at sign-in and end in Accounts.",
      target: "#section-10",
    },
    {
      id: "cs-11",
      chip: "Design system",
      keys: [
        "design system",
        "style guide",
        "component",
        "library",
        "wcag",
        "accessib",
        "token",
        "typography",
        "colour",
        "color",
      ],
      answer:
        "A WCAG-compliant component library that encodes contrast, focus, keyboard paths, target sizes and error handling once — twelve style-guide pages, from colour and type to tables and authentication.",
      target: "#section-11",
    },
    {
      id: "cs-12",
      chip: null,
      keys: ["solution", "portal", "homepage", "search", "final"],
      answer:
        "The public portal leads with tender search and live opportunities, before sign-in. Officers get a flow that mirrors the statutory process and shows exactly where they are in it.",
      target: "#section-12",
    },
    {
      id: "cs-13",
      chip: "Mobile",
      keys: ["mobile", "phone", "app", "responsive"],
      answer:
        "The same accessible components carried to mobile — sign-in, dashboard, supplier search with filters, detail views — with explicit upload states so a failure on a slow connection never goes unnoticed.",
      target: "#section-13",
    },
    {
      id: "cs-14",
      chip: "Impact",
      keys: [
        "impact",
        "result",
        "outcome",
        "metric",
        "number",
        "faster",
        "award",
      ],
      answer:
        "2,000+ screens and 9+ modules shipped, page loads down 50%, design throughput up about 30%, WCAG met by construction — plus the CAMPS Award (2022, 2023) and a Collaboration Award (2023).",
      target: "#section-14",
    },
    {
      id: "cs-15",
      chip: "Lessons",
      keys: ["learn", "lesson", "takeaway", "differently"],
      answer:
        "Constraint is material, not obstacle. Systems beat screens at scale. Design for the rare user. Accessibility is cheaper early.",
      target: "#section-15",
    },
    {
      id: "other-work",
      keys: [
        "best",
        "best project",
        "other project",
        "other work",
        "projects",
        "portfolio",
        "more work",
      ],
      answer:
        'This is the one full case study so far — the other projects are best walked through in person. See <a href="projects.html">all projects →</a>',
    },
  ],
};
