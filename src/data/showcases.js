// What each homepage showcase shows. A project picks one with its `showcase`
// field (data/projects.js); `type` picks the component that draws it:
//   module-tour        frames of kind "cards", "figure" or "quiz", driven by scrolling
//   resolver-pipeline  a name followed through two services, playing by itself
//   flight-profile     a two-stage flight and landing, driven by scrolling
// Wording and values are copied from each project's own source. Change them
// there first.
import { CELESTIAL_SPHERE, PRECESSION_SKY } from "./showcase-figures.js";

// Flight paths in each drawing's own units: the start, two control points and
// the end of a curve. Each stage's second control point sits straight above its
// landing spot, so it comes down upright.
export const FLIGHT_LAYOUTS = {
  wide: {
    width: 560, height: 500, ground: 450, pad: 62,
    ascent: [[62, 396], [62, 300], [110, 215], [185, 165]],
    upper: [[185, 165], [290, 95], [482, 30], [482, 424]],
    booster: [[185, 165], [235, 132], [318, 140], [318, 412]],
  },
  narrow: {
    width: 360, height: 540, ground: 490, pad: 46,
    ascent: [[46, 436], [46, 345], [62, 262], [112, 205]],
    upper: [[112, 205], [170, 130], [305, 60], [305, 464]],
    booster: [[112, 205], [140, 178], [200, 170], [200, 452]],
  },
};

