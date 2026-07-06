import { CountryFlag } from "../types.js";

/**
 * Represents the flag for Scotland.
 *
 * Note: Scotland is not an ISO 3166-1 country; it is a non-country flag emoji
 * defined by Unicode. Included as an optional extra.
 *
 * @constant
 * @type {CountryFlag}
 * @property {string} flag - The emoji representation of the Scotland flag.
 * @property {string} isoAlpha2 - The ISO 3166-1 alpha-2 code (empty if none applies).
 * @property {string} isoAlpha3 - The ISO 3166-1 alpha-3 code (empty if none applies).
 * @property {string} unicode - The Unicode code points for the Scotland flag emoji.
 * @property {string} nameEnglish - The English name.
 */
export const SCT: CountryFlag = {
  flag: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
  isoAlpha2: "",
  isoAlpha3: "SCT",
  unicode: "U+1F3F4,U+E0067,U+E0062,U+E0073,U+E0063,U+E0074,U+E007F",
  nameEnglish: "Scotland"
};
