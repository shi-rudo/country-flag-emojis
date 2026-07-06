import { CountryFlag } from "../types.js";

/**
 * Represents the flag for United Nations.
 *
 * Note: United Nations is not an ISO 3166-1 country; it is a non-country flag emoji
 * defined by Unicode. Included as an optional extra.
 *
 * @constant
 * @type {CountryFlag}
 * @property {string} flag - The emoji representation of the United Nations flag.
 * @property {string} isoAlpha2 - The ISO 3166-1 alpha-2 code (empty if none applies).
 * @property {string} isoAlpha3 - The ISO 3166-1 alpha-3 code (empty if none applies).
 * @property {string} unicode - The Unicode code points for the United Nations flag emoji.
 * @property {string} nameEnglish - The English name.
 */
export const UN: CountryFlag = {
  flag: "🇺🇳",
  isoAlpha2: "UN",
  isoAlpha3: "",
  unicode: "U+1F1FA,U+1F1F3",
  nameEnglish: "United Nations"
};
