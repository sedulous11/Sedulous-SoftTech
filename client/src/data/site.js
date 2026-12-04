/*
  All site content lives here so it can later be moved to the admin panel / API.
  Copy is taken from the existing seduloussoftech.com site wherever possible.
*/

export const company = {
  name: "Sedulous SoftTech",
  tagline: "Software, sensors and AI for the systems India runs on.",
  email: "info@seduloussoftech.com",
  phones: ["+91-120-4232495", "+91-7827519195", "+91-8877993384"],
  siteUrl: "https://seduloussoftech.com",
  /* WhatsApp number in international format, digits only — please confirm this is the WhatsApp line */
  whatsapp: "917827519195",
  whatsappMessage: "Hello Sedulous SoftTech, I'd like to discuss a project.",
  /* Replace "#" with your real profile links */
  social: {
    linkedin: "#",
    facebook: "#",
    instagram: "#",
    x: "#",
  },
  hours: "Mon–Fri, 10:00 AM – 6:00 PM IST",
  office: {
    label: "Head office",
    lines: ["D-25, Sector 7", "Noida, Uttar Pradesh 201301"],
    mapQuery: "D-25, Sector 7, Noida, Uttar Pradesh 201301",
  },
};

export const stats = [
  { value: "10+", label: "years building software and devices" },
  { value: "150+", label: "projects delivered" },
  { value: "10+", label: "industries served" },
];

/* Logos in /public/clients. Organisations the old site lists as clients/partners. */
export const clients = [
  { name: "Indian Railways", logo: "/clients/railway.webp" },
  { name: "Income Tax Department", logo: "/clients/incometax.png" },
  { name: "AIIMS", logo: "/clients/aiims.webp" },
  { name: "DRDO", logo: "/clients/drdo.webp" },
  { name: "BHEL", logo: "/clients/bhel.webp" },
  { name: "NTPC", logo: "/clients/ntpc.png" },
  { name: "ECIL", logo: "/clients/ecil.jpeg" },
  { name: "SIS Group", logo: "/clients/sis.png" },
];

export const services = [
  {
    slug: "web-development",
    photo: "/photos/web.webp",
    title: "Web development",
    icon: "web",
    short:
      "Company sites, portals and web applications built on React, Node and MongoDB.",
    intro:
      "We design and build custom websites and web applications that fit how your organisation actually works — from a fast marketing site to an e-commerce store or an internal portal used by thousands of staff.",
    offerings: [
      {
        title: "Custom websites",
        text: "Modern, fast sites designed around your brand, with an admin panel your team can update without a developer.",
      },
      {
        title: "E-commerce",
        text: "Storefronts with secure payment gateways, inventory, order tracking and the reports you need to run the shop.",
      },
      {
        title: "Web applications",
        text: "Portals, dashboards and workflow tools that replace spreadsheets and paperwork, built to scale as usage grows.",
      },
      {
        title: "Support & maintenance",
        text: "Updates, monitoring and fixes after launch, so your site keeps running while you focus on the business.",
      },
    ],
    stack: [
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "MongoDB",
      "MySQL",
      "Tailwind CSS",
    ],
  },
  {
    slug: "mobile-app-development",
    photo: "/photos/mobile.webp",
    title: "Mobile apps",
    icon: "mobile",
    short:
      "Android, iOS and cross-platform apps — including field apps for railway staff.",
    intro:
      "From idea to Play Store, we build mobile apps with clean interfaces, solid backends and offline-friendly behaviour for teams working in the field.",
    offerings: [
      {
        title: "Android apps",
        text: "Native Android apps tailored to your workflow, including attendance, inspection and verification apps.",
      },
      {
        title: "iOS apps",
        text: "Apps built for the Apple ecosystem with the same backend and data as your Android release.",
      },
      {
        title: "Cross-platform",
        text: "React Native and Flutter apps that ship to Android and iOS from one codebase, saving time and budget.",
      },
      {
        title: "Wearables",
        text: "Companion apps for smartwatches and fitness trackers that sync with your main product.",
      },
    ],
    stack: [
      "React Native",
      "Flutter",
      "Kotlin",
      "Swift",
      "Firebase",
      "Node.js",
    ],
  },
  {
    slug: "iot-development",
    photo: "/photos/iot.webp",
    title: "IoT & sensors",
    icon: "iot",
    short:
      "Sensors, devices and the software that connects them, designed by an IIT-led team.",
    intro:
      "We design sensors and connected devices and write the software around them — so readings from the field reach a dashboard your team can act on.",
    offerings: [
      {
        title: "IoT app development",
        text: "Apps that connect devices for remote control, alerts and data analysis.",
      },
      {
        title: "Sensor design",
        text: "Custom sensor hardware that captures real-time data and plugs into your network.",
      },
      {
        title: "Smart buildings & homes",
        text: "Connected spaces with better security, energy use and comfort.",
      },
      {
        title: "IoT data & analytics",
        text: "Pipelines and dashboards that turn device data into decisions.",
      },
    ],
    stack: ["ESP32", "Raspberry Pi", "MQTT", "Node.js", "Python", "MongoDB"],
  },
  {
    slug: "ai-ml-development",
    photo: "/photos/ai.webp",
    title: "AI & machine learning",
    icon: "ai",
    short:
      "Prediction, computer vision, chatbots and language tools trained on your data.",
    intro:
      "We build AI that solves a specific problem in your operations — forecasting demand, reading documents, recognising faces at a gate or answering customer questions.",
    offerings: [
      {
        title: "AI solutions",
        text: "Automation and decision support that remove repetitive work and surface opportunities.",
      },
      {
        title: "Machine learning",
        text: "Predictive models built on your historical data, with clear measures of how well they work.",
      },
      {
        title: "Natural language processing",
        text: "Search, summarisation and text understanding for documents, tickets and conversations.",
      },
      {
        title: "Computer vision & chatbots",
        text: "Face recognition, image inspection and conversational assistants for your customers and staff.",
      },
    ],
    stack: ["Python", "TensorFlow", "PyTorch", "OpenCV", "LangChain", "OpenAI"],
  },
  {
    slug: "data-science-and-analytics",
    photo: "/photos/data.webp",
    title: "Data & analytics",
    icon: "data",
    short:
      "Dashboards, BI and data engineering that make large datasets easy to read.",
    intro:
      "Our IIT-trained team, with experience at Microsoft and IBM, helps you collect, clean and visualise your data so decisions are based on numbers, not guesswork.",
    offerings: [
      {
        title: "Data science",
        text: "Statistical analysis and modelling that turn data into a strategic advantage.",
      },
      {
        title: "Visualisation & BI",
        text: "Dashboards and reports that tell a clear story to managers and teams.",
      },
      {
        title: "Big data engineering",
        text: "Scalable pipelines and storage for very large datasets.",
      },
      {
        title: "DataOps",
        text: "Automated, well-tested data operations that keep quality high as data grows.",
      },
    ],
    stack: ["Python", "Pandas", "Power BI", "SQL", "Spark", "Azure"],
  },
];

