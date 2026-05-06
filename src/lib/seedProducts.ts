import { ProductCategory } from "@/models/Product";

type SeedProduct = {
  name: string;
  price: number;
  images: string[];
  category: ProductCategory;
  description: string;
  isFeatured: boolean;
};

const catalogBoostProducts: SeedProduct[] = [
  {
    name: "Executive Linen Kaftan",
    price: 139,
    images: [
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Premium kaftan set tailored for ceremonies and elegant daily wear.",
    isFeatured: true,
  },
  {
    name: "Soft Workwear Co-ord",
    price: 126,
    images: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Two-piece smart set balancing formal polish with all-day comfort.",
    isFeatured: false,
  },
  {
    name: "Premium Weekend Agbada",
    price: 189,
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1472417583565-62e7bdeda490?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Flowing agbada-inspired silhouette made with modern minimalist finishing.",
    isFeatured: true,
  },
  {
    name: "Urban Office Shirt Pack",
    price: 112,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Pack of premium shirts cut for a modern office-ready silhouette.",
    isFeatured: false,
  },
  {
    name: "Mono Luxe Native Pair",
    price: 154,
    images: [
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Luxe native-inspired pairing with clean cuts and rich fabric texture.",
    isFeatured: false,
  },
  {
    name: "Kids Cargo Safari Set",
    price: 61,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_32ff4c9139225cbcd74d344b993d6489-46cb9239-6a7f-4b45-9c0f-a1ba67c58ef0.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_47b616b40773ae1cb0431606cdecfc7b-008621fa-62d2-4ed2-833b-ffbdabc90a94.png",
    ],
    category: "kids",
    description: "Adventure-themed safari set with utility pockets and breathable fit.",
    isFeatured: true,
  },
  {
    name: "Little Star Street Combo",
    price: 59,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_f0ec724937309ad3c24e812fc6f8f59c-43c1ff10-1588-44c0-9c12-50182a98513a.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_b6b986090c0b11cde6134e4d5e3850ad-88aaa7da-c8ef-4973-ac21-3f08234572d1.png",
    ],
    category: "kids",
    description: "Streetwear-inspired combo with playful graphics and soft jogger shape.",
    isFeatured: false,
  },
  {
    name: "Princess Bow Party Set",
    price: 83,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_14860694399722f9698988479337541e-9fe92d9a-77ed-4b8a-a8c8-98e559c1cbd2.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_651112eb147ba89d083691fe1f7e1463-31b5df3b-2cfd-4760-87f9-2dd0a6a37011.png",
    ],
    category: "kids",
    description: "Occasion-ready bow dress set crafted for birthdays and celebrations.",
    isFeatured: true,
  },
  {
    name: "Mini Denim Bloom Set",
    price: 67,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_3a953969c73b1cdd22bbdb6507104010-b1586505-5943-4ef5-9871-84098ae0e849.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_a5a676441940b002b3e0db24a23b6644-02501527-27b6-4278-b381-54ce62dc5020.png",
    ],
    category: "kids",
    description: "Cute denim and knit blend set with colorful bow accents.",
    isFeatured: false,
  },
  {
    name: "Holiday Floral Twin Set",
    price: 65,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_96cfa46b60037551c97f8a6cbe965ad5-38308491-ce0c-4774-be9f-6e45cb0e19c7.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_ff643adf3aa687571a7928117999c4d3-46dc8631-9f41-4b24-b32d-722eb6abb626.png",
    ],
    category: "kids",
    description: "Fresh floral twin set designed for vacation-ready photos and comfort.",
    isFeatured: false,
  },
  {
    name: "Teen Street Elite Tracksuit",
    price: 129,
    images: [
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Premium tracksuit with street-ready shape and elevated detailing.",
    isFeatured: true,
  },
  {
    name: "Campus Layered Co-ord",
    price: 103,
    images: [
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Layer-friendly two-piece designed for classroom-to-weekend style.",
    isFeatured: false,
  },
  {
    name: "Trendline Cargo Fit",
    price: 95,
    images: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Best-selling cargo fit with neat taper and practical utility pockets.",
    isFeatured: false,
  },
  {
    name: "After Class Knit Duo",
    price: 88,
    images: [
      "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Knit duo with premium softness and relaxed modern proportion.",
    isFeatured: false,
  },
  {
    name: "Teen Motion Weekend Set",
    price: 117,
    images: [
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1521577352947-9bb58764b69a?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Weekend co-ord set with clean lines and trend-forward balance.",
    isFeatured: true,
  },
  {
    name: "Youth Metro Sport Pair",
    price: 92,
    images: [
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Athleisure-inspired pair built for comfort, movement, and clean style.",
    isFeatured: true,
  },
  {
    name: "Youth Premium Utility Fit",
    price: 104,
    images: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Utility-inspired fit with refined tailoring and breathable fabric.",
    isFeatured: false,
  },
  {
    name: "City Knit Signature",
    price: 79,
    images: [
      "https://images.unsplash.com/photo-1521577352947-9bb58764b69a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Signature knit staple for a professional casual everyday wardrobe.",
    isFeatured: false,
  },
  {
    name: "Street Coach Premium",
    price: 122,
    images: [
      "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Premium coach jacket for polished streetwear and layered looks.",
    isFeatured: false,
  },
  {
    name: "Youth Elevated Classic Set",
    price: 138,
    images: [
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Elevated matching set delivering premium fashion-store presentation.",
    isFeatured: true,
  },
];

const baseSeedProducts: SeedProduct[] = [
  {
    name: "Sand Overshirt",
    price: 89,
    images: [
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Relaxed-fit overshirt in premium textured cotton with tonal stitching.",
    isFeatured: true,
  },
  {
    name: "Noir Tailored Blazer",
    price: 149,
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Structured single-breasted blazer with sharp lapels and clean drape.",
    isFeatured: true,
  },
  {
    name: "Stone Pleated Trouser",
    price: 99,
    images: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Wide-leg pleated trousers designed for a minimalist premium look.",
    isFeatured: false,
  },
  {
    name: "Ivory Knit Polo",
    price: 79,
    images: [
      "https://images.unsplash.com/photo-1521577352947-9bb58764b69a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Fine-gauge knit polo in soft ivory with refined ribbed cuffs.",
    isFeatured: false,
  },
  {
    name: "Midnight Utility Jacket",
    price: 129,
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Minimal utility jacket with hidden placket and matte hardware.",
    isFeatured: false,
  },
  {
    name: "Monochrome Tee Set",
    price: 69,
    images: [
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Two-pack heavyweight tees with premium hand-feel and clean finish.",
    isFeatured: false,
  },
  {
    name: "Charcoal Linen Shirt",
    price: 94,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Breathable linen shirt tailored with modern minimalist silhouette.",
    isFeatured: false,
  },
  {
    name: "Cream Denim Jacket",
    price: 119,
    images: [
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Boxy denim jacket with premium wash and clean tonal buttons.",
    isFeatured: true,
  },
  {
    name: "Taupe Relaxed Chino",
    price: 88,
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1464863979621-258859e62245?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Relaxed chinos with a soft structure, made for day-to-night wear.",
    isFeatured: false,
  },
  {
    name: "Black Wool Overcoat",
    price: 199,
    images: [
      "https://images.unsplash.com/photo-1472417583565-62e7bdeda490?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Longline overcoat with luxurious wool blend and clean tailoring.",
    isFeatured: true,
  },
  {
    name: "Minimal Crew Sweatshirt",
    price: 72,
    images: [
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "French terry sweatshirt with a subtle oversized silhouette.",
    isFeatured: false,
  },
  {
    name: "Slate Tailored Set",
    price: 179,
    images: [
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "adults",
    description: "Matching blazer and trousers cut for premium minimalist styling.",
    isFeatured: true,
  },
  {
    name: "Mini Linen Tee",
    price: 39,
    images: [
      "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "kids",
    description: "Soft breathable tee for kids in natural tones with gentle seams.",
    isFeatured: true,
  },
  {
    name: "Little Explorer Set",
    price: 54,
    images: [
      "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "kids",
    description: "Two-piece cotton set built for movement and day-long comfort.",
    isFeatured: false,
  },
  {
    name: "Beige Play Hoodie",
    price: 49,
    images: [
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "kids",
    description: "Lightweight hoodie with brushed interior and clean minimalist branding.",
    isFeatured: false,
  },
  {
    name: "Cloud Jogger",
    price: 42,
    images: [
      "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503945438517-f65904a52ce6?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "kids",
    description: "Tapered joggers with soft waistband for easy all-day wear.",
    isFeatured: false,
  },
  {
    name: "Mini Utility Jacket",
    price: 64,
    images: [
      "https://images.unsplash.com/photo-1516726817505-f5ed825624d8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "kids",
    description: "Weather-ready lightweight jacket with rounded minimalist details.",
    isFeatured: false,
  },
  {
    name: "Starter Knit Cardigan",
    price: 58,
    images: [
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "kids",
    description: "Warm knit cardigan in neutral palette with easy button front.",
    isFeatured: false,
  },
  {
    name: "Soft Day Shorts",
    price: 32,
    images: [
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "kids",
    description: "Elastic waist shorts in smooth cotton twill for active kids.",
    isFeatured: false,
  },
  {
    name: "Mini Weekend Shirt",
    price: 44,
    images: [
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1533928298208-27ff66555d8d?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "kids",
    description: "Relaxed fit woven shirt with clean collar and soft finish.",
    isFeatured: false,
  },
  {
    name: "Tiny Street Bomber",
    price: 69,
    images: [
      "https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516726817505-f5ed825624d8?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "kids",
    description: "Mini bomber jacket with premium zip closure and light padding.",
    isFeatured: true,
  },
  {
    name: "Calm Tone Tee",
    price: 29,
    images: [
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "kids",
    description: "Everyday tee with soft knit structure and premium clean lines.",
    isFeatured: false,
  },
  {
    name: "Play Day Set",
    price: 59,
    images: [
      "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503945438517-f65904a52ce6?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "kids",
    description: "Matching top and bottom set designed with soft neutral tones.",
    isFeatured: true,
  },
  {
    name: "Little Motion Pants",
    price: 46,
    images: [
      "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "kids",
    description: "Flexible cotton pants with a smart tapered silhouette.",
    isFeatured: false,
  },
  {
    name: "Explorer Utility Set",
    price: 58,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_47b616b40773ae1cb0431606cdecfc7b-008621fa-62d2-4ed2-833b-ffbdabc90a94.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_32ff4c9139225cbcd74d344b993d6489-46cb9239-6a7f-4b45-9c0f-a1ba67c58ef0.png",
    ],
    category: "kids",
    description: "Cargo-style two-piece set with utility details and a crisp tee base.",
    isFeatured: true,
  },
  {
    name: "Sunrise Cargo Vest Set",
    price: 62,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_32ff4c9139225cbcd74d344b993d6489-46cb9239-6a7f-4b45-9c0f-a1ba67c58ef0.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_f0ec724937309ad3c24e812fc6f8f59c-43c1ff10-1588-44c0-9c12-50182a98513a.png",
    ],
    category: "kids",
    description: "Bright vest-and-shorts combo made for active weekend outings.",
    isFeatured: false,
  },
  {
    name: "Coolest Cargo Tracksuit",
    price: 69,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_f0ec724937309ad3c24e812fc6f8f59c-43c1ff10-1588-44c0-9c12-50182a98513a.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_b6b986090c0b11cde6134e4d5e3850ad-88aaa7da-c8ef-4973-ac21-3f08234572d1.png",
    ],
    category: "kids",
    description: "Soft sweatshirt and jogger set with playful graffiti style print.",
    isFeatured: true,
  },
  {
    name: "Sky Classic Native Set",
    price: 74,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_b6b986090c0b11cde6134e4d5e3850ad-88aaa7da-c8ef-4973-ac21-3f08234572d1.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_14860694399722f9698988479337541e-9fe92d9a-77ed-4b8a-a8c8-98e559c1cbd2.png",
    ],
    category: "kids",
    description: "Refined traditional set in sky blue with polished finishing details.",
    isFeatured: false,
  },
  {
    name: "Emerald Party Bow Dress",
    price: 79,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_14860694399722f9698988479337541e-9fe92d9a-77ed-4b8a-a8c8-98e559c1cbd2.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_3a953969c73b1cdd22bbdb6507104010-b1586505-5943-4ef5-9871-84098ae0e849.png",
    ],
    category: "kids",
    description: "Elegant statement dress with dramatic bow and layered volume.",
    isFeatured: true,
  },
  {
    name: "Bow Street Denim Set",
    price: 66,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_3a953969c73b1cdd22bbdb6507104010-b1586505-5943-4ef5-9871-84098ae0e849.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_651112eb147ba89d083691fe1f7e1463-31b5df3b-2cfd-4760-87f9-2dd0a6a37011.png",
    ],
    category: "kids",
    description: "Fun fashion set with denim wide-leg pants and bow details.",
    isFeatured: false,
  },
  {
    name: "Blush Ribbon Dress",
    price: 72,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_651112eb147ba89d083691fe1f7e1463-31b5df3b-2cfd-4760-87f9-2dd0a6a37011.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_a5a676441940b002b3e0db24a23b6644-02501527-27b6-4278-b381-54ce62dc5020.png",
    ],
    category: "kids",
    description: "Classic blush dress with oversized ribbon top and pleated skirt.",
    isFeatured: false,
  },
  {
    name: "Green Street 3-Piece Set",
    price: 71,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_a5a676441940b002b3e0db24a23b6644-02501527-27b6-4278-b381-54ce62dc5020.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_43e6e98678df5ac5d02de9bbff1a3002-56ce3eb8-a23c-4344-a8f5-e9363f7f4086.png",
    ],
    category: "kids",
    description: "Three-piece hoodie and cargo styling set for cool street looks.",
    isFeatured: true,
  },
  {
    name: "Choco Flare Duo",
    price: 64,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_43e6e98678df5ac5d02de9bbff1a3002-56ce3eb8-a23c-4344-a8f5-e9363f7f4086.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_96cfa46b60037551c97f8a6cbe965ad5-38308491-ce0c-4774-be9f-6e45cb0e19c7.png",
    ],
    category: "kids",
    description: "Fitted long-sleeve top and flare trouser combo in rich chocolate.",
    isFeatured: false,
  },
  {
    name: "Floral Sunset Skirt Set",
    price: 68,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_96cfa46b60037551c97f8a6cbe965ad5-38308491-ce0c-4774-be9f-6e45cb0e19c7.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_ff643adf3aa687571a7928117999c4d3-46dc8631-9f41-4b24-b32d-722eb6abb626.png",
    ],
    category: "kids",
    description: "Printed two-piece beach set with a soft feminine silhouette.",
    isFeatured: false,
  },
  {
    name: "NY Lounge Two-Piece",
    price: 57,
    images: [
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_ff643adf3aa687571a7928117999c4d3-46dc8631-9f41-4b24-b32d-722eb6abb626.png",
      "/images/kids/c__Users_HomePC_AppData_Roaming_Cursor_User_workspaceStorage_b244034814098801c515f8fc6940763b_images_47b616b40773ae1cb0431606cdecfc7b-008621fa-62d2-4ed2-833b-ffbdabc90a94.png",
    ],
    category: "kids",
    description: "Soft lounge top and wide-leg pants set with sporty graphic print.",
    isFeatured: false,
  },
  {
    name: "Teen Minimal Hoodie",
    price: 74,
    images: [
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Oversized hoodie with brushed cotton interior and matte finishes.",
    isFeatured: true,
  },
  {
    name: "Street Layer Jacket",
    price: 109,
    images: [
      "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Lightweight layering jacket made for modern urban styling.",
    isFeatured: true,
  },
  {
    name: "Clean Cut Cargo",
    price: 89,
    images: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Minimal cargo pants with structured pockets and tapered ankle.",
    isFeatured: false,
  },
  {
    name: "Teenage Knit Vest",
    price: 63,
    images: [
      "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Layer-ready knit vest with premium rib texture and neat trim.",
    isFeatured: false,
  },
  {
    name: "Contrast Track Set",
    price: 118,
    images: [
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1521577352947-9bb58764b69a?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Two-piece track suit with sleek contrast panels and smooth fabric.",
    isFeatured: false,
  },
  {
    name: "Blackline Overshirt",
    price: 92,
    images: [
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Everyday overshirt balancing street style and minimalist tailoring.",
    isFeatured: false,
  },
  {
    name: "After School Tee",
    price: 41,
    images: [
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1521577352947-9bb58764b69a?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Premium cotton tee with boxy fit for elevated daily outfits.",
    isFeatured: false,
  },
  {
    name: "Slate Snap Jacket",
    price: 121,
    images: [
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Snap-front jacket in premium woven fabric with clean construction.",
    isFeatured: false,
  },
  {
    name: "Mono Relax Denim",
    price: 97,
    images: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Relaxed premium denim with subtle wash and understated hardware.",
    isFeatured: false,
  },
  {
    name: "Urban Motion Hoodie",
    price: 84,
    images: [
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Heavyweight hoodie with premium construction for modern city wear.",
    isFeatured: true,
  },
  {
    name: "Teen Essential Trouser",
    price: 76,
    images: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Straight-cut trousers with a soft drape and minimalist finish.",
    isFeatured: false,
  },
  {
    name: "Weekend Zip Jacket",
    price: 112,
    images: [
      "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "teenagers",
    description: "Refined zip jacket with premium finish and clean silhouette.",
    isFeatured: false,
  },
  {
    name: "Youth Clean Bomber",
    price: 82,
    images: [
      "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Lightweight bomber in monochrome tones with premium matte finish.",
    isFeatured: true,
  },
  {
    name: "Youth Studio Hoodie",
    price: 78,
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Studio-fit hoodie with a soft brushed interior and clean hem line.",
    isFeatured: true,
  },
  {
    name: "Metro Fit Tee",
    price: 45,
    images: [
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Premium jersey t-shirt with boxy proportions and durable stitching.",
    isFeatured: false,
  },
  {
    name: "Movement Cargo Pant",
    price: 86,
    images: [
      "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Functional cargo pants with refined pockets and tapered cut.",
    isFeatured: false,
  },
  {
    name: "Youth Knit Polo",
    price: 68,
    images: [
      "https://images.unsplash.com/photo-1521577352947-9bb58764b69a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Lightweight knit polo delivering clean and elevated summer styling.",
    isFeatured: false,
  },
  {
    name: "City Runner Jacket",
    price: 116,
    images: [
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Performance-inspired jacket with minimalist paneling and trim.",
    isFeatured: false,
  },
  {
    name: "Youth Layer Overshirt",
    price: 91,
    images: [
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Versatile layering overshirt in rich neutral palette.",
    isFeatured: false,
  },
  {
    name: "Studio Wide Trouser",
    price: 88,
    images: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Wide-cut trousers with smooth drape and premium waistband finish.",
    isFeatured: false,
  },
  {
    name: "White Label Tee",
    price: 42,
    images: [
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1527719327859-c6ce80353573?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Signature white tee with heavy cotton and minimalist branding.",
    isFeatured: true,
  },
  {
    name: "Everyday Zip Knit",
    price: 73,
    images: [
      "https://images.unsplash.com/photo-1521577352947-9bb58764b69a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Zip knit layer with modern fit and textured premium touch.",
    isFeatured: false,
  },
  {
    name: "Weekend Coach Jacket",
    price: 114,
    images: [
      "https://images.unsplash.com/photo-1548883354-94bcfe321cbb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Coach jacket with polished snap details and lightweight shell fabric.",
    isFeatured: false,
  },
  {
    name: "Neutral Studio Set",
    price: 132,
    images: [
      "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?auto=format&fit=crop&w=1200&q=80",
    ],
    category: "youth",
    description: "Coordinated set built for premium, fashion-forward youth styling.",
    isFeatured: true,
  },
  ...catalogBoostProducts,
];

function expandCategoryProducts(
  products: SeedProduct[],
  category: ProductCategory,
  targetCount: number,
): SeedProduct[] {
  const current = products.filter((item) => item.category === category);
  if (current.length >= targetCount) {
    return products;
  }

  const existingNames = new Set(current.map((item) => item.name.toLowerCase()));
  const additions: SeedProduct[] = [];
  let round = 1;
  let sourceIndex = 0;

  while (current.length + additions.length < targetCount) {
    const template = current[sourceIndex % current.length];
    const candidateName = `${template.name} Edition ${round}`;

    if (!existingNames.has(candidateName.toLowerCase())) {
      existingNames.add(candidateName.toLowerCase());
      additions.push({
        ...template,
        name: candidateName,
        price: Math.max(20, template.price + ((round % 4) + 1) * 3),
        isFeatured: round % 5 === 0 ? true : template.isFeatured,
      });
    }

    sourceIndex += 1;
    if (sourceIndex % current.length === 0) {
      round += 1;
    }
  }

  return [...products, ...additions];
}

const withExpandedAdults = expandCategoryProducts(baseSeedProducts, "adults", 32);
const withExpandedKids = expandCategoryProducts(withExpandedAdults, "kids", 32);
const withExpandedTeenagers = expandCategoryProducts(withExpandedKids, "teenagers", 32);
export const seedProducts: SeedProduct[] = expandCategoryProducts(
  withExpandedTeenagers,
  "youth",
  32,
);
