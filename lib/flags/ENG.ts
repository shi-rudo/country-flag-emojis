import { CountryFlag } from "../types.js";

/**
 * Represents the flag for England.
 *
 * Note: England is not an ISO 3166-1 country; it is a non-country flag emoji
 * defined by Unicode. Included as an optional extra.
 *
 * @constant
 * @type {CountryFlag}
 * @property {string} flag - The emoji representation of the England flag.
 * @property {string} isoAlpha2 - The ISO 3166-1 alpha-2 code (empty if none applies).
 * @property {string} isoAlpha3 - The ISO 3166-1 alpha-3 code (empty if none applies).
 * @property {string} unicode - The Unicode code points for the England flag emoji.
 * @property {string} nameEnglish - The English name.
 */
export const ENG: CountryFlag = {
  flag: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
  isoAlpha2: "",
  isoAlpha3: "ENG",
  unicode: "U+1F3F4,U+E0067,U+E0062,U+E0065,U+E006E,U+E0067,U+E007F",
  nameEnglish: "England"
};
