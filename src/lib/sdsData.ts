export interface SdsService {
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
}

export interface SdsEquipment {
  id: string;
  name: string;
  type: string;
  capacity: string;
  boomLength: string;
  specs: string;
  image: string;
}

export interface SdsProject {
  slug: string;
  title: string;
  client: string;
  location: string;
  description: string;
  image: string;
}

export interface SdsTestimonial {
  name: string;
  rating: number;
  text: string;
  source: string;
}

export interface SdsFaq {
  question: string;
  answer: string;
}

export interface SdsGalleryItem {
  id: string;
  title: string;
  category: "Cranes" | "JCB" | "Projects" | "Fabrication";
  image: string;
}

export const SDS_COMPANY = {
  name: "SDS Crane Services",
  tagline: "Reliable Crane Rentals & Fabrication Services in Lucknow & Across UP",
  logo: "https://sdscraneservices.in/wp-content/uploads/sites/7/2022/08/cropped-sds-logo-modified.png",
  heroImage:
    "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/grove-rt9130e-2-130-ton-rough-terrain-crane-90212-1.jpg",
  aboutImage:
    "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/Emmar.jpeg",
  phonePrimary: "+91 7607318849",
  phoneSecondary: "+91 9794532678",
  phoneOperations: "+91 8318284615",
  whatsappNumber: "917607318849",
  whatsappLink: "https://wa.link/yq6jex",
  whatsappMessage:
    "Hello SDS Crane Services, I would like to request a quote for crane rental / industrial services.",
  email: "sdscraneservices@gmail.com",
  address:
    "Faizabad Rd, Near D.P.Bora Petrol Pump, Hasangarden Colony, Chinhat, Lucknow, Uttar Pradesh - 226028",
  workingHours: "Mon-Sat, 24/7",
  socials: {
    facebook: "https://www.facebook.com/sdscranes/",
    instagram: "https://www.instagram.com/sdscranes/",
    youtube: "https://www.youtube.com/@sdscraneservice",
  },
  aboutText:
    "Based in Lucknow, Uttar Pradesh, SDS Crane Services provides Telescopic Cranes, Rough Terrain Cranes, JCBs, and custom steel fabrication for construction and industrial projects. Our well-maintained fleet and skilled operators deliver safe, on-time execution.",
};

export const SDS_SERVICES: SdsService[] = [
  {
    slug: "telescopic-crane",
    title: "Telescopic Crane Services",
    shortDesc:
      "Hydraulic extendable booms for high-reach construction, plant erection, and industrial lifting.",
    fullDesc:
      "Our telescopic cranes are equipped with hydraulic booms allowing flexible length adjustment for urban construction, plant erection, and heavy material lifting. Mounted for reliable transport between worksites across Lucknow and Uttar Pradesh.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2023/03/sds-crane-in-Lucknow-e1758609945254.png",
  },
  {
    slug: "rough-terrain-crane",
    title: "Rough Terrain Crane Services",
    shortDesc:
      "4WD pick-and-carry cranes with outriggers built for off-road and tough infrastructure sites.",
    fullDesc:
      "Built for challenging infrastructure and off-road worksites, our rough terrain cranes feature four large rubber tires, four-wheel drive, and stabilizing outriggers for heavy lifting with precision and control.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2025/09/Rough-Terrain-Crane-e1758621812181.png",
  },
  {
    slug: "jcb-services",
    title: "JCB Services",
    shortDesc:
      "Reliable excavation, digging, loading, and site leveling for roadwork and construction.",
    fullDesc:
      "We provide dependable JCB earthmoving machines for excavation, trenching, debris removal, site clearing, and material handling across residential, commercial, and civil infrastructure projects.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2025/09/JCB-PNG-.webp",
  },
  {
    slug: "steel-welding-fabrication",
    title: "Steel Work, Welding & Fabrication",
    shortDesc:
      "Custom steel structures, industrial sheds, and precision welding built for demanding sites.",
    fullDesc:
      "We design and weld structural steel components, industrial sheds, trusses, and custom assemblies with skilled welding specialists for construction and manufacturing clients.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2025/09/Steel-Welding-Fabrication-2.webp",
  },
];

export const SDS_WHY_CHOOSE = [
  {
    title: "Reliable Equipment",
    desc: "Well-maintained cranes and JCBs ready for demanding sites.",
  },
  {
    title: "Experienced Operators",
    desc: "Skilled operators and welding specialists on every job.",
  },
  {
    title: "Professional Service",
    desc: "Fast coordination from booking to project completion.",
  },
  {
    title: "Project Support",
    desc: "Trusted by contractors, plants, and government projects.",
  },
  {
    title: "Safety-Focused Operations",
    desc: "Strict safety priority across lifting and fabrication.",
  },
  {
    title: "Customer Satisfaction",
    desc: "On-time execution tailored to your site requirements.",
  },
];

