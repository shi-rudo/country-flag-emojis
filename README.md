# Country Flag Emojis 🏳️

[![npm version](https://img.shields.io/npm/v/country-flag-emojis.svg)](https://www.npmjs.com/package/country-flag-emojis)
[![license](https://img.shields.io/npm/l/country-flag-emojis.svg)](./LICENSE)
[![types](https://img.shields.io/npm/types/country-flag-emojis.svg)](https://www.npmjs.com/package/country-flag-emojis)

## Features

🚩 Country flag emojis with metadata: Easily access flag emojis along with relevant metadata for each country, enhancing data clarity and presentation.

✅ Type-safe: Ensure code reliability and improve development speed with TypeScript type safety, reducing runtime errors and offering autocompletion.

🪶 Optimized for tree-shaking: Keep your bundle size minimal with tree-shaking, importing only what you need without unnecessary overhead.

📦 No runtime dependencies: This library has no external runtime dependencies, ensuring a lightweight footprint and faster load times in any JavaScript or TypeScript project.

🔗 Easy integration: Compatible with any JavaScript or TypeScript setup, allowing seamless adoption without complex configurations.

📐 Dual module format: Ships both ES Module and CommonJS builds with bundled type declarations, so `import` and `require` both work out of the box.

## Installation

```bash
npm install country-flag-emojis
```

## Usage

### Recommended: Use the CountryFlag Object for Lookup

Leverage the `CountryFlag` object to efficiently access country flag data using ISO alpha-2 or alpha-3 codes.

```typescript
import CountryFlag from "country-flag-emojis";

// Using ISO alpha-2 code
const japanFlagAlpha2 = CountryFlag.byCountryCode("JP");
console.log('Japan Flag (Alpha-2):', japanFlagAlpha2);
// Output:
// Japan Flag (Alpha-2): {
//   flag: "🇯🇵",
//   isoAlpha2: "JP",
//   isoAlpha3: "JPN",
//   unicode: "U+1F1EF,U+1F1F5",
//   nameEnglish: "Japan"
// }

// Using ISO alpha-3 code
const japanFlagAlpha3 = CountryFlag.byCountryCode('JPN');
console.log('Japan Flag (Alpha-3):', japanFlagAlpha3);
// Output:
// Japan Flag (Alpha-3): {
//   flag: "🇯🇵",
//   isoAlpha2: "JP",
//   isoAlpha3: "JPN",
//   unicode: "U+1F1EF,U+1F1F5",
//   nameEnglish: "Japan"
// }

// Retrieving just the emoji flag using ISO alpha-2 code
const japanEmojiAlpha2 = CountryFlag.emojiByCountryCode('JP');
console.log('Japan Emoji (Alpha-2):', japanEmojiAlpha2);
// Output:
// Japan Emoji (Alpha-2): 🇯🇵

// Retrieving just the emoji flag using ISO alpha-3 code
const japanEmojiAlpha3 = CountryFlag.emojiByCountryCode('JPN');
console.log('Japan Emoji (Alpha-3):', japanEmojiAlpha3);
// Output:
// Japan Emoji (Alpha-3): 🇯🇵
```

### Alternative: Named Imports of Individual Flag Emojis

You can also import individual flags directly using named exports from the `flags/index.ts`. This method is less efficient but useful if you need to import multiple specific flags.

```typescript
import { DE, JP, ES } from "country-flag-emojis/flags";

console.log(DE); // 🇩🇪
console.log(JP); // 🇯🇵
console.log(ES); // 🇪🇸
```

### Non-country flags (Unicode extras)

In addition to all ISO 3166-1 countries, a few non-country flag emojis defined by
Unicode are included and can be looked up the same way:

| Export / code | Flag | Name |
| --- | --- | --- |
| `EU` | 🇪🇺 | European Union |
| `UN` | 🇺🇳 | United Nations |
| `AC` | 🇦🇨 | Ascension Island |
| `TA` | 🇹🇦 | Tristan da Cunha |
| `DG` | 🇩🇬 | Diego Garcia |
| `CP` | 🇨🇵 | Clipperton Island |
| `ENG` | 🏴󠁧󠁢󠁥󠁮󠁧󠁿 | England |
| `SCT` | 🏴󠁧󠁢󠁳󠁣󠁴󠁿 | Scotland |
| `WLS` | 🏴󠁧󠁢󠁷󠁬󠁳󠁿 | Wales |

These have no official ISO alpha-2/alpha-3 pairing, so the field that does not apply
is left empty. `EU`/`UN`/`AC`/`TA`/`DG`/`CP` resolve via `byCountryCode` using their
two-letter code; `ENG`/`SCT`/`WLS` resolve using their three-letter code.

## Flags on Windows

Windows has no flag emojis in its emoji font. Chrome and Edge show two letters such as `DE` instead.
This opt-in adds a font that contains the flags:

```typescript
import { enableFlagFont } from "country-flag-emojis/font";

enableFlagFont();
```

```css
body { font-family: "Country Flags", sans-serif; }
input, button, select, textarea { font-family: inherit; }
```

- The call does nothing on systems that already show flags, and nothing on the server.
- The font (about 78 KB) is part of the package. No CDN is used. With a bundler that splits
  dynamic imports, only visitors who need the font download it.
- A Content Security Policy must allow `data:` in `font-src`. As an alternative, host the font
  yourself and use `enableFlagFont({ url: "/fonts/flags.woff2" })`.

**Attribution is required.** The flag art is from [Twemoji](https://github.com/twitter/twemoji),
licensed under [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/). If you use this font,
credit Twemoji on your website or in your app, for example:

> Flag emojis by [Twemoji](https://github.com/twitter/twemoji),
> [CC-BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Import paths

Besides the default entry point, the package exposes several subpath exports so you can import only the part you need. Each works with both `import` and `require`.

```typescript
// Default: the lookup handler
import CountryFlag from "country-flag-emojis";

// Individual flag emojis (tree-shakable named exports)
import { DE, JP, ES } from "country-flag-emojis/flags";

// The lookup handler on its own
import CountryFlag from "country-flag-emojis/lookup";

// The CountryFlag type
import type { CountryFlag } from "country-flag-emojis/types";

// Flag font for Windows (browser only)
import { enableFlagFont } from "country-flag-emojis/font";

// The error classes
import { CountryNotFoundError } from "country-flag-emojis/errors";
```

## Error Handling

The `CountryFlag` object methods will throw the following errors:

- `InvalidInputError`: If the input is null, undefined, or an empty string.
- `InvalidLengthError`: If the country code is either not exactly 2 or 3 characters long.
- `CountryNotFoundError`: If the provided country code is not supported.

```typescript
import CountryFlag from "country-flag-emojis";
import { CountryNotFoundError } from 'country-flag-emojis';

try {
  const flag = CountryFlag.byCountryCode('XYZ');
} catch (error) {
  if (error instanceof CountryNotFoundError) {
    console.error(`Country code not found: ${error.message}`);
  } else {
    console.error(`An unexpected error occurred: ${error}`);
  }
}
```

## Types

The `CountryFlag` interface defines the structure of the country flag objects:

```typescript
interface CountryFlag {
    flag: string;        // The emoji flag
    isoAlpha2: string;   // The ISO 3166-1 alpha-2 country code
    isoAlpha3: string;   // The ISO 3166-1 alpha-3 country code
    unicode: string;     // Unicode representation of the emoji
    nameEnglish: string; // English name of the country
}
```

## Building the Library

```bash
npm run build
```

This generates CommonJS and ES Module builds in the `dist` directory.

## Additional Information

### Tree-Shakable Exports

The library uses **named exports** for individual flags in `flags/index.ts`, enabling effective tree-shaking. This ensures that only the flags you import are included in your final bundle, optimizing performance and reducing bundle size.

**Example of Named Exports in `flags/index.ts`:**

```typescript
export { default as DE } from "./DE";
export { default as JP } from "./JP";
export { default as US } from "./US";
// ... more exports
```

### Type Consistency

All flag files and the mapping file utilize the `CountryFlag` interface from `types.ts` to ensure consistent typing across the library.

**Example `lib/types.ts`:**

```typescript
/**
 * Interface representing the structure of each country flag.
 */
export interface CountryFlag {
    flag: string;        // Actual Emoji (e.g., "🇦🇩")
    isoAlpha2: string;   // Country ISO alpha-2 code (e.g., "AD")
    isoAlpha3: string;   // Country ISO alpha-3 code (e.g., "AND")
    unicode: string;     // Unicode code points (e.g., "U+1F1EA,U+1F1FA")
    nameEnglish: string; // English name of the country (e.g., "Andorra")
}
```

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## License

MIT License