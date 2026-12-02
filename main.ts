import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pound, One Perfect Banana Cake: a complete five-pound banana cake
// recipe (1 lb each of flour, butter, sugar, eggs and very ripe bananas),
// with two variations and three fail-proof tips. The five pounds of batter
// (about 11 cups) are divided between two greased 9x5-inch loaf pans, so
// neither pan overflows and the 55-65 minute bake stays honest.
const RECIPE =
  "Five-pound banana cake: 1 lb (454 g) each of flour, butter, sugar, eggs (about 9 large) and very ripe bananas (about 3 medium, peeled and mashed). Cream the butter and sugar until pale, beat in the eggs one at a time, fold in the bananas, then fold in the flour. Divide between two greased 9x5-inch loaf pans. Bake at 350°F (175°C) for 55–65 minutes, until a skewer comes out clean and the top springs back. Cool 10 minutes in the pans. The crumb stays moist for days and the kitchen smells like caramelised banana. Tips: use black-spotted bananas for the strongest flavour; stop folding once the flour disappears, so the crumb stays tender; tap the pans once to pop air pockets, so the loaves rise evenly. Variations: brown the butter first and fold in toasted walnuts; or stir in dark chocolate chips and a spoonful of espresso.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