/* Real product photos in /public/photos */
export const devices = [
  {
    title: "Biometric attendance terminal",
    photo: "/photos/device-biometric.webp",
    text: "A rugged fingerprint and face terminal with a touch screen. Connects to our attendance app and supervisor panel, so salary and reports are calculated automatically.",
    features: [
      "Fingerprint, face and RFID card",
      "IN/OUT with time and location",
      "Daily and monthly reports",
      "Automatic salary calculation",
    ],
  },
  {
    title: "Gas leak detector",
    photo: "/photos/device-gas.webp",
    text: "A wall-mounted gas detection unit designed by our engineers. It sounds a local alarm and reports readings to a web dashboard.",
    features: [
      "Continuous gas monitoring",
      "Audible and visual alarm",
      "Readings sent to the dashboard",
      "Designed and built in-house",
    ],
  },
];

/*
  Team photos from the old website. Only Ravi Shankar's details were listed there —
  please add each person's role.
*/
export const team = [
  {
    name: "Ravi Shankar",
    role: "Founder & CEO",
    lead: true,
    credentials: "B.Tech, IIT Roorkee",
    message:
      "We started Sedulous to build technology that people in the field can rely on every day. Every system we ship carries that promise.",
    photo: "/team/ravi-shankar.webp",
  },
  { name: "Karan Kishore", role: "", photo: "/team/karan-kishore.webp" },
  // { name: "Shital Pratap", role: "", photo: "/team/shital-pratap.webp" },
  { name: "Sunil Kumar", role: "", photo: "/team/sunil-kumar.webp" },
  { name: "Amit Thakur", role: "", photo: "/team/amit-thakur.webp" },
  { name: "Avinash", role: "", photo: "/team/avinash.webp" },
  { name: "Deepak Tiwari", role: "", photo: "/team/deepak-tiwari.webp" },
  // { name: "Irfan Siddiqui", role: "", photo: "/team/irfan-siddiqui.webp" },
];

