// Temporary: screenshots of all flags in real Windows browsers, without and with the flag font.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

const flags = await import(new URL("../dist/esm/lib/flags/index.js", import.meta.url));
const data = readFileSync("dist/esm/lib/font/fontData.js", "utf8").replace("export default fontData;", "");
const code = readFileSync("dist/esm/lib/font/font.js", "utf8")
    .replace('import("./fontData.js")', "Promise.resolve({ default: fontData })")
    .replace(/^export /gm, "");
const list = Object.entries(flags).map(([name, flag]) => `<span>${flag.flag} ${name}</span>`).join("");
const page = (script) => `<!doctype html><meta charset=utf-8>
<style>body{font:24px "Country Flags",sans-serif;margin:16px}span{display:inline-block;width:110px}</style>
<p id=s></p><p>Sonderfälle: \u{1F3F4} | \u{1F3F4}\u200D\u2620\uFE0F | \u{1F1E6} \u{1F1F6} \u{1F1FF} | Text 123 \u{1F60A}</p>${list}<script type=module>${script}</script>`;

mkdirSync("shots", { recursive: true });
writeFileSync("shots/without.html", page(`s.textContent = "ohne Schrift";`));
writeFileSync(
    "shots/with.html",
    page(`${data}\n${code}\nconsole.log("start");
const used = await enableFlagFont(); console.log("registered", used); await document.fonts.ready;
s.textContent = "mit enableFlagFont(), registriert: " + used;`),
);

for (const channel of ["chrome", "msedge"]) {
    const browser = await chromium.launch({ channel });
    const tab = await browser.newPage({ viewport: { width: 1200, height: 800 } });
    tab.on("pageerror", (error) => console.log(channel, "PAGEERROR", String(error)));
    tab.on("console", (message) => console.log(channel, "CONSOLE", message.text()));
    for (const name of ["without", "with"]) {
        await tab.goto(new URL(`../shots/${name}.html`, import.meta.url).href);
        await tab.waitForFunction(() => document.getElementById("s").textContent !== "");
        await tab.screenshot({ path: `shots/${channel}-${name}.png`, fullPage: true });
        console.log(channel, browser.version(), await tab.textContent("#s"));
    }
    await browser.close();
}
