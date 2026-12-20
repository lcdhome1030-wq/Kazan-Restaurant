export const RESTAURANT = {
  name: 'Kazan Kebab Restaurant',
  shortName: 'Kazan Kebab',
  tagline: 'Central Asian & Uzbek Cuisine',
  address: '1220 Richards St',
  cityStateZip: 'Joliet, IL 60433',
  fullAddress: '1220 Richards St, Joliet, IL 60433',
  phoneDisplay: '(551) 786-9980',
  phoneHref: '+15517869980',
  hours: 'Monday – Sunday · 9:00 AM – 11:00 PM',
  facebookUrl: 'https://www.facebook.com/kazankebabrestaurant/',
  mapsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=1220+Richards+St+Joliet+IL+60433',
};

// Every asset is a unique local high-resolution photograph in /src/assets/images/
export const IMAGES = {
  kazanKebab: '/src/assets/images/kazan_kebab_dish_1797796607166.jpg',
  plov: '/src/assets/images/kazan_hero_plov_1797796236763.jpg',
  manti: '/src/assets/images/kazan_manti_dumplings_1797796237325.jpg',
  lagman: '/src/assets/images/kazan_lagman_soup_1797796238485.jpg',
  ganFan: '/src/assets/images/kazan_gan_fan_1797796608755.jpg',
  mastava: '/src/assets/images/kazan_mastava_soup_1797796609168.jpg',
  shurpa: '/src/assets/images/kazan_shurpa_soup_1797796609610.jpg',
  dolma: '/src/assets/images/kazan_dolma_1797796611702.jpg',
  samsa: '/src/assets/images/kazan_samsa_non_1797796235774.jpg',
  napoleon: '/src/assets/images/kazan_napoleon_slice.jpg',
  medovik: '/src/assets/images/kazan_medovik_slice.jpg',
  shashlik: '/src/assets/images/kazan_shashlik_skewers_1797796235881.jpg',
  interiorTea: '/src/assets/images/kazan_interior_tea_1797796236764.jpg',
};

export type MenuCategoryId =
  | 'all'
  | 'mains'
  | 'soups'
  | 'starters'
  | 'desserts';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'all', label: 'All Dishes' },
  { id: 'mains', label: 'Rice, Noodles & Mains' },
  { id: 'soups', label: 'Traditional Soups' },
  { id: 'starters', label: 'Dumplings & Pastries' },
  { id: 'desserts', label: 'Desserts' },
];

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  /** Regional delivery-listing estimate in USD, or null when unverified */
  price: number | null;
  priceNote?: string;
  description: string;
  dietary?: string;
  image: string;
  alt: string;
  objectPosition?: string;
}

