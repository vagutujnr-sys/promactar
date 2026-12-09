import pavingImage from "@/assets/paving.jpg";
import drivewayImage from "@/assets/driveway.jpg";
import tennisImage from "@/assets/tennis-court.jpg";
import industrialImage from "@/assets/industrial.jpg";
import earthworksImage from "@/assets/project10023/WhatsApp Image 2026-12-08 at 09.52.37.jpeg";
import roadImage from "@/assets/project1001/WhatsApp Image 2026-12-08 at 09.49.27.jpeg";

type ServicePath =
  | "/brick-paving"
  | "/earthworks"
  | "/driveways"
  | "/tennis-courts"
  | "/industrial-surfaces"
  | "/road-construction";

export type ServicePageData = {
  href: ServicePath;
  title: string;
  summary: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  imageAlt: string;
  overview: string;
  applications: { title: string; description: string }[];
  process: { title: string; description: string }[];
  planningFactors: string[];
  questions: { question: string; answer: string }[];
};

export const servicePages = {
  paving: {
    href: "/brick-paving",
    title: "Brick paving",
    summary: "Paved driveways, walkways and outdoor areas planned around your site and finish.",
    intro:
      "Create a practical paved surface with a finish selected for the property, its daily use and the conditions on site.",
    seoTitle: "Brick Paving in Gauteng | Pro Mactar",
    seoDescription:
      "Explore brick paving for driveways, walkways and outdoor areas. Pro Mactar assesses the site, levels and intended use before preparing a project scope.",
    image: pavingImage,
    imageAlt: "Brick pavers being carefully laid and aligned",
    overview:
      "A durable paved area starts below the visible blocks. Levels, runoff, ground conditions, edge restraint and the way the surface will be used all influence the preparation and finish. We discuss these factors before confirming the work required.",
    applications: [
      {
        title: "Driveways and parking",
        description:
          "Plan a paved entrance or parking area around vehicle access, turning space and the loads it needs to handle.",
      },
      {
        title: "Walkways and entrances",
        description:
          "Create a defined route between gates, buildings and outdoor areas, with levels and water flow considered.",
      },
      {
        title: "Courtyards and outdoor spaces",
        description:
          "Choose a layout and paving finish suited to the shape, use and appearance of the space.",
      },
    ],
    process: [
      {
        title: "Assess the site",
        description:
          "Review dimensions, existing ground, access, levels and drainage, then clarify the intended use.",
      },
      {
        title: "Agree the scope",
        description:
          "Confirm the paving area, material and pattern, preparation needed, edges and how the work meets existing surfaces.",
      },
      {
        title: "Prepare and install",
        description:
          "Complete the agreed ground and base preparation before laying, cutting and finishing the paved area.",
      },
      {
        title: "Review the finished work",
        description:
          "Walk through the completed scope and note any agreed follow-up or care guidance.",
      },
    ],
    planningFactors: [
      "Total area, shape and the amount of cutting around edges or existing features.",
      "Ground condition, excavation and the base preparation required for the intended loads.",
      "Levels, runoff and connections to existing drainage or paving.",
      "Paver selection, laying pattern, edging and access to the work area.",
    ],
    questions: [
      {
        question: "Can you pave over an existing surface?",
        answer:
          "That depends on the condition, levels, drainage and stability of the existing surface. A site assessment is needed before recommending an overlay or removal and rebuilding.",
      },
      {
        question: "What affects the price of brick paving?",
        answer:
          "Area, paver choice, excavation, base preparation, access, edging and drainage all affect the scope. We confirm these before preparing a project-specific quotation.",
      },
      {
        question: "Do you assess the site before quoting?",
        answer:
          "Yes. A site visit helps us understand ground conditions, levels, access and the intended use before confirming a suitable scope.",
      },
    ],
  },
  earthworks: {
    href: "/earthworks",
    title: "Earthworks & site preparation",
    summary:
      "Ground preparation and shaping for new surfaces, access areas and construction sites.",
    intro:
      "Prepare the ground with a clear understanding of levels, access, material movement and what the finished surface needs to support.",
    seoTitle: "Earthworks & Site Preparation in Gauteng | Pro Mactar",
    seoDescription:
      "Site preparation and earthworks for paving, driveways, roads and industrial surfaces. Discuss ground conditions and project scope with Pro Mactar.",
    image: earthworksImage,
    imageAlt: "Excavator preparing a gravel base on a construction site",
    overview:
      "Earthworks establish the shape and condition of the ground before paving, surfacing or other construction proceeds. The right scope depends on the existing site, intended levels, material and how the completed area will be used.",
    applications: [
      {
        title: "Surface preparation",
        description: "Prepare an area ahead of a driveway, paved space, yard or road surface.",
      },
      {
        title: "Cut, fill and level changes",
        description:
          "Discuss excavation, fill and grading requirements where the existing ground does not match the proposed layout.",
      },
      {
        title: "Access and working areas",
        description:
          "Plan practical access and working space around the site, existing structures and construction sequence.",
      },
    ],
    process: [
      {
        title: "Understand the site",
        description:
          "Review existing ground, access constraints, levels and the proposed use of the area.",
      },
      {
        title: "Confirm the design requirements",
        description:
          "Agree the required levels, material handling and how the prepared area connects to adjoining surfaces.",
      },
      {
        title: "Prepare the ground",
        description:
          "Complete the agreed excavation, shaping and preparation work for the next construction stage.",
      },
      {
        title: "Coordinate the next stage",
        description:
          "Check the prepared area against the agreed scope before paving, roadwork or surfacing continues.",
      },
    ],
    planningFactors: [
      "Existing ground conditions and the extent of excavation or imported material required.",
      "Proposed finished levels and connections to buildings, roads or boundaries.",
      "Water runoff, access for equipment and space to move material.",
      "Any engineering drawings, service locations or approvals relevant to the site.",
    ],
    questions: [
      {
        question: "Can earthworks be priced from an area measurement alone?",
        answer:
          "Area is only one part of the scope. Existing levels, ground conditions, material movement, access and the intended finished surface also need to be considered.",
      },
      {
        question: "Can site preparation be quoted together with paving or roadwork?",
        answer:
          "Yes. Tell us about the full project so the preparation and finished surface can be discussed as connected parts of the scope.",
      },
      {
        question: "Do you need plans before assessing earthworks?",
        answer:
          "Share any available drawings or site information when you enquire. We can discuss what is needed to assess and define the work.",
      },
    ],
  },
  driveways: {
    href: "/driveways",
    title: "Domestic driveways",
    summary: "Residential driveway construction and upgrades planned for access, drainage and use.",
    intro:
      "Make the route to your home work better with a driveway scope built around the entrance, parking needs and site conditions.",
    seoTitle: "Domestic Driveway Construction in Gauteng | Pro Mactar",
    seoDescription:
      "Plan a new or upgraded residential driveway with Pro Mactar. Discuss surface choices, access, levels, preparation and project pricing.",
    image: drivewayImage,
    imageAlt: "Completed residential driveway surfaced with interlocking pavers",
    overview:
      "A driveway must connect cleanly to the entrance and parking area while dealing with the site's levels and water flow. We assess the space, access and preferred finish before confirming the preparation and construction scope.",
    applications: [
      {
        title: "New driveway installations",
        description:
          "Plan access from the property entrance to parking or a garage, including the layout and surface finish.",
      },
      {
        title: "Driveway extensions",
        description:
          "Discuss additional parking or access areas and how they should connect to existing paving and boundaries.",
      },
      {
        title: "Replacement and upgrades",
        description:
          "Assess an existing surface that needs repair, replacement or a different layout before work is scoped.",
      },
    ],
    process: [
      {
        title: "Share your requirements",
        description:
          "Tell us where the driveway is, how it is used, the approximate size and the finish you have in mind.",
      },
      {
        title: "Assess access and ground",
        description:
          "Review levels, entry width, turning and parking space, existing surfaces and water runoff.",
      },
      {
        title: "Confirm the specification",
        description:
          "Agree the measured area, surface, preparation, edges and any work needed to connect to the property.",
      },
      {
        title: "Schedule the agreed work",
        description:
          "Proceed against the confirmed quotation and scope, with site conditions and access understood.",
      },
    ],
    planningFactors: [
      "Driveway dimensions, shape, entrance width and turning requirements.",
      "Surface choice and the expected vehicle use.",
      "Ground preparation, levels, drainage and connections to existing surfaces.",
      "Site access, boundaries, gates and any services in the work area.",
    ],
    questions: [
      {
        question: "Can you recommend a driveway finish?",
        answer:
          "We can discuss the available surface options in relation to your site, intended use and budget. The final recommendation follows a review of the area and your preferences.",
      },
      {
        question: "Is there a December standard-driveway special?",
        answer:
          "A R16,000 fixed-price special is available for qualifying standard driveways during December 2026. Site dimensions, preparation and access must be confirmed before the offer is accepted.",
      },
      {
        question: "What should I send when asking for a driveway quote?",
        answer:
          "Share your location, approximate dimensions, preferred finish and a few photos of the entrance and work area. We will confirm whether a site visit is needed.",
      },
    ],
  },
  tennisCourts: {
    href: "/tennis-courts",
    title: "Tennis courts",
    summary:
      "Tennis court construction and surface development planned around the facility and site.",
    intro:
      "Plan a tennis court project with the site, intended use, surface and supporting requirements considered together.",
    seoTitle: "Tennis Court Construction in Gauteng | Pro Mactar",
    seoDescription:
      "Discuss tennis court construction and surface development with Pro Mactar. Plan the site, court layout, surfacing and supporting work.",
    image: tennisImage,
    imageAlt: "Outdoor tennis court with a finished playing surface and net",
    overview:
      "A court project involves more than the playing surface. The available site, levels, water management, access, court layout and any supporting facilities influence what can be delivered and how it should be scoped.",
    applications: [
      {
        title: "New court projects",
        description:
          "Discuss the site and requirements for a new tennis court, including the proposed playing area and surrounding space.",
      },
      {
        title: "Court surface development",
        description:
          "Review the existing court condition and the surface work being considered before agreeing on a suitable scope.",
      },
      {
        title: "Recreational facilities",
        description:
          "Plan a court area as part of a school, club, residential or other recreational facility.",
      },
    ],
    process: [
      {
        title: "Review the proposed facility",
        description:
          "Discuss the intended users, available space, access and any existing plans or court information.",
      },
      {
        title: "Assess the site",
        description:
          "Consider levels, drainage, ground conditions and how the work area can be accessed.",
      },
      {
        title: "Define the court scope",
        description:
          "Confirm the playing area, surface work and any supporting items that are included or excluded.",
      },
      {
        title: "Coordinate delivery",
        description:
          "Agree the project sequence and any dependencies with other site or facility work.",
      },
    ],
    planningFactors: [
      "Available site dimensions and the proposed court layout.",
      "Existing ground, levels and water management.",
      "The surface specification and intended use of the court.",
      "Access, surrounding space and any separate fencing or lighting requirements.",
    ],
    questions: [
      {
        question: "Can an existing tennis court be resurfaced?",
        answer:
          "That depends on the condition of the current surface and the underlying base. Share photos and any available information so the work can be assessed.",
      },
      {
        question: "Do you install fencing and lighting?",
        answer:
          "These items need to be specified separately when the project is assessed. We will confirm what is included in the written scope rather than assume they form part of the surfacing work.",
      },
      {
        question: "What information helps with a court enquiry?",
        answer:
          "Send the site location, approximate dimensions, whether the court is new or existing, and any plans or photos you have.",
      },
    ],
  },
  industrialSurfaces: {
    href: "/industrial-surfaces",
    title: "Industrial driveways & surfaces",
    summary:
      "Hard-wearing yard, access and parking surfaces scoped for the site's operational use.",
    intro:
      "Plan industrial surfaces around how vehicles, deliveries and day-to-day operations move through the site.",
    seoTitle: "Industrial Driveways & Surfaces in Gauteng | Pro Mactar",
    seoDescription:
      "Industrial yard, driveway and access surface construction by Pro Mactar. Assess site use, loading, drainage and preparation requirements.",
    image: industrialImage,
    imageAlt: "Large industrial yard with vehicle access and a hard surface",
    overview:
      "Industrial areas often combine access routes, turning areas, parking and loading zones. The intended traffic and operating conditions should guide the surface specification, ground preparation and drainage requirements.",
    applications: [
      {
        title: "Yards and hardstands",
        description:
          "Plan usable external areas for vehicle movement, storage or day-to-day site operations.",
      },
      {
        title: "Access and circulation routes",
        description:
          "Discuss the routes vehicles use to enter, move through and leave the property.",
      },
      {
        title: "Parking and loading areas",
        description:
          "Scope surface work for parking, loading and service zones based on how each area is used.",
      },
    ],
    process: [
      {
        title: "Understand site operations",
        description:
          "Discuss vehicle types, movement, loading areas and any operational constraints during construction.",
      },
      {
        title: "Review the site and specification",
        description:
          "Assess existing surfaces, ground conditions, drainage, levels and any engineering requirements.",
      },
      {
        title: "Define staging and access",
        description:
          "Agree the areas included, site access arrangements and how the work can be sequenced.",
      },
      {
        title: "Confirm the written scope",
        description:
          "Record the surface, preparation, drainage interfaces and any exclusions before work begins.",
      },
    ],
    planningFactors: [
      "Vehicle types, traffic frequency and loading requirements for each area.",
      "Ground conditions and any engineering or pavement design specification.",
      "Drainage, finished levels and connections to existing infrastructure.",
      "Work staging, access restrictions and the need to keep parts of the site operational.",
    ],
    questions: [
      {
        question: "Can you quote an industrial yard from a plan?",
        answer:
          "Plans are useful, especially when they show levels, traffic and loading requirements. A site review may still be needed to confirm existing conditions and access.",
      },
      {
        question: "What should the surface be designed for?",
        answer:
          "The project team should identify the vehicles, loading and operating conditions each area will experience. Any required engineering specification should be shared before the work is priced.",
      },
      {
        question: "Can work be staged around operations?",
        answer:
          "Staging can be discussed during planning. The options depend on the site layout, access, safety requirements and the areas included in the project.",
      },
    ],
  },
  roadConstruction: {
    href: "/road-construction",
    title: "Asphalt & road construction",
    summary:
      "Road building, asphalt surfacing and preparation planned for site conditions and use.",
    intro:
      "Plan road and asphalt work from the ground up, with preparation, levels, drainage and the finished surface considered as one scope.",
    seoTitle: "Asphalt & Road Construction in Gauteng | Pro Mactar",
    seoDescription:
      "Road construction, asphalt surfacing and road preparation by Pro Mactar. Discuss access, existing conditions, drainage and project scope.",
    image: roadImage,
    imageAlt: "New asphalt road surface from a Pro Mactar project",
    overview:
      "Road and asphalt projects vary from new access routes to resurfacing existing areas. The scope depends on the road condition, traffic, ground and base, levels, drainage and the applicable project specification.",
    applications: [
      {
        title: "New roads and access routes",
        description:
          "Discuss site preparation and surfacing for private, commercial or infrastructure access routes.",
      },
      {
        title: "Asphalt surfacing",
        description:
          "Assess the area, existing layers and intended use before determining the surfacing scope.",
      },
      {
        title: "Road repairs and resurfacing",
        description:
          "Review the existing surface and underlying condition to understand what preparation or renewal is needed.",
      },
    ],
    process: [
      {
        title: "Review the site and intended use",
        description:
          "Discuss the route, traffic, existing condition, constraints and any available plans or specifications.",
      },
      {
        title: "Assess preparation requirements",
        description:
          "Review ground and base conditions, levels, drainage and any existing surface that may need treatment.",
      },
      {
        title: "Agree the construction scope",
        description:
          "Define the areas, preparation, materials, surface finish, interfaces and any exclusions in writing.",
      },
      {
        title: "Coordinate the work",
        description:
          "Plan access, sequencing and site arrangements around the agreed scope and operating conditions.",
      },
    ],
    planningFactors: [
      "Road dimensions, traffic type and expected use.",
      "Existing ground, base and surfacing condition.",
      "Levels, drainage, tie-ins and access during construction.",
      "Engineering drawings, material specifications and project requirements.",
    ],
    questions: [
      {
        question: "Can asphalt be laid over an existing road?",
        answer:
          "An overlay is only suitable when the existing surface and underlying layers are appropriate. The road needs to be assessed for condition, levels, drainage and preparation requirements.",
      },
      {
        question: "What does asphalt surfacing cost?",
        answer:
          "A December 2026 special is approximately R120 per square metre for asphalt surfacing. The final rate and scope are confirmed after reviewing the site and project requirements.",
      },
      {
        question: "Do you handle road preparation as well as surfacing?",
        answer:
          "Preparation and surfacing can be discussed together. The written quotation should state exactly which ground, base, drainage and surface work is included.",
      },
    ],
  },
} satisfies Record<string, ServicePageData>;
