import { CountryFlag } from "../types.js";

/**
 * Represents the flag for Ascension Island.
 *
 * Note: Ascension Island is not an ISO 3166-1 country; it is a non-country flag emoji
 * defined by Unicode. Included as an optional extra.
 *
 * @constant
 * @type {CountryFlag}
 * @property {string} flag - The emoji representation of the Ascension Island flag.
 * @property {string} isoAlpha2 - The ISO 3166-1 alpha-2 code (empty if none applies).
 * @property {string} isoAlpha3 - The ISO 3166-1 alpha-3 code (empty if none applies).
 * @property {string} unicode - The Unicode code points for the Ascension Island flag emoji.
 * @property {string} nameEnglish - The English name.
 */
export const AC: CountryFlag = {
  flag: "🇦🇨",
  isoAlpha2: "AC",
  isoAlpha3: "",
  unicode: "U+1F1E6,U+1F1E8",
  nameEnglish: "Ascension Island"
};
