/*
  Content for the About, Services, Work, Careers and Blog sections added in v31.
  Lines marked DRAFT were written from what the site already says. Please check
  them and correct anything that isn't accurate before going live.
  Lists marked FILL are empty on purpose: their sections stay hidden until you add real entries.
*/

/* ---------------- About ---------------- */

export const intro =
  "Sedulous SoftTech is a Noida-based software and hardware company led by IIT graduates. For more than ten years we've discovered, designed and delivered technology for organisations that can't afford downtime.";

/* the story in prose (the step-by-step version is the journey timeline) */
export const story = [
  "Our work started with custom websites and web applications. Over time, clients asked us to solve harder problems: tracking attendance for thousands of contract workers, digitising railway field operations, and managing patients at specialist clinics.",
  "That led us into hardware. Today we design sensors and devices — biometric gates, gas indicators and counters — and the apps, cloud services and dashboards around them. Our healthcare tools help doctors and hospital management, and our automation tools save teams hours every week while staying cost-effective.",
  "We work as your technology partner rather than a vendor: we stay through deployment, support and every improvement that follows.",
];

export const whoWeAre = [
  { icon: "people", title: "An IIT-led engineering team", text: "Developers, designers and project leads in Noida, with senior engineers who review every project." },
  { icon: "chip", title: "Hardware and software under one roof", text: "We build the devices, the apps, the cloud services and the dashboards — and connect them ourselves." },
  { icon: "building", title: "A partner to the public sector and business", text: "Railway divisions, government departments, PSUs, hospitals and growing companies rely on our systems every day." },
];

/* DRAFT — please confirm the wording */
export const mission = {
  mission:
    "To build dependable software, devices and AI that remove paperwork and guesswork from everyday operations — for organisations where systems simply have to work.",
  vision:
    "To be India's most trusted engineering partner for the systems the country runs on, from railway divisions and hospitals to the businesses that serve them.",
};

/* about the company's achievements — facts already stated on the site */
export const achievements = [
  { icon: "train", title: "Systems in daily use across Indian Railways", text: "Field apps for staff in the Samastipur Division and across railway operations." },
  { icon: "landmark", title: "Trusted by government and PSUs", text: "Work delivered for the Income Tax Department and public-sector undertakings." },
  { icon: "cpu", title: "Our own hardware products", text: "A biometric attendance terminal and a gas leak detector, designed in-house." },
  { icon: "heart", title: "Healthcare in practice", text: "A clinic system running patient registration, visits and reports at a specialist centre." },
];

/* Journey — the milestones the story describes. FILL: add a year to each ("year") */
export const journey = [
  { year: "", icon: "globe", title: "The beginning", text: "Custom websites and web applications for growing businesses." },
  { year: "", icon: "users", title: "Workforce systems", text: "Attendance for thousands of contract workers, with automated salary reports." },
  { year: "", icon: "train", title: "Railway field apps", text: "Digitising railway field operations for staff across divisions." },
  { year: "", icon: "heart", title: "Healthcare", text: "Patient management for specialist clinics, on web and mobile." },
  { year: "", icon: "cpu", title: "Our own hardware", text: "Biometric gates, gas indicators and counters, with the apps around them." },
  { year: "", icon: "sparkles", title: "AI on your data", text: "Vision, forecasting and document AI added where it saves real hours." },
];

/* ---------------- Services ---------------- */

/* how the five services connect (services overview) */
export const serviceFlow = [
  { slug: "iot-development", step: "Collect", text: "Sensors and devices capture what happens on site." },
  { slug: "mobile-app-development", step: "Act", text: "Mobile apps put the work in your staff's hands." },
  { slug: "web-development", step: "Manage", text: "Web platforms and dashboards run the operation." },
  { slug: "data-science-and-analytics", step: "Understand", text: "Analytics turn the records into reports and trends." },
  { slug: "ai-ml-development", step: "Automate", text: "AI reads, predicts and flags, so people decide faster." },
];

