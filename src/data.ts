export const channels = {
  Facebook: "https://www.facebook.com/share/195jtHhNia/?mibextid=wwXIfr",
  Viber: "viber://chat?number=%2B66809381031",
  TikTok: "https://www.tiktok.com/@aungthetmin",
  LINE: "https://line.me/ti/p/b7gb_q5kgT",
  WhatsApp: "https://wa.me/66990724347",
};
export const whatsapp = (message?: string) =>
  channels.WhatsApp + (message ? `?text=${encodeURIComponent(message)}` : "");
export const serviceMessage =
  "Hello AA Coffee Machine Solution, I would like to inquire about your coffee machine installation, maintenance, or repair services.";
export const wholesaleMessage =
  "Hello AA Coffee Machine Solution, I'm interested in your wholesale coffee equipment solutions. Could you please share your product catalog and wholesale pricing?";
export const photos = {
  hero: "/images/hero.jpg",
  machine: "/images/machine.jpg",
  espresso: "/images/espresso.jpg",
  grinder: "/images/grinder.jpg",
  service: "/images/service.jpg",
  home: "/images/home.jpg",
  cafe: "/images/cafe.jpg",
};
export const communityPhotos = [
  {
    image: "/images/events/coffee-tasting-experience.jpeg",
    title: "Coffee Testing Experience Event",
    alt: "A group gathers for a coffee tasting experience.",
  },
  {
    image: "/images/events/coffee-community-gathering.jpeg",
    title: "PHMA Latte Art Tournament 2025",
    alt: "Coffee enthusiasts pose together at a community gathering.",
  },
  {
    image: "/images/events/barista-community.jpeg",
    title: "PHMA “Wing Of The Night” Latte Art Battle 2026",
    alt: "Baristas and coffee enthusiasts pose together at an event.",
  },
  {
    image: "/images/events/coffee-event-group.jpeg",
    title: "Steam & Art Night Latte Art Battle 2026",
    alt: "A group of coffee event attendees gathers for a photo.",
  },
  {
    image: "/images/events/coffee-workshop-gathering.jpeg",
    title: "Steam & Art Night Latte Art Battle 2026",
    alt: "Workshop attendees gather inside a coffee shop.",
  },
  {
    image: "/images/events/espresso-demonstration.jpeg",
    title: "Steam & Art Night Latte Art Battle 2026",
    alt: "A coffee equipment demonstration takes place at an espresso machine.",
  },
];

export const clientLogos = [
  {
    name: "မြန်မာ မိတ်ရင်း စားသောက်ဆိုင်",
    logo: "/images/clients/myanmar-mit-yin.webp",
  },
  { name: "Cafe Farmhouse", logo: "/images/clients/cafe-farmhouse.webp" },
  { name: "Aung Bo Cake", logo: "/images/clients/aung-bo-cake.webp" },
  { name: "Dandelion Cafe", logo: "/images/clients/dandelion-cafe.webp" },
  {
    name: "Swimming Rabbit Coffee House",
    logo: "/images/clients/swimming-rabbit.webp",
  },
  { name: "Cafe Bloom", logo: "/images/clients/cafe-bloom.webp" },
  { name: "Artisan", logo: "/images/clients/artisan.webp" },
  { name: "Donuts King", logo: "/images/clients/donuts-king.webp" },
  { name: "Oh My Coffee", logo: "/images/clients/oh-my-coffee.webp" },
  {
    name: "AGC Development Center",
    logo: "/images/clients/agc-development-center.webp",
  },
  {
    name: "What’s Sweet Bakery",
    logo: "/images/clients/whats-sweet-bakery.webp",
  },
  { name: "Autumn Oo Coffee & Drink", logo: "/images/clients/autumn-oo.webp" },
  { name: "Daily Dose Coffee", logo: "/images/clients/daily-dose-coffee.jpeg" },
  { name: "Drink Then Plan", logo: "/images/clients/drink-then-plan.jpeg" },
];

