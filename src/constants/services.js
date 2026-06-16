// ── Full service list ─────────────────────────────────────────────────────────
export const ALL_SERVICES = [
  "ADHOC – Security Porter",
  "Alarm Response",
  "CCTV",
  "Cleaner",
  "Day Patrol Officer",
  "Day Weekend Clinic",
  "Doghandlers",
  "Domestic Cleaner",
  "Driver",
  "Event Staff",
  "External Car Park Management",
  "Firewatch",
  "GWB Loading Bay",
  "Incident Response",
  "Keyholding",
  "Kitchen Porter",
  "Main Door",
  "Mobile Patrol",
  "Night Incident Response",
  "Night Medirest Support Officer",
  "Night NHNN Reception",
  "Night Officer",
  "Night Patrol Officer",
  "Night Reception",
  "Night Supervisor",
  "Post Room Operative",
  "Relief Officer",
  "Retail Guard",
  "RHLIM Officer",
  "RNTNE – Phase 5",
  "Security Porter",
  "Static Guards",
  "Steward",
  "Support Officer",
];

// ── Hero service highlights ───────────────────────────────────────────────────
export const HERO_SERVICES = [
  { icon: "🛡️", label: "Security Guarding" },
  { icon: "📡", label: "Alarm Response" },
  { icon: "📷", label: "CCTV" },
  { icon: "🔑", label: "Keyholding" },
  { icon: "🚗", label: "Mobile Patrol" },
  { icon: "🐕", label: "Doghandlers" },
];

// ── Service categories (used on Services page) ────────────────────────────────
export const SERVICE_CATEGORIES = [
  {
    title: "Security Guarding",
    icon: "👮",
    desc: "Static guarding, mobile patrols, access control and reception security by SIA-licensed officers.",
    services: [
      "Static Guards", "Mobile Patrol", "Security Porter", "Main Door",
      "Night Officer", "Day Patrol Officer", "Night Patrol Officer", "Retail Guard", "Relief Officer",
    ],
  },
  {
    title: "Specialist Services",
    icon: "🔑",
    desc: "Keyholding, alarm response, doghandling and event staffing solutions.",
    services: ["Keyholding", "Alarm Response", "Doghandlers", "Event Staff", "Firewatch", "Driver"],
  },
  {
    title: "Night & Incident",
    icon: "🌙",
    desc: "Round-the-clock night cover, incident response and specialist hospital ward officers.",
    services: [
      "Night Reception", "Night Supervisor", "Night Incident Response",
      "Night Medirest Support Officer", "Night NHNN Reception", "Incident Response",
    ],
  },
  {
    title: "Support & Facilities",
    icon: "🔧",
    desc: "Soft services and support roles that complement your security provision.",
    services: [
      "Cleaner", "Domestic Cleaner", "Kitchen Porter", "Post Room Operative",
      "Steward", "Support Officer", "ADHOC – Security Porter",
    ],
  },
  {
    title: "Technical & Systems",
    icon: "📷",
    desc: "CCTV installation, monitoring, access control and car park management.",
    services: ["CCTV", "External Car Park Management", "GWB Loading Bay", "RNTNE – Phase 5"],
  },
  {
    title: "Healthcare Specialist",
    icon: "🏥",
    desc: "Dedicated healthcare security roles across NHS trusts and private medical facilities.",
    services: [
      "RHLIM Officer", "Day Weekend Clinic",
      "Night Medirest Support Officer", "Night NHNN Reception",
    ],
  },
];