export const SDS_EQUIPMENT: SdsEquipment[] = [
  {
    id: "telescopic-hydraulic-crane",
    name: "Telescopic Hydraulic Crane",
    type: "Telescopic Crane",
    capacity: "Available per project requirement",
    boomLength: "Hydraulic Extendable Boom",
    specs:
      "Truck-mounted mobile telescopic crane suitable for high-reach construction, erection, and industrial lifting.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/unnamed.png",
  },
  {
    id: "rough-terrain-crane",
    name: "Rough Terrain Crane",
    type: "Rough Terrain Crane",
    capacity: "Available per project requirement",
    boomLength: "Telescopic Boom with Outriggers",
    specs:
      "4-wheel drive undercarriage with heavy-duty rubber tires for off-road pick-and-carry operations in tight or uneven sites.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/grove-rt9130e-2-130-ton-rough-terrain-crane-90212-1.jpg",
  },
  {
    id: "jcb-excavator-loader",
    name: "JCB Excavator & Loader",
    type: "JCB Services",
    capacity: "Heavy-Duty Loader & Backhoe",
    boomLength: "Front Blade & Rear Excavator",
    specs:
      "Built for pushing, digging, trenching, debris clearing, and site leveling on roadwork and construction projects.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/JCB-1.jpg",
  },
  {
    id: "fabrication-welding-unit",
    name: "Industrial Welding & Steel Fabrication Unit",
    type: "Steel & Fabrication",
    capacity: "Custom Structural Fabrication",
    boomLength: "On-Site & Workshop Support",
    specs:
      "Heavy structural steel erection, truss fabrication, and industrial welding support.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/fabrication-welding-factory-450.jpg",
  },
];

export const SDS_PROJECTS: SdsProject[] = [
  {
    slug: "nagar-nigam-lucknow",
    title: "Nagar Nigam Lucknow",
    client: "Nagar Nigam Lucknow",
    location: "Lucknow, UP",
    description: "Municipal infrastructure lifting and heavy equipment support.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/Lucknow-Nagar-Nigam.jpg",
  },
  {
    slug: "indian-railways",
    title: "Indian Railways",
    client: "Indian Railways",
    location: "Uttar Pradesh",
    description:
      "Heavy crane deployment for railway infrastructure and structural work.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/1321263441832-2262.jpg",
  },
  {
    slug: "ekana-international-stadium",
    title: "Ekana International Stadium",
    client: "Ekana Cricket Stadium",
    location: "Lucknow, UP",
    description:
      "Precision lifting and heavy erection support for stadium construction.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/e61fa-15413573115790-800-1.jpg",
  },
  {
    slug: "pnc-infratech",
    title: "PNC Infratech",
    client: "PNC Infratech",
    location: "Uttar Pradesh",
    description:
      "Highway and civil infrastructure crane and earthmoving support.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/65231130.jpg",
  },
  {
    slug: "hal-lucknow",
    title: "HAL Lucknow - Machine Unloading",
    client: "Hindustan Aeronautics Limited (HAL)",
    location: "Lucknow, UP",
    description: "Precision industrial machine unloading and placement.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/HAL-1.jpg",
  },
  {
    slug: "shalimar-mannat",
    title: "Shalimar Mannat",
    client: "Shalimar Corp",
    location: "Lucknow, UP",
    description:
      "Residential and commercial high-reach crane lifting operations.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/project-features-scaled.jpg",
  },
  {
    slug: "galvano-india",
    title: "Galvano India Pvt. Ltd.",
    client: "Galvano India Pvt. Ltd.",
    location: "Uttar Pradesh",
    description: "Industrial steel erection and crane rental services.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/12/4-e1642396605422.jpeg",
  },
  {
    slug: "aditya-construction",
    title: "Aditya Construction",
    client: "Aditya Construction",
    location: "Lucknow, UP",
    description: "Construction site lifting and equipment support.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/12/Aditya-Construction.jpeg",
  },
  {
    slug: "bps-engineering",
    title: "BPS Engineering",
    client: "BPS Engineering",
    location: "Uttar Pradesh",
    description: "Engineering and heavy fabrication crane deployment.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/WhatsApp-Image-2021-08-17-at-10.35.12-AM.jpeg",
  },
  {
    slug: "sugar-mill",
    title: "Sugar Mill Project",
    client: "Sugar Mill",
    location: "Uttar Pradesh",
    description: "Heavy plant maintenance, lifting, and fabrication services.",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/kolhapurBanner.jpg",
  },
];

export const SDS_STATS = [
  { value: "11+", label: "Major Projects Delivered" },
  { value: "4.9 ★", label: "Google Customer Rating" },
  { value: "24/7", label: "Mon–Sat Availability" },
  { value: "Lucknow & UP", label: "Service Coverage" },
];

