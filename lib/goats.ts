export interface GoatBreed {
  id: number;
  name: string;
  slug: string;
  image: string;
  tag: string;
  weight: string;
  age: string;
  teeth: string;
  diet: string;
  desc: string;
}

export const GOATS: GoatBreed[] = [
  {
    id: 1,
    name: "Barbari Bakra",
    slug: "barbari-bakra",
    image: "/bakray/Barbari-Bakra.png",
    tag: "Premium Stock",
    weight: "35 - 40 kg",
    age: "12-14 Months",
    teeth: "2 Teeth (Do Danda)",
    diet: "Organic Grains & Fodder",
    desc: "The Barbari breed is highly prized for its beautiful appearance and premium meat quality. Raised on a 100% natural diet, this goat is perfect for Aqeeqah or Eid Qurbani.",
  },
  {
    id: 2,
    name: "Beetal Bakra",
    slug: "beetal-bakra",
    image: "/bakray/Beetal-Bakra.png",
    tag: "Top Breeder",
    weight: "60 - 70 kg",
    age: "18 Months",
    teeth: "4 Teeth (Chaugga)",
    diet: "Premium Farm Feed",
    desc: "Known as a majestic Pakistani breed, the Beetal boasts heavy bone structure, high milk lineage, and excellent meat yield for Qurbani and family gatherings.",
  },
  {
    id: 3,
    name: "Boer Bakra",
    slug: "boer-bakra",
    image: "/bakray/Boer-Bakra.png",
    tag: "Heavy Weight",
    weight: "80 - 90 kg",
    age: "24 Months",
    teeth: "4 Teeth (Chaugga)",
    diet: "High-Protein Diet",
    desc: "The Boer goat is the ultimate meat breed. Originating from South Africa, our locally raised Boers offer massive size and extraordinary health.",
  },
  {
    id: 4,
    name: "Rajanpuri Bakra",
    slug: "rajanpuri-bakra",
    image: "/bakray/Rajanpuri-Bakra.png",
    tag: "Eid Special",
    weight: "45 - 55 kg",
    age: "16 Months",
    teeth: "2 Teeth (Do Danda)",
    diet: "Natural Pasture",
    desc: "A flawless pure white coat and long ears make the Rajanpuri a customer favorite for Eid. Highly active and impeccably healthy.",
  },
  {
    id: 5,
    name: "Makhi Cheeni Bakra",
    slug: "makhi-cheeni-bakra",
    image: "/bakray/Makhi-Cheena-Bakra.png",
    tag: "Spotted Beauty",
    weight: "40 - 50 kg",
    age: "14 Months",
    teeth: "2 Teeth (Do Danda)",
    diet: "Organic Fodder",
    desc: "Famous for its beautiful speckled 'Makhi Cheeni' coat, this breed is striking in appearance and yields exceptionally tender meat.",
  },
  {
    id: 6,
    name: "Nuqri Bakra",
    slug: "nuqri-bakra",
    image: "/bakray/Nuqri-Bakra.png",
    tag: "Pure White",
    weight: "40 - 45 kg",
    age: "12 Months",
    teeth: "2 Teeth (Do Danda)",
    diet: "Natural Fodder",
    desc: "Nuqri goats are prized for their stunning pure white skin and pinkish noses. A premium choice that stands out in any herd.",
  },
  {
    id: 7,
    name: "Teddy Bakra",
    slug: "teddy-bakra",
    image: "/bakray/Teddi-Bakra.png",
    tag: "Compact Size",
    weight: "25 - 30 kg",
    age: "10 Months",
    teeth: "Milk Teeth (Kheera)",
    diet: "Soft Greens",
    desc: "Compact, highly active, and quick to mature. The Teddy breed is an excellent, budget-friendly option for Sadqah without compromising on meat quality.",
  },
  {
    id: 8,
    name: "Nagri Bakra",
    slug: "nagri-bakra",
    image: "/bakray/Nagri-Bakra.png",
    tag: "Long Ears",
    weight: "50 - 60 kg",
    age: "16 Months",
    teeth: "2 Teeth (Do Danda)",
    diet: "Farm Grains",
    desc: "Recognizable by their distinctive long ears and robust build, Nagri goats offer great weight and excellent health.",
  },
  {
    id: 9,
    name: "Desi Bakra",
    slug: "desi-bakra",
    image: "/bakray/Desi-Bakra.png",
    tag: "Organic Fed",
    weight: "30 - 35 kg",
    age: "12 Months",
    teeth: "2 Teeth (Do Danda)",
    diet: "Free-Range Grazing",
    desc: "The traditional Desi goat, raised free-range. Known for the most authentic, rich-tasting meat due to their highly active lifestyle.",
  },
  {
    id: 10,
    name: "Gulabi Bakra",
    slug: "gulabi-bakra",
    image: "/bakray/Gulabi-Bakra.png",
    tag: "Rare Breed",
    weight: "60 - 75 kg",
    age: "18 Months",
    teeth: "2 Teeth (Do Danda)",
    diet: "Premium Feed",
    desc: "A highly sought-after breed known for its distinctive pinkish skin and large size. The Gulabi is the pinnacle of luxury livestock.",
  },
  {
    id: 11,
    name: "Rahim Yar Khan Ablak",
    slug: "rahim-yar-khan-ablak",
    image: "/bakray/Ablak-Bakra.png",
    tag: "Ablak Pattern",
    weight: "55 - 65 kg",
    age: "16 Months",
    teeth: "2 Teeth (Do Danda)",
    diet: "Organic Grains",
    desc: "Featuring the stunning Ablak (two-tone) pattern, these goats from Rahim Yar Khan are incredibly healthy and visually striking.",
  },
];

export const GOAT_BY_SLUG: Record<string, GoatBreed> = Object.fromEntries(
  GOATS.map((g) => [g.slug, g])
);
