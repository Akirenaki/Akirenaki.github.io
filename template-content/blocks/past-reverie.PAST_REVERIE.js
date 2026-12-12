{
  // Not configured: the template ships no passphrase and no ripples. To use this
  // feature, run `node scripts/past-reverie-setup.mjs`, paste the printed salt,
  // verifier and normalisation here, and add ripples below.
  access: {
    algorithm: "PBKDF2",
    hash: "SHA-256",
    iterations: 600000,
    salt: "",
    verifier: "",
    normalisation: 1,
  },
  ripples: [],
}
