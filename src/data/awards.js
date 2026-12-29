// Awards & competitions, newest first. Shown in full on About. The printable CV
// (/print) is controlled from each entry here:
//   inCV                  true to print the award on the CV, false to leave it off.
//   cv: { title, detail } the wording printed on the CV. Required on every award.
//   credentialId / credentialUrl
//                         printed under the entry on the CV: the ID (linked to
//                         the URL when both exist), or just the URL.
// `image` points at a file under public/assets/credentials/; until the
// file exists the page shows a "Photo pending" placeholder. Optional
// `imageLink` sets the destination when the award image is clicked; otherwise
// the image links to `credentialUrl` when available.
// An item can also carry `readFirst` to gate its About-page entry. Add a
// unique `lockId` whenever `readFirst` is set. See lib/content-locks.js
// for the supported requirement types.
// `featured` puts an award or certification on the homepage. Left out, it
// follows inCV.
export const awards = [
  {
    title: "OSIFOG / BIRST 2026 (Level III, International) - Silver Tier, Rank 16",
    issuer: "Olimpíada Brasileira de Simulação de Foguetes (OSIFOG) | Brazilian International Rocket Simulation Tournament (BIRST)",
    date: "Dec 2026",
    featured: true,
    inCV: true,
    image: "/assets/credentials/award-osifog-birst-silver.jpg",
    imageLink: "https://drive.google.com/file/d/1UUzFHMok71qn-X5ddAgrazYOBFDrrxK-/view?usp=sharing",
    credentialId: "G47JNM",
    credentialUrl: "https://drive.google.com/file/d/1UUzFHMok71qn-X5ddAgrazYOBFDrrxK-/view?usp=sharing",
    detail:
      "Silver tier, ranked 16th at the international level (Level III, Falcon rocket) with a score of −3,150,147.609, as team Semoga Menang 6767 with the Starship V3 two-stage retropropulsive landing simulation. Medals are awarded by tier, not by position. The organisers note that the score is an internal metric used to order projects, and that a negative score can still rank among the best in the world.",
    cv: {
      title: "Silver tier, ranked 16th",
      detail: "OSIFOG / BIRST 2026 Rocket Simulation Tournament, Level III (international)",
    },
  },
  {
    title: "OSN-K Astronomy - 3rd Place",
    issuer: "Dinas Pendidikan, Pemuda, dan Olahraga (Dikpora) DIY & Pusat Prestasi Nasional (Puspresnas)",
    date: "Jun 2026",
    featured: true,
    inCV: true,
    image: "/assets/credentials/award-osn-k-astronomi-juara-3.jpg",
    credentialId: "B/400.3.8/31121/D14",
    credentialUrl: "https://drive.google.com/file/d/1Ay8o5Ei9tN4LmjSD1lXtGSpKhDcVX2HY/view?usp=sharing",
    imageLink: "https://drive.google.com/file/d/1Ay8o5Ei9tN4LmjSD1lXtGSpKhDcVX2HY/view?usp=sharing",
    detail:
      "Third place in Astronomy at the city-level Indonesian National Science Olympiad (OSN-K), run  by Pusat Prestasi Nasional (Puspresnas), Ministry of Primary and Secondary Education, Indonesia.",
    cv: {
      title: "Third place",
      detail: "Yogyakarta city-levelOSN Astronomy, Puspresnas",
    },
  },
  {
    title: "HMM ITB Mechanical Festival - STEM Competition Finalist",
    issuer: "HMM ITB (Institut Teknologi Bandung)",
    date: "May 2026",
    featured: true,
    inCV: true,
    image: "/assets/credentials/award-hmm-itb-mechanical-festival.jpg",
    credentialId: "",
    credentialUrl: "https://drive.google.com/file/d/1xIl2_sEP3sWdrcppraIfLBayJEv6iGi8/view?usp=sharing",
    imageLink: "https://drive.google.com/file/d/1xIl2_sEP3sWdrcppraIfLBayJEv6iGi8/view?usp=sharing",
    detail:
      "Top-five national finalist among approximately 200 teams as team Gottderphysik. In the three-person Design Thinking project, I researched electrostatic precipitation and the Deutsch–Anderson model, prepared the slides and speech, and primarily answered the expert panel's questions at ITB Ganesha. My teammates led the physical prototype work.",
    cv: {
      title: "Top-five finalist",
      detail: "STEM Competition Mechanical Festival, HMM ITB",
    },
  },
  {
    title: "Immerse Education Essay Competition - Scholar's Laureate",
    issuer: "Immerse Education",
    date: "Feb 2026",
    featured: false,
    inCV: false,
    image: "/assets/credentials/award-immerse-scholar-laureate.jpg",
    credentialId: "",
    credentialUrl: "https://drive.google.com/file/d/14gdaVT9XdVgafAYoGw9n1taYiQ_Y9Mtg/view?usp=sharing",
    imageLink: "https://drive.google.com/file/d/14gdaVT9XdVgafAYoGw9n1taYiQ_Y9Mtg/view?usp=sharing",
    detail:
      "50% partial scholarship for an essay in the Philosophy category, evaluated by a panel from leading universities.",
    cv: {
      title: "Scholar's Laureate",
      detail: "Immerse Education Essay Competition — Philosophy category; 50% partial scholarship",
    },
  },
  {
    title: "Semifinalist of New Primagama Mencari Juara Physics Category",
    issuer: "New Primagama",
    date: "Jan 2026",
    featured: false,
    inCV: false,
    image: "/assets/credentials/award-new-primagama.jpg",
    credentialId: "38330600013",
    credentialUrl: "https://drive.google.com/file/d/1sg-YnSpWpYaRWsDfeHC_HC0ZD2CkmF1K/view?usp=sharing",
    imageLink: "https://drive.google.com/file/d/1sg-YnSpWpYaRWsDfeHC_HC0ZD2CkmF1K/view?usp=sharing",
    detail:
      "Semifinalist in the Physics category of the New Primagama Mencari Juara competition.",
    cv: {
      title: "Semifinalist",
      detail: "New Primagama Mencari Juara — Physics Category",
    },
  },
  {
    title: "Immerse Education Essay Competition - Honours List",
    issuer: "Immerse Education",
    date: "Oct 2025",
    featured: false,
    inCV: false,
    image: "/assets/credentials/award-immerse-honours-list.jpg",
    credentialId: "",
    credentialUrl: "https://drive.google.com/file/d/1iL6RTRqBZsZ4D1XOd_C7zSNWLV3RWCgm/view?usp=sharing",
    imageLink: "https://drive.google.com/file/d/1iL6RTRqBZsZ4D1XOd_C7zSNWLV3RWCgm/view?usp=sharing",
    detail:
      "Honours list in the Immerse Education Essay Competition.",
    cv: {
      title: "Honours List",
      detail: "Immerse Education Essay Competition",
    },
  },
  {
    title: "Finalist of New Primagama Mencari Juara Physics Category",
    issuer: "New Primagama",
    date: "Jan 2025",
    featured: false,
    inCV: false,
    image: "/assets/credentials/award-new-primagama-finalist.jpg",
    credentialId: "03.02.025/NPMJ/1/2025",
    credentialUrl: "https://drive.google.com/file/d/1ZSPufUroz4I_ZRL0IHJHVZKEgyEGKyfI/view?usp=sharing",
    imageLink: "https://drive.google.com/file/d/1ZSPufUroz4I_ZRL0IHJHVZKEgyEGKyfI/view?usp=sharing",
    detail:"Finalist in the Physics category of the New Primagama Mencari Juara competition.",
    cv: {
      title: "Finalist",
      detail: "New Primagama Mencari Juara — Physics Category",
    },
  }
];

