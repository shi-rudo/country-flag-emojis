import {CountryFlag} from "../types.js";
import {iso2CountryMap} from "../mapping/iso2CountryMap.js";
import {CountryNotFoundError, InvalidInputError, InvalidLengthError} from "../errors/CountryCodeError.js";
import {iso3CountryMap} from "../mapping/iso3CountryMap.js";

/**
 * Converts an ISO alpha-2 or alpha-3 country code to its corresponding CountryFlag object.
 *
 * @param countryCode - The ISO alpha-2 (e.g., "US", "GB") or alpha-3 (e.g., "USA", "GBR") country code.
 * @returns CountryFlag - The corresponding CountryFlag object.
 * @throws Error - Will throw an error if the country code is invalid, has an incorrect length, or is not supported.
 */
export function countryCodeToFlag(countryCode: string): CountryFlag {
    if (!countryCode) throw new InvalidInputError("Country code cannot be empty.");

    const normalizedCode = countryCode.trim().toUpperCase();

    const countryFlag = normalizedCode.length === 2
        ? iso2CountryMap[normalizedCode]
        : normalizedCode.length === 3
            ? iso3CountryMap[normalizedCode]
            : undefined;

    if (!countryFlag) {
        throw normalizedCode.length !== 2 && normalizedCode.length !== 3
            ? new InvalidLengthError(`Country code must be either 2 or 3 characters long. Received length: ${normalizedCode.length}`)
            : new CountryNotFoundError(normalizedCode);
    }

    return countryFlag;
}