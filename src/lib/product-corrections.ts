/**
 * Cards whose name and address stopped matching after the same-price merge.
 * Each line was checked against the photo on the card. Prices and stock are not touched.
 * A new slug is set only when the photo matches the current name and not the old address.
 */
export interface ProductCorrection {
  slug: string;
  name: string;
  /** when set, the card's own earlier photo is put back because the current one shows something else */
  image?: string;
  /** when set, the address changes and the old one redirects here */
  newSlug?: string;
}

export const PRODUCT_CORRECTIONS: ProductCorrection[] = [
  { slug: "dancing-cactus", name: "Dancing Cactus" },
  { slug: "crawling-baby-deluxe", name: "Crawling Baby Deluxe" },
  { slug: "beyblade-chingari", name: "Beyblade Chingari" },
  { slug: "glitter-flake-bottle", name: "Glitter Flake Bottle" },
  { slug: "fan-blocks-small", name: "Fan Blocks (Small)" },
  { slug: "cd-dvd-ohp-marker", name: "CD / DVD / OHP Marker" },
  { slug: "skipping-rope-vf-001", name: "Skipping Rope VF-001" },
  { slug: "safety-pin-small", name: "Safety Pin (small)" },
  { slug: "ear-cotton-buds", name: "Cotton Buds" },
  { slug: "business-game", name: "Business Game" },
  { slug: "gum-synthetic", name: "Gum (Synthetic)" },
  { slug: "document-bag-big", name: "Document Bag (Big)" },
  { slug: "skipping-rope-666", name: "Skipping Rope 666" },
  { slug: "baby-silicon-spoon-2-pcs", name: "Baby Silicon Spoon (2 Pcs)" },
  { slug: "dinosaur-soft-toy", name: "Dinosaur Soft Toy" },
  { slug: "cricket-bat-grip-30", name: "Cricket Bat Grip" },
  { slug: "hathi-bubble-deluxe", name: "Hathi Bubble Deluxe" },
  { slug: "machis-gun-small", name: "Machis Gun Small" },
  { slug: "tennis-ball-local", name: "Tennis Ball (Local)" },
  { slug: "chart-paper-light-colours", name: "Chart Paper (Light Colours)" },
  {
    slug: "self-centering-compass-10",
    name: "Self-centering Compass",
    image: "https://res.cloudinary.com/du7d8xp3u/image/upload/v1795003162/pencilbox/nanb9c36l1zacix2kyki.jpg",
  },
  {
    slug: "scissors-medium",
    name: "Scissors (Medium)",
    image: "https://res.cloudinary.com/du7d8xp3u/image/upload/v1795003152/pencilbox/yasr3me01pozxcnh5v1s.jpg",
  },
  {
    slug: "white-thread",
    name: "White Thread",
    image: "https://res.cloudinary.com/du7d8xp3u/image/upload/v1795003301/pencilbox/ewksvnxtggui00vztkdz.jpg",
  },
  {
    slug: "transparent-tape-35-m-medium",
    name: "Transparent Tape (35 m, medium)",
    image: "https://res.cloudinary.com/du7d8xp3u/image/upload/v1795003076/pencilbox/imji9lqa4ie2l662cwif.jpg",
  },
  {
    slug: "transparent-tape-large",
    name: "Transparent Tape (large)",
    image: "https://res.cloudinary.com/du7d8xp3u/image/upload/v1795003076/pencilbox/imji9lqa4ie2l662cwif.jpg",
  },
  {
    slug: "my-clear-bag-document-bag-small",
    name: "Document Bag",
    image: "https://res.cloudinary.com/du7d8xp3u/image/upload/v1795003816/pencilbox/nu2lmhxunvujhtm5zurj.jpg",
  },
  {
    slug: "rubber-ball-large",
    name: "Rubber Ball (Large)",
    image: "https://res.cloudinary.com/du7d8xp3u/image/upload/v1795004019/pencilbox/fejluuvjmpt3mavyzi67.jpg",
  },
  { slug: "glitter-pen-set", name: "Brush Pen", newSlug: "brush-pen" },
  { slug: "extra-long-eraser", name: "Eraser (Tyre)", newSlug: "eraser-tyre" },
  { slug: "rubber-ball", name: "Whistle", newSlug: "whistle" },
];

export const SLUG_REDIRECTS: Record<string, string> = Object.fromEntries(
  PRODUCT_CORRECTIONS.filter((row) => row.newSlug).map((row) => [row.slug, row.newSlug as string]),
);