/* DRAFT — outcomes clients get */
export const benefits = [
  { icon: "file", title: "Less manual work", text: "Registers, spreadsheets and re-typing replaced by one system that records things once." },
  { icon: "activity", title: "Decisions on live data", text: "See attendance, alerts and progress as they happen, not at the end of the month." },
  { icon: "wallet", title: "Lower running costs", text: "Fewer disputes, fewer errors and automated reports save hours every week." },
  { icon: "trending", title: "Grows with you", text: "Add sites, users and features without starting again." },
];

/*
  FILL — real client testimonials only. The section on the About page stays hidden
  while this list is empty, so no invented reviews ever appear. Add one object per quote:

  {
    quote: "What the client said, in their words.",
    name: "Client's name",
    role: "Their job title",          // optional
    org: "Their organisation",        // optional
    photo: "/clients/name.webp",      // optional, put the file in client/public/clients/ (shown as a hexagon)
    date: "Sep 06, 2024",             // optional, when the feedback was given
    rating: 4.8,                      // optional, out of 5, only if the client actually gave a rating
  },
*/
// TEMPORARY placeholders so the design is visible. Replace with real quotes (or set back to [])
// before the site goes live: the site must not show invented reviews.
export const testimonials = [
  { quote: "Sample testimonial. A real client's words about working with Sedulous SoftTech will appear here.", name: "Client name", role: "Job title", org: "Organisation", date: "Date", rating: 5 },
  { quote: "Sample testimonial. A second genuine quote goes here, for example from a railway division or a clinic.", name: "Client name", role: "Job title", org: "Organisation", date: "Date", rating: 4.8 },
  { quote: "Sample testimonial. A third quote. The rating only shows when the client actually gave one.", name: "Client name", role: "Job title", org: "Organisation", date: "Date", rating: 4.5 },
  { quote: "Sample testimonial. A fourth quote, so the arrows and dots have something to move between.", name: "Client name", role: "Job title", org: "Organisation", date: "Date" },
];

/* ---------------- Work: case studies ---------------- */

/* DRAFT — challenge / solution / results written from each project's description. Please correct. */
export const caseStudies = {
  pric: {
    challenge: "A specialist clinic was running registration, visit queues and diagnosis notes on paper and spreadsheets, which slowed down busy OPD days and made patient history hard to find.",
    solution: ["A web system for registration, visit queue, diagnosis notes and reports", "A companion mobile app for staff", "Role-based access for doctors and front desk"],
    results: ["Patient history available in seconds", "Faster OPD flow with a live visit queue", "Reports generated from the system instead of by hand"],
  },
  "sac-samastipur": {
    challenge: "Railway staff in the Samastipur Division needed a secure way to log in and complete division-specific workflows from the field.",
    solution: ["An Android app with secure login", "Division-specific workflows and forms", "A Node.js and MongoDB backend"],
    results: ["Field records captured digitally at source", "Secure access limited to authorised staff", "Data available to the division in real time"],
  },
  smpc: {
    challenge: "Railway personnel needed to record and report on-site activity quickly, without paper forms.",
    solution: ["A field app with mobile-number login", "Simple on-site activity recording", "REST API connection to the reporting system"],
    results: ["Faster on-site reporting", "Fewer missing or duplicate entries", "Records ready for review the same day"],
  },
  crosscheck: {
    challenge: "Supervisors needed proof that workforce checks really happened at the right place and time.",
    solution: ["An Android app with QR-based check-ins", "OTP verification for each check", "Records synced for supervisors"],
    results: ["Verified checks with time and place", "Less manual follow-up for supervisors", "A clear audit trail"],
  },
  biometric: {
    challenge: "Manpower and contractor teams lost time and money to attendance disputes from paper registers and punch cards.",
    solution: ["Our biometric attendance hardware", "A fingerprint IN/OUT Android app", "A supervisor web panel with automated salary reports"],
    results: ["Attendance tied to each person's fingerprint", "Salary reports generated automatically", "Fewer disputes with workers and clients"],
  },
};

