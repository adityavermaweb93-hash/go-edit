import fs from "fs/promises";
import path from "path";

export interface FacilityHighlight {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  sortOrder: number;
}

export interface FacilityItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  fullImageUrl?: string;
  sortOrder: number;
}

export interface FacilitiesPageData {
  heroTitle: string;
  introHeading: string;
  introDescription: string;
  highlights: FacilityHighlight[];
  items: FacilityItem[];
  updatedAt: string;
}

const DATA_FILE = path.join(process.cwd(), "data", "facilities.json");

export const DEFAULT_FACILITIES_DATA: FacilitiesPageData = {
  heroTitle: "FACILITIES",
  introHeading: "Campus Facilities",
  introDescription:
    "The mission of our campus facilities is to promote a redemptive community of learning by providing enrichment, support, and accountability for the students entrusted to Calvary Bible College.",
  highlights: [
    {
      id: "hl-1",
      title: "Outreach Life",
      description:
        "Practical ministry spaces and outreach coordination supporting local church engagement and evangelism.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/icon_materials.png",
      sortOrder: 0,
    },
    {
      id: "hl-2",
      title: "College Life",
      description:
        "Residential hostels, dining halls, sports grounds, and fellowship spaces built for Christian community.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/icon_materials.png",
      sortOrder: 1,
    },
    {
      id: "hl-3",
      title: "Study Life",
      description:
        "Dedicated classrooms, theological library resources, and quiet study areas for biblical scholarship.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/01/icon_diploma.png",
      sortOrder: 2,
    },
  ],
  items: [
    {
      id: "fac-1",
      title: "Annual Sports & Athletics",
      description:
        "Student teams gathered in the campus assembly hall for annual sports awards and fellowship.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0386-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0386-Copy-scaled.jpg",
      sortOrder: 0,
    },
    {
      id: "fac-2",
      title: "Indoor Recreation & Awards",
      description:
        "Faculty and students celebrating indoor tournament achievements in the campus recreation hall.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0328-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0328-scaled.jpg",
      sortOrder: 1,
    },
    {
      id: "fac-3",
      title: "Student Fellowship Hall",
      description:
        "Multi-purpose auditorium hosting student gatherings, celebrations, and college events.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0401-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0401-Copy-scaled.jpg",
      sortOrder: 2,
    },
    {
      id: "fac-4",
      title: "Campus Sports Recognition",
      description:
        "Awarding medals and trophies to student athletes during the annual college sports meet.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0330-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0330-scaled.jpg",
      sortOrder: 3,
    },
    {
      id: "fac-5",
      title: "Graduation & Commencement",
      description:
        "Graduating class and faculty gathered on the main stage for commencement exercises.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0138-scaled-1024x680.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0138-scaled.jpg",
      sortOrder: 4,
    },
    {
      id: "fac-6",
      title: "Outdoor Campus Grounds",
      description:
        "Open campus grounds used for outdoor sports, team building, and student recreation.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0892-scaled-1024x680.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0892-scaled.jpg",
      sortOrder: 5,
    },
    {
      id: "fac-7",
      title: "Student Activities & Games",
      description:
        "Students participating in friendly competitions and campus community activities.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0241-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0241-Copy-scaled.jpg",
      sortOrder: 6,
    },
    {
      id: "fac-8",
      title: "Chapel & Choir Stage",
      description:
        "Students leading worship and choral ministry in the college chapel auditorium.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0156-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0156-Copy-scaled.jpg",
      sortOrder: 7,
    },
    {
      id: "fac-9",
      title: "Campus Dining & Fellowship",
      description:
        "Students sharing communal meals together in the college dining facility.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0211-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0211-Copy-scaled.jpg",
      sortOrder: 8,
    },
    {
      id: "fac-10",
      title: "Student Community Events",
      description:
        "Indoor student life events fostering camaraderie across batches.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0362-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0362-Copy-scaled.jpg",
      sortOrder: 9,
    },
    {
      id: "fac-11",
      title: "Campus Dining Hall",
      description:
        "Daily meals and table fellowship prepared for resident students and staff.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0201-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0201-Copy-scaled.jpg",
      sortOrder: 10,
    },
    {
      id: "fac-12",
      title: "Athletics & Team Events",
      description:
        "Students cheering and competing in annual college athletics and team games.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0246-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0246-Copy-scaled.jpg",
      sortOrder: 11,
    },
    {
      id: "fac-13",
      title: "Student Recreation Lounge",
      description:
        "Indoor games and fellowship spaces for students outside class hours.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0320-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0320-scaled.jpg",
      sortOrder: 12,
    },
    {
      id: "fac-14",
      title: "Chapel Worship & Music",
      description:
        "Dedicated music and worship space supporting regular chapel services.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0090-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0090-Copy-scaled.jpg",
      sortOrder: 13,
    },
    {
      id: "fac-15",
      title: "Campus Grounds & Assembly",
      description:
        "Scenic campus courtyard and outdoor assembly area for student life.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC08675-scaled-e1742973487138-1024x689.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC08675-scaled-e1742973487138.jpg",
      sortOrder: 14,
    },
    {
      id: "fac-16",
      title: "Sports & Cultural Day",
      description:
        "Student groups celebrating teamwork and sportsmanship in the main hall.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0405-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0405-Copy-scaled.jpg",
      sortOrder: 15,
    },
    {
      id: "fac-17",
      title: "Student Leadership & Awards",
      description:
        "Recognizing student leadership and participation across campus activities.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0398-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0398-Copy-scaled.jpg",
      sortOrder: 16,
    },
    {
      id: "fac-18",
      title: "Choir & Music Ministry",
      description:
        "Students rehearsing and ministering through music in the main auditorium.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0091-Copy-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0091-Copy-Copy-scaled.jpg",
      sortOrder: 17,
    },
    {
      id: "fac-19",
      title: "Community Meal & Kitchen",
      description:
        "Organized kitchen and dining facilities serving the campus community.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0198-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0198-Copy-scaled.jpg",
      sortOrder: 18,
    },
    {
      id: "fac-20",
      title: "Convocation & Special Services",
      description:
        "Main auditorium prepared for special convocations, choir, and chapel services.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0089-1-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0089-1-scaled.jpg",
      sortOrder: 19,
    },
    {
      id: "fac-21",
      title: "Academic & Chapel Gathering",
      description:
        "Students and faculty gathered together for worship and academic instruction.",
      imageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0145-Copy-scaled-1024x681.jpg",
      fullImageUrl:
        "https://calvaryindia.com/wp-content/uploads/2021/07/DSC_0145-Copy-scaled.jpg",
      sortOrder: 20,
    },
  ],
  updatedAt: new Date().toISOString(),
};

