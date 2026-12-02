// u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5
// Writes the five-pound banana cake recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Five-pound banana cake: 1 lb (454 g) each of flour, butter, sugar, eggs (about 9 large) and very ripe bananas (about 3 medium, peeled and mashed). Cream the butter and sugar until pale, beat in the eggs one at a time, fold in the bananas, then fold in the flour. Pour into a greased 9x5-inch loaf pan. Bake at 350°F (175°C) for 55–65 minutes, until a skewer comes out clean and the top springs back. Cool 10 minutes in the pan. The crumb stays moist for days and the kitchen smells like caramelised banana. Variations: brown the butter first and fold in toasted walnuts; or stir in dark chocolate chips and a spoonful of espresso.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!ENTRY.trim()) throw new Error("entry text must not be empty");
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