// 11 requested dishes — each paired with its own completely unique photograph
export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'kazan-kebab',
    name: 'Kazan Kebab',
    category: 'mains',
    price: 25.0,
    priceNote: 'Est.',
    description:
      'Tender bone-in lamb and crispy golden potatoes slow-seared inside a heavy cast-iron kazan with cumin, coriander, pickled red onions, and herbs.',
    dietary: 'House Signature · Halal',
    image: IMAGES.kazanKebab,
    alt: 'Sizzling Uzbek Kazan Kebab with braised lamb and golden roasted potatoes in cast iron',
  },
  {
    id: 'uzbek-plov',
    name: 'Uzbek Plov',
    category: 'mains',
    price: 16.65,
    priceNote: 'Est.',
    description:
      'Traditional Central Asian rice pilaf slow-steamed with tender braised meat, sweet julienned carrots, chickpeas, roasted garlic, and pomegranate.',
    dietary: 'Classic Specialty · Halal',
    image: IMAGES.plov,
    alt: 'Steaming Uzbek Plov pilaf with lamb, sweet carrots, chickpeas, and roasted garlic on a Samarkand platter',
  },
  {
    id: 'manti',
    name: 'Manti',
    category: 'starters',
    price: 16.65,
    priceNote: 'Est.',
    description:
      'Handmade pleated steamed Central Asian dumplings filled with spiced meat and sweet onion, topped with cool sour cream, cracked pepper, and herb oil.',
    dietary: 'Hand-Folded Daily · Halal',
    image: IMAGES.manti,
    alt: 'Steamed hand-pleated Uzbek manti dumplings topped with sour cream and fresh dill',
  },
  {
    id: 'lagman',
    name: 'Lagman',
    category: 'mains',
    price: 16.65,
    priceNote: 'Est.',
    description:
      'Thick hand-pulled noodles in a rich aromatic ruby tomato broth with tender diced beef, charred bell peppers, celery, garlic, and cilantro.',
    dietary: 'Halal',
    image: IMAGES.lagman,
    alt: 'Traditional Central Asian hand-pulled beef lagman noodle soup with peppers and herbs',
  },
  {
    id: 'gan-fan',
    name: 'Gan Fan',
    category: 'mains',
    price: null,
    description:
      'Fluffy steamed long-grain white rice paired with savory beef and vibrant stir-fried bell peppers, tomatoes, green beans, and aromatic garlic gravy.',
    dietary: 'Halal',
    image: IMAGES.ganFan,
    alt: 'Uzbek Gan Fan with steamed white rice and glossy beef and vegetable gravy',
  },
  {
    id: 'mastava',
    name: 'Mastava',
    category: 'soups',
    price: null,
    description:
      'Comforting traditional Uzbek rice soup simmered with diced beef, carrots, tomatoes, and warming spices, finished with cool suzma yogurt and fresh dill.',
    dietary: 'Halal',
    image: IMAGES.mastava,
    alt: 'Traditional Uzbek Mastava rice and beef soup garnished with sour cream and fresh dill',
  },
  {
    id: 'shurpa',
    name: 'Shurpa',
    category: 'soups',
    price: null,
    description:
      'Clear golden slow-simmered lamb broth brimming with bone-in meat, hearty potatoes, sweet carrots, chickpeas, red peppers, and garden herbs.',
    dietary: 'Halal · Gluten-Free',
    image: IMAGES.shurpa,
    alt: 'Clear golden Uzbek Shurpa lamb and vegetable soup with whole garlic clove and herbs',
  },
  {
    id: 'dolma',
    name: 'Dolma',
    category: 'starters',
    price: null,
    description:
      'Tender grape leaves tightly rolled around fragrant seasoned meat and rice, served alongside garlic yogurt sauce, lemon wedges, and pomegranate.',
    dietary: 'Halal',
    image: IMAGES.dolma,
    alt: 'Central Asian Dolma stuffed grape leaf rolls with garlic yogurt and pomegranate seeds',
  },
  {
    id: 'samsa',
    name: 'Samsa',
    category: 'starters',
    price: 5.3,
    priceNote: 'Est. each',
    description:
      'Flaky golden multi-layered pastry baked crisp in high heat, generously filled with juicy spiced meat and onion and crowned with sesame and nigella seeds.',
    dietary: 'Baked Fresh · Halal',
    image: IMAGES.samsa,
    alt: 'Golden flaky baked Uzbek samsa pastries topped with sesame and nigella seeds beside non flatbread',
    objectPosition: '38% 58%',
  },
  {
    id: 'napoleon-cake',
    name: 'Napoleon Cake',
    category: 'desserts',
    price: 10.0,
    priceNote: 'Est. slice',
    description:
      'Delicate multi-layer flaky golden puff pastry stacked with silky vanilla bean custard cream and dusted lightly with crisp pastry crumbs.',
    dietary: 'Vegetarian',
    image: IMAGES.napoleon,
    alt: 'Layered flaky Napoleon Cake slice with vanilla custard cream on a ceramic dessert plate',
    objectPosition: '50% 50%',
  },
  {
    id: 'medovik-cake',
    name: 'Medovik Cake',
    category: 'desserts',
    price: null,
    description:
      'Classic golden multi-layer Central Asian honey cake frosted with tangy velvety sour cream, toasted biscuit crumb, wildflower honey drizzle, and walnut.',
    dietary: 'Vegetarian',
    image: IMAGES.medovik,
    alt: 'Multi-layer golden Medovik honey cake slice garnished with walnut and honey drizzle',
    objectPosition: '55% 50%',
  },
];

