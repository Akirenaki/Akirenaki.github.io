// Each project card + case-study page is generated from one entry here.
// stack.visible = always-shown chips; stack.hidden = tucked behind "show more".
// links left null where no repo/demo exists yet - don't fabricate a URL, just
// fill it in here when one exists and it'll appear automatically.
//
// How a project is classified (all of it drives the filters on /work):
//   scale             "flagship" | "standard" | "mini" - see SCALES below
//   filters.domain    what field it belongs to; a project can have several
//   filters.type      what kind of thing it is (web app, prototype, ...); can have several
//   filters.framework frameworks / orchestration libraries it is built on
//   filters.language  programming languages it is written in
//   filters.tool      software, libraries and services it uses. Methods (field
//                     research, electrostatics, ...) stay in `stack` only, as do
//                     SQL databases (PostgreSQL, SQLite, MySQL): the SQL
//                     language tag covers them. Git is left out.
//   A name belongs to exactly one of framework, language and tool. Every tool,
//   and every name on technicalStack.orbit (data/awards.js), is also spelled
//   the same way in `stack`; `npm run homepage` warns when they disagree.
//   Live comes from links.demo; Repo comes from links.repo or sourceCodes
//   (see isLive / hasRepo below), so the filters match the visible links.
//   links             { repo, demo, presentation, document, video }; each is an https URL
//                     or null. A null link renders no button, so a missing link
//                     never shows as a dead one. `presentation` is a slide deck
//                     (Google Slides, PDF, ...); `document` is a written report or
//                     paper (Google Docs, PDF, ...); `video` is a project video.
//   sourceCodes       optional labelled list of source-code links when one entry
//                     covers more than one code project.
// Leave a list empty when it doesn't apply (a physical prototype has no
// language). Keep spellings identical across projects; the filter UI builds
// its options from whatever values appear here.
//
// Optional fields:
//   homepageMotif  the drawing the homepage pairs with the project; one of
//              HOMEPAGE_MOTIFS below. Leave it out for no motif.
//   highlight  one line of recognition shown on the card ("Top 5 finalist ...")
//   scaleNote  one line on the case-study page about why the project is that size
//   readFirst  optional lock requirements for its card and case study. See
//              lib/content-locks.js for the supported requirement types.
//
// summary = short card text (what it is + the problem it addresses). It is also
// the page's meta description, so keep it to a few sentences.
//
// caseStudy = the longer write-up shown on /work/<slug>. Flagship projects get
// the full treatment; minis stay shorter on purpose. Each block's heading must be
// unique within its project. A good case study answers three questions in order:
// what is the problem, what was done about it, and what difference it makes (or
// could make). Where a result is a prototype or a first measurement, say so.
//
// The printable CV (/print) is controlled from here, per project:
//   inCV           true to print the project on the CV, false to leave it off.
//   CVRole         the role line printed on the CV.
//   CVDescription  the list of CV bullets. Required (with CVRole) on every
//                  project with inCV: true; the CV does not fall back to `summary`.
// Projects print in the order of this file, so keep flagship projects first.

export const SCALES = {
  flagship: {
    label: "Flagship",
    description: "A long-running, complex project, and one of my most important.",
  },
  standard: {
    label: "Standard",
    description: "A focused project with a clear goal.",
  },
  mini: {
    label: "Mini",
    description: "A compact experiment, model, or build focused on one question.",
  },
};

// trajectory: Starship V3. light-cone: Project Cherenkov. cross-match: Taraka Sutra.
export const HOMEPAGE_MOTIFS = ["trajectory", "light-cone", "cross-match"];

