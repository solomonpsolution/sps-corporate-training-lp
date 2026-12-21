// Title case for headings, buttons and short labels on the landing pages.
// Mr. Solomon asked on Monday 21 December 2026 that headings start each word with a capital letter.
// Small words (a, and, in, for...) stay lower case unless they start the text or follow ":" or "?".
// Words that already hold a capital after the first letter (HR, SPS, UAE, WhatsApp, KPIs) are kept as written.

const SMALL = new Set([
  "a", "an", "the", "and", "but", "or", "nor", "for", "of", "in", "on", "at", "to", "by", "as", "per", "vs", "via", "with", "from", "into",
]);

function capWord(w: string): string {
  const i = w.search(/[A-Za-z]/);
  if (i < 0) return w;
  return w.slice(0, i) + w.charAt(i).toUpperCase() + w.slice(i + 1);
}

export function tc(input: string | number | undefined): string {
  const text = String(input ?? "");
  const words = text.split(" ");
  return words
    .map((w, i) => {
      const core = w.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, "");
      if (core === "") return w;
      if (/[A-Z]/.test(core.slice(1))) return w;
      const prev = i > 0 ? (words[i - 1] ?? "") : "";
      const afterBreak = i === 0 || i === words.length - 1 || /[:?!.]$/.test(prev);
      if (!afterBreak && SMALL.has(core.toLowerCase())) return w.toLowerCase();
      return capWord(w);
    })
    .join(" ");
}
