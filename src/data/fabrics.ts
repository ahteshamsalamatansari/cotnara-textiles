export type FabricCategory = "greige" | "finished" | "custom";

export interface FabricSpec {
  id: string;
  name: string;
  category: FabricCategory;
  stateLabel: string;
  composition: string;
  widthPlaceholder: string;
  gsmPlaceholder: string;
  constructionPlaceholder: string;
  finish: string;
  applications: string;
  rollFormat: string;
  origin: string;
}

/**
 * Representative woven cotton entries aligned with design.md.
 * Dimensional and weight values are structured placeholders pending buyer-confirmed mill specifications.
 */
export const FABRICS: FabricSpec[] = [
  {
    id: "greige-cotton",
    name: "Greige Cotton Sheeting & Base Cloth",
    category: "greige",
    stateLabel: "Loom-State / Greige",
    composition: "100% Cotton",
    widthPlaceholder: "On request (e.g., 44\"–63\")",
    gsmPlaceholder: "Buyer-specified range",
    constructionPlaceholder: "Plain weave — warp & weft per order",
    finish: "Unbleached, loom-state greige",
    applications:
      "Supplied to international dye-houses, rotary/digital printers, and converters for downstream processing.",
    rollFormat: "Standard export rolls · Batch-numbered",
    origin: "India",
  },
  {
    id: "mulmul-muslin",
    name: "Mulmul & Fine Muslin",
    category: "finished",
    stateLabel: "Greige or Finished",
    composition: "100% Combed Cotton",
    widthPlaceholder: "On request (e.g., 44\"–58\")",
    gsmPlaceholder: "Lightweight fine-count range",
    constructionPlaceholder: "Fine open plain weave",
    finish: "Scoured, bleached, or RFD (Ready for Dyeing)",
    applications:
      "Lightweight apparel linings, breathable summer shirting, home textiles, and specialty layering.",
    rollFormat: "Folded lumps or paper-core rolls",
    origin: "India",
  },
  {
    id: "cotton-voile",
    name: "High-Twist Cotton Voile",
    category: "finished",
    stateLabel: "Finished / RFD",
    composition: "100% Cotton",
    widthPlaceholder: "On request (e.g., 44\"–60\")",
    gsmPlaceholder: "Sheer to semi-sheer weight",
    constructionPlaceholder: "Crisp, balanced plain weave",
    finish: "Mercerised, bleached, or solid-dyed to shade",
    applications:
      "Apparel shirting, sheer drapery panels, and soft-hand woven garments for US, UK & Canadian lines.",
    rollFormat: "Export rolls with poly-wrap & bale packing",
    origin: "India",
  },
  {
    id: "cotton-poplin",
    name: "Woven Cotton Poplin",
    category: "finished",
    stateLabel: "Greige or Finished",
    composition: "100% Cotton",
    widthPlaceholder: "On request (e.g., 44\"–60\")",
    gsmPlaceholder: "Medium shirting & suiting range",
    constructionPlaceholder: "Tight plain weave with fine cross-rib",
    finish: "Bleached, piece-dyed, or calendered",
    applications:
      "Structured shirting, uniforms, workwear linings, and crisp wholesale yardage.",
    rollFormat: "Roll-packed · Lot & shade tagged",
    origin: "India",
  },
  {
    id: "cotton-cambric",
    name: "Fine Cotton Cambric",
    category: "finished",
    stateLabel: "Finished / RFD",
    composition: "100% Combed Cotton",
    widthPlaceholder: "On request (e.g., 44\"–58\")",
    gsmPlaceholder: "Light-to-medium balanced weight",
    constructionPlaceholder: "Closely woven high-count plain weave",
    finish: "Smooth calendered, RFD, or optical white",
    applications:
      "Print bases, structured blouses, pocketings, and precision-cut industrial & apparel uses.",
    rollFormat: "Export rolls · Inspection-graded",
    origin: "India",
  },
  {
    id: "custom-loom-runs",
    name: "Custom Reed-Pick & Width Constructions",
    category: "custom",
    stateLabel: "Made to Buyer Spec",
    composition: "100% Cotton (Carded or Combed)",
    widthPlaceholder: "Custom loom width per contract",
    gsmPlaceholder: "Matched to buyer GSM target",
    constructionPlaceholder: "Plain, twill, or custom weave spec",
    finish: "Greige, scoured, RFD, or finished",
    applications:
      "Contract weaving tailored to importer sample swatches, target yarn counts, and repeatable container lots.",
    rollFormat: "Custom roll lengths & export packing list",
    origin: "India",
  },
];

export interface ExportMarket {
  region: string;
  focus: string;
  summary: string;
}

export const EXPORT_MARKETS: ExportMarket[] = [
  {
    region: "United States",
    focus: "Converters, Apparel Makers & Wholesalers",
    summary:
      "Consistent greige base cloth and RFD cotton rolls prepared with commercial invoices, packing lists, and roll-level batch identification.",
  },
  {
    region: "United Kingdom",
    focus: "Shirting Houses, Print Studios & Stockists",
    summary:
      "Fine mulmul, voile, poplin, and cambric qualities dispatched as labelled swatch cards ahead of bulk loom-state or finished runs.",
  },
  {
    region: "Canada",
    focus: "Textile Distributors & Cut-and-Sew Manufacturers",
    summary:
      "Reliable repeat constructions with clear width, finish, and shrinkage documentation supporting seasonal and year-round supply programs.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Yarn Selection & Warp Preparation",
    detail:
      "Matching carded or combed Indian cotton yarn counts to the required fabric hand, strength, and weave density.",
  },
  {
    step: "02",
    title: "Controlled Powerloom Weaving",
    detail:
      "Monitoring reed, pick, and warp tension across the loom width to maintain even selvedges and uniform thread spacing.",
  },
  {
    step: "03",
    title: "Fabric Inspection & Grading",
    detail:
      "Checking loom-state and finished yardage for weave continuity, width stability, and clean batch traceability.",
  },
  {
    step: "04",
    title: "Roll Labelling & Export Packing",
    detail:
      "Each roll is tagged with fabric name, construction, finish, and batch number alongside structured export paperwork.",
  },
];
