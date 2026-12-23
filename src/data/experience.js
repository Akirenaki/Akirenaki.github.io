// An item can carry `readFirst` to gate its About-page entry. Add a unique
// `lockId` whenever `readFirst` is set; nested child roles work the same way.
//
// The printable CV (/print) reads these fields straight from each entry:
//   featured       true to show a top-level entry on the homepage. Left out, it
//                  follows inCV.
//   inCV           true to print the entry on the CV, false to leave it off.
//   CVTitle        the title printed on the CV.
//   CVDescription  the list of CV bullets. Required on every entry with inCV: true.
// The CV prints the date from `dateRange` and the line under the title from `org`.
// A role with `children` prints as one organisation block, with its CV roles
// indented beneath it. On that parent, `CVGroupTitle` is the block's heading and
// `CVOrg` the small italic line under it. Entries print in the order of this
// file, so keep it newest first.
export const experience = [
  {
    title: "Astronomy Olympiad Mentor",
    org: "SMA Negeri 1 Yogyakarta",
    dateRange: "Jul 2026 - Present",
    image: "/assets/credentials/experience-competitive-academic-representative.svg",
    featured: true,
    inCV: true,
    CVTitle: "Astronomy Olympiad Mentor",
    CVDescription: [
      "Mentor junior members of the school's Astronomy Olympiad class in mathematical foundations and introductory astrophysics for OSN preparation.",
      "Teach functions, trigonometry, vectors, and calculus through OSN-style problems; develop progressive exercises to strengthen mathematical reasoning and physical intuition.",
    ],
    bullets: [
      "Mentored junior members of the school Astronomy Olympiad class, preparing students for the National Science Olympiad (OSN) through targeted instruction in mathematical and physical foundations.",
      "Taught core mathematical concepts—including functions, trigonometry, vectors, and calculus—and their direct applications to physical and astronomical problem-solving.",
      "Delivered instruction on fundamental astrophysics, covering gravitational interactions, radiative flux, luminosity, and astronomical magnitude systems.",
      "Developed progressive exercise sets and guided students through past OSN-style problems to strengthen first-principles reasoning, mathematical modelling, and physical intuition.",
    ],
  },
  {
    title: "Community Advocacy & Liturgical Communications Officer - POH 1445 H",
    org: "SMA Negeri 1 Yogyakarta · Pengurus Oeamat Harian (POH)",
    dateRange: "Nov 2024 - Present",
    image: "/assets/credentials/experience-community-advocacy.svg",
    featured: true,
    inCV: true,
    CVTitle: "Community Advocacy & Liturgical Communications Officer",
    CVGroupTitle: "Pengurus Oeamat Harian (POH) — School Student Organisation",
    CVOrg: "SMA Negeri 1 Yogyakarta",
    CVDescription: [
      "Led the organisation's Masjid Department, coordinating educational sessions, routine services, and event logistics.",
    ],
    bullets: [
      "Led the Masjid Department of the school's student Islamic organisation, coordinating daily services and events.",
      "Conducted educational sessions and provided operational support for event logistics and facility readiness.",
    ],
    // Event roles held within the POH term above; About.jsx draws them as an
    // indented branch under this entry.
    children: [
      {
        title: "Supply Chain & Distribution Chief - GIAT 1446 H",
        org: "SMA Negeri 1 Yogyakarta · Pengurus Oeamat Harian (POH)",
        dateRange: "May 2025 - Jun 2025",
        image: null,
        inCV: true,
        CVTitle: "Supply Chain & Distribution Chief, GIAT 1446 H",
        // The IDR 40 million community funding for GIAT is deliberately left out
        // of the CV wording: it was the event's funding, not an amount raised or
        // managed personally.
        CVDescription: [
          "Coordinated volunteer deployment, packaging, and last-mile distribution of perishable goods, using demographic records to guide household allocation.",
        ],
        bullets: [
          "Took over an unstaffed distribution division on event day, leading the end-to-end distribution workflow under tight time constraints.",
          "Directed last-mile delivery of perishable goods to beneficiary households using demographic records for equitable allocation.",
          "Restructured volunteer deployment and packaging protocols on short notice, resolving processing bottlenecks.",
          "Coordinated distribution operations for an event supported by over IDR 40 million in community capital; this was the event's community funding, not an amount personally raised by me.",
        ],
      },
      {
        title: "Master of Ceremonies - GRT 1446 H",
        org: "SMA Negeri 1 Yogyakarta · Pengurus Oeamat Harian (POH)",
        dateRange: "Feb 2025 - Mar 2025",
        image: null,
        inCV: false,
        CVTitle: "Master of Ceremonies, GRT 1446 H",
        CVDescription: [
          "Served as primary master of ceremonies for a school gathering of more than 300 attendees, managing programme timing and transitions.",
        ],
        bullets: [
          "Primary MC for a religious gathering of 300+ attendees, managing schedule and program transitions.",
          "Handled financial aggregation and end-to-end procurement for an honourarium and gift to the guest speaker.",
        ],
      },
    ],
  },
  {
    title: "Competitive Academic Representative",
    org: "SMA Negeri 1 Yogyakarta",
    dateRange: "Jul 2024 - Aug 2026",
    image: "/assets/credentials/experience-competitive-academic-representative.svg",
    featured: false,
    inCV: false,
    CVTitle: "Astronomy Olympiad Class Member & School Representative",
    CVDescription: [
      "Selected for the school's advanced Astronomy Olympiad class through competitive placement testing; represented the school at city- and provincial-level OSN competitions.",
    ],
    bullets: [
      "Admitted to the Astronomy Olympiad class based on placement test results - a high-performance track focused on advanced astronomy/astrophysics theory and problem-solving beyond the standard curriculum.",
      "Trained for the National Science Olympiad (OSN) and was designated as school representative at City and Province-level competition.",
    ],
  },
];