export async function readFacilitiesData(): Promise<FacilitiesPageData> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<FacilitiesPageData>;
    return {
      heroTitle: parsed.heroTitle || DEFAULT_FACILITIES_DATA.heroTitle,
      introHeading: parsed.introHeading || DEFAULT_FACILITIES_DATA.introHeading,
      introDescription:
        parsed.introDescription || DEFAULT_FACILITIES_DATA.introDescription,
      highlights: Array.isArray(parsed.highlights)
        ? [...parsed.highlights].sort((a, b) => a.sortOrder - b.sortOrder)
        : DEFAULT_FACILITIES_DATA.highlights,
      items: Array.isArray(parsed.items)
        ? [...parsed.items].sort((a, b) => a.sortOrder - b.sortOrder)
        : DEFAULT_FACILITIES_DATA.items,
      updatedAt: parsed.updatedAt || new Date().toISOString(),
    };
  } catch {
    await writeFacilitiesData(DEFAULT_FACILITIES_DATA);
    return DEFAULT_FACILITIES_DATA;
  }
}

export async function writeFacilitiesData(
  data: FacilitiesPageData
): Promise<FacilitiesPageData> {
  const normalized: FacilitiesPageData = {
    ...data,
    highlights: [...data.highlights]
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((item, idx) => ({ ...item, sortOrder: idx })),
    items: [...data.items]
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((item, idx) => ({ ...item, sortOrder: idx })),
    updatedAt: new Date().toISOString(),
  };

  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(normalized, null, 2), "utf8");
  return normalized;
}
