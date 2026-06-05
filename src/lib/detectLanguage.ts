export type UserLanguage = "Telugu" | "Hindi" | "Tamil" | "Kannada" | "English";

export const LANG_TO_BCP47: Record<UserLanguage, string> = {
  Telugu: "te-IN",
  Hindi: "hi-IN",
  Tamil: "ta-IN",
  Kannada: "kn-IN",
  English: "en-IN",
};

/**
 * Detect language from text by Unicode script.
 * Returns the dominant script's language, or English as fallback.
 */
export function detectLanguage(text: string): UserLanguage {
  if (!text) return "English";
  const counts: Record<UserLanguage, number> = {
    Telugu: 0,
    Hindi: 0,
    Tamil: 0,
    Kannada: 0,
    English: 0,
  };
  for (const ch of text) {
    const c = ch.codePointAt(0) ?? 0;
    if (c >= 0x0c00 && c <= 0x0c7f) counts.Telugu++;
    else if (c >= 0x0900 && c <= 0x097f) counts.Hindi++;
    else if (c >= 0x0b80 && c <= 0x0bff) counts.Tamil++;
    else if (c >= 0x0c80 && c <= 0x0cff) counts.Kannada++;
    else if ((c >= 0x41 && c <= 0x5a) || (c >= 0x61 && c <= 0x7a)) counts.English++;
  }
  let best: UserLanguage = "English";
  let max = 0;
  (Object.keys(counts) as UserLanguage[]).forEach((k) => {
    if (counts[k] > max) {
      max = counts[k];
      best = k;
    }
  });
  return max === 0 ? "English" : best;
}