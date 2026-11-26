export const fallbackSettings = {
  id: "default",
  businessName: "UD Sounds",
  tagline: "Professional Sound System Rental, Audio Engineering & Church Audio Workshops",
  aboutShort:
    "UD Sounds provides tour-grade sound system rentals, heavy-duty custom flight cases, and 2-Day Church Sound System Management Workshops across Dimapur, Medziphema, and Kohima, Nagaland.",
  aboutStory:
    "UD Sounds is dedicated to elevating live sound reinforcement and church audio management throughout Dimapur, Medziphema, Kohima, and the broader Northeast region. From deploying multi-thousand-watt speaker configurations at youth golden jubilee concerts to empowering church tech ministries through hands-on console management workshops, we combine pro audio engineering with dependable hardware and custom flight cases.",
  email: "contact@udsounds.in",
  phone: "+91 98620 00000",
  whatsappNumber: "+91 98620 00000",
  address: "Dimapur",
  city: "Dimapur",
  state: "Nagaland",
  country: "India",
  instagramUrl: "https://www.instagram.com/ud_sounds/",
  primaryColor: "#f59e0b",
  accentColor: "#f59e0b",
};

export const fallbackServices = [
  {
    id: "srv-1",
    title: "Sound System Rental",
    slug: "sound-system-rental",
    shortDesc:
      "Full-scale live sound reinforcement systems for church jubilees, concerts, college festivals, and wedding ceremonies.",
    fullDesc:
      "UD Sounds provides tour-grade live sound reinforcement systems tailored for high-stakes acoustic environments. Whether organizing a youth jubilee concert, a church conference, a college cultural fest, or an outdoor wedding, we configure tuned speaker clusters, high-headroom subwoofers, precision stage monitors, and multi-channel digital front-of-house mixing for immaculate vocal clarity and balanced acoustic punch.",
    features: JSON.stringify([
      "Tour-grade line array & point-source speaker clusters",
      "High-headroom subwoofers for powerful, clean low-end",
      "Digital Front of House (FOH) console mixing",
      "Dedicated stage monitoring and multi-channel wireless mic systems",
      "On-site certified audio engineer & sound technicians",
    ]),
    imageUrl: "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
    displayOrder: 1,
    isPublished: true,
  },
  {
    title: "Sound System Management Workshop for Churches & Institutions",
    slug: "church-sound-system-management-workshop",
    id: "srv-2",
    shortDesc:
      "Comprehensive 2-day intensive training for church sound operators, audio teams, and educational institutions.",
    fullDesc:
      "Designed specifically for church sound operators, choir coordinators, and institution technicians, our signature 2-Day Basic & Intermediate Sound System Management Workshop bridges the gap between gear and clarity. Participants gain hands-on operational mastery over digital mixing consoles (including the Yamaha TF series), gain staging, parametric EQ, feedback prevention, microphone placement, dynamic compression, and speaker tuning.",
    features: JSON.stringify([
      "Hands-on training with digital mixing consoles (Yamaha TF series)",
      "Proper gain staging, headroom management, and signal flow",
      "Parametric EQ, high-pass filtering, and dynamic compression",
      "Acoustic feedback prevention and stage bleed reduction",
      "Microphone selection, polar patterns, and choir micing techniques",
      "System maintenance, cabling hygiene, and troubleshoot checklists",
    ]),
    imageUrl: "/media/gallery/church-sound-workshop-banner.jpg",
    displayOrder: 2,
    isPublished: true,
  },
  {
    title: "Sound System & Custom Flight Cases",
    slug: "sound-system-flight-cases-dealing",
    id: "srv-3",
    shortDesc:
      "Authorized sales and distribution of pro audio equipment, digital mixers, and rugged custom-fabricated flight cases.",
    fullDesc:
      "Protect your sensitive touring gear, digital mixers, power amps, and cable snakes with custom heavy-duty road cases. UD Sounds specializes in precision flight cases engineered with aluminum extrusion borders, recessed steel latches, shock-absorbing high-density foam, and industrial casters to ensure equipment survives rigorous transit between venues and churches.",
    features: JSON.stringify([
      "Custom flight cases tailored for mixing consoles (Yamaha, Allen & Heath, Behringer)",
      "Standard 19-inch rack cases for amplifiers, processors, and wireless receivers",
      "Cable trunks, microphone vaults, and pedalboard road cases",
      "Professional audio cables, multi-pin snakes, and stage boxes",
      "Pro audio equipment supply and consultation",
    ]),
    imageUrl: "/media/gallery/custom-flight-cases-gear.jpg",
    displayOrder: 3,
    isPublished: true,
  },
  {
    title: "Front of House (FOH) Live Mixing & Audio Engineering",
    slug: "foh-live-mixing-audio-engineering",
    id: "srv-4",
    shortDesc:
      "Professional front-of-house sound engineers and stage technicians for flawless live event mixing.",
    fullDesc:
      "Great sound requires more than expensive speakers; it requires experienced ears behind the console. UD Sounds provides experienced live audio engineers and FOH technicians who understand musical balance, vocal intelligibility, dynamic range, and venue acoustics, collaborating with premier teams like Frequency Hub to bring concerts and services alive.",
    features: JSON.stringify([
      "Expert FOH live mixing for bands, choirs, and keynote speakers",
      "Multitrack digital audio recording direct from mixer consoles",
      "Stage management, patch routing, and monitor mixes",
      "Real-time acoustic analysis and room tuning",
    ]),
    imageUrl: "/media/gallery/yamaha-tf3-live-mixing.jpg",
    displayOrder: 4,
    isPublished: true,
  },
  {
    id: "srv-5",
    title: "The Jam Room (Rehearse • Record • Perform)",
    slug: "the-jam-room-by-ud-sounds",
    shortDesc:
      "Acoustically treated private rehearsal and recording studio at The Courtyard, Kuda Village (Near Greenwood School), Dimapur.",
    fullDesc:
      "The Jam Room by UD Sounds is a dedicated pro audio facility built for bands, church worship teams, choirs, and solo artists to rehearse, record, and perform. Equipped with a Pearl acoustic drum kit, high-headroom PA speakers, Yamaha digital console, dynamic & condenser microphones, and comfortable isolation acoustics.",
    features: JSON.stringify([
      "Premium Sound Equipment & Yamaha digital mixing desk",
      "Professional Mic Setup with vocal & instrument microphones",
      "Private & comfortable acoustically isolated sound room",
      "Pearl acoustic drum kit, keyboard feeds & guitar backline",
      "Hourly rehearsal slots & multitrack live recording options",
    ]),
    imageUrl: "/media/jam-room/the-jam-room-poster.jpg",
    displayOrder: 5,
    isPublished: true,
  },
];

