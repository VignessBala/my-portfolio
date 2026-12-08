const lynxLinks = [
  { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.palletmobilepos" },
  { label: "App Store", href: "https://apps.apple.com/in/app/pallet-lynx/id6746398559" },
];

const iqLinks = [
  { label: "Google Play", href: "https://play.google.com/store/apps/details?id=co.palletnow.mrms" },
  { label: "App Store", href: "https://apps.apple.com/in/app/pallet-iq/id6792767795" },
];

const trueFaceLinks = [
  { label: "Google Play", href: "https://play.google.com/store/apps/details?id=co.palletnow.truefacebypallet" },
  { label: "App Store", href: "https://apps.apple.com/in/app/trueface-by-pallet/id6781296844" },
];

const palletWebLink = { label: "PalletNow web app", href: "https://app.palletnow.co/" };
const wishlistLink = { label: "Shopify App Store", href: "https://apps.shopify.com/swym-relay" };
const momoLinks = [
  { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.consumerug&hl=en&pli=1" },
  { label: "App Store", href: "https://apps.apple.com/us/app/mtn-momo/id1474080783" },
];

export const profile = {
  name: "Bala Vigness",
  title: "Senior Software Engineer · Team Lead · Independent Developer",
  summary:
    "I lead web and mobile engineering at Pallet and take on independent projects in React Native, web development, Shopify and Telegram automation. I help businesses turn product ideas into practical software.",
  about:
    "I have 5+ years building software across retail, point-of-sale, HRMS, logistics, fintech, and banking. At Pallet, I lead a three-person team delivering a React web platform and seven production mobile apps for 22 retail clients. Previously, I led the nine-person MTN MoMo Uganda team and helped resolve 20+ production incidents in 60 days. I also welcome independent development and consulting projects, with a focus on clear scope, reliable delivery and maintainable software.",
  location: "Bengaluru, Karnataka, India",
  email: "balavigness007@gmail.com",
  phone: "+91 8489517709",
  phoneLink: "+918489517709",
  linkedin: "https://www.linkedin.com/in/bala-vigness/",
  resumePath: "/Bala_Vigness_FrontEnd.pdf",
  stats: [
    { value: "5+", label: "years in web and mobile engineering" },
    { value: "7", label: "production mobile apps at Pallet" },
    { value: "400+", label: "store locations served by Pallet apps" },
    { value: "98%", label: "crash-free rate across Pallet releases" },
  ],
  strengths: [
    {
      title: "System and app architecture",
      description:
        "Design React and React Native platforms with shared, typed API contracts, offline-first data flows, and native integrations.",
    },
    {
      title: "Hardware and payments",
      description:
        "Build thermal printing over Bluetooth and LAN, integrate Razorpay, and deliver point-of-sale checkout workflows.",
    },
    {
      title: "Team leadership and releases",
      description:
        "Mentor engineers, coordinate delivery with product, backend, and QA, and own store releases and production triage.",
    },
  ],
  domains: ["Retail", "Point of Sale", "HRMS", "Logistics", "Fintech", "Banking"],
  skillGroups: [
    {
      name: "Web",
      items: [
        "React.js, Next.js, TypeScript, JavaScript",
        "Redux Toolkit, TanStack Query and Table",
        "Material UI, React Router, Formik, Yup",
        "Chart.js, Webpack, Express",
      ],
    },
    {
      name: "Mobile",
      items: [
        "React Native New Architecture, CLI, Expo, EAS",
        "Redux Toolkit, Zustand, TanStack React Query",
        "React Navigation, Reanimated, FlashList, MMKV",
        "Vision Camera, Notifee, FCM, deep linking",
      ],
    },
    {
      name: "Hardware, payments and data",
      items: [
        "BLE, Bluetooth Classic, ESC/POS printing",
        "Razorpay Payment Gateway",
        "REST APIs, GraphQL, Axios",
        "SQLite, AsyncStorage, offline-first sync, Firebase",
      ],
    },
    {
      name: "Architecture and native",
      items: [
        "System design, web and mobile app architecture",
        "Offline-first design, monorepos, OpenAPI",
        "Kotlin, Jetpack Compose, Java, Android SDK",
        "Swift (working exposure), Xcode",
      ],
    },
    {
      name: "Quality, performance and security",
      items: [
        "Jest, React Native Testing Library",
        "Firebase Crashlytics and Analytics, Sentry",
        "Hermes, React Compiler, R8/ProGuard",
        "Keychain/Keystore, biometric authentication",
      ],
    },
    {
      name: "Release and collaboration",
      items: [
        "Google Play Console, App Store Connect, EAS Build and Submit",
        "GitHub Actions CI/CD, Git, Slack, Agile/Scrum",
        "Claude Code, Cursor, GitHub Copilot",
      ],
    },
  ],
  education: {
    degree: "Bachelor of Engineering",
    school: "Kathir College of Engineering · 2017–2021",
    score: "89%",
  },
  experience: [
    {
      period: "April 2026 – Present",
      role: "Software Development Engineer II (SDE II) · Team Lead, Web & Mobile",
      company: "Pallet",
      location: "Bengaluru, Karnataka",
      highlights: [
        "Lead a three-member team delivering seven production apps for 22 retail clients across 400+ stores, alongside the React retail management platform.",
        "Own weekly, often twice-weekly, releases from Android signing and AAB builds and iOS provisioning through versioning, dev/stage/prod environments, store submissions, and forced updates.",
        "Integrated Razorpay checkout and payment outcome callbacks with environment-specific keys in Twinleaves and Pallet Move.",
        "Maintain a 98% crash-free rate with a suite of over 80 Jest and React Native Testing Library test files, Crashlytics and Sentry monitoring, Hermes on the New Architecture, and R8/ProGuard builds.",
        "Run code reviews, pairing, onboarding, sprint planning, and production triage with product, backend, and QA.",
      ],
      links: [palletWebLink],
    },
    {
      period: "March 2025 – April 2026",
      role: "Analyst Programmer",
      company: "Unimity Solutions",
      location: "Chennai, Tamil Nadu",
      highlights: [
        "Built chat, dashboard, authentication, and admin workflows for UniGenie, an AI sales tutor using Next.js, TypeScript, and OpenAI APIs.",
        "Shipped storefront and admin features for SWYM Corp’s Wishlist Plus using React.js, TypeScript, Polaris, Redux Toolkit, and Shopify GraphQL APIs.",
        "Owned code reviews, unit testing, and releases. Resolved 30+ production defects affecting live merchants.",
      ],
      links: [wishlistLink],
    },
    {
      period: "October 2024 – February 2025",
      role: "Senior Software Engineer / Team Lead",
      company: "Future Focus Infotech (C2C contract)",
      location: "Chennai, Tamil Nadu",
      highlights: [
        "Led a nine-person team delivering payment and transaction features for the MTN MoMo Uganda wallet on Android and iOS.",
        "Set standards for React Native CLI, Redux, React Navigation, reusable components, code review, mentoring, and delivery planning.",
        "Coordinated Android and iOS releases with backend, QA, product, and DevOps. Resolved 20+ production incidents in 60 days through root-cause analysis and hotfixes.",
      ],
      links: momoLinks,
    },
    {
      period: "April 2023 – September 2024",
      role: "Software Engineer",
      company: "Cloudrevel Innovations",
      location: "Chennai, Tamil Nadu",
      highlights: [
        "Built message mirroring, audit automation, and food-delivery workflows in React Native using Redux, Context, and REST APIs.",
        "Developed native Android features in Kotlin and Jetpack Compose for eight months alongside the React Native codebase.",
        "Improved background, reboot, and relaunch behavior, reducing recurring issues by 30% through root-cause analysis and restart fixes.",
      ],
    },
    {
      period: "January 2022 – March 2023",
      role: "Software Engineer",
      company: "F2V Technologies",
      location: "Chennai, Tamil Nadu",
      highlights: [
        "Delivered 20+ STARCBS web screens across transactions, inventory, and charges with Angular, ASP.NET Core Web API, and MySQL/MariaDB. Resolved 55+ QA defects.",
        "Delivered 20+ reusable, API-driven React Native banking screens for STARONE using Redux, React Navigation, and REST APIs. Resolved UI and API edge cases with QA.",
      ],
    },
  ],
  palletProjects: [
    {
      title: "Pallet Lynx",
      label: "Mobile point of sale",
      stack: "React Native, Expo, TypeScript, OpenAPI, React Query",
      summary: "Mobile billing for retail and restaurants, including checkout, split payments, UPI, loyalty, and dine-in workflows.",
      outcomes: [
        "Built cart, checkout, kitchen order tickets, table management, weighing-scale integration, and barcode scanning.",
        "Implemented ESC/POS receipt printing over BLE, Bluetooth Classic, and Wi-Fi/LAN TCP sockets, including connection handling and print queues.",
        "Designed a pnpm monorepo with Orval-generated React Query clients and Zod schemas. Optimized large lists using FlashList and React Compiler.",
        "Automated validation, builds, and submissions to Google Play internal testing and TestFlight using GitHub Actions and EAS.",
      ],
      links: lynxLinks,
    },
    {
      title: "Pallet IQ",
      label: "Retail operations",
      stack: "React Native, TypeScript, Redux Toolkit, SQLite, REST APIs, Firebase",
      summary: "Mobile retail operations spanning product scanning, inventory, orders, subscriptions, and dashboards.",
      outcomes: [
        "Designed offline-first flows with SQLite persistence, network sync, retries, and recovery for low-connectivity stores.",
        "Added biometric login and environment-based configuration.",
        "Diagnosed production issues across the UI, APIs, data sync, and state.",
      ],
      links: iqLinks,
    },
    {
      title: "TrueFace by Pallet",
      label: "HRMS and face attendance",
      stack: "React Native, Vision Camera, Redux Toolkit, Zustand, FCM, Notifee",
      summary: "Built and shipped the Android and iOS app as its sole engineer, covering attendance, leave, payslips, and employee self-service.",
      outcomes: [
        "Built face enrollment and attendance using Vision Camera, GPS geofencing, and device binding.",
        "Implemented OTP/PIN authentication and token-based sessions with Axios interceptors.",
        "Integrated FCM and Notifee with deep links and foreground and background notification handling.",
      ],
      links: trueFaceLinks,
    },
    {
      title: "Pallet web platform",
      label: "Retail management",
      stack: "React.js, TypeScript, Redux Toolkit, TanStack Query and Table, Material UI",
      summary: "A multi-outlet retail management platform covering inventory, purchasing, sales orders, billing, e-way bills, and reporting.",
      outcomes: [
        "Built and maintained React features using Formik, Yup, and React Router in a Webpack and Express-rendered app.",
      ],
      links: [palletWebLink],
    },
  ],
  caseStudies: [
    {
      title: "Pallet RMS",
      summary: "Mobile retail management for sales, inventory, and orders.",
      links: [
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.palletrmsapp" },
        { label: "App Store", href: "https://apps.apple.com/us/app/pallet-retail-os/id6477288436" },
      ],
    },
    {
      title: "Digirack",
      summary: "B2B product catalog and supplier ordering.",
      links: [
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.palletmarketplace" },
        { label: "App Store", href: "https://apps.apple.com/gb/app/pallet-digirack/id6824532673" },
      ],
    },
    {
      title: "Pallet Move",
      summary: "Delivery operations app with Razorpay integration.",
      links: [
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.pallet.deliveryApp" },
        { label: "App Store", href: "https://apps.apple.com/us/app/pallet-move/id6823624745" },
      ],
    },
    {
      title: "Twinleaves",
      summary: "Grocery ordering app with Razorpay checkout.",
      links: [
        { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.twinleaves" },
        { label: "App Store", href: "https://apps.apple.com/al/app/twinleaves-grocery-app/id6475560717" },
      ],
    },
    {
      title: "Wishlist Plus",
      label: "Shopify e-commerce",
      stack: "React.js, TypeScript, Shopify Polaris, Redux Toolkit, Shopify GraphQL",
      summary: "Storefront and admin features for SWYM Corp’s Shopify app.",
      outcomes: [
        "Shipped merchant-facing features with reusable UI and GraphQL integrations.",
        "Owned reviews, unit testing, and releases. Resolved 30+ production defects for live merchants.",
      ],
      links: [wishlistLink],
    },
    {
      title: "MTN MoMo Uganda",
      label: "Mobile payments",
      stack: "React Native CLI, Redux, React Navigation",
      summary: "Led the nine-person team responsible for payment and transaction features in the Android and iOS wallet.",
      outcomes: [
        "Set architecture standards for navigation and reusable components, and mentored engineers through reviews and delivery planning.",
        "Coordinated both store releases and resolved 20+ production incidents in 60 days.",
      ],
      links: momoLinks,
    },
    {
      title: "Auto Audit / Let’s Dine",
      label: "Audit and food delivery",
      stack: "React Native, Redux, Context, REST APIs, Kotlin, Jetpack Compose",
      summary: "Built message mirroring, audit automation, and food delivery features across React Native and native Android.",
      outcomes: [
        "Spent eight months developing native Android features with Kotlin and Jetpack Compose.",
        "Reduced recurring issues by 30% by fixing lifecycle behavior across backgrounding, reboots, and relaunches.",
      ],
    },
    {
      title: "STARCBS",
      label: "Core banking web",
      stack: "Angular, ASP.NET Core Web API, MySQL, MariaDB",
      summary: "Delivered web banking modules for transactions, inventory, and charges.",
      outcomes: ["Shipped 20+ screens and resolved 55+ QA defects."],
    },
    {
      title: "UniGenie",
      label: "AI sales tutor",
      stack: "React.js, Next.js, TypeScript, Redux, OpenAI APIs",
      summary: "Delivered chat, dashboard, authentication, and administration workflows for an AI sales tutoring platform.",
      outcomes: [
        "Worked with MongoDB, Redis, NextAuth, Docker, and AWS alongside the React and Next.js app.",
      ],
    },
    {
      title: "STARONE",
      label: "Mobile banking",
      stack: "React Native, Redux, React Navigation, REST APIs",
      summary: "Built 20+ reusable, API-driven mobile banking screens.",
      outcomes: ["Resolved UI and API edge cases with QA during sprints."],
    },
  ],
};
