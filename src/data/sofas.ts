import type { Sofa, SofaCategorySlug } from "@/types";

export const SOFA_CATEGORIES: {
  slug: SofaCategorySlug;
  image: string;
}[] = [
  { slug: "l-shape", image: "/images/categories/l-shape.jpg" },
  { slug: "straight", image: "/images/categories/straight.jpg" },
  { slug: "chesterfield", image: "/images/categories/chesterfield.jpg" },
  { slug: "recliner", image: "/images/categories/recliner.jpg" },
  { slug: "sofa-cum-bed", image: "/images/categories/sofa-cum-bed.jpg" },
];

export const SOFAS: Sofa[] = [
  {
    id: "sofa-01",
    slug: "narayani-luxury-l-shape",
    name: {
      en: "Narayani Luxury L-Shape",
      ne: "नारायणी लक्जरी L-सेप सोफा",
    },
    category: "l-shape",
    shortDescription: {
      en: "Spacious corner L-shape sofa built for modern Bharatpur family living rooms.",
      ne: "आधुनिक भरतपुरका बैठक कोठाको लागि फराकिलो र आरामदायी L-सेप सोफा।",
    },
    description: {
      en: "Designed for comfort and generous seating, the Narayani Luxury L-Shape can be built in left or right orientation to match your room layout. Customize length, depth, fabric texture, and colour directly with our showroom.",
      ne: "बढी सिटिङ र प्रिमियम आरामको लागि तयार पारिएको यो L-सेप सोफा तपाईंको कोठा अनुसार बायाँ वा दायाँ दुवै साइडमा बनाउन सकिन्छ। लम्बाइ, गहिराइ, कपडा र रङ आफ्नो चाहना अनुसार छान्न सक्नुहुन्छ।",
    },
    images: ["/images/sofas/narayani-l-shape-1.jpg", "/images/sofas/narayani-l-shape-2.jpg"],
    startingPriceNpr: null,
    priceLabel: {
      en: "Price on Inquiry",
      ne: "मूल्यको लागि सम्पर्क गर्नुहोस्",
    },
    fabric: {
      en: "Premium Velvet / Soft Linen (Custom Choice)",
      ne: "प्रिमियम भेल्भेट / सफ्ट लिनेन (छनोट अनुसार)",
    },
    frameMaterial: {
      en: "Seasoned Hardwood Frame",
      ne: "बलियो सिजन गरिएको काठको फ्रेम",
    },
    cushionType: {
      en: "High-Density Comfort Foam",
      ne: "उच्च घनत्वको आरामदायी फोम",
    },
    standardSizeInches: {
      length: 108,
      depth: 36,
      height: 34,
      seating: "6–7 Seater",
    },
    colors: [
      { name: { en: "Warm Cream", ne: "क्रिम" }, hex: "#EFE6D5" },
      { name: { en: "Espresso Brown", ne: "गाढा खैरो" }, hex: "#4A3527" },
      { name: { en: "Royal Olive", ne: "ओलिभ हरियो" }, hex: "#5C634E" },
    ],
    featured: true,
    customizable: true,
    inStock: true,
  },
  {
    id: "sofa-02",
    slug: "chitwan-royal-chesterfield",
    name: {
      en: "Chitwan Royal Chesterfield",
      ne: "चितवन रोयल चेस्टरफिल्ड",
    },
    category: "chesterfield",
    shortDescription: {
      en: "Classic deep-tufted Chesterfield silhouette with rolled arms and timeless elegance.",
      ne: "क्लासिक टफ्टेड डिजाइन र रोल्ड आर्म भएको शाही चेस्टरफिल्ड सोफा।",
    },
    description: {
      en: "A statement centerpiece for luxury homes and offices. Crafted with hand-tufted buttons, supportive back cushioning, and durable upholstery tailored to your exact size.",
      ne: "घर वा अफिसको बैठक कोठालाई भव्य रूप दिन उपयुक्त चेस्टरफिल्ड सोफा। हातैले बनाइएको टफ्टिङ र बलियो कपडामा तपाईंको नाप अनुसार उपलब्ध छ।",
    },
    images: ["/images/sofas/chesterfield-1.jpg", "/images/sofas/chesterfield-2.jpg"],
    startingPriceNpr: null,
    priceLabel: {
      en: "Price on Inquiry",
      ne: "मूल्यको लागि सम्पर्क गर्नुहोस्",
    },
    fabric: {
      en: "Soft Velvet / Leatherette (Custom Choice)",
      ne: "सफ्ट भेल्भेट / लेदरेट (छनोट अनुसार)",
    },
    frameMaterial: {
      en: "Seasoned Hardwood Frame",
      ne: "बलियो सिजन गरिएको काठको फ्रेम",
    },
    cushionType: {
      en: "High-Density Foam + Soft Fiber",
      ne: "उच्च घनत्वको फोम र सफ्ट फाइबर",
    },
    standardSizeInches: {
      length: 84,
      depth: 35,
      height: 32,
      seating: "3 Seater",
    },
    colors: [
      { name: { en: "Antique Tan", ne: "एन्टिक ट्यान" }, hex: "#9E6B43" },
      { name: { en: "Deep Chocolate", ne: "गाढा चकलेट" }, hex: "#3A261B" },
      { name: { en: "Champagne Beige", ne: "स्याम्पेन बेज" }, hex: "#D8C7AE" },
    ],
    featured: true,
    customizable: true,
    inStock: true,
  },
  {
    id: "sofa-03",
    slug: "bharatpur-modern-straight",
    name: {
      en: "Bharatpur Modern Straight",
      ne: "भरतपुर मोडर्न स्ट्रेट सोफा",
    },
    category: "straight",
    shortDescription: {
      en: "Clean-lined straight 3-seater ideal for compact and contemporary rooms.",
      ne: "साना तथा आधुनिक कोठाहरूको लागि सफा र आकर्षक स्ट्रेट सोफा।",
    },
    description: {
      en: "Minimal, refined, and easy to fit through standard home doorways. Pair it with matching single chairs or order in 2-seater, 3-seater, or custom length.",
      ne: "सामान्य घरको ढोकाबाट सजिलै भित्र लान मिल्ने मिनिमल र आकर्षक डिजाइन। २ सिटर, ३ सिटर वा आफ्नो कस्टम लम्बाइमा अर्डर गर्न सकिन्छ।",
    },
    images: ["/images/sofas/modern-straight-1.jpg"],
    startingPriceNpr: null,
    priceLabel: {
      en: "Price on Inquiry",
      ne: "मूल्यको लागि सम्पर्क गर्नुहोस्",
    },
    fabric: {
      en: "Breathable Textured Linen",
      ne: "टेक्सचर्ड लिनेन कपडा",
    },
    frameMaterial: {
      en: "Seasoned Hardwood Frame",
      ne: "बलियो सिजन गरिएको काठको फ्रेम",
    },
    cushionType: {
      en: "Medium-Firm Comfort Foam",
      ne: "मिडियम-फर्म आरामदायी फोम",
    },
    standardSizeInches: {
      length: 78,
      depth: 33,
      height: 33,
      seating: "3 Seater",
    },
    colors: [
      { name: { en: "Ivory Cream", ne: "आइभोरी क्रिम" }, hex: "#F3EDE2" },
      { name: { en: "Warm Taupe", ne: "वार्म टौप" }, hex: "#9E8E7E" },
      { name: { en: "Walnut Brown", ne: "वालनट खैरो" }, hex: "#5B4031" },
    ],
    featured: true,
    customizable: true,
    inStock: true,
  },
  {
    id: "sofa-04",
    slug: "cloud-comfort-recliner",
    name: {
      en: "Cloud Comfort Recliner",
      ne: "क्लाउड कम्फर्ट रिक्लाइनर",
    },
    category: "recliner",
    shortDescription: {
      en: "Plush high-back reclining sofa designed for effortless relaxation.",
      ne: "पूर्ण आरामको लागि उच्च ब्याक र रिक्लाइनिङ सुविधा भएको प्रिमियम सोफा।",
    },
    description: {
      en: "Built with ergonomic lumbar support and plush headrests, the Cloud Comfort Recliner turns your living room into a private lounge. Available in single or multi-seater setups.",
      ne: "कम्मर र टाउकोलाई उत्कृष्ट सपोर्ट दिने डिजाइन। सिंगल वा मल्टी-सिटर दुवै रूपमा तपाईंको चाहना अनुसार बनाउन सकिन्छ।",
    },
    images: ["/images/sofas/recliner-1.jpg"],
    startingPriceNpr: null,
    priceLabel: {
      en: "Price on Inquiry",
      ne: "मूल्यको लागि सम्पर्क गर्नुहोस्",
    },
    fabric: {
      en: "Soft Suede / Premium Leatherette",
      ne: "सफ्ट स्वेड / प्रिमियम लेदरेट",
    },
    frameMaterial: {
      en: "Hardwood & Heavy Recliner Mechanism",
      ne: "काठ र बलियो रिक्लाइनर मेकानिजम",
    },
    cushionType: {
      en: "Plush High-Density Foam",
      ne: "प्लस उच्च घनत्वको फोम",
    },
    standardSizeInches: {
      length: 72,
      depth: 38,
      height: 39,
      seating: "2–3 Seater",
    },
    colors: [
      { name: { en: "Mocha Brown", ne: "मोका खैरो" }, hex: "#543B2E" },
      { name: { en: "Sand Beige", ne: "स्यान्ड बेज" }, hex: "#CBB89E" },
    ],
    featured: true,
    customizable: true,
    inStock: true,
  },
  {
    id: "sofa-05",
    slug: "smart-space-sofa-cum-bed",
    name: {
      en: "Smart Space Sofa Cum Bed",
      ne: "स्मार्ट स्पेस सोफा कम बेड",
    },
    category: "sofa-cum-bed",
    shortDescription: {
      en: "Dual-purpose luxury sofa that folds smoothly into a comfortable guest bed.",
      ne: "आरामदायी सोफा र सजिलै बेड बन्ने डबल-प्रपोज फर्निचर।",
    },
    description: {
      en: "Ideal for guest rooms, apartments, and family homes in Bharatpur. Smooth pull-out mechanism with generous sleeping comfort and customizable upholstery.",
      ne: "अपार्टमेन्ट र पाहुना कोठाको लागि उत्तम छनोट। दिउँसो सोफा र राति आरामदायी बेडको रूपमा प्रयोग गर्न मिल्छ।",
    },
    images: ["/images/sofas/sofa-cum-bed-1.jpg"],
    startingPriceNpr: null,
    priceLabel: {
      en: "Price on Inquiry",
      ne: "मूल्यको लागि सम्पर्क गर्नुहोस्",
    },
    fabric: {
      en: "Durable Woven Fabric",
      ne: "टिकाउ बुनेको कपडा",
    },
    frameMaterial: {
      en: "Hardwood & Steel Pull-Out Frame",
      ne: "काठ र स्टिल पुल-आउट फ्रेम",
    },
    cushionType: {
      en: "Dual-Layer Support Foam",
      ne: "डुअल-लेयर सपोर्ट फोम",
    },
    standardSizeInches: {
      length: 80,
      depth: 35,
      height: 33,
      seating: "3 Seater / Double Bed",
    },
    colors: [
      { name: { en: "Oatmeal Cream", ne: "ओटमिल क्रिम" }, hex: "#E7DCCB" },
      { name: { en: "Charcoal Brown", ne: "चारकोल खैरो" }, hex: "#3D332E" },
    ],
    featured: false,
    customizable: true,
    inStock: true,
  },
];

export function getSofaBySlug(slug: string): Sofa | undefined {
  return SOFAS.find((sofa) => sofa.slug === slug);
}

export function getFeaturedSofas(): Sofa[] {
  return SOFAS.filter((sofa) => sofa.featured);
}