export const fallbackGallery = [
  {
    id: "gal-1",
    title: "Town Baptist Church Youth Golden Jubilee Concert",
    category: "live-events",
    caption:
      "Full stage sound reinforcement and live acoustic engineering deployed for the Youth Golden Jubilee Concert at Town Baptist Church, working alongside Frequency Hub and FOH engineer Petekhrieliemets.",
    imageUrl: "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
    thumbUrl: "/media/thumbnails/golden-jubilee-thumb.jpg",
    sourcePostUrl: "https://www.instagram.com/reel/DT-Yqvvkx1x/",
    displayOrder: 1,
    isFeatured: true,
    isPublished: true,
  },
  {
    id: "gal-2",
    title: "Two Days Workshop on Basic Sound System Management",
    category: "workshops",
    caption:
      "Official training curriculum and workshop setup offered to churches and institutions across Dimapur and Northeast India.",
    imageUrl: "/media/gallery/church-sound-workshop-banner.jpg",
    thumbUrl: "/media/thumbnails/church-workshop-thumb.jpg",
    sourcePostUrl: "https://www.instagram.com/p/DPWRLvWk41k/",
    displayOrder: 2,
    isFeatured: true,
    isPublished: true,
  },
  {
    id: "gal-3",
    title: "Mission Centre Medziphema Workshop (Day 1)",
    category: "workshops",
    caption:
      "Practical console training and acoustic signal chain demonstration during Day 1 of the Sound System Management workshop at Mission Centre, Medziphema.",
    imageUrl: "/media/gallery/medziphema-sound-workshop.jpg",
    thumbUrl: "/media/thumbnails/medziphema-workshop-thumb.jpg",
    sourcePostUrl: "https://www.instagram.com/p/DZfFQmvmuf4/",
    displayOrder: 3,
    isFeatured: true,
    isPublished: true,
  },
  {
    id: "gal-4",
    title: "Yamaha TF 3 Digital Mixer at Town Baptist Church",
    category: "equipment",
    caption:
      "Direct FOH live mix capture on Yamaha TF 3 digital console during the Dimapur Town Baptist Church fundraise concert.",
    imageUrl: "/media/gallery/yamaha-tf3-live-mixing.jpg",
    thumbUrl: "/media/thumbnails/yamaha-tf3-thumb.jpg",
    sourcePostUrl: "https://www.instagram.com/reel/DOtbx1dkzJt/",
    displayOrder: 4,
    isFeatured: true,
    isPublished: true,
  },
  {
    id: "gal-5",
    title: "Pro Audio Live Sound Rig & Stage Deployment",
    category: "live-events",
    caption:
      "High-power live sound speaker deployment and stage monitoring array for live music performances in Nagaland.",
    imageUrl: "/media/gallery/pro-audio-live-sound-rig.jpg",
    thumbUrl: "/media/thumbnails/pro-audio-rig-thumb.jpg",
    sourcePostUrl: "https://www.instagram.com/p/DdRnos8TC05/",
    displayOrder: 5,
    isFeatured: false,
    isPublished: true,
  },
  {
    id: "gal-6",
    title: "Custom Aluminum Flight Cases & Pro Gear",
    category: "flight-cases",
    caption:
      "Heavy-duty protective road cases engineered for mixers, rack gear, and audio cables to ensure zero damage during event logistics.",
    imageUrl: "/media/gallery/custom-flight-cases-gear.jpg",
    thumbUrl: "/media/thumbnails/flight-case-gear-thumb.jpg",
    sourcePostUrl: "https://www.instagram.com/p/DPWRLvWk41k/",
    displayOrder: 6,
    isFeatured: false,
    isPublished: true,
  },
];

