import * as fs from "node:fs";
import * as path from "node:path";

const recipe = `CRUNCHY SATAY NOODLE BOWL — 1 pack Indomie Mi Goreng

Boost: 1 tbsp peanut butter, 1 tsp soy, 1 tsp lime juice, ½ tsp chilli flakes.
Protein: 2 chicken sausages, sliced.
Veg: 60 g shredded cabbage + 1 spring onion.
Egg: 1, soft-boiled 6½ min.
Toppings: 1 tbsp crushed noodles, 1 garlic clove, 1 tsp oil, 1 tsp sesame.

1. Boil water, high; add egg, simmer low 6½ min, chill, peel.
2. Boil 500 ml water, high; cook noodles 2 min, drain, save 3 tbsp water.
3. Medium: fry crushed noodles + garlic in oil 1 min till golden; set aside.
4. Same pan, med-high: sausages 2 min, then cabbage 1 min.
5. Off heat, whisk boost + sachets + saved water; toss noodles 1 min.
6. Serve; top with egg halves, spring onion, crumble, sesame.

Variations: tahini + ½ tsp honey for peanut butter; 50 g kimchi for cabbage.
Tips: 1) 2 min only — noodles finish in the sauce, stay springy. 2) Off-heat sauce keeps peanut butter glossy. 3) Sachet half at a time, taste; lime and chilli do the rest.`;

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log("Wrote /output/entry.txt");
