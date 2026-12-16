// General information. Releases are in releases.ts. Only add verified information.

export type Text = { en: string; it: string };

export const site = {
  name: "October One",
  // Set NEXT_PUBLIC_SITE_URL to the real domain before publishing. Until then Vercel's own address is used.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  // Search engines are kept out until SITE_LAUNCHED=true is set at the official launch.
  launched: process.env.SITE_LAUNCHED === "true",
  members: ["Anna", "Paolo"],
  intro: {
    en: "Anna and Paolo are an independent music duo from Italy, creating original music for listeners anywhere.",
    it: "Anna e Paolo sono un duo musicale indipendente italiano, che crea musica originale per chi ascolta ovunque nel mondo.",
  },
  email: "october.one.social@gmail.com", // public booking and press address, given by Paolo and Anna
  credit: "Vinod Perera", // website designer and developer
};

export const links = {
  linktree: "https://linktr.ee/october.one.social",
  appleMusic: "https://music.apple.com/in/artist/october-one/6836019856",
  // Paste the direct profile URLs here. Until then they open the Linktree.
  spotify: "",
  youtube: "",
  tiktok: "",
  instagram: "", // not on the Linktree; stays hidden until you add it
};