export const fallbackProjects = [
  {
    id: "proj-1",
    title: "Town Baptist Church Youth Golden Jubilee Concert",
    slug: "town-baptist-church-golden-jubilee",
    category: "Live Concert & Jubilee",
    clientOrChurch: "Town Baptist Church Youth Department",
    location: "Dimapur / Nagaland",
    eventDate: "January 2026",
    description:
      "Provided comprehensive live concert sound reinforcement for the landmark Youth Golden Jubilee Concert held at Town Baptist Church. Collaborated seamlessly with Frequency Hub and FOH engineer Petekhrieliemets to deliver expansive dynamic range, crystal-clear vocal articulation, and punchy acoustic balance across a full house.",
    highlights: JSON.stringify([
      "Full house concert sound coverage with zero feedback issues",
      "Collaboration with Frequency Hub and FOH engineer Petekhrieliemets",
      "Direct digital console recording and high-definition stage sound monitoring",
      "Multi-channel wireless system management for band, backing vocals, and speakers",
    ]),
    coverImage: "/media/events/golden-jubilee-concert-stage.jpg",
    galleryImages: JSON.stringify([
      "/media/gallery/town-baptist-youth-golden-jubilee.jpg",
      "/media/videos/golden-jubilee-reel-thumb.jpg",
    ]),
    displayOrder: 1,
    isPublished: true,
  },
  {
    id: "proj-2",
    title: "Two-Day Basic Sound System Management Workshop",
    slug: "two-day-church-sound-workshop",
    category: "Educational Workshop",
    clientOrChurch: "Churches & Community Institutions",
    location: "Dimapur & Surrounding Districts",
    eventDate: "October 2025",
    description:
      "An intensive 2-day hands-on audio engineering workshop curated specifically for church audio volunteers, youth ministry technicians, and institution sound directors. Covered fundamental to intermediate mixing concepts, gain structure, microphone placement techniques, and EQ problem-solving.",
    highlights: JSON.stringify([
      "Comprehensive 2-day curriculum for church technicians and volunteers",
      "Practical console mixing drills on digital mixers",
      "Feedback elimination techniques and stage bleed control",
      "Troubleshooting guide and ongoing mentorship for church audio teams",
    ]),
    coverImage: "/media/gallery/church-sound-workshop-banner.jpg",
    galleryImages: JSON.stringify([
      "/media/gallery/church-sound-workshop-banner.jpg",
      "/media/thumbnails/church-workshop-thumb.jpg",
    ]),
    displayOrder: 2,
    isPublished: true,
  },
  {
    id: "proj-3",
    title: "Sound System Management Workshop at Mission Centre Medziphema",
    slug: "medziphema-mission-centre-workshop",
    category: "Audio Training & Clinic",
    clientOrChurch: "Mission Centre Medziphema",
    location: "Medziphema, Nagaland",
    eventDate: "June 2026",
    description:
      "Delivered hands-on audio clinic and sound system management training at Mission Centre Medziphema. Equipped church sound volunteers with the technical confidence to tune house speakers, mic complex choirs, set monitor mixes, and optimize console headroom.",
    highlights: JSON.stringify([
      "Hands-on console coaching on live sanctuary equipment",
      "Choir and acoustic instrument micing setups",
      "Proper gain staging from microphone preamps to power amplifiers",
      "Optimizing acoustic coverage in reverent worship halls",
    ]),
    coverImage: "/media/events/medziphema-workshop-day1.jpg",
    galleryImages: JSON.stringify([
      "/media/gallery/medziphema-sound-workshop.jpg",
      "/media/thumbnails/medziphema-workshop-thumb.jpg",
    ]),
    displayOrder: 3,
    isPublished: true,
  },
];