// Set `inCV` to true for each certification that should print on the CV. The CV
// shows its issuer, date and credential ID (or URL).
// `priority: true` lists a certification first on Home and About, in a
// highlighted card. The CV keeps the order written here (newest first).
export const certifications = [
  {
    title: "CS50x: Introduction to Computer Science",
    issuer: "CS50, Harvard University",
    date: "Dec 2026",
    priority: true,
    featured: true,
    inCV: true,
    image: "/assets/credentials/certification-cs50x.jpg",
    credentialId: "87480643-9108-45b3-9652-7cf0c1125533",
    credentialUrl: "https://cs50.harvard.edu/certificates/87480643-9108-45b3-9652-7cf0c1125533",
  },
  {
    title: "LLM-Based Tools & Gemini API Integration for Data Scientists",
    issuer: "Hacktiv8 x AVPN",
    date: "Sep 2026",
    featured: true,
    inCV: false,
    image: "/assets/credentials/certification-llm-based-tools-gemini-api-integration.jpg",
    credentialId: "09904/H8/CSR/MBA2/IX/2026",
    credentialUrl: "https://students.hacktiv8.com/certificates/5278ee5d-3179-4ded-878a-f4b0f87c4eca",
  },
  {
    title: "AI Agent for Data Analysis",
    issuer: "Hacktiv8 x IBM",
    date: "Jul 2026",
    featured: false,
    inCV: true,
    image: "/assets/credentials/certification-ai-agent-data-analysis.jpg",
    credentialId: "00918/H8/CSR/ISUE/V/2026",
    credentialUrl: "https://students.hacktiv8.com/certificates/3bafb54b-78ee-42e7-aae4-19faf2505ec6",
  },
  {
    title: "AI Literacy",
    issuer: "IBM",
    date: "May 2026",
    featured: false,
    inCV: false,
    image: "/assets/credentials/certification-ai-literacy.jpg",
    credentialId: "7522a184-3d1b-4667-82ee-c0e7e0072669",
    credentialUrl: "https://www.credly.com/badges/7522a184-3d1b-4667-82ee-c0e7e0072669/",
  },
  {
    title: "Getting Started with Data",
    issuer: "IBM",
    date: "May 2026",
    featured: false,
    inCV: false,
    image: "/assets/credentials/certification-getting-started-with-data.jpg",
    credentialId: "bfc792bf-500c-4f2a-b6af-e907e2d940f6",
    credentialUrl: "https://www.credly.com/badges/bfc792bf-500c-4f2a-b6af-e907e2d940f6",
  },
  {
    title: "Intro to Data Analytics",
    issuer: "RevoU",
    date: "May 2026",
    featured: false,
    inCV: false,
    image: "/assets/credentials/certification-intro-to-data-analytics.jpg",
    credentialId: "DAMC-110526-01-1-00178",
    credentialUrl: "https://drive.google.com/file/d/1aeAPANmi7liEMRlyydGqnS8lrhoMY2ep/view?pli=1",
  },
  {
    title: "Introduction to Software Engineering",
    issuer: "RevoU",
    date: "May 2026",
    featured: false,
    inCV: false,
    image: "/assets/credentials/certification-introduction-to-software-engineering.jpg",
    credentialId: "CCSE 270426-01-1-00009",
    credentialUrl: "https://drive.google.com/file/d/1JCPZAtDwT-EUjwUjE8x12bnEj64OrleU/view?pli=1",
  },
  {
    title: "Intro to SQL",
    issuer: "Kaggle",
    date: "Mar 2026",
    featured: true,
    inCV: true,
    image: "/assets/credentials/certification-intro-to-sql.jpg",
    credentialId: "",
    credentialUrl: "https://www.kaggle.com/learn/certification/reneeastraea/intro-to-sql",
  },
  {
    title: "Python",
    issuer: "Kaggle",
    date: "Mar 2026",
    featured: false,
    inCV: true,
    image: "/assets/credentials/certification-python.jpg",
    credentialId: "",
    credentialUrl: "https://www.kaggle.com/learn/certification/reneeastraea/python",
  },
];

