// An item can carry `readFirst` to gate its About-page entry. Add a unique
// `lockId` whenever `readFirst` is set; nested child roles work the same way.
export const experience = [
  {
    title: "Astronomy Olympiad Mentor",
    org: "SMA Negeri 1 Yogyakarta",
    dateRange: "Jul 2026 - Present",
    image: "/assets/credentials/experience-competitive-academic-representative.svg",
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
    bullets: [
      "Admitted to the Astronomy Olympiad class based on placement test results - a high-performance track focused on advanced astronomy/astrophysics theory and problem-solving beyond the standard curriculum.",
      "Trained for the National Science Olympiad (OSN) and was designated as school representative at City and Province-level competition.",
    ],
  },
];