export const fallbackVideos = [
  {
    id: "vid-1",
    title: "Town Baptist Church Youth Golden Jubilee Concert Highlight",
    platform: "INSTAGRAM_REEL",
    embedUrl: "https://www.instagram.com/reel/DT-Yqvvkx1x/embed/",
    postUrl: "https://www.instagram.com/reel/DT-Yqvvkx1x/",
    thumbnailUrl: "/media/videos/golden-jubilee-reel-thumb.jpg",
    description:
      "Live concert performance and stage energy at Town Baptist Church Youth Golden Jubilee Concert. Collaborating with Frequency Hub and FOH engineer Petekhrieliemets.",
    duration: "0:45",
    displayOrder: 1,
    isPublished: true,
  },
  {
    id: "vid-2",
    title: "Direct Yamaha TF 3 Board Audio: Dimapur Fundraise Concert",
    platform: "INSTAGRAM_REEL",
    embedUrl: "https://www.instagram.com/reel/DOtbx1dkzJt/embed/",
    postUrl: "https://www.instagram.com/reel/DOtbx1dkzJt/",
    thumbnailUrl: "/media/videos/yamaha-tf3-fundraise-reel-thumb.jpg",
    description:
      "Sound source recorded direct from the Yamaha TF 3 mixing console during the live fundraise concert at Town Baptist Church, Dimapur.",
    duration: "0:58",
    displayOrder: 2,
    isPublished: true,
  },
  {
    id: "vid-3",
    title: "Live Stage Audio & Visual Atmosphere",
    platform: "INSTAGRAM_REEL",
    embedUrl: "https://www.instagram.com/reel/DejSJK2yxw8/embed/",
    postUrl: "https://www.instagram.com/reel/DejSJK2yxw8/",
    thumbnailUrl: "/media/videos/live-concert-stage-reel-thumb.jpg",
    description:
      "Concert stage deployment showing lighting, acoustic dispersion, and live band reinforcement.",
    duration: "0:35",
    displayOrder: 3,
    isPublished: true,
  },
];