export const categories = [
  {
    name: "New Coffee Machines",
    short: "New machines",
    id: "new",
    image: "/images/products/linea-front.webp",
    description: "Built for your next chapter.",
  },
  {
    name: "Coffee Grinders",
    short: "Grinders",
    id: "grinders",
    image: "/images/products/anfim-alba.webp",
    description: "A focused selection. Precision in every particle.",
  },
];
export type Product = {
  id: string;
  brand: string;
  model: string;
  category: string;
  image: string;
  gallery: string[];
  colorOptions?: string[];
  specs: string;
  type: string;
  budget: number;
  description: string;
};
export const products: Product[] = [
  {
    id: "linea-classic-s",
    brand: "La Marzocco",
    model: "Linea Classic S AV",
    category: "new",
    image: "/images/products/linea-front.webp",
    gallery: [
      "/images/products/linea-front.webp",
      "/images/products/linea-angle.webp",
      "/images/products/linea-back.webp",
    ],
    specs: "2 groups · Dual boiler · Volumetric",
    type: "Commercial",
    budget: 3,
    description:
      "The two-group Linea Classic S AV pairs programmable volumetric dosing with separate brew and steam boilers for repeatable café service.",
  },
  {
    id: "appia-life",
    brand: "Nuova Simonelli",
    model: "Appia Life",
    category: "new",
    image: "/images/products/appia-life-white-1.jpg",
    gallery: [
      "/images/products/appia-life-white-1.jpg",
      "/images/products/appia-life-white-2.jpg",
      "/images/products/appia-life-white-3.png",
      "/images/products/appia-angle.webp",
      "/images/products/appia-side.webp",
      "/images/products/appia-life-black-1.jpg",
      "/images/products/appia-life-black-2.webp",
      "/images/products/appia-life-black-3.jpeg",
    ],
    colorOptions: ["White", "Red", "Black"],
    specs: "2 groups · Volumetric · Commercial",
    type: "Commercial",
    budget: 2,
    description:
      "The two-group volumetric Appia Life lets baristas program shot volumes for repeatable café service. Confirm your preferred finish and group height with our team.",
  },
  {
    id: "linea-pb",
    brand: "La Marzocco",
    model: "Linea PB AV",
    category: "new",
    image: "/images/products/linea-pb-front.webp",
    gallery: [
      "/images/products/linea-pb-front.webp",
      "/images/products/linea-pb-angle.webp",
      "/images/products/linea-pb-av-supplied.jpg",
    ],
    specs: "2 groups shown · Dual boiler · Volumetric dosing",
    type: "Commercial",
    budget: 3,
    description:
      "The Linea PB AV has programmable shot volumes, built-in shot timers, and separate brew and steam boilers. The reference photos show the two-group configuration.",
  },
  {
    id: "linea-mini",
    brand: "La Marzocco",
    model: "Linea Mini R",
    category: "new",
    image: "/images/products/linea-mini-front.webp",
    gallery: [
      "/images/products/linea-mini-front.webp",
      "/images/products/linea-mini-angle.webp",
      "/images/products/linea-mini-r-supplied.png",
    ],
    specs: "1 group · Dual boiler · Home",
    type: "Home",
    budget: 2,
    description:
      "The redesigned Linea Mini pairs independent brew and steam boilers with a paddle interface, a built-in shot timer, and adjustable pre-infusion. Ask which finishes can be sourced.",
  },
  {
    id: "gs3-av",
    brand: "La Marzocco",
    model: "GS 3 AV",
    category: "new",
    image: "/images/products/gs3-av-front.webp",
    gallery: [
      "/images/products/gs3-av-front.webp",
      "/images/products/gs3-av-angle.webp",
      "/images/products/gs3-av-back.webp",
    ],
    specs: "1 group · Dual boiler · Volumetric",
    type: "Home",
    budget: 3,
    description:
      "The automatic volumetric GS 3 uses programmable shot volumes for repeatable espresso at home. Separate brew and steam boilers let you brew and steam at the same time.",
  },
  {
    id: "gs3-mp",
    brand: "La Marzocco",
    model: "GS 3 MP",
    category: "new",
    image: "/images/products/gs3-mp-front.webp",
    gallery: [
      "/images/products/gs3-mp-front.webp",
      "/images/products/gs3-mp-angle.webp",
      "/images/products/gs3-mp-back.webp",
    ],
    specs: "1 group · Dual boiler · Manual paddle",
    type: "Home",
    budget: 3,
    description:
      "The manual paddle GS 3 gives you hands-on control over water flow and pressure during extraction. It’s suited to home baristas who want to adjust how each shot develops.",
  },
  {
    id: "conti-mc-ultima",
    brand: "Conti",
    model: "MC Ultima",
    category: "new",
    image: "/images/products/conti-ultima.webp",
    gallery: [
      "/images/products/conti-ultima.webp",
      "/images/products/conti-ultima-detail.webp",
    ],
    specs: "2 groups shown · Multi-boiler · Commercial",
    type: "Commercial",
    budget: 3,
    description:
      "Conti’s flagship multi-boiler machine features a steam lever that lets baristas vary steam output. Ask which group configurations and finishes can be sourced.",
  },
  {
    id: "conti-monte-carlo",
    brand: "Conti",
    model: "Monte Carlo",
    category: "new",
    image: "/images/products/conti-monte-carlo.webp",
    gallery: [
      "/images/products/conti-monte-carlo.webp",
      "/images/products/conti-monte-carlo-detail.webp",
    ],
    specs: "2 groups shown · Multi-boiler · Soft pre-infusion",
    type: "Commercial",
    budget: 3,
    description:
      "A commercial multi-boiler machine with soft pre-infusion, separate group controls, and a diagnostic touchscreen for the barista.",
  },
  {
    id: "conti-ngc",
    brand: "Conti",
    model: "NGC",
    category: "new",
    image: "/images/products/conti-ngc.webp",
    gallery: [
      "/images/products/conti-ngc.webp",
      "/images/products/conti-ngc-white.webp",
    ],
    specs: "2 groups shown · Volumetric · Guided cleaning",
    type: "Commercial",
    budget: 2,
    description:
      "Also styled NG-C by Conti, this machine combines volumetric dosing with thermosiphon heating and guided cleaning. Confirm group height and finish when requesting a quote.",
  },
  {
    id: "conti-x-one",
    brand: "Conti",
    model: "X-One",
    category: "new",
    image: "/images/products/conti-x-one.webp",
    gallery: [
      "/images/products/conti-x-one.webp",
      "/images/products/conti-x-one-black.webp",
      "/images/products/conti-x-one-red.webp",
    ],
    specs: "2 groups shown · PID temperature control · Pre-infusion",
    type: "Commercial",
    budget: 2,
    description:
      "A commercial machine for mid-volume service, with lever-operated steam, programmable pre-infusion, and a display for service and cleaning reminders.",
  },
  {
    id: "conti-x-one-tci",
    brand: "Conti",
    model: "X-One TCI",
    category: "new",
    image: "/images/products/conti-x-one-tci.webp",
    gallery: [
      "/images/products/conti-x-one-tci.webp",
      "/images/products/conti-x-one-tci-black.avif",
      "/images/products/conti-x-one-tci-red-front.webp",
      "/images/products/conti-x-one-tci-red-rear.png",
      "/images/products/conti-x-one-tci-white-front.png",
      "/images/products/conti-x-one-tci-white-rear.png",
    ],
    colorOptions: ["White", "Black", "Red"],
    specs: "2 groups shown · Flow control · Adjustable hot water",
    type: "Commercial",
    budget: 2,
    description:
      "TCI stands for Temperature Control Improvement. This X-One variant combines PID heating with group-temperature adjustments and an adjustable hot-water temperature. Available in white, black, and red; confirm your preferred color with our team.",
  },
  {
    id: "conti-cc100-1-group",
    brand: "Conti",
    model: "CC100 1 Group",
    category: "new",
    image: "/images/products/conti-cc100-1group.webp",
    gallery: [
      "/images/products/conti-cc100-1group.webp",
      "/images/products/conti-cc100-1group-white-front.avif",
      "/images/products/conti-cc100-1group-white-side.webp",
      "/images/products/conti-cc100-1group-black.avif",
      "/images/products/conti-cc100-1group-red-front.avif",
      "/images/products/conti-cc100-1group-red-side.png",
    ],
    colorOptions: ["White", "Black", "Red"],
    specs: "1 group · PID temperature control · Pre-infusion",
    type: "Commercial",
    budget: 1,
    description:
      "The single-group CC100 is the narrower option for a small commercial counter and is available in white, black, and red. The reference photos include the Tall Cup version; confirm cup clearance, color, and installation requirements with our team.",
  },
  {
    id: "conti-cc100-2-group",
    brand: "Conti",
    model: "CC100 2 Group",
    category: "new",
    image: "/images/products/conti-cc100-2group.webp",
    gallery: [
      "/images/products/conti-cc100-2group.webp",
      "/images/products/conti-cc100-2group-black.webp",
      "/images/products/conti-cc100-2group-red.webp",
    ],
    colorOptions: ["Black", "White", "Red"],
    specs: "2 groups · Standard-width · PID temperature control",
    type: "Commercial",
    budget: 2,
    description:
      "The standard-width two-group CC100 lets baristas brew on both groups and is distinct from the narrower two-group Compact. Available in black, white, and red; confirm cup clearance, preferred color, and electrical requirements.",
  },
  {
    id: "appia-life-compact",
    brand: "Nuova Simonelli",
    model: "Appia Life Compact",
    category: "new",
    image: "/images/products/appia-life-compact-white-1.png",
    gallery: [
      "/images/products/appia-life-compact-white-1.png",
      "/images/products/appia-life-compact.webp",
      "/images/products/appia-life-compact-black-1.avif",
    ],
    colorOptions: ["White", "Red", "Black"],
    specs: "2 groups · Compact footprint · Commercial",
    type: "Commercial",
    budget: 2,
    description:
      "The Compact keeps two brew groups in a narrower cabinet than the standard two-group Appia Life. Confirm whether you need the volumetric or semi-automatic version.",
  },
  {
    id: "appia-life-xt",
    brand: "Nuova Simonelli",
    model: "Appia Life XT",
    category: "new",
    image: "/images/products/appia-life-xt-white-1.jpg",
    gallery: [
      "/images/products/appia-life-xt-white-1.jpg",
      "/images/products/appia-life-xt.webp",
      "/images/products/appia-life-xt-black-1.jpeg",
    ],
    colorOptions: ["White", "Red", "Black"],
    specs: "2 groups shown · Volumetric · TFT display",
    type: "Commercial",
    budget: 2,
    description:
      "The XT pairs volumetric dosing with a TFT display for dose programming, counters, and cleaning settings. Ask which group configurations and finishes can be sourced.",
  },
  {
    id: "casadio-undici-a2",
    brand: "Casadio",
    model: "Undici A2",
    category: "new",
    image: "/images/products/undici-angle.webp",
    gallery: [
      "/images/products/undici-angle.webp",
      "/images/products/undici-back.webp",
    ],
    specs: "2 groups · Automatic volumetric dosing · Commercial",
    type: "Commercial",
    budget: 2,
    description:
      "A two-group commercial espresso machine with programmable volumetric dosing. Confirm whether the standard or Compact configuration is available, along with its dimensions and electrical requirements.",
  },
  {
    id: "bezzera-moda-pid",
    brand: "Bezzera",
    model: "Moda PID Display",
    category: "new",
    image: "/images/products/bezzera-moda-pid.webp",
    gallery: [
      "/images/products/bezzera-moda-pid.webp",
      "/images/products/bezzera-moda-pid-back.webp",
      "/images/products/bezzera-moda-pid-steel-back.png",
      "/images/products/bezzera-moda-pid-white-front.jpg",
      "/images/products/bezzera-moda-pid-white-back.png",
      "/images/products/bezzera-moda-pid-black-front.avif",
      "/images/products/bezzera-moda-pid-green-front.jpg",
      "/images/products/bezzera-moda-pid-green-back.png",
    ],
    colorOptions: ["Stainless Steel", "White", "Black", "Green"],
    specs: "2 groups shown · PID temperature control · Volumetric dosing",
    type: "Commercial",
    budget: 2,
    description:
      "The Moda PID Display lets baristas set each brew group’s temperature independently and program pre-infusion and shot volumes. It is shown in stainless steel, white, black, and green finishes; confirm your preferred color with our team.",
  },
  {
    id: "bezzera-digita",
    brand: "Bezzera",
    model: "Digita",
    category: "new",
    image: "/images/products/bezzera-digita-stainless.jpg",
    gallery: [
      "/images/products/bezzera-digita-stainless.jpg",
      "/images/products/bezzera-digita-red.jpg",
      "/images/products/bezzera-digita-rear.jpeg",
    ],
    colorOptions: ["Stainless Steel", "Red"],
    specs: "2 groups · Digital display · Commercial",
    type: "Commercial",
    budget: 2,
    description:
      "A two-group commercial espresso machine with a digital display, shown in stainless steel and red finishes. Confirm the dosing configuration, electrical requirements, and availability with our team.",
  },
  {
    id: "bezzera-otto",
    brand: "Bezzera",
    model: "Otto",
    category: "new",
    image: "/images/products/bezzera-otto-white-compact-1.jpg",
    gallery: [
      "/images/products/bezzera-otto-white-compact-1.jpg",
      "/images/products/bezzera-otto-red-compact-1.png",
      "/images/products/bezzera-otto-black-front.avif",
      "/images/products/bezzera-otto-stainless-1.jpg",
    ],
    colorOptions: ["Stainless Steel", "White", "Black", "Red"],
    specs: "2 groups · Electrically heated groups · DE version shown",
    type: "Commercial",
    budget: 2,
    description:
      "A compact two-group espresso machine with heated groups and a copper boiler. The DE version shown has programmable dosing; ask about the manual PM version if you prefer to stop shots by hand.",
  },
  {
    id: "gemilai-g3200f",
    brand: "Gemilai",
    model: "G3200F",
    category: "new",
    image: "/images/products/gemilai-g3200f.webp",
    gallery: [
      "/images/products/gemilai-g3200f.webp",
      "/images/products/gemilai-g3200f-white.png",
    ],
    colorOptions: ["Black", "White"],
    specs: "1 group · Semi-automatic · Steam wand",
    type: "Commercial",
    budget: 1,
    description:
      "A single-group espresso machine with a steam wand for milk drinks, available in black and white. Confirm your preferred color and the electrical and water connection requirements when requesting a quote.",
  },
  {
    id: "mazzer-super-jolly-v-up",
    brand: "Mazzer",
    model: "Super Jolly V Up",
    category: "grinders",
    image: "/images/products/mazzer-super-jolly-v-up.webp",
    gallery: [
      "/images/products/mazzer-super-jolly-v-up.webp",
      "/images/products/mazzer-super-jolly-v-up-back.webp",
      "/images/products/mazzer-super-jolly-v-up-white-front.avif",
      "/images/products/mazzer-super-jolly-v-up-white-rear.avif",
    ],
    colorOptions: ["Black", "White"],
    specs: "64 mm flat burrs · Stepless adjustment · Programmable dosing",
    type: "Grinder",
    budget: 2,
    description:
      "The electronic Super Jolly V Up combines stepless grind adjustment with programmable doses and a portafilter holder for hands-free grinding. It is available in black and white; confirm your preferred color with our team.",
  },
  {
    id: "typhoon-s70",
    brand: "Typhoon",
    model: "S70",
    category: "grinders",
    image: "/images/products/typhoon-s70.webp",
    gallery: [
      "/images/products/typhoon-s70.webp",
      "/images/products/typhoon-s70-detail.webp",
    ],
    specs: "Timed dosing · Two dose presets · Portafilter holder",
    type: "Grinder",
    budget: 1,
    description:
      "An on-demand espresso grinder with two timed dose settings. Ask which S70 revision and finishes can be sourced before choosing a configuration.",
  },
  {
    id: "typhoon-a80",
    brand: "Typhoon",
    model: "A80",
    category: "grinders",
    image: "/images/products/typhoon-a80.webp",
    gallery: [
      "/images/products/typhoon-a80.webp",
      "/images/products/typhoon-a80-black.webp",
    ],
    specs: "64 mm burrs · Timed dosing · Portafilter holder",
    type: "Grinder",
    budget: 1,
    description:
      "An on-demand grinder with 64 mm burrs and timer-based dosing into the portafilter. The reference photos show the white and black finishes.",
  },
  {
    id: "mahlkonig-e80w-gbs",
    brand: "Mahlkönig",
    model: "E80W Grind-by-Sync",
    category: "grinders",
    image: "/images/products/mahlkonig-e80w-gbs.webp",
    gallery: [
      "/images/products/mahlkonig-e80w-gbs.webp",
      "/images/products/mahlkonig-e80w-gbs-front.webp",
    ],
    specs: "80 mm steel burrs · Grind-by-Weight · Sync compatible",
    type: "Grinder",
    budget: 3,
    description:
      "The E80W doses by weight and can coordinate grind adjustments with a compatible espresso machine via Mahlkönig’s Sync System. Confirm compatibility with your machine before ordering.",
  },
  {
    id: "eureka-firenze-75",
    brand: "Eureka",
    model: "Firenze 75",
    category: "grinders",
    image: "/images/products/eureka-firenze-75.webp",
    gallery: [
      "/images/products/eureka-firenze-75.webp",
      "/images/products/eureka-firenze-75-detail.webp",
    ],
    specs: "75 mm flat burrs · Touchscreen · Three programmable doses",
    type: "Grinder",
    budget: 2,
    description:
      "The Firenze 75 is the 75 mm commercial model in Eureka’s Firenze range. The touchscreen allows baristas to program three doses and grind continuously when needed.",
  },
  {
    id: "anfim-alba",
    brand: "Anfim",
    model: "Alba",
    category: "grinders",
    image: "/images/products/anfim-alba.webp",
    gallery: [
      "/images/products/anfim-alba.webp",
      "/images/products/anfim-alba-detail.webp",
    ],
    specs: "80 mm burrs · Stepless adjustment · Touchscreen",
    type: "Grinder",
    budget: 2,
    description:
      "A commercial espresso grinder for busy counters, with a 3.5-inch touchscreen and stepless grind-size adjustment. This is the standard Alba, not the Alba Grind-by-Weight.",
  },
  {
    id: "heycafe-hc-880-lab",
    brand: "HeyCafé",
    model: "HC-880 LAB",
    category: "grinders",
    image: "/images/products/heycafe-hc-880-lab.webp",
    gallery: [
      "/images/products/heycafe-hc-880-lab.webp",
      "/images/products/heycafe-hc-880-lab-white.webp",
    ],
    specs: "84 mm flat burrs · Stepless adjustment · Bag or container grinding",
    type: "Grinder",
    budget: 2,
    description:
      "A shop grinder with hardened steel burrs and a chute for grinding directly into a bag or container. It’s suited to retail bean orders rather than dosing espresso shots into a portafilter.",
  },
];
export const services = [
  {
    title: "Installation & Setup",
    text: "From water connections to your first extraction. Get your machine set up correctly, with practical guidance for your team.",
  },
  {
    title: "Preventive Maintenance",
    text: "Keep your equipment running smoothly with planned servicing, cleaning, and component checks tailored to your workflow.",
  },
  {
    title: "Repair & Troubleshooting",
    text: "Thoughtful diagnostics and clear repair recommendations to help get your equipment back to work.",
  },
  {
    title: "Technical Consultation",
    text: "Expert guidance on equipment selection, capacity, water quality, and building an efficient coffee station.",
  },
];
