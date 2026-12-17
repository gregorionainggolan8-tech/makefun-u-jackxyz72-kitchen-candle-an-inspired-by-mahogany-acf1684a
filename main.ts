import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Dark Woods & Frosted Lavender — an original candle inspired by Mahogany Teakwood's public notes, not its proprietary formula.

Makes one 240 ml jar (7.5 cm across). Weigh 185 g soy container wax (Golden Brands 464) plus 17 g fragrance, a 9.2% load: 6 g rich mahogany, 6 g black teakwood, 3 g dark oak and 2 g frosted lavender fragrance oils. The woods form the base; lavender is a cool top note. Wick: one pre-tabbed CD-14 cotton wick, sized for a 7.5 cm soy jar.

1. Stick the wick centred in the clean, dry jar; hold it upright with a clothespin.
2. Melt the wax in a jug set in simmering water (double boiler, never direct heat) to 82°C.
3. Off the heat at 80°C, add all 17 g fragrance and stir slowly 2 minutes so it binds.
4. Cool to 58°C and pour slowly into the jar; recentre the wick.
5. Leave undisturbed 24 hours, then lid and cure 14 days before first lighting.

Safety: trim the wick to 5 mm before every burn, burn at most 4 hours, and never leave it unattended.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
