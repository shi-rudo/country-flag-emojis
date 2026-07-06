import { CountryFlag } from "../types.js";

/**
 * Represents the flag for European Union.
 *
 * Note: European Union is not an ISO 3166-1 country; it is a non-country flag emoji
 * defined by Unicode. Included as an optional extra.
 *
 * @constant
 * @type {CountryFlag}
 * @property {string} flag - The emoji representation of the European Union flag.
 * @property {string} isoAlpha2 - The ISO 3166-1 alpha-2 code (empty if none applies).
 * @property {string} isoAlpha3 - The ISO 3166-1 alpha-3 code (empty if none applies).
 * @property {string} unicode - The Unicode code points for the European Union flag emoji.
 * @property {string} nameEnglish - The English name.
 */
export const EU: CountryFlag = {
  flag: "🇪🇺",
  isoAlpha2: "EU",
  isoAlpha3: "",
  unicode: "U+1F1EA,U+1F1FA",
  nameEnglish: "European Union"
};
