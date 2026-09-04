export type Project = {
  id: string;
  number: string;
  title: string;
  type: string;
  summary: string;
  body: string[];
  tags: string[];
  icon: string;
  links?: { label: string; url?: string }[];
};

export const projects: Project[] = [
  {
    id: "pikabu",
    number: "01",
    title: "Pikabu",
    type: "Online education platform",
    summary:
      "An education marketplace connecting teachers and guardians — teachers create and schedule services while guardians book course slots for their children.",
    body: [
      "Pikabuu is an innovative online education platform catering to both teachers and users, providing a seamless learning experience. Users can take on one of two roles — either a teacher or a user (guardian).",
      "As a teacher, users have the flexibility to create and offer services in various pre-defined categories, such as academic subjects, hobbies, arts and more. They can customize their availability by defining slots, set per-hour charges for their services, and showcase their expertise by adding portfolios and detailed course descriptions to attract potential students.",
      "Users can register as guardians, enabling them to manage their children's education journey on Pikabuu. They can add their children to their account and conveniently book course slots for them, empowering parents to take an active role in their children's education and choose from a diverse range of courses taught by skilled teachers.",
      "Both teachers and users can easily sign up using their email addresses, ensuring a hassle-free onboarding process.",
    ],
    tags: ["EdTech", "Learning marketplace", "Role-based accounts", "Slot booking"],
    icon: "graduation",
  },
  {
    id: "aftercart",
    number: "02",
    title: "Aftercart",
    type: "Shopify shipment & order management",
    summary:
      "A Shopify app with a merchant dashboard for managing claims and shipment statistics, plus an admin dashboard for merchant and claims management.",
    body: [
      "Aftercart is a sophisticated Shopify App that revolutionizes shipment and order management for Shopify store owners. Seamlessly integrating into Shopify stores, it provides an intuitive merchant dashboard, empowering store owners with a comprehensive set of tools to efficiently manage claims and access valuable insights through detailed statistics related to shipments and orders.",
      "The platform also features an admin dashboard that caters to administrative responsibilities — onboarding and managing merchants, handling account modifications, and accessing in-depth statistics pertaining to claims and shipments.",
      "One of Aftercart's key advantages lies in its streamlined claims management process. The platform automates claim filing, simplifying the process for merchants and administrators. The centralized system allows all parties to monitor the progress of claims, facilitating faster resolutions and minimizing the impact of shipment-related incidents on merchants' operations — boosting overall productivity and customer satisfaction.",
    ],
    tags: ["Shopify App", "Merchant dashboard", "Admin dashboard", "Claims management", "E-commerce"],
    icon: "truck",
  },
  {
    id: "leaguesgg",
    number: "03",
    title: "Leagues.gg",
    type: "Esports & gaming platform",
    summary:
      "A global esports platform with roles for players, coaches, managers and owners — tournaments, friendly matches, team management and comprehensive statistics.",
    body: [
      "Leagues.gg is the ultimate e-gaming platform that brings together a vibrant community of gamers, coaches, managers and owners worldwide, making it a go-to platform for esports enthusiasts.",
      "The sign-up process is user-friendly, allowing users to create accounts using email or quickly connect through their Steam and Epic Games accounts. The platform offers versatile roles: players, whether novices or professionals, can showcase their gaming prowess and participate in online tournaments and leagues globally; coaches can refine players' skills, track progress and devise strategies for success; managers have the power to create and oversee esports organizations, managing team operations and fostering competitiveness; owners can establish and nurture their own esports empires, securing sponsorships and shaping the future of their teams.",
      "Competition takes place on an international stage across various gaming titles, while the platform also allows independent team arrangements for friendly matches, where players can hone their skills without the pressures of formal competition.",
      "Comprehensive statistics provide owners and coaches with in-depth insight into team and player performance, helping them analyze gameplay trends and identify areas for improvement. Players can monitor their individual statistics, track their growth and compare achievements, fostering continuous improvement.",
    ],
    tags: ["Esports", "Tournaments", "Player / coach / manager roles", "Statistics", "Steam & Epic integration"],
    icon: "trophy",
  },
  {
    id: "peter-pitch",
    number: "04",
    title: "Peter Pitch",
    type: "Team training web portal",
    summary:
      "A web portal for team training collaboration — individual and team stat tracking, custom training manuals and interactive exercises, accessible anywhere.",
    body: [
      "Peter Pitch is an innovative web portal designed to facilitate seamless collaboration within teams for training purposes and to monitor the progress of individual team members. This platform empowers organizations to optimize their training efforts and enhance overall team performance.",
      "Individual and team stat tracking: Peter Pitch provides comprehensive tools to monitor the progress of individual team members as well as the collective achievements of the entire team. Team leaders and members can access real-time statistics, enabling them to gauge the effectiveness of their training initiatives and identify areas for improvement.",
      "Custom training manual creation: a user-friendly interface enables team leaders to design personalized and tailor-made training materials specific to their team's requirements, ensuring content aligns perfectly with their goals and objectives.",
      "Interactive training exercises make learning enjoyable and interactive, challenging team members and fostering a deeper understanding of the training content.",
      "Flexible web-based access provides training resources and progress tracking anywhere, anytime — from desktops, laptops, tablets or smartphones — ensuring seamless training and progress monitoring regardless of location.",
    ],
    tags: ["Training", "Web portal", "Progress tracking", "Team collaboration"],
    icon: "clipboard",
  },
  {
    id: "myo-stats",
    number: "05",
    title: "Myo Stats",
    type: "Fitness trainer analytics platform",
    summary:
      "A backend for a fitness trainer application that generates comprehensive fitness reports by aggregating data from Fitbit, Garmin, Polar and other smartwatches.",
    body: [
      "As the backend developer for a fitness trainer application, I was responsible for creating a platform that generated comprehensive fitness reports for users by gathering data from various fitness smartwatches such as Fitbit, Garmin, Polar and more.",
      "Trainer onboarding, trainee onboarding, a lecture sharing portal where trainers upload and share lectures, trainee data evaluation, goal setting for trainees, and progress tracking over time are the core capabilities of the platform.",
      "Trainee data is collected and presented to fitness trainers for thorough evaluation, personalized goals are set for individual trainees, and a comprehensive tracking system records and displays progress over time — keeping both trainers and trainees motivated and focused on their fitness objectives.",
      "The focus throughout was on creating robust backend infrastructure that could efficiently handle data synchronization from multiple smartwatches, process and analyze the data, and present the information in a clear and actionable manner for both trainers and trainees.",
    ],
    tags: ["Backend", "Fitness", "Wearable data", "Fitbit · Garmin · Polar", "Progress tracking"],
    icon: "activity",
  },
  {
    id: "crm",
    number: "06",
    title: "Healthcare CRM",
    type: "Healthcare CRM & call center system",
    summary:
      "A real-time healthcare CRM and call center system for US agents selling Medicare Supplements, Medicare Advantage and alternative products.",
    body: [
      "This is a real-time healthcare-based Customer Relationship Management and Call Center System focused on helping US nationals access different healthcare policies like Medicare Supplements, Medicare Advantage and alternative products. Deployed across the US, agents from different states use it to sell policies offered by various carriers.",
      "Leads are fed to the database from various sources and agents work on these potential leads to sell products related to various healthcare providers and raise commissions for the business. The Five9 calling system is embedded in the application for real-time communication between agents and customers, while events and appointments are managed on Google Calendar.",
      "Salient features: built on the latest version of React with a Node.js backend, a live database system, highly performance-efficient interfaces for the company's other systems, role-based access rights, Five9 call system integration, Google auth single sign-on and Google Calendar integration.",
    ],
    tags: ["React", "Node.js", "Five9 integration", "Google SSO", "Google Calendar"],
    icon: "care",
  },
  {
    id: "cureforu",
    number: "07",
    title: "Cureforu",
    type: "Medical case collaboration platform",
    summary:
      "A global platform for medical professionals to share and discuss rare medical cases through role-based collaboration, follow-ups and events.",
    body: [
      "Cureforyou is a groundbreaking online platform designed to foster collaboration and knowledge sharing among medical professionals, including doctors and medical students, on a global scale — with a primary focus on exchanging expertise and insights regarding rare medical cases.",
      "Three user roles: Admins approve new user accounts, oversee the uploading of medical cases, create events, approve submitted cases, access platform statistics and have the same privileges as moderators. Moderators upload medical cases, create follow-ups for cases they've uploaded, invite users to join those follow-ups, and accept or reject join requests. Regular users can access and engage with uploaded medical cases by liking, commenting and bookmarking them, and can request to create or join follow-ups.",
      "Platform functionality includes medical case sharing with detailed information such as symptoms, diagnoses and treatment methods; interactive engagement through likes, comments and bookmarks; follow-ups as collaborative spaces for in-depth discussion; invitations and join requests; event creation for real-time interactions, webinars and conferences; and administrative management of accounts and platform integrity.",
      "Cureforyou empowers the global medical community by breaking down geographical barriers and enabling collaborative learning and problem-solving — creating a dynamic ecosystem where rare medical cases are thoroughly examined, leading to improved patient care and enhanced medical education.",
    ],
    tags: ["Healthcare", "Medical cases", "Role-based access", "Collaboration", "Events"],
    icon: "medical",
  },
];