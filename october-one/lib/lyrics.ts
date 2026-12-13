// Lyrics may carry timestamps, one per line, as in .lrc files: [01:12.50] words
export type Line = { at: number; text: string };

export function parseLyrics(source: string): { plain: string; timed: Line[] } {
  const rows = source.trim().split("\n").map((row) => {
    const m = row.match(/^\s*\[(\d{1,2}):([0-5]\d(?:\.\d{1,3})?)\]\s*(.*)$/);
    return m ? { at: Number(m[1]) * 60 + Number(m[2]), text: m[3].trim() } : { at: null, text: row.trim() };
  });
  // Synchronised only when every line with words has a timestamp.
  const timed = rows.every((r) => r.at !== null || !r.text) ? rows.filter((r): r is Line => r.at !== null).sort((a, b) => a.at - b.at) : [];
  return { plain: rows.map((r) => r.text).join("\n"), timed };
}