/* ---------------- Careers ---------------- */

/* DRAFT */
export const culture = [
  { icon: "rocket", title: "Ship to the field", text: "What we build is used on railway sites and in hospitals, so we test like it matters." },
  { icon: "review", title: "Review everything", text: "Every change gets a second pair of eyes. Feedback is specific and kind." },
  { icon: "chat", title: "Ask anything", text: "No question is too basic. Seniors would rather explain than fix it later." },
  { icon: "target", title: "Small teams, real ownership", text: "You own a feature from the first sketch to the release." },
];

/* DRAFT — please replace with your actual benefits */
export const benefitsHR = [
  { icon: "calendar", title: "Five-day week", text: "Monday to Friday, 10 AM to 6 PM." },
  { icon: "laptop", title: "Tools to do the job", text: "The hardware, software and test devices your work needs." },
  { icon: "award", title: "Performance reviews", text: "Regular reviews with clear goals and recognition for good work." },
  { icon: "book", title: "Learning support", text: "Time and resources for courses, certifications and new tools." },
];

/* DRAFT — a typical growth path */
export const growth = [
  { stage: "Start", title: "Intern / Trainee", text: "Learn our stack on real tasks with a mentor." },
  { stage: "Build", title: "Developer / Designer", text: "Own features end to end on live projects." },
  { stage: "Lead", title: "Senior engineer", text: "Design systems, review code and mentor others." },
  { stage: "Grow", title: "Project / Tech lead", text: "Run projects with clients and guide a team." },
];

/* DRAFT */
export const hiringSteps = [
  { icon: "send", title: "Apply", text: "Send your resume through the form below. We read every application." },
  { icon: "phone", title: "Intro call", text: "A short call about you, the role and what you'd like to build." },
  { icon: "code", title: "Skills round", text: "A practical task or technical conversation — no trick questions." },
  { icon: "handshake", title: "Offer", text: "Meet the team, agree the details and plan your first week." },
];

/* DRAFT — responsibilities and requirements per role */
export const jobDetails = {
  "MERN Stack Developer": {
    summary: "Build web applications end to end with MongoDB, Express, React and Node.js.",
    responsibilities: ["Build features across React front ends and Node.js APIs", "Design MongoDB schemas and REST endpoints", "Write clean, reviewed code and fix production issues", "Work with designers and testers through each sprint"],
    requirements: ["1+ years with React and Node.js (freshers with strong projects welcome)", "Good JavaScript fundamentals and Git", "Understanding of REST APIs and databases"],
  },
  "React.js Developer": {
    summary: "Build fast, responsive interfaces for our web platforms and dashboards.",
    responsibilities: ["Turn designs into responsive React screens", "Manage state and connect to REST APIs", "Keep pages fast and accessible", "Review and test UI changes"],
    requirements: ["Solid React, JavaScript and CSS", "Experience with Tailwind or a component library", "An eye for detail in UI"],
  },
  "Node.js Developer": {
    summary: "Design and build the APIs and services behind our apps and devices.",
    responsibilities: ["Build REST APIs with Node.js and Express", "Model data in MongoDB and MySQL", "Integrate devices, payments and third-party services", "Monitor and improve performance and security"],
    requirements: ["Strong Node.js and JavaScript", "Experience with MongoDB or MySQL", "Understanding of authentication and API security"],
  },
  "AI/ML Developer": {
    summary: "Add vision, forecasting and document AI to real products.",
    responsibilities: ["Build and evaluate ML models in Python", "Work on computer vision and document processing", "Deploy models behind APIs", "Measure results with real data"],
    requirements: ["Python with TensorFlow or PyTorch", "Experience with OpenCV or NLP", "Comfort with data cleaning and evaluation"],
  },
  "UI/UX Designer": {
    summary: "Design clear screens for web, mobile and dashboards used in the field.",
    responsibilities: ["Research workflows with users and clients", "Create wireframes, UI screens and prototypes", "Maintain a design system", "Work closely with developers through build"],
    requirements: ["A portfolio of web and mobile work", "Figma skills", "Understanding of accessibility and usability"],
  },
  "Business Development Executive": {
    summary: "Find and grow relationships with organisations that need our technology.",
    responsibilities: ["Identify and reach new clients", "Understand needs and coordinate proposals with engineers", "Follow up and close opportunities", "Keep the pipeline and reports up to date"],
    requirements: ["Good communication in English and Hindi", "Experience in IT or B2B sales preferred", "Self-driven and organised"],
  },
};

