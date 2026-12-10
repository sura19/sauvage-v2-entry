import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sauvage at Home — test it small, then scale up (original inspired-by formula, not Dior's). TRIAL VIAL, 5 mL, ~15%: into a 5 mL amber vial put 3 drops ambroxan 10% in alcohol and 2 drops vanilla absolute — the salty-amber base. Heart: 3 drops lavender, 2 drops Sichuan pepper oil, 1 drop star anise (anise shouts above 1 drop, count it). Top last, it evaporates first: 5 drops Calabrian bergamot FCF. Seal; rest the concentrate 48 h, then fill to 5 mL with perfumer's alcohol. Macerate 3 weeks cool and dark, shaking daily in week 1. Smell at day 7 (sharp, peppery) and day 21 (smooth, blended): too peppery, add 1 drop lavender next time; too flat, 1 drop bergamot. Wear-test a week; if it reads as fresh-spicy Sauvage, scale the same drops ×6 into a 30 mL bottle. Safety: patch-test one diluted drop on the inner forearm, wait 24 h. Alcohol is flammable — no flame, mix with ventilation. FCF bergamot is sun-safe; non-FCF bergamot is phototoxic. Store cool, dark, labelled, away from children.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