export const projects = [
  {
    slug: "project-cherenkov",
    title: "Project Cherenkov",
    dateRange: "August 2026 - Present",
    role: "Co-creator & lead developer",
    scale: "flagship",
    inCV: true,
    CVRole: "Co-founder & Lead Developer",
    CVDescription: [
      "Co-founded a five-person team and lead development of an open-source, bilingual platform for Indonesian Science Olympiad preparation in informatics, physics, and astronomy.",
      "Built interactive learning content and a study planner that combines topic self-ratings with quiz answers to guide review.",
    ],
    filters: {
      domain: ["Astronomy", "Education", "Physics"],
      type: ["Web App"],
      framework: ["Next.js", "React"],
      language: ["TypeScript", "SQL"],
      tool: ["Drizzle ORM", "Neon", "Tailwind CSS", "Radix UI", "D3", "Blockly", "Better Auth", "KaTeX", "Keystatic CMS", "next-intl", "Velite", "Gemini API", "Vitest", "Vercel"],
    },
    homepageMotif: "light-cone",
    featured: true,
    priority: true,
    links: { repo: "https://github.com/project-cherenkov/project-cherenkov-app", demo: "https://www.projectcherenkov.dev/", presentation: null, document: null, video: null },
    summary:
      "Project Cherenkov grew out of my July OSN Astronomy preparation: I could follow the derivations without picturing the sky they described. I co-founded a bilingual, open-source learning platform built around interactive explanations, then drew on my experience teaching junior students to shape its study planner.",
    stack: {
      visible: ["Next.js", "TypeScript", "Drizzle ORM", "PostgreSQL"],
      hidden: ["React", "SQL", "Neon", "Tailwind CSS", "Radix UI", "D3", "Blockly", "Better Auth", "Canvas 2D", "KaTeX", "Keystatic CMS", "next-intl", "Velite", "Gemini API", "Vitest", "Vercel"],
    },
    caseStudy: [
      {
        heading: "A geometry I could not picture",
        text: "Project Cherenkov began with a problem I met while preparing for OSN Astronomy in July 2026. I knew Betelgeuse's declination was about +7°24′ and that declination worked like latitude, but I could not form a clear picture of the celestial geometry. I learn by deriving relationships, yet the derivations did not help when I could not visualise the system they described. The free material I found was mostly textbooks; many interactive tools were behind paywalls. I wanted to make the geometry something a learner could inspect.",
      },
      {
        heading: "From a quick prototype to a team project",
        text: "I tried Lovable expecting a quick prototype, but got a generic science-themed page rather than the interactive learning tool I had pictured. I took the idea to a five-person team and now lead software development and the main astronomy content editing. My teammates lead informatics and physics content and frontend design. I began shaping the project in June 2026; the shared repository's first commits are from August.",
      },
      {
        heading: "Make the reasoning visible",
        text: "Cherenkov radiation lets a detector infer a particle interaction from the light it produces. I liked that idea for the platform: its visualisations should let students see why a result follows and test the steps for themselves. The tagline, “From Curiosity to Vision”, captures that aim. I also made the platform open source because I had struggled to find interactive resources I could use freely.",
      },
      {
        heading: "Explanations students can explore",
        text: "The platform is built to pair OSN materials and editorials with interactive explanations across informatics, physics and astronomy, in English and Indonesian. The content is still thin, and physics has no materials yet. I lead software development and the main astronomy content editing; my teammates lead informatics and physics content and frontend design. It also has Neutrino, a study companion for signed-in students that uses Gemini, and a scene builder for visualisations that are composed or programmed with blocks. Syllabus pages label topics across the OSN and international syllabuses (IPhO, IOI and IOAA); the study planner covers OSN only.",
      },
      {
        heading: "Teaching shaped the study planner",
        text: "In an August 2026 Astronomy Olympiad lesson, I assumed students knew more trigonometry than they did. When they could not connect sine and cosine to circular motion, I returned to the geometry and set aside the planned integral section. I began using short questions to check what students could explain, which raised a question for the planner: how could a study plan account for the gap between a student's confidence and what they could answer?",
      },
      {
        heading: "A plan that responds to quiz answers",
        text: "In October I added a Bayesian mastery estimate to the planner. It starts with a student's rating of each topic and updates that estimate with quiz answers. The planner then organises review around the selected OSN stage and exam date, and flags when the available study time is too short. The feature is part of the working site; its starting parameters remain provisional.",
      },
    ],
  },
  {
    slug: "astronomical-multi-catalog-identifier-matcher",
    title: "Taraka Sutra: Astronomy Multi-Catalog Identifier Matcher",
    dateRange: "Jul 2026 - Present",
    role: "Developer (CS50x capstone project)",
    scale: "flagship",
    inCV: true,
    CVRole: "Developer · CS50x capstone project",
    CVDescription: [
      "Built an asynchronous FastAPI application that resolves astronomical object identifiers and aliases through SIMBAD, then matches host-star records against the NASA Exoplanet Archive.",
      "Implemented five-state resolution reporting, caching, authentication, rate limiting, and automated tests; kept deterministic catalogue matching separate from AI-generated explanations and visualisation.",
    ],
    filters: {
      domain: ["Astronomy", "Data Science"],
      type: ["Web App"],
      framework: ["FastAPI"],
      language: ["Python", "JavaScript", "SQL"],
      tool: ["SQLAlchemy", "Alembic", "HTTPX", "Uvicorn", "Jinja2", "Three.js", "Gemini API", "pytest"],
    },
    homepageMotif: "cross-match",
    featured: true,
    priority: false,
    links: {
      repo: "https://github.com/Akirenaki/astronomy-multi-catalog-identifier-matcher",
      demo: null,
      presentation: null,
      document: null,
      video: "https://drive.google.com/file/d/1cWTQCo0t_UkGv3tUrxnidvWAXmcYBr4j/view?usp=sharing",
    },
    summary:
      "In mid-June, while studying exoplanets for OSN, I became curious about how different catalogues name the same object. Taraka Sutra resolves an identity through SIMBAD before matching its aliases against NASA's Exoplanet Archive, distinguishing a genuine no-match from an uncertain name or failed lookup.",
    stack: {
      visible: ["FastAPI", "Async Python", "PostgreSQL", "Three.js"],
      hidden: ["Python", "JavaScript", "SQL", "SQLite", "SQLAlchemy", "Alembic", "HTTPX", "Jinja2", "Gemini API", "ADQL / TAP", "Uvicorn", "bcrypt", "pytest"],
    },
    caseStudy: [
      {
        heading: "A catalogue question from OSN",
        text: "In mid-June, while studying exoplanets and their detection for OSN Astronomy, I became interested in the records behind the discoveries. Different catalogues can assign different identifiers to the same star: 51 Pegasi, 51 Peg and HD 217014, for example. If a search stops at the name first entered, an existing planet record can be missed. I wanted to see whether I could connect those records with a deterministic workflow rather than a language model guessing that two names referred to the same object.",
      },
      {
        heading: "Resolve the object before searching for planets",
        text: "The order of the workflow matters. Taraka Sutra first asks SIMBAD to resolve the user's designation to an astronomical object, then retrieves the object's catalogue identifiers and aliases, and only then checks those names against the NASA Exoplanet Archive. I chose identifier-based matching for these two services; the application does not claim to do positional cross-matching by sky coordinates. This makes the question at each step explicit: which object did the input name resolve to, and does the archive associate a planet host with any of its identifiers?",
      },
      {
        heading: "A failed query is not a negative result",
        text: "Testing exposed a distinction the interface needed to preserve. A name can resolve to no object, match more than one candidate, identify an object with no planet record, or fail because an upstream service did not answer. Treating all four situations as “not found” would turn a network problem into a false astronomical conclusion. I separated them into five result states: RESOLVED, PARTIAL, AMBIGUOUS, UNRESOLVED and LOOKUP_FAILED. The cache also keeps verified results longer than transient failures, so an outage is retried sooner.",
      },
      {
        heading: "Testing against real catalogue records",
        text: "The repository history shows the resolver growing through identifier handling, timeouts, archive response fixes and regression tests. In the demonstration video, I run the local application against 51 Peg, show its SIMBAD identifiers, and retrieve the 51 Peg b record from the Exoplanet Archive. I also open the coordinate panel and switch between equatorial and horizontal views. The demonstration shows a working local test, not a publicly hosted application.",
      },
      {
        heading: "Keep the explanation outside the match",
        text: "I later added an optional Gemini-generated summary, but kept it separate from the catalogue pipeline. The archive values and resolution state come from the deterministic requests; the summary is a reading aid and cannot alter them. The coordinate display has the same boundary: it visualises returned coordinates rather than deciding which catalogue entries match. This separation lets me experiment with a conversational explanation without making it the authority for astronomical identity.",
      },
      {
        heading: "A CS50x project that kept growing",
        text: "I started the repository on 6 July 2026 for my CS50x final project. As I developed it, the small Python application grew to include asynchronous catalogue queries, explicit resolution states, caching and tests. I also added optional accounts, which let someone save objects, keep personal copies of summaries and store their own Gemini key in encrypted form. The original question came from my exoplanet studies in May; July marks when I began building the application. The source is public, but the app is not hosted as a public service.",
      },
    ],
  },
  {
    slug: "independent-portfolio-publishing-platform",
    title: "Independent Portfolio & Publishing Platform",
    dateRange: "Sep 2026 - Present",
    role: "Independent designer & developer",
    scale: "standard",
    inCV: true,
    CVRole: "Independent Designer & Developer",
    CVDescription: [
      "Designed and built a custom React portfolio and publishing platform, separating structured project and profile data from reusable page components.",
      "One data model powers project filters, case studies, page metadata, and the print-ready CV; the site also publishes essays as web pages and downloadable PDFs on GitHub Pages.",
      "Built an allowlisted generator that creates a separate, placeholder-only GitHub Pages template while excluding personal content.",
    ],
    filters: {
      domain: ["Web Development", "Publishing"],
      type: ["Web App", "Portfolio"],
      framework: ["React", "React Router", "Vite"],
      language: ["JavaScript"],
      tool: ["Tailwind CSS", "MiniSearch", "Marked", "Sharp", "Playwright", "GitHub Actions"],
    },
    featured: false,
    priority: false,
    links: {
      repo: "https://github.com/Akirenaki/Akirenaki.github.io",
      demo: "https://akirenaki.github.io/",
      presentation: null,
      document: null,
      video: null,
    },
    summary:
      "I wanted a place to publish project case studies, essays and documents alongside a CV. One structured project record supplies each card, filter, case study and CV entry; an allowlisted generator also produces a reusable version without my personal content.",
    stack: {
      visible: ["React", "React Router", "Vite", "Tailwind CSS"],
      hidden: ["JavaScript", "GitHub Pages", "Static Prerendering", "Structured Content", "MiniSearch", "Marked", "Sharp", "Playwright", "GitHub Actions"],
    },
    caseStudy: [
      {
        heading: "A home for projects and writing",
        text: "I wanted to publish technical case studies, essays, notes and downloadable documents alongside my CV. I built the site around those kinds of work so I could add to it as my interests changed.",
      },
      {
        heading: "One project record, several views",
        text: "A single project record supplies the Work card, filters, case study, page metadata and printable CV. I can update the details once and keep them consistent across the site; the case study keeps its context while the CV uses a shorter version.",
      },
      {
        heading: "Publishing without a running server",
        text: "I chose static hosting so the pages could load without a running application server. A single build prepares the routes, search content and downloadable writing PDFs, and I publish updates through the repository. Site search runs in the browser, and Heimarmene, a floating guide, answers preset questions about the site.",
      },
      {
        heading: "A reusable template with personal material removed",
        text: "I wanted others to reuse the site without inheriting my essays, project records or personal details. The template generator copies approved code, replaces my content with placeholders and checks the output for personal material. GitHub Actions repeats those checks when the source repository changes. The result is [portfolio-template](https://github.com/Akirenaki/portfolio-template), a reusable starting point with the personal records removed.",
      },
    ],
  },
  {
    slug: "fishcom",
    title: "FISHCOM: Fish-Waste Fertiliser for Alkaline Soils",
    dateRange: "Feb 2026 - Jun 2026",
    role: "Researcher & co-author",
    scale: "standard",
    inCV: true,
    CVRole: "Researcher & Co-author",
    CVDescription: [
      "Co-authored an exploratory study using a nine-stage Borg & Gall R&D framework; sampled soil across three coastal zones at Pantai Baron and fermented fish viscera for 14 days to produce liquid organic fertiliser.",
      "Recorded a fertiliser pH change from 6 to 4 and an initial soil pH of 8. The report describes a qualitative litmus shift towards neutral after treatment.",
    ],
    filters: {
      domain: ["Environmental Science"],
      type: ["Research"],
      framework: [],
      language: [],
      tool: [],
    },
    featured: false,
    priority: false,
    links: { repo: null, demo: null, presentation: "https://www.canva.com/design/DAHYiiHjAYY/hSIGcRzfADT_DI9ReJU3dA/view", document: "https://docs.google.com/document/d/1R0dAcxLPMbcEnnX94fn_tGCD5EA6XCZ5N7tAJ9ujUc0/edit?usp=sharing", video: null },
    summary:
      "FISHCOM tested whether fish viscera from Pantai Baron could be fermented into liquid fertiliser for alkaline soils. The report records the fertiliser's pH falling from 6 to 4 after 14 days. Litmus tests showed a qualitative shift towards neutral in treated soil, but the study gives no numeric final pH or crop-growth result.",
    stack: {
      visible: ["Field Research", "pH Analysis"],
      hidden: ["Borg & Gall R&D Model", "Circular Economy Design"],
    },
    caseStudy: [
      {
        heading: "Waste from the fish market, alkaline soil inland",
        text: "Fish processing near Pantai Baron leaves viscera that is not sold as food and must be disposed of. Inland, Gunungkidul's karst soils are alkaline. We asked whether the fish waste could be turned into liquid fertiliser for those soils.",
      },
      {
        heading: "From field observations to a small experiment",
        text: "We observed and interviewed people about waste management, then collected soil from three Pantai Baron sites: the shore, land beside the beach and a subterranean-river outlet. The team took three 1 kg soil samples and viscera from two tuna. We framed the research with the Borg and Gall development model and fermented the viscera in a closed container for 14 days, recording changes in colour, odour, sediment, volume and pH.",
      },
      {
        heading: "What we measured",
        text: "The fertiliser's pH fell from 6 to 4 during the 14-day fermentation. The sampled soil began at pH 8. Litmus tests after treatment shifted towards neutral, but the report gives no numerical final soil pH. The fertiliser's acidity alone does not show that it improved the soil for crops.",
      },
      {
        heading: "An exploratory result with unanswered questions",
        text: "Fermentation changed the product's colour, odour, sediment, volume and pH. The study has no laboratory measurements of nitrogen, phosphorus or potassium, controlled crop-growth trial or numerical final soil pH, so it cannot establish agricultural effectiveness. The five of us are co-authors; the report lists me as a researcher but does not assign individual field or laboratory tasks.",
      },
    ],
  },
  {
    slug: "corgein",
    title: "CORGEIN: Household Electrostatic Precipitator Prototype",
    dateRange: "Jan 2026 - May 2026",
    role: "Research & presentation contributor · three-person team",
    scale: "standard",
    inCV: true,
    CVRole: "Research & Presentation Contributor",
    CVDescription: [
      "Researched electrostatic precipitation and the Deutsch–Anderson model, prepared the slides and speech, and primarily answered the ITB expert panel's questions. The three-person team completed the physical prototype by 9 May 2026.",
    ],
    filters: {
      domain: ["Engineering", "Environmental Science"],
      type: ["Prototype"],
      framework: [],
      language: [],
      tool: [],
    },
    featured: false,
    priority: false,
    highlight: "Team finalist: top five of ~200",
    links: { repo: null, demo: null, presentation: "https://www.canva.com/design/DAHHk1lpO2Y/4w1368XzuAu0H8XoTlr0HA/view", document: null, video: null },
    summary:
      "For HMM ITB's M-Fest 2026, our three-person team investigated a household electrostatic precipitator for smoke from burning leaves and paper. I researched the physics, prepared the slides and speech, and answered the judges' questions. My teammates led the wider research and physical prototype; our team placed in the top five of about 200.",
    stack: {
      visible: ["Hardware Prototyping", "Electrostatics"],
      hidden: ["High-Voltage Ionisation", "Design Thinking"],
    },
    caseStudy: [
      {
        heading: "A practical engineering question",
        text: "CORGEIN began with a problem the team wanted to address through a STEM competition: smoke from household burning of dried leaves and paper. I was interested in the possibility of a lower-cost, household-scale response and in the broader question of whether an established industrial principle could be adapted to a smaller setting. The competition asked us to develop the idea through a Design Thinking process.",
      },
      {
        heading: "Research before the prototype",
        text: "Our first proposal and report developed a digital design around electrostatic precipitation, airflow and the Deutsch–Anderson relationship between particle collection and operating conditions. I researched the physics so I could explain the idea, then prepared the slides and speech. The physical prototype came later.",
      },
      {
        heading: "How the team divided the work",
        text: "One teammate led the broader research, another led the physical prototype, and I focused on the physics explanation, slides and speech. I also answered the expert panel's questions. The team completed the prototype on 9 May 2026.",
      },
      {
        heading: "A top-five finish, without a measured capture rate",
        text: "We passed the preliminary stage, which combined a proposal and prototype component with a physics and mathematics examination, and became one of five finalists among approximately 200 teams. Our final presentation at ITB was underprepared and did not go as we hoped; I answered the expert panel's questions. We did not measure particulate-capture efficiency or household emissions reductions, so the prototype demonstrated the concept without a quantified result.",
      },
    ],
  },
  {
    slug: "starship-rocket",
    title: "Starship V3: Two-Stage Retropropulsive Landing Study",
    dateRange: "Aug 2026 - Sep 2026",
    role: "Co-designer · two-person team",
    scale: "mini",
    inCV: false,
    CVDescription: [],
    filters: {
      domain: ["Aerospace", "Physics", "Engineering"],
      type: ["Simulation"],
      framework: [],
      language: [],
      tool: ["OpenRocket", "OpenWind", "OpenEarth", "Google Earth"],
    },
    highlight: "Team achievement: Silver Tier, 16th in Level III international",
    homepageMotif: "trajectory",
    featured: true,
    priority: false,
    scaleNote: "A focused simulation project with a clear question: how close can pre-timed burns alone get to a soft landing? Made for the BIRST 2026 Level 3 challenge.",
    links: { repo: "https://github.com/Akirenaki/Starship-V3-Rocket", demo: null, presentation: null, document: null, video: null },
    summary:
      "For the BIRST 2026 Level 3 challenge, we designed and simulated a two-stage vehicle in OpenRocket for a Falcon 9 Crew-9 mission profile. With no parachutes or active steering and only pre-timed burns, the simulation produced touchdown speeds of 14.9–16.7 m/s against a 5 m/s target and about 0.9 km of wind drift; this was a simulation, not a physical launch.",
    stack: {
      visible: ["OpenRocket", "OpenWind"],
      hidden: ["OpenEarth", "Google Earth", "Retropropulsive landing", "Wind modelling"],
    },
    caseStudy: [
      {
        heading: "What can fixed timing achieve?",
        text: "For the BIRST 2026 Level III Falcon Rocket challenge, my teammate and I simulated a two-stage vehicle following a Falcon 9 Crew-9 mission profile. The target was a 3,000 m apogee followed by propulsive landings. We chose to examine the most constrained version: no parachutes, no active stability control and burns timed before launch. That let us ask how far a planned sequence alone could get towards a soft landing, and what was lost without feedback during descent.",
      },
      {
        heading: "Representing the launch and descent",
        text: "We built the vehicle in OpenRocket and recreated the Cape Canaveral SLC-40 launch site in OpenWind with a 30-layer wind profile, including crosswinds from 3.1 to 14.4 m/s. OpenEarth let us inspect the resulting trajectories in Google Earth. Custom swept fins stood in for grid fins. The ignition delays were fixed inputs, so the model could not react to the simulated vehicle's actual descent or correct its drift as conditions changed.",
      },
      {
        heading: "The simulation met one target and missed another",
        text: "The model reached an apogee of 2,999.97 m against the 3,000 m target and peaked below Mach 1. Its simulated touchdown speeds were 16.7 m/s for the upper stage and 14.9 m/s for the booster, compared with a 5 m/s target. Crosswinds produced 0.86–0.95 km of downwind drift. We interpreted the landing miss as a consequence of fixed-delay burns and no active steering, rather than as evidence from a physical flight.",
      },
      {
        heading: "A baseline for the next model",
        text: "The results give us a baseline for changing burn timing, motor choices and launch-angle compensation for wind. The Silver Tier and 16th-place result belonged to our team in the international Level III challenge. This was a simulation project; no rocket was launched.",
      },
    ],
  },
  {
    slug: "trebuchet-mechanical-systems",
    title: "Trebuchet Mechanics: Model, Simulation and Prototype",
    dateRange: "May 2026 - Jun 2026",
    role: "Co-developer · Grade 11 team project",
    scale: "mini",
    inCV: false,
    CVDescription: [],
    scaleNote: "A focused Grade 11 physics build pairing classical mechanics theory with an interactive simulator and an empirical prototype.",
    filters: {
      domain: ["Engineering", "Physics"],
      type: ["Prototype", "Research", "Simulation"],
      framework: [],
      language: ["JavaScript"],
      tool: [],
    },
    featured: false,
    priority: false,
    links: {
      repo: null,
      demo: "https://akirenaki.github.io/Physics-Trebuchet-Simulation-Grade-11/",
      presentation: "https://canva.link/dsrlnulr2c1mef4",
      document: null,
      video: null,
    },
    summary:
      "We modelled how sling length, release angle and counterweight mass interact, built a browser simulator to explore the variables, then compared the ideal model with a physical trebuchet. The prototype's reported system efficiency was 43.8%.",
    stack: {
      visible: ["JavaScript", "Physics Modelling"],
      hidden: ["Trajectory Simulation", "Experimental Design"],
    },
    caseStudy: [
      {
        heading: "Three variables, one moving machine",
        text: "For this Grade 11 physics project, we wanted to understand how sling length, release angle and counterweight mass combined to shape a trebuchet's motion. Changing one variable affects the conditions under which the others act, while an ideal calculation does not include every loss in a real machine. We paired a mechanics model with a physical prototype so that the predictions could be compared with measurements.",
      },
      {
        heading: "From mechanics to a simulator",
        text: "We used rotational torque, moment of inertia, conservation of energy and projectile motion to derive trajectory and force relationships. I then helped turn the variables into a browser-based JavaScript simulator. Changing a sling length, release angle or counterweight mass updates the trajectory, making it easier to explore the combined effects before comparing them with the prototype.",
      },
      {
        heading: "The prototype tests the ideal model",
        text: "After modelling the ideal trajectory, we built a physical trebuchet and used its launch data to measure how much of the counterweight's energy reached the projectile. The reported system efficiency was 43.8%, so less than half of the input energy reached the projectile.",
      },
    ],
  },
  {
    slug: "astronomy-object-chat-assistant",
    title: "Astronomical Data and AI Experiments",
    dateRange: "May 2026 - Aug 2026",
    role: "Developer · two experiments",
    scale: "mini",
    inCV: false,
    CVDescription: [],
    filters: {
      domain: ["Astronomy", "AI & Machine Learning", "Data Science"],
      type: ["AI Workflow", "Web App"],
      framework: ["Langflow", "LangChain", "Streamlit"],
      language: ["Python"],
      tool: ["Chroma"],
    },
    featured: false,
    priority: false,
    highlight: "Langflow workflow scored 97.50/100 in IBM SkillsBuild x Hacktiv8 programme",
    scaleNote: "Two short experiments in presenting astronomy data through AI workflows and retrieval-grounded chat.",
    sourceCodes: [
      {
        label: "Star chatbot",
        url: "https://github.com/Akirenaki/astronomy-rag-chatbot",
      },
      {
        label: "Exoplanet workflow",
        url: "https://drive.google.com/file/d/1pXv6aLrtb_R9gHJckGTS_TaIc65dmF83/view?usp=sharing",
      },
    ],
    links: {
      repo: null,
      demo: null,
      presentation: null,
      document: null,
      video: null },
    summary:
      "One experiment uses Langflow to turn exoplanet data into a structured analysis; the other retrieves records from a fixed HYG subset to answer questions about named stars. The workflow scored 97.50/100 in the IBM SkillsBuild programme with Hacktiv8. The chatbot answers from retrieved records and says when its dataset lacks the information.",
    stack: {
      visible: ["Astronomy Data", "AI Workflows", "Retrieval"],
      hidden: ["Langflow", "Python", "LangChain", "Streamlit", "Chroma", "HYG database"],
    },
    caseStudy: [
      {
        heading: "Two questions about presenting astronomical data",
        text: "In May I built an Exoplanet Data Insight workflow in Langflow for the IBM SkillsBuild University Education initiative with Hacktiv8. It takes exoplanet data through an AI-agent workflow and returns a structured analysis. The programme score was 97.50/100.",
      },
      {
        heading: "Retrieval for questions about individual stars",
        text: "In August I tested a different problem: a chatbot can answer fluently about a specific star without reliable support. I prepared a fixed subset of the HYG stellar database as one searchable document per star and converted distances from parsecs to light-years. The application embeds a question, retrieves the four closest records, then asks a language model to respond from that context. I instructed it to say when the requested star or fact was absent instead of filling the gap from general knowledge.",
      },
      {
        heading: "A bounded experiment alongside Taraka Sutra",
        text: "The chatbot retrieves from a fixed dataset. It does not query SIMBAD or NASA's Exoplanet Archive. I used it to test how retrieved records could support answers about individual stars. Taraka Sutra tackles a different problem: resolving catalogue identifiers before matching planet records.",
      },
    ],
  },
];

// Live / Repo filters derive from link data so they match the buttons shown on
// each card.
export const isLive = (project) => Boolean(project.links?.demo);
export const getProjectSourceCodes = (project) =>
  project.sourceCodes?.filter((source) => source.url) ??
  (project.links?.repo ? [{ label: "Source Code", url: project.links.repo }] : []);
export const hasRepo = (project) => getProjectSourceCodes(project).length > 0;
export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);

export const featuredProjects = projects.filter((p) => p.featured);

export function getBigFeaturedProject(featuredList = featuredProjects) {
  if (!featuredList || featuredList.length === 0) return null;
  const priorityProject = featuredList.find((p) => p.priority);
  return priorityProject || featuredList[0];
}

export function getOrderedFeaturedProjects(featuredList = featuredProjects) {
  const bigProject = getBigFeaturedProject(featuredList);
  if (!bigProject) return featuredList;
  return [bigProject, ...featuredList.filter((p) => p.slug !== bigProject.slug)];
}