export interface SignatureHighlight {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export const SIGNATURES: SignatureHighlight[] = [
  {
    title: 'Kazan Kebab',
    subtitle: 'Slow-seared in cast iron',
    description:
      'Tender lamb and crisp golden potatoes braised deeply in aromatic cumin and coriander straight from our heavy kazan cauldron.',
    image: IMAGES.kazanKebab,
    alt: 'Sizzling Uzbek Kazan Kebab with golden potatoes and herbs in a cast-iron skillet',
  },
  {
    title: 'Uzbek Plov',
    subtitle: 'The crown of the table',
    description:
      'Long-grain rice steamed in savory broth with braised meat, sweet carrots, chickpeas, whole roasted garlic, and pomegranate rubies.',
    image: IMAGES.plov,
    alt: 'Authentic Uzbek Plov on a blue-and-ivory Samarkand ceramic platter',
  },
  {
    title: 'Charcoal Shashlik',
    subtitle: 'Live hardwood flame',
    description:
      'Hand-skewered lamb and spiced beef lyulya seared smoky over glowing coals, served with sumac red onions and tangy adjika.',
    image: IMAGES.shashlik,
    alt: 'Uzbek charcoal shashlik and lyulya kebab skewers on a dark stoneware platter',
  },
];

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-plov',
    src: IMAGES.plov,
    alt: 'Uzbek Plov served steaming on a traditional ceramic lyagan platter',
    caption: 'Uzbek Plov (Osh)',
    category: 'Main Dish',
  },
  {
    id: 'gal-kazan',
    src: IMAGES.kazanKebab,
    alt: 'Cast-iron Kazan Kebab with golden potatoes and lamb',
    caption: 'Cast-Iron Kazan Kebab',
    category: 'Signature',
  },
  {
    id: 'gal-shashlik',
    src: IMAGES.shashlik,
    alt: 'Charcoal-grilled lamb shashlik and beef lyulya skewers',
    caption: 'Charcoal Shashlik & Lyulya',
    category: 'From the Grill',
  },
  {
    id: 'gal-tea',
    src: IMAGES.interiorTea,
    alt: 'Ornate Uzbek teapot pouring amber tea inside the warm dining room',
    caption: 'Choynak Tea & Hospitality',
    category: 'Atmosphere',
  },
  {
    id: 'gal-manti',
    src: IMAGES.manti,
    alt: 'Steamed handmade Uzbek manti dumplings with sour cream and chili oil',
    caption: 'Hand-Pleated Manti',
    category: 'Dumplings',
  },
  {
    id: 'gal-lagman',
    src: IMAGES.lagman,
    alt: 'Hand-pulled Central Asian lagman noodles in spiced beef broth',
    caption: 'Hand-Pulled Lagman',
    category: 'Noodles',
  },
  {
    id: 'gal-ganfan',
    src: IMAGES.ganFan,
    alt: 'Uzbek Gan Fan rice topped with beef and bell pepper stir-fry gravy',
    caption: 'Savory Gan Fan',
    category: 'Rice Bowl',
  },
  {
    id: 'gal-mastava',
    src: IMAGES.mastava,
    alt: 'Traditional Mastava rice soup in a Samarkand ceramic bowl',
    caption: 'Traditional Mastava',
    category: 'Soup',
  },
  {
    id: 'gal-shurpa',
    src: IMAGES.shurpa,
    alt: 'Clear golden Uzbek Shurpa lamb and root vegetable soup',
    caption: 'Golden Lamb Shurpa',
    category: 'Soup',
  },
  {
    id: 'gal-dolma',
    src: IMAGES.dolma,
    alt: 'Dolma stuffed grape leaves with garlic yogurt sauce and pomegranate',
    caption: 'Stuffed Grape-Leaf Dolma',
    category: 'Starter',
  },
  {
    id: 'gal-samsa',
    src: IMAGES.samsa,
    alt: 'Flaky sesame-topped Uzbek samsa pastries and stamped non bread',
    caption: 'Tandyr Samsa & Non',
    category: 'Bakery',
  },
  {
    id: 'gal-napoleon',
    src: IMAGES.napoleon,
    alt: 'Layered flaky Napoleon Cake slice with vanilla pastry cream',
    caption: 'Napoleon Cake',
    category: 'Dessert',
  },
  {
    id: 'gal-medovik',
    src: IMAGES.medovik,
    alt: 'Multi-layer golden Medovik honey cake garnished with walnuts',
    caption: 'Medovik Honey Cake',
    category: 'Dessert',
  },
];

export const SPECIAL_OFFERS = [
  {
    label: 'Family Sharing',
    title: 'Weekend Plov & Kebab Feast',
    description:
      'Bring the table together with full sharing trays of Uzbek Plov, Kazan Kebab, samsa, and fresh salads — call ahead to prepare for your group.',
    cta: 'Ask About Trays',
  },
  {
    label: 'Fresh Daily',
    title: 'Handmade Manti, Samsa & Cakes',
    description:
      'Pleated dumplings, flaky baked pastries, and layered Napoleon & Medovik slices are crafted fresh daily. Call early for whole-cake pre-orders.',
    cta: 'Call to Reserve',
  },
  {
    label: 'Private Events',
    title: 'Catering for Joliet Gatherings',
    description:
      'Hosting a wedding, birthday, or community dinner? We prepare authentic Central Asian banquet trays customized for parties of any size.',
    cta: 'Plan Catering',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Cast-Iron Craftsmanship',
    description:
      'Slow cooking in heavy traditional kazans seals deep spice aroma and tender texture into every lamb, beef, and rice dish.',
  },
  {
    title: '100% Halal Ingredients',
    description:
      'We source fresh halal meats, crisp produce, and whole Central Asian spices prepared faithfully without shortcuts.',
  },
  {
    title: 'Handmade Everyday',
    description:
      'From pleated manti and hand-pulled lagman noodles to layered Napoleon and Medovik cakes, our dishes stay true to home kitchens.',
  },
  {
    title: 'Warm Uzbek Hospitality',
    description:
      'Every guest is welcomed like family with generous portions, steaming green tea, and unhurried dining seven days a week.',
  },
];

export const GUEST_REVIEWS = [
  {
    quote:
      'The Uzbek Plov and Kazan Kebab tasted just like home. Generous portions, tender meat, and the samsa came out crisp and piping hot.',
    author: 'Timur K.',
    context: 'Local Diner · Joliet, IL',
  },
  {
    quote:
      'Finally authentic hand-pulled lagman and delicate steamed manti right here in Joliet. The staff welcomed our whole family warmly.',
    author: 'Nargiza M.',
    context: 'Family Dinner Guest',
  },
  {
    quote:
      'We tried the shurpa soup, dolma, and ended with both Napoleon and Medovik cake alongside hot tea. Every single plate was unforgettable.',
    author: 'Daniel R.',
    context: 'Weekend Visit',
  },
];
