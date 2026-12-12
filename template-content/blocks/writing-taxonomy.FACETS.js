[
  {
    key: "subject",
    label: "Subject",
    categories: ["academic"],
    groups: [
      {
        key: "subject",
        tags: [
          { id: "history", label: "History" },
          { id: "philosophy", label: "Philosophy" },
          { id: "science", label: "Science" },
        ],
      },
    ],
  },
  {
    key: "topic",
    label: "Topic",
    categories: ["academic"],
    groups: [
      {
        key: "topic",
        tags: [
          { id: "consciousness", label: "Consciousness" },
          { id: "example-topic", label: "Example topic" },
        ],
      },
    ],
  },
  {
    key: "character",
    label: "Character",
    categories: ["academic"],
    groups: [
      {
        key: "characterFictional",
        label: "Fictional",
        tags: [{ id: "example-fictional-character", label: "Example fictional character" }],
      },
      {
        key: "characterReal",
        label: "Real",
        tags: [{ id: "example-real-person", label: "Example real person" }],
      },
    ],
  },
  {
    key: "genre",
    label: "Genre",
    categories: ["creative"],
    groups: [
      {
        key: "genre",
        tags: [
          // Kind of fiction (top level).
          { id: "speculative-fiction", label: "Speculative fiction" },
          { id: "literary-fiction", label: "Literary fiction" },

          // Main genres of speculative fiction, then their subgenres.
          { id: "fantasy", label: "Fantasy", parent: "speculative-fiction" },
          { id: "dark-fantasy", label: "Dark fantasy", parent: "fantasy" },
          { id: "philosophical-fantasy", label: "Philosophical fantasy", parent: "fantasy" },

          { id: "horror", label: "Horror", parent: "speculative-fiction" },
          { id: "cosmic-horror", label: "Cosmic horror", parent: "horror" },
          { id: "psychological-horror", label: "Psychological horror", parent: "horror" },

          { id: "science-fiction", label: "Science fiction", parent: "speculative-fiction" },
          { id: "dystopian-science-fiction", label: "Dystopian science fiction", parent: "science-fiction" },
          { id: "philosophical-science-fiction", label: "Philosophical science fiction", parent: "science-fiction" },
          { id: "social-science-fiction", label: "Social science fiction", parent: "science-fiction" },

          { id: "science-fantasy", label: "Science fantasy", parent: "speculative-fiction" },
          { id: "philosophical-science-fantasy", label: "Philosophical science fantasy", parent: "science-fantasy" },

          { id: "magical-realism", label: "Magical realism", parent: "speculative-fiction" },
        ],
      },
    ],
  },
  {
    key: "theme",
    label: "Theme",
    categories: ["creative"],
    groups: [{ key: "theme", tags: [
      { id: "theme-identity", label: "Identity" },
      { id: "theme-meaning", label: "Meaning" },
      { id: "theme-memory", label: "Memory" },
      { id: "theme-time", label: "Time" },
    ] }],
  },
]