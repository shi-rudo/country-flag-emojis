/**
 * Shows country flag emojis on systems whose emoji font has none (Windows).
 * Browser only. The detection follows country-flag-emoji-polyfill by TalkJS.
 */

export interface FlagFontOptions {
    /** CSS font family to register. Default: "Country Flags". */
    fontFamily?: string;
    /** URL of your own copy of the font. Default: the font bundled with this package. */
    url?: string;
}

// Only flag characters, so the font never replaces other text or emojis.
const UNICODE_RANGE =
    "U+1F1E6-1F1FF, U+1F3F4, U+E0062-E0063, U+E0065, U+E0067, U+E006C, U+E006E, U+E0073-E0074, U+E0077, U+E007F";

// A color emoji keeps its own colors, so it looks the same with any text color.
function rendersInColor(context: CanvasRenderingContext2D, emoji: string): boolean {
    const draw = (color: string): string => {
        context.clearRect(0, 0, 100, 100);
        context.fillStyle = color;
        context.fillText(emoji, 0, 0);
        return context.getImageData(0, 0, 1, 1).data.join(",");
    };
    const white = draw("#fff");
    const black = draw("#000");
    return white === black && !black.startsWith("0,0,0,");
}

function lacksFlagEmojis(): boolean {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) return false;
    context.textBaseline = "top";
    context.font = '100px "Twemoji Mozilla","Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    context.scale(0.01, 0.01);
    return rendersInColor(context, "\u{1F60A}") && !rendersInColor(context, "\u{1F1E8}\u{1F1ED}");
}

let registration: Promise<boolean> | undefined;

async function register({ fontFamily = "Country Flags", url }: FlagFontOptions): Promise<boolean> {
    if (typeof document === "undefined" || !lacksFlagEmojis()) return false;
    // Loaded on demand: bundlers split this into a chunk that only affected visitors download.
    const source = url ?? (await import("./fontData.js")).default;
    document.fonts.add(
        new FontFace(fontFamily, `url(${JSON.stringify(source)}) format("woff2")`, {
            unicodeRange: UNICODE_RANGE,
            display: "swap",
        }),
    );
    return true;
}

/**
 * Registers the flag font if this browser cannot show flag emojis.
 * Add the family to your CSS: `font-family: "Country Flags", sans-serif;`
 *
 * Only the first call has an effect.
 *
 * @returns true if the font was registered, false if it is not needed or there is no browser.
 */
export function enableFlagFont(options: FlagFontOptions = {}): Promise<boolean> {
    registration ??= register(options);
    return registration;
}