export const products = [
  {
    title: "Biometric attendance system",
    text: "Fingerprint and face-based attendance with an app for IN/OUT marking and a web panel for supervisors. Salary, shifts and reports are calculated from attendance automatically — no separate accountant needed for manpower billing.",
    features: [
      "Fingerprint, face and RFID gate/card",
      "IN/OUT with time and location",
      "Unlimited central employee registration",
      "Daily and monthly attendance reports",
      "Automatic salary and cost calculation",
      "Shifts, passes and sites configurable per client",
    ],
    images: ["/work/screen-biometric1.webp", "/work/screen-biometric2.webp"],
  },
];

export const process = [
  {
    title: "Discover your needs",
    text: "We start with your business — goals, constraints and the people who will use the system — so we solve the right problem.",
  },
  {
    title: "Design the solution",
    text: "We plan the architecture, screens and hardware around your workflow, and agree on milestones before building.",
  },
  {
    title: "Deliver and support",
    text: "We test thoroughly, deploy, and stay on for optimisation and support for as long as the system is in use.",
  },
];

export const industries = [
  "Railways",
  "Government",
  "PSUs",
  "Healthcare",
  "Fintech",
  "Security services",
  "Education",
  "Manufacturing",
  "E-commerce",
  "Travel",
];

/*
  Real projects from the old portfolio. Descriptions are written from the
  screenshots — please adjust details (scope, client names) as needed.
*/
export const projects = [
  {
    slug: "pric",
    highlights: [
      "Web + Android",
      "Specialist clinic",
      "Patient records & reports",
    ],
    title: "PRIC clinic system",
    client: "Punjab Rheumatology & Immunology Centre",
    category: "Healthcare",
    text: "Patient management for a specialist clinic — registration, visit queue, diagnosis notes and reports on the web, with a companion mobile app for staff.",
    tags: ["Web app", "Android", "MySQL"],
    web: "/work/screen-pric-web.webp",
    screens: ["/work/screen-pric1.webp"],
    palette: "ocean",
  },
  {
    slug: "sac-samastipur",
    highlights: [
      "Android app",
      "Railway division staff",
      "Secure login & workflows",
    ],
    title: "SAC app",
    client: "East Central Railway, Samastipur Division",
    category: "Railways",
    text: "A mobile app for railway staff in the Samastipur Division, with secure login and division-specific workflows.",
    tags: ["Android", "Node.js", "MongoDB"],
    screens: ["/work/screen-sac.webp", "/work/screen-smpc1.webp"],
    palette: "brand",
  },
  {
    slug: "smpc",
    highlights: ["Android app", "Railway personnel", "On-site reporting"],
    title: "SMPC",
    client: "Indian Railways",
    category: "Railways",
    text: "A field app with mobile-number login used by railway personnel to record and report on-site activity.",
    tags: ["Android", "REST API"],
    screens: ["/work/screen-smpc.webp", "/work/screen-smpc1.webp"],
    palette: "ocean",
  },
  {
    slug: "crosscheck",
    highlights: ["Android app", "QR & OTP", "Instant ID verification"],
    title: "CrossCheck",
    client: "Verification app",
    category: "Workforce",
    text: "QR-based verification: staff scan or enter an ID to confirm identity and records in seconds, with OTP login.",
    tags: ["Android", "QR", "OTP"],
    screens: [
      "/work/screen-crosscheck.webp",
      "/work/screen-crosscheck_scan.webp",
    ],
    palette: "brand",
  },
  {
    slug: "biometric",
    highlights: [
      "IoT + Android + Web",
      "Contract workforce",
      "Automated salary reports",
    ],
    title: "Biometric attendance",
    client: "Manpower and contractor teams",
    category: "Workforce",
    text: "Fingerprint IN/OUT app connected to our attendance hardware and a supervisor web panel with automated salary reports.",
    tags: ["IoT", "Android", "Web panel"],
    screens: ["/work/screen-biometric1.webp", "/work/screen-biometric2.webp"],
    palette: "brand",
  },
];

export const values = [
  {
    title: "Client first",
    text: "Your goals set the priorities. We explain trade-offs in plain language and keep you involved at every step.",
  },
  {
    title: "End to end",
    text: "Hardware, software, cloud and support from one team — no hand-offs between vendors.",
  },
  {
    title: "Proven in the field",
    text: "Our systems run in railway divisions, hospitals and PSUs, where downtime is not an option.",
  },
  {
    title: "Always learning",
    text: "We keep testing new tools — from AI models to new sensors — and bring in what genuinely helps.",
  },
];