// Technical stack for the About page - "daily" vs "worked with", drawn from
// what's actually used across the projects in projects.js plus other known work.
export const technicalStack = {
  // Hand-picked for the homepage orbit; separate from `daily` and `workedWith`.
  // Names are spelled as in projects.js. How close each one sits is worked out
  // from the projects that use it (lib/orbit.js); the order here does not matter.
  // Recommended at most 12.
  orbit: ["SQL", "Gemini API", "JavaScript", "React", "Tailwind CSS", "Python", "FastAPI", "TypeScript", "Next.js"],
  daily: ["TypeScript / JavaScript", "Next.js / React", "SQL", "Git"],
  workedWith: [
    "PostgreSQL",
    "SQLAlchemy",
    "Drizzle ORM",
    "Google Gemini API",
    "FastAPI",
    "Python", 
    "C",
    "ESP32 / embedded sensors",
  ],
};

// Standardised tests, shown in the "Test scores" section of the About page.
// `value` and `max` are numbers (they size the small bars); `decimals` is how
// many decimal places to show, so IELTS reads 7.5 / 9.0 and the SAT reads
// 1440 / 1600. Each section carries its own `max`.
// CV: `inCV` prints the overall score on the CV; `CVDescription` is a short note
// printed after it (e.g. a section breakdown), left empty for none.
export const testScores = [
  {
    name: "SAT",
    fullName: "Scholastic Assessment Test",
    date: "Oct 2026",
    inCV: true,
    CVDescription: "",
    value: 1440,
    max: 1600,
    decimals: 0,
    sections: [
      { label: "Reading & Writing", value: 720, max: 800, decimals: 0 },
      { label: "Math", value: 720, max: 800, decimals: 0 },
    ],
  },
  {
    name: "IELTS Academic",
    fullName: "International English Language Testing System",
    date: "Sep 2026",
    inCV: true,
    CVDescription: "",
    value: 7.5,
    max: 9,
    decimals: 1,
    sections: [
      { label: "Reading", value: 8.5, max: 9, decimals: 1 },
      { label: "Listening", value: 8.0, max: 9, decimals: 1 },
      { label: "Writing", value: 7.0, max: 9, decimals: 1 },
      { label: "Speaking", value: 6.5, max: 9, decimals: 1 },
    ],
  },
];
