export const EXPERTS = [
  {
    id: "exp-1",
    slug: "maya-lin",
    name: "Dr. Maya Lin",
    role: "Indoor Ecology & Air-Purifying Specialist",
    experience: "11 years experience",
    rating: 4.9,
    sessionsCompleted: 640,
    availability: "Mon–Fri · Next slot tomorrow",
    specialties: ["Low-Light Apartments", "Air-Purifying Layouts", "Root Recovery"],
    specialization:
      "Horticultural ecologist specializing in low-light urban apartments, non-toxic pet sanctuaries, and root-health rehabilitation.",
    bio: "Dr. Maya Lin holds a doctorate in urban botany and has helped hundreds of apartment dwellers turn shaded rooms into thriving green retreats without costly grow-light setups.",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "exp-2",
    slug: "mateo-alvarez",
    name: "Mateo Alvarez",
    role: "Light, Soil & Botanical Diagnostics Lead",
    experience: "9 years experience",
    rating: 4.9,
    sessionsCompleted: 510,
    availability: "Tue–Sat · Available today",
    specialties: ["Pest & Fungus Rescue", "Soil Formulation", "Light Mapping"],
    specialization:
      "Data-driven indoor plant diagnostician focused on light-meter planning, custom aroid soil mixes, and rapid recovery for struggling foliage.",
    bio: "Trained in greenhouse agronomy, Mateo translates plant science into simple weekly routines—pinpointing why leaves yellow, curl, or stall before the plant declines.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "exp-3",
    slug: "clara-osei",
    name: "Clara Osei",
    role: "Biophilic Interior Plant Stylist",
    experience: "8 years experience",
    rating: 4.8,
    sessionsCompleted: 430,
    availability: "Wed–Sun · 2 slots left",
    specialties: ["Room Styling", "Statement Trees", "Planter Pairing"],
    specialization:
      "Biophilic interior designer pairing architectural foliage and handcrafted planters to calm living spaces, studios, and home offices.",
    bio: "Clara combines architectural proportion with plant physiology so every room plan looks editorial on day one and still flourishes two years later.",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "exp-4",
    slug: "hannah-lindqvist",
    name: "Hannah Lindqvist",
    role: "Rare Foliage & Propagation Botanist",
    experience: "12 years experience",
    rating: 5.0,
    sessionsCompleted: 590,
    availability: "Mon–Thu · Next slot tomorrow",
    specialties: ["Calatheas & Ferns", "Humidity Microclimates", "Water Propagation"],
    specialization:
      "Conservatory-trained grower guiding collectors through humidity-loving tropicals, stress-free repotting, and propagation setups.",
    bio: "Formerly lead propagator at a botanical conservatory, Hannah demystifies fussier tropicals like Calatheas, Fiddle Leaf Figs, and trailing succulents.",
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
  },
];

export const SESSION_TYPES = [
  {
    id: "quick-check",
    title: "Quick Care Check",
    duration: "20 min · Video or Chat",
    price: 0,
    priceLabel: "Free",
    description: "Light assessment, watering cadence check, and beginner plant matching.",
  },
  {
    id: "plant-rescue",
    title: "Plant Rescue Diagnosis",
    duration: "30 min · Live Video",
    price: 19,
    priceLabel: "$19",
    description: "Targeted diagnosis for yellowing leaves, root rot, pests, or post-repotting shock.",
  },
  {
    id: "home-styling",
    title: "Home Styling Session",
    duration: "45 min · Room Walkthrough",
    price: 29,
    priceLabel: "$29",
    description: "Custom multi-room plant and planter blueprint tailored to your windows and lifestyle.",
  },
];

export const TIME_SLOTS = [
  "10:00 AM",
  "11:30 AM",
  "2:00 PM",
  "4:00 PM",
  "6:00 PM",
];

export function getExpertBySlug(slug) {
  return EXPERTS.find((expert) => expert.slug === slug);
}
