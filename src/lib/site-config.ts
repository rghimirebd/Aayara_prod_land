export type DeliveryArea = "Kathmandu" | "Outside Kathmandu";
export type ProductColor = "Black" | "Blue" | "Brown";

export const productColors = ["Black", "Blue", "Brown"] as const;

export const siteConfig = {
  brandName: "Aayara Collection",
  businessEmail: "rghimire.bd@gmail.com",
  senderEmail: "rghimire.bd@gmail.com",
  product: {
    name: "Dervin Rimless Unisex Sunglasses For Men and Women",
    shortName: "Dervin Rimless Sunglasses",
    heroHeadline: "A sleek rimless look that sharpens your style in seconds.",
    heroSubheadline:
      "Minimalist rectangular sunglasses with UV400 protection, all-day comfort, and a premium unisex finish built for everyday confidence.",
    description:
      "Sleek, rimless rectangular sunglasses designed for a modern, minimalist look. Ultra-lightweight build ensures all-day comfort without pressure on your face. UV400 protection shields your eyes from harmful rays while keeping your style sharp.",
    actualPrice: 1699,
    singleOfferPrice: 1299,
    comboOfferPrice: 2399,
    deliveryFees: {
      Kathmandu: 0,
      "Outside Kathmandu": 120,
    } satisfies Record<DeliveryArea, number>,
    heroImage: "/products/dervin-rimless-unisex-black-1.png",
    lifestyleImage: "/products/product-image-with-human.png",
    colorImages: {
      Black: [
        "/products/dervin-rimless-unisex-black-1.png",
        "/products/dervin-rimless-unisex-black-2.png",
        "/products/dervin-rimless-unisex-black-3.png",
      ],
      Blue: [
        "/products/dervin-rimless-unisex-blue-1.png",
        "/products/dervin-rimless-unisex-blue-2.png",
        "/products/dervin-rimless-unisex-blue-3.png",
      ],
      Brown: [
        "/products/dervin-rimless-unisex-brown-1.png",
        "/products/dervin-rimless-unisex-brown-2.png",
        "/products/dervin-rimless-unisex-brown-3.png",
      ],
    } satisfies Record<ProductColor, string[]>,
    allOptimizedImages: [
      "/products/dervin-rimless-unisex-black-1.png",
      "/products/dervin-rimless-unisex-black-2.png",
      "/products/dervin-rimless-unisex-black-3.png",
      "/products/dervin-rimless-unisex-blue-1.png",
      "/products/dervin-rimless-unisex-blue-2.png",
      "/products/dervin-rimless-unisex-blue-3.png",
      "/products/dervin-rimless-unisex-brown-1.png",
      "/products/dervin-rimless-unisex-brown-2.png",
      "/products/dervin-rimless-unisex-brown-3.png",
      "/products/product-image-with-human.png",
    ],
    reels: ["https://www.instagram.com/reel/DPWOhXEDTZy/"],
  },
  benefits: [
    {
      title: "UV400 Protection",
      description: "Blocks 100% of harmful UVA and UVB rays for maximum eye safety.",
    },
    {
      title: "Rimless Minimalist Design",
      description: "A clean, modern look that upgrades everything from casual to smart outfits.",
    },
    {
      title: "Ultra-Lightweight Build",
      description: "Comfortable for long hours with a barely-there fit that feels easy on the face.",
    },
    {
      title: "Enhanced Peripheral Vision",
      description: "The frameless structure reduces visual obstruction while keeping the look sharp.",
    },
    {
      title: "Flexible Nose Pads",
      description: "A better fit with reduced pressure across the nose bridge during extended wear.",
    },
    {
      title: "Unisex Versatile Style",
      description: "Perfect for driving, travel, daily wear, and outdoor activities.",
    },
  ],
  testimonials: [
    {
      name: "Ram Khadka",
      location: "Kathmandu",
      rating: 5,
      date: "24 February 2026",
      variant: "Blue, 57mm",
      content:
        "It is a very good product, perfect for the sun and people are praising after wearing it. The look feels premium and the comfort is surprisingly good.",
    },
    {
      name: "Simrika Thapa",
      location: "Chitwan",
      rating: 5,
      date: "26 April 2026",
      variant: "Black and Blue, 57mm",
      content:
        "At this price you must buy this goggles. I bought two, one for myself and one for my boyfriend. So beautiful at the bundle price offer.",
    },
    {
      name: "Nisha Adhikari",
      location: "Pokhara",
      rating: 5,
      date: "14 March 2026",
      variant: "Brown",
      content:
        "हल्का छ, स्टाइलिश देखिन्छ र दिनभर लगाउँदा पनि असहज लाग्दैन। बाहिर निस्कँदा अब यही चस्मा पहिले समात्छु।",
    },
    {
      name: "Bikash Shrestha",
      location: "Lalitpur",
      rating: 5,
      date: "03 April 2026",
      variant: "Black",
      content:
        "क्वालिटी राम्रो छ र फेसमा निकै स्मार्ट देखिन्छ। डेलिभरी पनि छिटो भयो, COD भएकाले अर्डर गर्न झन् सजिलो भयो।",
    },
  ],
  faqs: [
    {
      question: "Do these sunglasses provide full UV protection?",
      answer:
        "Yes. They feature UV400 lenses that block 100% of harmful UVA and UVB rays, helping protect your eyes during outdoor use.",
    },
    {
      question: "Are these sunglasses comfortable for long hours of wear?",
      answer:
        "Absolutely. The ultra-lightweight frameless design and flexible nose pads create a comfortable, pressure-free fit all day.",
    },
    {
      question: "Will the rimless design affect durability?",
      answer:
        "No. These sunglasses use durable, high-quality materials that keep the structure sleek while maintaining strength for daily use.",
    },
    {
      question: "Are these suitable for both men and women?",
      answer:
        "Yes. The minimalist rectangular shape is unisex and complements a wide range of face shapes and styles.",
    },
    {
      question: "What activities are these sunglasses best suited for?",
      answer:
        "They are ideal for everyday use including driving, travel, walking, outdoor hangouts, and routine sun protection.",
    },
    {
      question: "How does Cash on Delivery work?",
      answer:
        "Place your order online, then our team will call to confirm it. You will pay in cash when your package is delivered.",
    },
    {
      question: "How is delivery charged?",
      answer:
        "Delivery is free within Kathmandu. Outside Kathmandu, a flat NRs 120 delivery fee is added at checkout.",
    },
  ],
  trustPoints: [
    "Cash on Delivery available",
    "Free delivery inside Kathmandu",
    "Fast customer support",
    "Quick order confirmation call",
  ],
};