/* FILL — real employee quotes only: { quote, name, role, photo } */
export const employeeTestimonials = [];

/* ---------------- Blog ---------------- */

/* DRAFT — set the real author for each article */
export const authors = {
  team: {
    name: "Sedulous SoftTech Team",
    role: "Engineering team, Noida",
    bio: "Developers, designers and engineers building software, IoT devices and AI for Indian Railways, PSUs and growing businesses.",
    avatar: "/mark.png",
  },
};

/* per-article extras: DRAFT dates (please correct), tags, section headings for the table of contents, an inline figure */
export const postMeta = {
  "biometric-attendance-for-contract-staff": {
    author: "team",
    date: "2026-10-14",
    tags: ["Attendance", "IoT", "Workforce", "Payroll"],
    popular: true,
    headings: ["Attendance is money", "How biometric attendance works", "What becomes automatic", "What to check before you buy"],
    figure: { src: "/photos/device-biometric.webp", caption: "Our biometric attendance terminal" },
  },
  "choosing-mern-for-business-apps": {
    author: "team",
    date: "2026-09-22",
    tags: ["MERN", "React", "Node.js", "Architecture"],
    popular: true,
    headings: ["One language, every layer", "Where MERN fits", "Where it doesn't", "How we decide"],
    figure: { src: "/photos/developer.webp", caption: "Building a MERN application" },
  },
  "dashboards-people-actually-use": {
    author: "team",
    date: "2026-08-30",
    tags: ["Dashboards", "Data", "UX"],
    popular: false,
    headings: ["Start with daily questions", "One number at the top", "Show how fresh the data is", "Review after a month"],
    figure: { src: "/photos/laptop-work.webp", caption: "Reviewing a dashboard with its users" },
  },
};

/* ---------------- Contact: project enquiry options ---------------- */

/* DRAFT — budget ranges shown in the enquiry. Change them to the ranges you actually quote. */
export const enquiryBudgets = ["Under ₹1 lakh", "₹1–5 lakh", "₹5–15 lakh", "₹15 lakh+", "Not sure yet"];

/* DRAFT — timeline choices shown in the enquiry */
export const enquiryTimelines = ["As soon as possible", "Within 1–3 months", "3–6 months", "Flexible"];

/*
  FILL — awards, certifications, recognitions and partnerships. Genuine ones only.
  kind: "Award" | "Certification" | "Recognition" | "Partnership"
  { kind, title, by, year, logo }   // logo optional, e.g. "/awards/iso.webp" in client/public/awards/

  TEMPORARY placeholders so the design is visible. Replace with real entries
  (or set back to []) before the site goes live: the site must not show invented credentials.
*/
export const awards = [
  { kind: "Award", title: "Sample award: replace with a real one", by: "Awarding body", year: "Year" },
  { kind: "Certification", title: "Sample certification: e.g. a quality or security standard", by: "Certifying body", year: "Year" },
  { kind: "Recognition", title: "Sample recognition: e.g. a government or industry registration", by: "Issuing body", year: "Year" },
  { kind: "Partnership", title: "Sample partnership: e.g. a technology partner programme", by: "Partner", year: "Year" },
];
