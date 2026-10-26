export type ProjectStatus = "live" | "nda" | "discontinued";

export type ProjectLink = { label: string; url: string };

export type Project = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  icon: string;
  status: ProjectStatus;
  summary: string;
  overview: string;
  approach: string;
  contribution: string[];
  outcome: string;
  role?: string;
  timeline?: string;
  team?: string;
  image?: string;
  tags: string[];
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    id: "aftercart",
    number: "01",
    title: "Aftercart",
    subtitle: "Shopify shipment & order management",
    icon: "truck",
    status: "live",
    role: "Full Stack Developer",
    summary:
      "A Shopify app with a merchant dashboard for managing claims and shipment statistics, plus an admin dashboard for merchant and claims management.",
    links: [{ label: "Visit aftercart.com", url: "https://aftercart.com" }],
    overview:
      "Aftercart streamlines shipment and order management for Shopify store owners. It provides an intuitive merchant dashboard to manage claims and inspect shipment and order statistics, plus an admin dashboard for merchant onboarding, claims handling and in-depth analytics.",
    approach:
      "Built as a Shopify-integrated application with two surfaces: an admin dashboard to onboard and manage merchants, and a merchant dashboard for day-to-day claims and shipment visibility. Claim filing is automated so all parties can monitor progress centrally, speeding up resolutions and limiting the impact of shipment incidents.",
    contribution: [
      "Developed the merchant dashboard for claims management and shipment/order statistics.",
      "Built the admin dashboard to onboard merchants, manage accounts and surface claims and shipment analytics.",
      "Automated claim filing with centralized progress tracking for merchants and administrators.",
    ],
    outcome:
      "Faster, easier claim resolutions for store owners — streamlining the claims workflow while giving administrators full visibility across the ecosystem.",
    tags: ["Shopify App", "Merchant dashboard", "Admin dashboard", "Claims management", "E-commerce"],
  },
  {
    id: "leaguesgg",
    number: "02",
    title: "Leagues.gg",
    subtitle: "Esports & gaming platform",
    icon: "trophy",
    status: "live",
    role: "Full Stack Developer",
    summary:
      "A global esports platform with roles for players, coaches, managers and owners — tournaments, friendly matches, team management and comprehensive statistics.",
    links: [{ label: "Visit leagues.gg", url: "https://leagues.gg" }],
    overview:
      "Leagues.gg brings together a vibrant global community of gamers, coaches, managers and owners. It supports international tournaments and leagues across gaming titles, independent friendly matches, and comprehensive statistics — from a novice player to an esports empire owner.",
    approach:
      "Built as a role-based platform — player, coach, manager and owner — with sign-up via email, Steam or Epic Games. Tournaments and leagues run on an international stage, independent teams arrange friendly matches, and timezone preferences make sure players never miss a match.",
    contribution: [
      "Built the role-based platform covering players, coaches, managers and owners.",
      "Integrated sign-in with email, Steam and Epic Games accounts.",
      "Implemented tournament and league infrastructure plus independent team arrangements for friendly matches.",
      "Delivered comprehensive statistics for owners, coaches and players alongside timezone preferences.",
    ],
    outcome:
      "A go-to destination for the esports community — global competition, friendly practice, team management and data-driven performance tracking in one platform.",
    tags: ["Esports", "Tournaments", "Player / coach / manager roles", "Statistics", "Steam & Epic integration"],
  },
  {
    id: "cureforu",
    number: "03",
    title: "Cureforu",
    subtitle: "Medical case collaboration platform",
    icon: "medical",
    status: "live",
    role: "Full Stack Developer",
    summary:
      "A global platform for medical professionals to share and discuss rare medical cases through role-based collaboration, follow-ups and events.",
    links: [{ label: "Visit cureforu.com", url: "https://cureforu.com" }],
    overview:
      "A global collaboration platform for medical professionals — doctors and medical students — to share expertise and insights on rare medical cases, creating a repository of valuable case studies for reference and discussion.",
    approach:
      "Three roles — admin, moderator and regular user. Members share and engage with medical cases through likes, comments and bookmarks; moderators create follow-ups and invite or approve peers; admins manage approvals, events and platform statistics.",
    contribution: [
      "Built the role-based flows for admins, moderators and regular users, including approvals and platform statistics.",
      "Implemented case uploads and engagement — liking, commenting and bookmarking.",
      "Delivered follow-up collaboration spaces with invitations and join requests, plus admin-created events.",
    ],
    outcome:
      "Broke down geographical barriers in medicine, enabling collaborative learning on rare cases and leading to better-informed care.",
    tags: ["Healthcare", "Medical cases", "Role-based access", "Collaboration", "Events"],
  },
  {
    id: "pikabu",
    number: "04",
    title: "Pikabu",
    subtitle: "Online education platform",
    icon: "graduation",
    status: "nda",
    role: "Full Stack Developer",
    summary:
      "An education marketplace connecting teachers and guardians — teachers create and schedule services while guardians book course slots for their children.",
    overview:
      "Pikabuu connects guardians with teachers through an online education marketplace. Parents register as guardians, add their children and book course slots, while teachers create and offer services across categories such as academic subjects, hobbies and arts — all with seamless, email-based onboarding.",
    approach:
      "Built as a two-role platform — teacher and guardian. Teachers customize availability by defining slots, set per-hour charges, and showcase expertise through portfolios and detailed course descriptions. Guardians manage their children's education journey by adding profiles and booking slots for them.",
    contribution: [
      "Designed and developed the platform across both roles — from onboarding through to booking.",
      "Built teacher service management: categories, availability slots, hourly pricing, portfolios and course descriptions.",
      "Implemented the guardian flow to add children to their account and book course slots conveniently.",
    ],
    outcome:
      "Created one seamless experience where teachers reach students and guardians take an active role in their children's education.",
    tags: ["EdTech", "Learning marketplace", "Role-based accounts", "Slot booking"],
  },
  {
    id: "myo-stats",
    number: "05",
    title: "Myo Stats",
    subtitle: "Fitness trainer analytics platform",
    icon: "activity",
    status: "nda",
    role: "Backend Developer",
    summary:
      "A backend for a fitness trainer application that generates comprehensive fitness reports by aggregating data from Fitbit, Garmin, Polar and other smartwatches.",
    overview:
      "A fitness trainer application that generates comprehensive fitness reports for users by gathering data from smartwatches such as Fitbit, Garmin, Polar and more.",
    approach:
      "Robust backend infrastructure handles data synchronization from multiple smartwatch vendors, processes and analyzes the data, then presents it clearly. The platform covers trainer and trainee onboarding, a lecture-sharing portal, trainee data evaluation and personalized goal-setting.",
    contribution: [
      "Built the data layer that synchronizes and processes data from Fitbit, Garmin, Polar and other wearables.",
      "Implemented trainer and trainee onboarding along with a lecture-sharing portal.",
      "Enabled trainee data evaluation, personalized goal-setting and long-term progress tracking.",
    ],
    outcome:
      "Empowered trainers to evaluate progress, set personalized goals and keep trainees motivated — with reliable multi-device data flowing into actionable fitness reports.",
    tags: ["Backend", "Fitness", "Wearable data", "Fitbit · Garmin · Polar", "Progress tracking"],
  },
  {
    id: "crm",
    number: "06",
    title: "Healthcare CRM",
    subtitle: "Healthcare CRM & call center system",
    icon: "care",
    status: "nda",
    role: "Full Stack Developer",
    summary:
      "A real-time healthcare CRM and call center system for US agents selling Medicare Supplements, Medicare Advantage and alternative products.",
    overview:
      "A real-time healthcare CRM and call center system used by agents across US states to sell healthcare policies — Medicare Supplements, Medicare Advantage and alternative products — from various carriers. Leads come in from multiple sources, and agents work them to raise commissions for the business.",
    approach:
      "Built on the latest React with a Node.js backend and a live database, with the Five9 calling system embedded for real-time agent-customer communication. Events and appointments live on Google Calendar, and the system exposes interfaces to the company's other systems.",
    contribution: [
      "Built the application on the latest React with a Node.js backend and live database system.",
      "Integrated the Five9 calling system for real-time communication and Google Calendar for events and appointments.",
      "Implemented Google auth single sign-on, role-based access rights and interfaces to the company's other systems.",
    ],
    outcome:
      "Helped agents manage leads and sell policies across multiple providers while keeping the system highly performant at scale.",
    tags: ["React", "Node.js", "Five9 integration", "Google SSO", "Google Calendar"],
  },
  {
    id: "peter-pitch",
    number: "07",
    title: "Peter Pitch",
    subtitle: "Team training web portal",
    icon: "clipboard",
    status: "discontinued",
    role: "Full Stack Developer",
    summary:
      "A web portal for team training collaboration — individual and team stat tracking, custom training manuals and interactive exercises, accessible anywhere.",
    overview:
      "Peter Pitch is a web portal for teams to collaborate on training and monitor the progress of individual members — tracking individual and team stats in real time, building custom training manuals and running interactive training exercises from any device.",
    approach:
      "Web-based portal accessible from desktops, laptops, tablets or smartphones. Team leaders design tailor-made training materials and interactive exercises, while the platform records and displays progress at both the individual and team level.",
    contribution: [
      "Built individual and team stat tracking with real-time visibility for team leaders.",
      "Enabled creation of custom, team-specific training manuals through an accessible interface.",
      "Shipped interactive training exercises that keep team members engaged in learning.",
    ],
    outcome:
      "Helped organizations optimize training with flexible, anywhere access to resources and progress tracking. The product has since been discontinued.",
    tags: ["Training", "Web portal", "Progress tracking", "Team collaboration"],
  },
];