export const faqs = [
  {
    q: "What does Sedulous SoftTech do?",
    a: "We build custom software — websites, web applications and mobile apps — along with IoT devices, AI systems and data dashboards. Many projects combine several of these, for example an attendance device, its app and a reporting panel.",
  },
  {
    q: "Do you work with government and PSU organisations?",
    a: "Yes. We have delivered systems for Indian Railways divisions, the Income Tax Department and public-sector units, and we are familiar with their documentation and approval processes.",
  },
  {
    q: "How long does a project take?",
    a: "A business website usually takes 3–6 weeks. Apps and platforms take a few months depending on scope. You get a written plan with milestones before development starts.",
  },
  {
    q: "Can you improve or rebuild our existing software?",
    a: "Yes. We migrate legacy systems, improve performance, redesign interfaces and add new features without losing your existing data.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Every project includes a support period, and we offer maintenance plans covering monitoring, fixes, updates and new features.",
  },
];

export const jobs = [
  {
    title: "MERN Stack Developer",
    team: "Engineering",
    location: "Noida",
    type: "Full time",
  },
  {
    title: "React.js Developer",
    team: "Engineering",
    location: "Noida",
    type: "Full time",
  },
  {
    title: "Node.js Developer",
    team: "Engineering",
    location: "Noida",
    type: "Full time",
  },
  {
    title: "AI/ML Developer",
    team: "AI",
    location: "Noida",
    type: "Full time",
  },
  {
    title: "UI/UX Designer",
    team: "Design",
    location: "Noida",
    type: "Full time",
  },
  {
    title: "Business Development Executive",
    team: "Sales",
    location: "Noida",
    type: "Full time",
  },
];

export const perks = [
  {
    title: "Real projects from day one",
    text: "Work on systems used by railways, hospitals and businesses — not practice tasks.",
  },
  {
    title: "Learn across the stack",
    text: "Web, mobile, IoT hardware and AI all happen under one roof.",
  },
  {
    title: "Mentorship",
    text: "Work alongside IIT-trained engineers who review your code and help you grow.",
  },
  {
    title: "Ownership",
    text: "Take responsibility for features end to end and see your work in the field.",
  },
];

export const posts = [
  {
    slug: "biometric-attendance-for-contract-staff",
    image: "/photos/engineers.webp",
    title: "Why contractors are moving to biometric attendance",
    category: "IoT",
    readTime: "4 min read",
    excerpt:
      "Paper registers and punch cards make salary disputes common. Here is how fingerprint and face attendance changes the numbers.",
    body: [
      "For companies that supply manpower to large sites, attendance is money. Every missed or duplicated entry turns into a salary dispute or a billing error with the client.",
      "Biometric attendance ties each IN/OUT entry to a person's fingerprint or face, plus the time and location. Entries cannot be marked on someone else's behalf, and supervisors see the day's attendance on a web panel as it happens.",
      "Once attendance is reliable, everything built on top of it becomes automatic: monthly salary, overtime, statutory deductions and the invoice to your client. That is where most of the time savings come from.",
      "If you are evaluating a system, check three things: whether it works when the network drops, whether shifts and sites can be configured without the vendor, and whether reports export in the format your accounts team already uses.",
    ],
  },
  {
    slug: "choosing-mern-for-business-apps",
    image: "/photos/developer.webp",
    title: "Is the MERN stack right for your business application?",
    category: "Web development",
    readTime: "5 min read",
    excerpt:
      "MongoDB, Express, React and Node power many of the apps we build. Here is when it is a good fit — and when it is not.",
    body: [
      "MERN uses JavaScript across the database, server and browser. That means one team can work on every layer, features ship faster, and hiring is easier.",
      "It suits portals, dashboards, e-commerce and any product whose data changes shape over time. MongoDB's flexible documents make it simple to add fields as your business evolves.",
      "It is less suited to heavily relational data with complex reporting across many tables — accounting ledgers, for example. In those cases we pair Node with MySQL or PostgreSQL instead.",
      "The right answer depends on your data and team. We usually recommend a stack after the discovery stage, once we understand both.",
    ],
  },
  {
    slug: "dashboards-people-actually-use",
    image: "/photos/data.webp",
    title: "Building dashboards people actually use",
    category: "Data & analytics",
    readTime: "4 min read",
    excerpt:
      "Most dashboards are opened once and forgotten. A few design rules make the difference.",
    body: [
      "A dashboard is useful when it answers a question someone asks every day. Start by writing those questions down with the people who will use it.",
      "Put the one number that matters most at the top, compare it with something meaningful — yesterday, target, last month — and keep everything else one click away.",
      "Make data freshness visible. A small 'updated 2 minutes ago' builds more trust than any amount of styling.",
      "Finally, review usage after a month. Remove what nobody opens, and add what people keep asking for by phone.",
    ],
  },
];