export const SDS_TESTIMONIALS: SdsTestimonial[] = [
  {
    name: "Mohd Uvais",
    rating: 5,
    text: "Excellent service Lucknow.",
    source: "Google Review",
  },
  {
    name: "Shivam Gautam",
    rating: 5,
    text: "Excellent service, one of the best crane services in Lucknow.",
    source: "Google Review",
  },
  {
    name: "Rahman Aarya",
    rating: 5,
    text: "Excellent service.",
    source: "Google Review",
  },
  {
    name: "Tuna Chaubey",
    rating: 5,
    text: "Very good service.",
    source: "Google Review",
  },
  {
    name: "Raja Ali",
    rating: 5,
    text: "Very good service.",
    source: "Google Review",
  },
  {
    name: "Nouman Alam",
    rating: 5,
    text: "Excellent service Lucknow me.",
    source: "Google Review",
  },
];

export const SDS_FAQS: SdsFaq[] = [
  {
    question:
      "What types of cranes and equipment does SDS Crane Services provide?",
    answer:
      "We provide Telescopic Cranes, Rough Terrain Cranes, and JCB machines for construction, industrial, and infrastructure projects, along with Steel Work, Welding, and Fabrication services.",
  },
  {
    question: "Where are your crane rental services available?",
    answer:
      "We are based in Chinhat, Lucknow (Uttar Pradesh) and serve projects across Lucknow and surrounding regions of Uttar Pradesh.",
  },
  {
    question: "How can I check equipment availability and get a quotation?",
    answer:
      "You can submit our Quick Quotation Form on this website, call us directly at +91 7607318849 or +91 9794532678, or message us on WhatsApp for prompt availability and pricing.",
  },
  {
    question: "What rental durations do you support?",
    answer:
      "We support flexible rental durations based on your project schedule, from short-term single lifts to multi-day and long-term site deployments.",
  },
  {
    question: "Are operators provided with the cranes and JCBs?",
    answer:
      "Yes, our well-maintained machinery is operated by skilled and experienced operators committed to safe and timely project execution.",
  },
  {
    question: "What are your working hours for urgent crane requirements?",
    answer:
      "Our working hours are Mon-Sat, 24/7. For urgent lifting requirements, please call +91 7607318849.",
  },
];

export const SDS_GALLERY: SdsGalleryItem[] = [
  {
    id: "g1",
    title: "Aditya Construction Site Lift",
    category: "Projects",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/12/Aditya-Construction.jpeg",
  },
  {
    id: "g2",
    title: "Tower Erection Operation",
    category: "Cranes",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/towers.jpeg",
  },
  {
    id: "g3",
    title: "Galvano India Project",
    category: "Projects",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/12/4-e1642396605422.jpeg",
  },
  {
    id: "g4",
    title: "Overbridge Construction Lift",
    category: "Projects",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/overbridge.jpeg",
  },
  {
    id: "g5",
    title: "Sugar Mill Lifting Work",
    category: "Cranes",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/12/6.jpeg",
  },
  {
    id: "g6",
    title: "Bridge Girder & Structural Work",
    category: "Cranes",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/bridge-1.jpeg",
  },
  {
    id: "g7",
    title: "JCB Site Earthmoving",
    category: "JCB",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/jcb-1.jpeg",
  },
  {
    id: "g8",
    title: "Pole & Utility Erection",
    category: "Cranes",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/pole.jpeg",
  },
  {
    id: "g9",
    title: "Emmar Site Deployment",
    category: "Projects",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/Emmar.jpeg",
  },
  {
    id: "g10",
    title: "Steel & Welding Fabrication",
    category: "Fabrication",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2025/09/Steel-Welding-Fabrication.webp",
  },
  {
    id: "g11",
    title: "Heavy Site Construction",
    category: "Cranes",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/construction.jpeg",
  },
  {
    id: "g12",
    title: "Industrial Equipment Deployment",
    category: "Projects",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/WhatsApp-Image-2021-08-17-at-10.34.49-AM.jpeg",
  },
];

export const SDS_TEAM = [
  {
    name: "Chandrashekher Singh",
    role: "Business Manager",
    phone: "+91 7607318849",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/chandrashekher.jpeg",
  },
  {
    name: "Ashok Singh",
    role: "Operations Manager",
    phone: "+91 8318284615",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/Remini20210811180942522.jpg",
  },
  {
    name: "Prem Singh",
    role: "Welding Specialist",
    phone: "+91 7607318849",
    image:
      "https://sdscraneservices.in/wp-content/uploads/sites/7/2021/08/IMG-20210811-WA0012.jpg",
  },
];
