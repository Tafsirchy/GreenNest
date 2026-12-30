export const CARE_PILLARS = [
  {
    id: "watering",
    title: "Mindful Watering",
    summary: "Check soil depth, not the calendar. Most houseplants fail from suffocated roots rather than thirst.",
    rules: [
      "Test 2 inches below the surface with a dry finger before reaching for the watering can.",
      "Always pour until water exits the drainage hole, then empty the saucer after 10 minutes.",
      "Slow your schedule by 30–50% during cooler, shorter winter days.",
    ],
  },
  {
    id: "light",
    title: "Reading Indoor Light",
    summary: "Light intensity drops dramatically just six feet back from a window—match the plant to the spot.",
    rules: [
      "Bright indirect light casts a soft, blurred shadow across the room.",
      "Rotate pots 90 degrees every two weeks so foliage grows upright instead of leaning.",
      "Low-light tolerant plants survive dim rooms, yet still need ambient daylight to grow.",
    ],
  },
  {
    id: "soil",
    title: "Soil & Repotting",
    summary: "Healthy roots need oxygen pockets just as much as moisture.",
    rules: [
      "Repot only when roots circle the drainage holes or soil dries within 48 hours.",
      "Step up just 1–2 inches in pot diameter—oversized pots trap excess moisture.",
      "Refresh compacted mixes in spring with perlite and bark for steady aeration.",
    ],
  },
  {
    id: "fertilizing",
    title: "Seasonal Feeding",
    summary: "Feed when plants are actively unfurling new leaves, and rest them through winter dormancy.",
    rules: [
      "Apply balanced liquid fertilizer at half strength every 4 weeks from April to September.",
      "Always water plain first so nutrients never burn dry roots.",
      "Skip fertilizer for 6 weeks after repotting into fresh nutrient-rich soil.",
    ],
  },
  {
    id: "humidity",
    title: "Humidity & Airflow",
    summary: "Tropical foliage thrives around 45–60% relative humidity with gentle room circulation.",
    rules: [
      "Cluster humidity lovers like Calatheas and Ferns together to create a natural microclimate.",
      "Keep all indoor plants away from direct AC blasts and dry radiator heat.",
      "Dust broad leaves monthly with a damp microfiber cloth so pores absorb light cleanly.",
    ],
  },
];

export const DIAGNOSTIC_SYMPTOMS = [
  {
    id: "yellow-leaves",
    label: "Yellowing Lower Leaves",
    urgency: "Common · Fixable",
    likelyCauses: [
      "Soggy soil staying wet too long between waterings",
      "Pot lacks a working drainage hole or sits in standing saucer water",
      "Sudden drop in light after moving away from a window",
    ],
    steps: [
      "Check moisture 2 inches deep—pause watering until the top half of the pot dries.",
      "Inspect roots if soil smells sour; trim mushy brown roots and repot in airy mix.",
      "Snip fully yellow leaves cleanly at the base so energy returns to healthy growth.",
    ],
    recommendedPlantIds: [1, 3, 6],
  },
  {
    id: "crispy-tips",
    label: "Brown Crispy Leaf Tips",
    urgency: "Mild · Environment",
    likelyCauses: [
      "Dry indoor air from heating or air conditioning (< 35% humidity)",
      "Mineral salt buildup from hard tap water (especially Peace Lilies & Calatheas)",
      "Inconsistent watering cycles swinging from bone-dry to flooded",
    ],
    steps: [
      "Switch to filtered, distilled, or overnight-rested water.",
      "Move the pot at least 4 feet away from heating/cooling vents.",
      "Trim only the dry brown edge following the leaf's natural curve with clean shears.",
    ],
    recommendedPlantIds: [8, 2, 12],
  },
  {
    id: "drooping-stems",
    label: "Drooping or Wilting Stems",
    urgency: "Act Today",
    likelyCauses: [
      "Underwatered rootball that pulled away from the pot edges",
      "Root rot preventing roots from drinking even in wet soil",
      "Cold draft shock near winter glass",
    ],
    steps: [
      "Feel the soil first: if bone dry, bottom-water in a basin for 25 minutes until saturated.",
      "If soil is wet while leaves wilt, unpot immediately to inspect for soft dark roots.",
      "Keep foliage in steady 65–78°F room temperatures away from cracked windows.",
    ],
    recommendedPlantIds: [2, 6, 16],
  },
  {
    id: "pests",
    label: "Sticky Residue or Fine Webbing",
    urgency: "Isolate Immediately",
    likelyCauses: [
      "Spider mites thriving in warm, dry corners (fine webbing under leaves)",
      "Mealybugs or scale insects hiding along stem joints (white cottony spots)",
      "Fungus gnats breeding in constantly wet topsoil",
    ],
    steps: [
      "Isolate the plant immediately so neighboring foliage stays protected.",
      "Rinse foliage under lukewarm gentle shower spray, focusing on leaf undersides.",
      "Wipe stems with diluted insecticidal soap or neem oil weekly for 3 consecutive weeks.",
    ],
    recommendedPlantIds: [1, 3, 4],
  },
  {
    id: "slow-growth",
    label: "Stalled or Leggy Growth",
    urgency: "Seasonal Check",
    likelyCauses: [
      "Insufficient daylight causing stems to stretch toward the nearest window",
      "Rootbound pot with exhausted nutrients",
      "Normal autumn/winter rest phase (not a sickness)",
    ],
    steps: [
      "Shift 2–4 feet closer to a bright east or south-facing window.",
      "In spring or summer, resume monthly diluted liquid feeding.",
      "Prune overly stretched trailing stems to encourage bushier crown growth.",
    ],
    recommendedPlantIds: [6, 7, 11],
  },
  {
    id: "moldy-soil",
    label: "White Fuzz on Topsoil",
    urgency: "Easy Fix",
    likelyCauses: [
      "Harmless saprophytic soil fungus fed by damp topsoil and low airflow",
      "Organic potting mix staying continuously wet in dim light",
    ],
    steps: [
      "Scrape away the top half-inch of fuzzy soil and replace with fresh dry mix.",
      "Let the topsoil dry completely between waterings and crack a window for airflow.",
      "Dust a light pinch of ground cinnamon over the surface as a natural antifungal.",
    ],
    recommendedPlantIds: [1, 4, 14],
  },
];
