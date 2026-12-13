import type { Text } from "./site";

// Song story pages. Only the artists' own, approved words go here.
export type Story = { description: Text; inspiration: Text; lyrics: string; lyricsApproved: boolean };
const none = (): Text => ({ en: "", it: "" });

export const stories: Record<string, Story> = {
  "no-more-shadows": {
    description: {
      en: "Their first shared creation. It carries the emotions, ideas and experiences that brought Anna and Paolo together.",
      it: "La loro prima creazione insieme. Racchiude le emozioni, le idee e le esperienze che hanno unito Anna e Paolo.",
    },
    inspiration: none(),
    lyrics: "", // paste between backticks, then set lyricsApproved to true
    lyricsApproved: false,
  },
  "ironic-joke": { description: none(), inspiration: none(), lyrics: "", lyricsApproved: false },
};
