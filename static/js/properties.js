/**
 * DREAM HOME - PROPERTIES DATABASE & DATA HELPERS
 * Pure Vanilla JavaScript (ES6+)
 * Contains complete dataset for Buy & Rent listings in Indian Rupees (₹)
 */

const PROPERTIES_DATA = [
  /* ==========================================================================
     PROPERTIES FOR SALE (BUY)
     ========================================================================== */
  {
    id: "buy-1",
    title: "Emerald Garden Luxury Villa",
    category: "buy",
    type: "Villa",
    price: 28500000,
    priceFormatted: "₹2.85 Crore",
    location: "Indiranagar, Bengaluru",
    city: "Bengaluru",
    beds: 4,
    baths: 4,
    area: 4200,
    parking: 3,
    furnishing: "Fully Furnished",
    year: 2024,
    image: "/static/images/property1.jpg",
    gallery: [
      "/static/images/property1.jpg",
      "/static/images/property2.jpg",
      "/static/images/property3.jpg",
      "/static/images/hero.jpg"
    ],
    featured: true,
    description: "An architectural masterpiece nestled in a quiet, tree-lined avenue of Indiranagar. Designed with floor-to-ceiling panoramic glass, private heated plunge pool, Italian marble flooring, and bespoke modular kitchen cabinetry. Features complete smart home automation, landscaped lawns, and solar backup systems.",
    amenities: [
      "Private Landscaped Garden",
      "Heated Swimming Pool",
      "Smart Home Automation",
      "Italian Marble Flooring",
      "3-Car Climate Garage",
      "Solar Power Backup",
      "24/7 Monitored Security",
      "Vaastu Compliant Design"
    ],
    agent: {
      name: "Rajesh Sharma",
      role: "Principal Luxury Consultant",
      phone: "+91 98450 12345",
      email: "rajesh.sharma@dreamhome.in",
      image: "/static/images/property1.jpg",
      note: "I have guided families in Indiranagar for over 15 years. Finding the right home should be unhurried and joyful — call or WhatsApp me anytime!"
    }
  },
  {
    id: "buy-2",
    title: "Skyline View Penthouse",
    category: "buy",
    type: "Penthouse",
    price: 19500000,
    priceFormatted: "₹1.95 Crore",
    location: "Whitefield, Bengaluru",
    city: "Bengaluru",
    beds: 4,
    baths: 3,
    area: 3400,
    parking: 2,
    furnishing: "Semi-Furnished",
    year: 2023,
    image: "/static/images/property2.jpg",
    gallery: [
      "/static/images/property2.jpg",
      "/static/images/property4.jpg",
      "/static/images/property5.jpg",
      "/static/images/hero.jpg"
    ],
    featured: true,
    description: "Perched atop a premier skyscraper overlooking the Whitefield skyline, this expansive duplex penthouse offers double-height ceilings, a private wraparound deck, acoustic double glazing, and private elevator keycard access.",
    amenities: [
      "Private Skyline Balcony",
      "Keycard Elevator Access",
      "Double-Height Living Room",
      "Resident Club & Spa",
      "EV Car Charging Slot",
      "Dedicated Home Office",
      "24/7 Power Backup",
      "Infinity Rooftop Pool"
    ],
    agent: {
      name: "Priya Nair",
      role: "Senior Urban Portfolio Advisor",
      phone: "+91 98450 23456",
      email: "priya.nair@dreamhome.in",
      image: "/static/images/property2.jpg",
      note: "Moving is a big milestone for any family. My goal is to make your home search feel smooth, transparent, and genuinely exciting."
    }
  },
  {
    id: "buy-3",
    title: "Serene Meadow Family House",
    category: "buy",
    type: "House",
    price: 8900000,
    priceFormatted: "₹89 Lakh",
    location: "Koramangala, Bengaluru",
    city: "Bengaluru",
    beds: 3,
    baths: 3,
    area: 2600,
    parking: 2,
    furnishing: "Semi-Furnished",
    year: 2022,
    image: "/static/images/property3.jpg",
    gallery: [
      "/static/images/property3.jpg",
      "/static/images/property1.jpg",
      "/static/images/property6.jpg",
      "/static/images/hero.jpg"
    ],
    featured: true,
    description: "A tranquil family haven offering warm contemporary aesthetics and generous proportions. Features a private front lawn, spacious covered sit-out patio, rainwater harvesting unit, and energy-efficient LED fixtures in a top school district.",
    amenities: [
      "Landscaped Front Yard",
      "Rainwater Harvesting",
      "Covered Car Garage",
      "Modular Kitchen with Chimney",
      "Central Water Softener",
      "Gated Security Enclave",
      "High-Speed Fiber Ready",
      "Custom Master Wardrobes"
    ],
    agent: {
      name: "Anand Kulkarni",
      role: "Residential Realty Specialist",
      phone: "+91 98450 34567",
      email: "anand.k@dreamhome.in",
      image: "/static/images/property3.jpg",
      note: "No pushy sales talk. I focus on finding spaces that actually fit how your family lives, laughs, and grows."
    }
  },
  {
    id: "buy-4",
    title: "Royal Palms Luxury Apartment",
    category: "buy",
    type: "Apartment",
    price: 14500000,
    priceFormatted: "₹1.45 Crore",
    location: "Bandra West, Mumbai",
    city: "Mumbai",
    beds: 3,
    baths: 2,
    area: 1950,
    parking: 2,
    furnishing: "Fully Furnished",
    year: 2023,
    image: "/static/images/property4.jpg",
    gallery: [
      "/static/images/property4.jpg",
      "/static/images/property2.jpg",
      "/static/images/property5.jpg",
      "/static/images/hero.jpg"
    ],
    featured: false,
    description: "Impeccably appointed luxury apartment in prestigious Bandra West with Arabian Sea cross-ventilation. Adorned with natural oak timber floors, designer acoustic glazing, and five-star building facilities including concierge service.",
    amenities: [
      "Sea Breeze Balcony",
      "Concierge & Valet Desk",
      "Hardwood Oak Flooring",
      "Resident Fitness Center",
      "Biometric Door Lock",
      "Designer False Ceilings",
      "Covered Podium Parking",
      "24/7 Gated Security"
    ],
    agent: {
      name: "Priya Nair",
      role: "Senior Urban Portfolio Advisor",
      phone: "+91 98450 23456",
      email: "priya.nair@dreamhome.in",
      image: "/static/images/property4.jpg",
      note: "I love helping people find homes where they can actually imagine life unfolding peacefully."
    }
  },
  {
    id: "buy-5",
    title: "Modern Duplex Residence",
    category: "buy",
    type: "Duplex",
    price: 12500000,
    priceFormatted: "₹1.25 Crore",
    location: "Jubilee Hills, Hyderabad",
    city: "Hyderabad",
    beds: 4,
    baths: 4,
    area: 3100,
    parking: 2,
    furnishing: "Semi-Furnished",
    year: 2024,
    image: "/static/images/property5.jpg",
    gallery: [
      "/static/images/property5.jpg",
      "/static/images/property3.jpg",
      "/static/images/property1.jpg",
      "/static/images/hero.jpg"
    ],
    featured: true,
    description: "Sleek architectural design, warm timber cladding, and generous double-height ceilings define this bespoke modern duplex. Offers independent utility metering, sun terraces, and private car ports.",
    amenities: [
      "Private Upper Sun Terraces",
      "Independent Double Garage",
      "Designer Quartz Kitchen Island",
      "Full Keyless Smart Access",
      "Multi-Zone Inverter ACs",
      "Automated Garden Sprinklers",
      "Clubhouse & Gym Access",
      "CCTV Perimeter Guard"
    ],
    agent: {
      name: "Rajesh Sharma",
      role: "Principal Luxury Consultant",
      phone: "+91 98450 12345",
      email: "rajesh.sharma@dreamhome.in",
      image: "/static/images/property5.jpg",
      note: "Honest advice, zero pressure, and complete legal clarity. That's my personal promise to you."
    }
  },
  {
    id: "buy-6",
    title: "Coastal Palm Beach Villa",
    category: "buy",
    type: "Villa",
    price: 34000000,
    priceFormatted: "₹3.40 Crore",
    location: "North Goa, Goa",
    city: "Goa",
    beds: 5,
    baths: 5,
    area: 4800,
    parking: 3,
    furnishing: "Fully Furnished",
    year: 2024,
    image: "/static/images/property6.jpg",
    gallery: [
      "/static/images/property6.jpg",
      "/static/images/property1.jpg",
      "/static/images/property2.jpg",
      "/static/images/hero.jpg"
    ],
    featured: false,
    description: "An exclusive Portuguese-contemporary estate set amongst mature palms and tranquil ornamental gardens. Features an open gazebo lounge, private swimming pool, outdoor rain showers, and immediate beach access.",
    amenities: [
      "Private Saltwater Pool",
      "Lush Botanical Gardens",
      "Covered Open Dining Loggia",
      "Outdoor Rain Showers",
      "Direct Beach Proximity",
      "Full Diesel Generator Backup",
      "Caretaker Quarters",
      "High-Yield Rental History"
    ],
    agent: {
      name: "Rajesh Sharma",
      role: "Principal Luxury Consultant",
      phone: "+91 98450 12345",
      email: "rajesh.sharma@dreamhome.in",
      image: "/static/images/property6.jpg",
      note: "Goa is all about soul, peace, and sunshine. Let me help you find the retreat your heart is craving."
    }
  },

  /* ==========================================================================
     PROPERTIES FOR RENT
     ========================================================================== */
  {
    id: "rent-1",
    title: "Contemporary City Apartment",
    category: "rent",
    type: "Apartment",
    price: 45000,
    priceFormatted: "₹45,000 / mo",
    rentPeriod: "monthly",
    location: "Indiranagar, Bengaluru",
    city: "Bengaluru",
    beds: 2,
    baths: 2,
    area: 1350,
    parking: 1,
    furnishing: "Fully Furnished",
    year: 2023,
    image: "/static/images/property2.jpg",
    gallery: [
      "/static/images/property2.jpg",
      "/static/images/property4.jpg",
      "/static/images/property1.jpg",
      "/static/images/hero.jpg"
    ],
    featured: true,
    description: "Ready-to-move premium 2 BHK apartment near Indiranagar 100ft road. Fitted with high-end appliances, modular kitchen with granite counters, LED ambient lighting, and dedicated covered car parking.",
    amenities: [
      "Fully Furnished Interiors",
      "Modular Kitchen with Chimney",
      "100% Power Backup",
      "Elevator & Intercom",
      "Dedicated Covered Parking",
      "High-Speed Fiber Internet",
      "24/7 Security Guards",
      "Walking Distance to Metro"
    ],
    agent: {
      name: "Rajesh Sharma",
      role: "Principal Luxury Consultant",
      phone: "+91 98450 12345",
      email: "rajesh.sharma@dreamhome.in",
      image: "/static/images/property2.jpg",
      note: "Renting in Bengaluru should be straightforward. We ensure fair agreements, verified owners, and transparent terms."
    }
  },
  {
    id: "rent-2",
    title: "Spacious Greenview Flat",
    category: "rent",
    type: "Flat",
    price: 32000,
    priceFormatted: "₹32,000 / mo",
    rentPeriod: "monthly",
    location: "Whitefield, Bengaluru",
    city: "Bengaluru",
    beds: 3,
    baths: 2,
    area: 1680,
    parking: 1,
    furnishing: "Semi-Furnished",
    year: 2022,
    image: "/static/images/property3.jpg",
    gallery: [
      "/static/images/property3.jpg",
      "/static/images/property5.jpg",
      "/static/images/property2.jpg",
      "/static/images/hero.jpg"
    ],
    featured: true,
    description: "Spacious, well-ventilated 3 BHK flat situated inside a gated residential township near ITPL. Offers green park views, clubhouse amenities, badminton court, and quick access to top international schools.",
    amenities: [
      "Park Facing Balconies",
      "Clubhouse & Swimming Pool",
      "Children Play Area",
      "Piped Natural Gas",
      "Covered Stilt Parking",
      "24/7 Water & Power Backup",
      "Onsite Convenience Store",
      "CCTV Monitored Campus"
    ],
    agent: {
      name: "Priya Nair",
      role: "Senior Urban Portfolio Advisor",
      phone: "+91 98450 23456",
      email: "priya.nair@dreamhome.in",
      image: "/static/images/property3.jpg",
      note: "Great school districts and green parks make all the difference for a growing family. Let's find your sweet spot!"
    }
  },
  {
    id: "rent-3",
    title: "Luxury Garden Villa on Lease",
    category: "rent",
    type: "House",
    price: 95000,
    priceFormatted: "₹95,000 / mo",
    rentPeriod: "monthly",
    location: "Koramangala, Bengaluru",
    city: "Bengaluru",
    beds: 4,
    baths: 4,
    area: 3600,
    parking: 2,
    furnishing: "Fully Furnished",
    year: 2023,
    image: "/static/images/property1.jpg",
    gallery: [
      "/static/images/property1.jpg",
      "/static/images/property6.jpg",
      "/static/images/property4.jpg",
      "/static/images/hero.jpg"
    ],
    featured: true,
    description: "Stately independent 4 BHK villa with lush private garden, dedicated maid quarters, solar water heating, and high-end Italian furnishings in prime Koramangala 4th Block.",
    amenities: [
      "Private Front & Rear Lawn",
      "Pet-Friendly Gated Yard",
      "Solar Water Heating",
      "Attached Maid Quarters",
      "Double Covered Garage",
      "Central Water Softener",
      "Biometric Electronic Lock",
      "Full Generator Power Backup"
    ],
    agent: {
      name: "Anand Kulkarni",
      role: "Residential Realty Specialist",
      phone: "+91 98450 34567",
      email: "anand.k@dreamhome.in",
      image: "/static/images/property1.jpg",
      note: "Villas with real gardens are rare in Koramangala. I will personally walk you through the space."
    }
  },
  {
    id: "rent-4",
    title: "High-Rise Skyline Studio Flat",
    category: "rent",
    type: "Flat",
    price: 24000,
    priceFormatted: "₹24,000 / mo",
    rentPeriod: "monthly",
    location: "HITEC City, Hyderabad",
    city: "Hyderabad",
    beds: 1,
    baths: 1,
    area: 750,
    parking: 1,
    furnishing: "Fully Furnished",
    year: 2024,
    image: "/static/images/property5.jpg",
    gallery: [
      "/static/images/property5.jpg",
      "/static/images/property2.jpg",
      "/static/images/property3.jpg",
      "/static/images/hero.jpg"
    ],
    featured: false,
    description: "Compact modern luxury studio tailored for corporate tech professionals. Walking distance to Cyber Towers with rooftop swimming pool, co-working lounge, and weekly housekeeping included.",
    amenities: [
      "Co-Working Lounge",
      "Rooftop Infinity Pool",
      "Gym & Yoga Studio",
      "High-Speed Fiber WiFi",
      "Smart Television & AC",
      "Keyless Digital Entry",
      "Laundry Facilities",
      "Cafeteria on Ground Floor"
    ],
    agent: {
      name: "Rajesh Sharma",
      role: "Principal Luxury Consultant",
      phone: "+91 98450 12345",
      email: "rajesh.sharma@dreamhome.in",
      image: "/static/images/property5.jpg",
      note: "Whether you are relocating for tech work or consulting, I will have your lease sorted with zero stress."
    }
  },
  {
    id: "rent-5",
    title: "Sea Breeze Executive Apartment",
    category: "rent",
    type: "Apartment",
    price: 85000,
    priceFormatted: "₹85,000 / mo",
    rentPeriod: "monthly",
    location: "Bandra West, Mumbai",
    city: "Mumbai",
    beds: 3,
    baths: 3,
    area: 1850,
    parking: 1,
    furnishing: "Fully Furnished",
    year: 2023,
    image: "/static/images/property4.jpg",
    gallery: [
      "/static/images/property4.jpg",
      "/static/images/property1.jpg",
      "/static/images/property5.jpg",
      "/static/images/hero.jpg"
    ],
    featured: false,
    description: "Prestigious executive home in Bandra West featuring wide sea-view windows, Italian marble finishes, built-in sound system, and white-glove concierge services.",
    amenities: [
      "Arabian Sea Views",
      "White-Glove Concierge",
      "Designer Wardrobes",
      "Valet Parking Service",
      "Resident Fitness Center",
      "Soundproof Double Windows",
      "Modern Dishwasher & Oven",
      "24/7 Monitored Security"
    ],
    agent: {
      name: "Priya Nair",
      role: "Senior Urban Portfolio Advisor",
      phone: "+91 98450 23456",
      email: "priya.nair@dreamhome.in",
      image: "/static/images/property4.jpg",
      note: "Nothing beats waking up to sea breeze in Bandra. I am available anytime for walkthroughs."
    }
  },
  {
    id: "rent-6",
    title: "Serene Holiday Bungalow",
    category: "rent",
    type: "House",
    price: 70000,
    priceFormatted: "₹70,000 / mo",
    rentPeriod: "monthly",
    location: "North Goa, Goa",
    city: "Goa",
    beds: 3,
    baths: 3,
    area: 2800,
    parking: 2,
    furnishing: "Fully Furnished",
    year: 2024,
    image: "/static/images/property6.jpg",
    gallery: [
      "/static/images/property6.jpg",
      "/static/images/property3.jpg",
      "/static/images/property2.jpg",
      "/static/images/hero.jpg"
    ],
    featured: false,
    description: "Boutique private villa in lush North Goa available for monthly and annual lease. Complete with private plunge pool, outdoor BBQ loggia, and manicured tropical gardens.",
    amenities: [
      "Private Plunge Pool",
      "Outdoor Dining BBQ Deck",
      "Lush Tropical Gardens",
      "Complete Kitchen Set",
      "Caretaker Assistance",
      "High-Speed Fiber WiFi",
      "Inverter Power Backup",
      "Gated Perimeter"
    ],
    agent: {
      name: "Rajesh Sharma",
      role: "Principal Luxury Consultant",
      phone: "+91 98450 12345",
      email: "rajesh.sharma@dreamhome.in",
      image: "/static/images/property6.jpg",
      note: "A peaceful private villa in North Goa for your sabbatical or family season. Ask me anything about the local area!"
    }
  }
];

/**
 * Helper: Find property by ID (string or number)
 */
function getPropertyById(id) {
  if (!id) return PROPERTIES_DATA[0];
  const strId = String(id).toLowerCase();
  return PROPERTIES_DATA.find(p => String(p.id).toLowerCase() === strId) || PROPERTIES_DATA[0];
}

/**
 * Helper: Format number into Indian Rupee string
 */
function formatRupees(num) {
  if (typeof num !== 'number') return '₹0';
  return '₹' + num.toLocaleString('en-IN');
}