export const showcases = {
  "cherenkov": {
    "type": "module-tour",
    // Media across the whole card, text underneath, on wide screens.
    "layout": "wide",
    // The particle: its colours, and the medium's refractive index (water).
    "particle": { "from": "#20bcf8", "to": "#d8579c", "index": 1.33 },
    "label": "A tour of Project Cherenkov's modules",
    "theme": {
      "primary": "#0c698d",
      "secondary": "#d2183d",
      "text": "#0b2436",
      "muted": "#475569",
      "grid": "#64748b",
      "warning": "#92400e",
      "highlight": "#ef9faf",
      "surface": "#ffffff",
      "page": "#faf5f6"
    },
    "frames": [
      {
        "kind": "cards",
        "tab": "What is here",
        "number": "01",
        "heading": "What is here",
        "count": "4 modules",
        "cards": [
          {
            "code": "MOD-01",
            "tag": "Deep dives",
            "title": "Editorials",
            "body": "One problem, case or phenomenon investigated through an interactive visualization and a complete argument. Filter by principle or common mistake.",
            "foot": "Visualization + argument"
          },
          {
            "code": "MOD-02",
            "tag": "Concepts",
            "title": "Materials",
            "body": "Concise explanations of syllabus topics: definitions, key results, worked examples and common traps, with a visualization where it helps.",
            "foot": "By syllabus topic"
          },
          {
            "code": "MOD-03",
            "tag": "Practice",
            "title": "Quizzes",
            "body": "Topic quizzes in four question formats, each rated Basic to Advanced and explained after you answer. Sign in to keep results and retry misses.",
            "foot": "Explained answers"
          },
          {
            "code": "MOD-04",
            "tag": "Tools",
            "title": "Study planner",
            "body": "A revision schedule for your OSN stage and exam date, built from your topic ratings and checked by quizzes, with a focus timer and progress view.",
            "foot": "Plan, timer, progress"
          }
        ]
      },
      // Excerpts from content/editorials/astronomy/are-you-actually-a-virgo.mdx
      // and content/materials/astronomy/celestial-sphere.mdx, verbatim.
      {
        kind: "page",
        tab: "Editorials",
        kicker: "Astronomy editorial",
        title: "Are You Actually a Virgo?",
        lede: "Born on September 10? Your horoscope says Virgo, but the Sun was standing in front of the stars of Leo. Which one is wrong?",
        sections: [
          {
            heading: "The problem",
            text: [
              "Suppose your birthday is September 10. A horoscope page will tell you that you are a Virgo.",
              "Now check the sky. On September 10, the Sun is in front of the constellation Leo. You cannot see the stars behind it in daylight, but their positions are well known. The Sun does not cross into Virgo until about September 16.",
            ],
          },
          { heading: "The idea", text: ["There are two Virgos."] },
        ],
        figure: {
          label: "earth-precession-sandbox",
          viewBox: "20 80 460 440",
          markup: PRECESSION_SKY,
          alt: "The tropical Virgo sign and the Virgo constellation on the ecliptic",
        },
      },
      {
        kind: "page",
        tab: "Materials",
        kicker: "Astronomy material",
        title: "Celestial Coordinate Systems",
        lede: "Read a position on the sky in equatorial, horizontal and ecliptic coordinates, see what each system measures from, and convert between them for a given observer latitude and local sidereal time.",
        sections: [
          {
            heading: "What a coordinate system is",
            text: [
              "Face south from central Java and wait until Sirius crosses the meridian. It passes about 10° from your zenith. A friend at 30° north sees the same star at an altitude of 43°.",
              "Every celestial coordinate system is built the same way. It needs a reference great circle that splits the sky into two halves, a zero point on that circle, and a direction of counting.",
            ],
          },
        ],
        figure: {
          label: "celestial-sphere-explorer",
          viewBox: "40 40 560 560",
          markup: CELESTIAL_SPHERE,
          alt: "Celestial sphere with Sirius and its ecliptic longitude and latitude",
        },
      },
      {
        "kind": "quiz",
        "tab": "Quizzes",
        "counter": "Q-10 / 12",
        "difficulty": "Difficulty: Intermediate",
        "prompt": "An eclipsing binary has a circular orbit. Its light curve shows eclipses, and the spectral lines of both stars show radial-velocity variations. Which of the following can be determined or concluded from these observations, without an independent distance measurement? Select all that apply.",
        "instruction": "Select every correct answer. There may be more than one; you must select all of them to be correct.",
        "choices": [
          {
            "text": "The ratio of each stellar radius to the orbital separation can be inferred from the shape of the complete eclipse light curve.",
            "correct": true
          },
          {
            "text": "The distance to the system.",
            "correct": false
          },
          {
            "text": "The stellar radii in kilometres.",
            "correct": true
          },
          {
            "text": "The orbital inclination must be high enough for the projected stellar discs to overlap during conjunction.",
            "correct": true
          },
          {
            "text": "Both stellar masses.",
            "correct": true
          }
        ],
        "explanation": "Neither the light curve nor the velocity curves determine the system distance; that requires an independent method."
      }
    ]
  },
  taraka: {
    type: "resolver-pipeline",
    label: "How Taraka Sutra resolves the name 51 Pegasi",
    // Colours taken from the project's cover image.
    sparkle: ["#8b5cf6", "#d946a8", "#f472b6", "#60a5fa", "#f5b971"],
    inputLabel: "Object name",
    input: "51 Pegasi",
    service: {
      name: "SIMBAD",
      endpoints: [
        { url: "https://simbad.cds.unistra.fr/simbad/sim-tap/sync", ok: false },
        { url: "https://simbad.u-strasbg.fr/simbad/sim-tap/sync", ok: false },
        { url: "https://simbad.cfa.harvard.edu/simbad/sim-tap/sync", ok: true },
      ],
      caveat: "Illustration of failover, not live server status.",
    },
    aliases: {
      sample: ["*  51 Peg", "HD 217014", "HIP 113357", "HR  8729", "GJ 882", "NAME Helvetios"],
      count: "46 identifiers",
    },
    // exoplanet_archive.py sends 40 names at a time.
    batches: { name: "Batch", parts: [40, 8], unit: "names", note: "46 identifiers, plus 51 Peg and RBR 21A without their * and ** prefixes." },
    archive: "NASA Exoplanet Archive",
    result: { name: "51 Peg b", note: "matched on host name 51 Peg" },
    badge: "RESOLVED",
  },
  "starship": {
    "type": "flight-profile",
    "label": "Simulated flight: lift-off, stage separation, then both stages landing propulsively",
    "labels": {
      "liftoff": "Lift-off",
      "separation": "Stage separation",
      "upper": "Upper stage",
      "booster": "Booster",
      "burn": "Landing burn"
    },
    "note": "Simulated touchdown: 16.7 m/s upper stage, 14.9 m/s booster (target 5 m/s)."
  }
};
