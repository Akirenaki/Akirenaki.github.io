{
  notFound: {
    code: "404",
    heading: "Nothing is stored at this address",
    body: "This page was corrupted, moved, or never existed. The pages that do exist are one step back.",
    cta: { label: "Return to the home page", to: "/" },
    flavour: [
      "Nothing was ever filed at {path}.",
      "The guide searched every page of this site. {path} is not on any of them.",
      "Some light arrives long after its star has gone. Perhaps {path} disappeared a long time ago.",
    ],
  },
  error: {
    code: "ERR",
    heading: "This page broke while loading",
    body: "Something went wrong on this page, and it is not your doing. Reloading usually fixes it; if it does not, the home page still works.",
    cta: { label: "Reload the page" },
    homeLabel: "Return to the home page",
    flavour: [
      "A fragment of this page failed to load. A reload usually fixes it.",
      "The signal dropped before the page finished arriving. Nothing of yours was lost.",
      "Something in the page did not hold together. Try loading it again.",
    ],
  },
  // The button that swaps the flavour line.
  anotherLabel: "Show another fragment",
}
