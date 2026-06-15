//  icons
import {
  FiGithub,
  FiInstagram,
  FiLayout,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiSettings,
} from "react-icons/fi";
// services
import { FiServer, FiTrendingUp } from "react-icons/fi";
// companies icons

// projects images
// -- EDUMATRIX --

// -- GOENAKAN ID -- //

// skills images

// testimonial images

// navigation
export const navigation = [
  {
    name: "home",
    href: "home",
  },
  {
    name: "about",
    href: "about",
  },
  {
    name: "portfolio",
    href: "portfolio",
  },
  {
    name: "services",
    href: "services",
  },
  {
    name: "testimonials",
    href: "testimonials",
  },
  {
    name: "contact",
    href: "contact",
  },
];

// social
export const social = [
  // {
  //   icon: <FiYoutube />,
  //   href: "",
  // },
  {
    icon: <FiInstagram />,
    href: "https://www.instagram.com/baso.afriza/",
  },
  {
    icon: <FiGithub />,
    href: "https://github.com/Baso-CODE",
  },
  {
    icon: <FiLinkedin />,
    href: "https://www.linkedin.com/in/baso-muh/",
  },
];

// companies
export const brands = [
  {
    img: "/brands/freelancer.png",
    href: "",
  },
  {
    img: "/brands/upwork.png",
    href: "",
  },
  {
    img: "/brands/fiverr.png",
    href: "",
  },
  {
    img: "/brands/behance.png",
    href: "",
  },
  {
    img: "/brands/dribbble.png",
    href: "",
  },
];

// projects
export const projectsData = [
  {
    id: "edumatrix-fullstack-seo",
    image: "/projects/edumatrix/all-website-edumatrix.png",
    name: "Edumatrix Indonesia Platform",
    category: "full stack",
    links: [
      { name: "Main Website", url: "https://edumatrix-indonesia.com" },
      {
        name: "WEb Les Privat Masuk PTN",
        url: "https://bimbelsupercamp.com/",
      },
      {
        name: "Web Marketing OSN",
        url: "https://akademiosn.com/",
      },
      {
        name: "Bimbel Akademi ASN",
        url: "https://akademi-asn.com/",
      },
    ],
    description:
      "A dual-role contribution as a Full-Stack Developer and SEO Specialist for Edumatrix Indonesia, building a high-performance rating system and scaling organic traffic through technical optimization.",

    screenshots: [
      "/projects/edumatrix/seo-edumatrix-indonesia.png",
      "/projects/edumatrix/akademi-asn.png",
      "/projects/edumatrix/akademi-osn.png",
    ],
    // Detail pekerjaan untuk SEO
    seoWork: [
      "Developed and implemented comprehensive SEO strategies to enhance website visibility and rankings.",
      "Conducted in-depth keyword research and competitor analysis using tools like Ahrefs, SEMrush, and Google Keyword Planner.",
      "Optimized on-page elements (meta descriptions, titles, internal linking) and off-page site authority.",
      "Monitored performance via Google Analytics and Search Console to resolve indexing and crawling issues.",
      "Proven track record of achieving first-page keyword rankings on Google.",
    ],

    // Detail pekerjaan untuk Fullstack
    devWork: [
      "Built the Edumatrix Indonesia Rating web app from scratch using Next.js, TypeScript, and Node.js.",
      "Integrated MySQL databases using Prisma ORM for efficient data management and optimized queries.",
      "Implemented responsive and aesthetic UI layouts with Tailwind CSS.",
      "Engineered secure RESTful APIs with JWT (JSON Web Tokens) for user authentication.",
      "Collaborated with cross-functional teams to ensure fast-loading websites optimized for both performance and SEO.",
    ],
  },

  {
    id: "event-logistics-coordinator",
    image: "/projects/edumatrix/event-orgainazer-2.jpg",
    name: "Event Logistics & Management System",
    category: "management system",
    description:
      "Strategic coordination and digital management for Edumatrix's intensive learning programs, overseeing logistics, facilities, and resource distribution for hundreds of participants to ensure seamless operational execution.",

    links: [
      {
        name: "Edumatrix Program",
        url: "https://edumatrix-indonesia.com/program",
      },
    ],

    // Foto-foto kegiatan (foto saat koordinasi, foto logistik, atau foto peserta)
    screenshots: [
      "/projects/edumatrix/event-orgainazer-1.jpg",
      "/projects/edumatrix/event-orgainazer-2.jpg",
      "/projects/edumatrix/event-orgainazer-3.jpg",
    ],

    // Detail tanggung jawab sebagai Coordinator
    managementWork: [
      "Designed and managed full-scale operational support for month-long intensive learning programs.",
      "Oversaw the end-to-end distribution of learning materials, facilities, and technical equipment for over 100+ participants.",
      "Acted as the primary bridge between teaching staff and the operational team to resolve on-site technical and logistical issues.",
      "Maintained strict project timelines, ensuring all schedules and program activities were executed with 100% punctuality.",
      "Optimized team efficiency which resulted in minimal logistics-related complaints and high participant satisfaction ratings.",
    ],

    // Sisi teknis (jika kamu menggunakan tools digital untuk mengaturnya)
    technicalTools: [
      "Utilized digital tracking systems to monitor inventory and equipment availability in real-time.",
      "Implemented structured reporting workflows to evaluate daily program progress.",
      "Coordinated cross-functional teams using collaborative project management tools.",
    ],
  },
  {
    id: "goenakan-ecommerce",
    image: "/projects/goenakan-id/goenakan-project-1.png",
    name: "Goenakan E-Commerce Platform",
    category: "full stack",
    description:
      "A full-featured mini e-commerce platform designed to empower local businesses. This project involved building a robust frontend for users, a custom CMS for content management, and an integrated logistics tracking system.",

    // Link yang relevan dengan Goenakan
    links: [{ name: "Goenakan Indonesia", url: "https://goenakan.id" }],

    // Masukkan screenshot mockup laptop/HP untuk e-commerce ini
    screenshots: [
      "/projects/goenakan-id/goenakan-project-1.png",
      "/projects/goenakan-id/goenakan-project-2.png",
      "/projects/goenakan-id/goenakan-project-3.png",
      // Tambahkan import foto Dashboard Admin atau Fitur Tracking di sini
    ],

    // Detail pekerjaan Fullstack untuk Goenakan
    devWork: [
      "Developed and maintained a full-featured mini e-commerce platform, overseeing both frontend user interface and backend system architecture.",
      "Built a custom Content Management System (CMS) from scratch to manage dynamic website content, ensuring flexibility for future updates.",
      "Engineered a comprehensive Internal Admin Dashboard to streamline operations, including product management, order processing, and sales analytics.",
      "Integrated a real-time logistics tracking system to monitor shipment status and improve supply chain visibility for internal teams.",
      "Designed and optimized MySQL databases to ensure data integrity and high performance for e-commerce and sales transactions.",
    ],

    // Skill teknis yang menonjol di proyek ini
    technicalTools: [
      "Custom CMS Architecture",
      "Real-time Logistics API Integration",
      "Admin Dashboard Analytics",
      "Database Optimization & Schema Design",
      "Responsive E-Commerce UI",
    ],
  },

  {
    id: "internal-admin-dashboard",
    image: "/projects/edumatrix/internal-admin-dashboard-edumatrix.png",
    name: "Internal Management & CMS Dashboard",
    category: "cms & admin",
    description:
      "A secure and comprehensive admin dashboard designed to streamline internal business operations. This system handles secure user authentication, dynamic content management for the public website, and complex backend operations including vendor management, order cashflow, and logistics tracking.",

    // Masukkan screenshot mockup halaman admin di sini
    screenshots: [
      "/projects/edumatrix/internal-admin-dashboard-edumatrix.png",
      "/projects/edumatrix/login-admin-dashboard.png",
      "/projects/edumatrix/admin-dashboard-success-story.png",
    ],

    // Detail pekerjaan Fullstack untuk Admin Dashboard
    devWork: [
      "Implemented a robust authentication system (Auth) to ensure secure access and role-based permissions for internal staff.",
      "Engineered a dynamic Content Management System (CMS) allowing administrators to easily update website content such as CS contacts, client testimonials, and success stories without touching code.",
      "Developed comprehensive modules for business operations, including vendor management, order cashflow tracking, and client delivery oversight.",
      "Streamlined goods receipt and logistics workflows, providing a centralized platform for the internal team to monitor the entire supply chain.",
      "Designed an intuitive and responsive admin user interface to ensure high productivity and ease of use for non-technical team members.",
    ],

    // Skill teknis yang menonjol di proyek ini
    technicalTools: [
      "Secure User Authentication (Auth)",
      "Dynamic CMS Integration",
      "Role-Based Access Control (RBAC)",
      "Logistics & Vendor Management",
      "Cashflow & Order Analytics",
    ],
  },

  {
    id: "seo-cms-platform",
    image: "/projects/edumatrix/SEO-project-1.png",
    name: "High-Performance SEO Platform & CMS",
    category: "SEO",
    description:
      "Engineered a dynamic Content Management System (CMS) perfectly integrated with advanced technical SEO strategies. This platform empowers copywriting teams to easily manage content while securing first-page Google rankings and significantly driving organic traffic growth.",

    // Masukkan variabel gambar screenshot di sini
    screenshots: [
      "/projects/edumatrix/SEO-project-1.png",
      "/projects/edumatrix/SEO-project-2.png",
      "/projects/edumatrix/SEO-project-3.png",
    ],

    // Detail pekerjaan sesuai dengan pengalaman SEO Specialist
    devWork: [
      "Developed and implemented comprehensive technical SEO strategies to dramatically enhance website visibility and search engine indexing.",
      "Built a custom, user-friendly CMS that allows content teams to easily optimize on-page SEO elements (meta descriptions, titles, internal linking).",
      "Conducted in-depth keyword research and competitor analysis using tools like Ahrefs, SEMrush, and Google Keyword Planner to capture high-potential traffic.",
      "Proactively monitored site health, resolving technical issues affecting crawling, and analyzed performance metrics via Google Analytics and Search Console.",
      "Successfully achieved consistent first-page Google rankings for highly competitive localized keywords (e.g., in Makassar and South Jakarta).",
    ],

    // Skill teknis yang menonjol di proyek ini
    technicalTools: [
      "Technical SEO & Core Web Vitals",
      "Google Search Console & Analytics",
      "Ahrefs & SEMrush",
      "Keyword Research & On-Page SEO",
      "Dynamic CMS Architecture",
    ],
  },
];

// projects
export const projectsNav = [
  { name: "all" },
  { name: "full stack" },
  { name: "management system" },
  { name: "cms & admin" },
  { name: "SEO" },
];

// skill
export const skills = [
  { image: "/skills/html5.png" },
  { image: "/skills/css3.png" },
  { image: "/skills/js.png" },
  { image: "/skills/reactjs.png" },
  { image: "/skills/nextjs.png" },
  { image: "/skills/nodejs.png" },
  { image: "/skills/git.png" },
  { image: "/skills/figma.png" },
];

export const services = [
  {
    icon: <FiLayout />,
    name: "Full-Stack Web Development",
    description:
      "Building responsive, high-performance web applications from the ground up utilizing modern technologies such as Next.js, React, TypeScript, and Tailwind CSS to deliver optimal user experiences.",
  },
  {
    icon: <FiServer />,
    name: "Backend & API Architecture",
    description:
      "Designing scalable system architectures and developing secure RESTful APIs with Node.js and Express.js to ensure seamless data flow and robust server-side operations.",
  },
  {
    icon: <FiSettings />,
    name: "Custom CMS & Business Solutions",
    description:
      "Developing tailored business tools, including dynamic Content Management Systems (CMS), internal admin dashboards, and integrated logistics/invoice tracking systems to streamline operational workflows.",
  },
  {
    icon: <FiTrendingUp />,
    name: "Technical SEO & Digital Growth",
    description:
      "Bridging custom web development with advanced on-page and technical SEO strategies to significantly boost organic search visibility, enhance site performance, and drive business growth.",
  },
];

// testimonials
export const testimonials = [
  {
    authorImg: "/testimonials/testimonial-mas-tegar.jpeg",
    authorText:
      "Baso totally crushed it when building our core app! He took our crazy, complicated operational needs and turned them into this super fast, scalable, and slick digital solution. Honestly, he feels more like a strategic partner than just a dev—he really cares about making the product shine. If you've got tech headaches, he's your guy!",
    authorName: "Tegar Itmamul Wafa",
    authorPosition: "CEO & Head of Technology, Arsana Integra Construction",
  },
  {
    authorImg: "/testimonials/testimonial-dimas.png",
    authorText:
      "Coding alongside Baso at Edumatrix is always a blast. The guy is a wizard at mixing complex backend CMS stuff with front-end SEO magic. He helped us build killer admin dashboards and landing pages that actually convert. Plus, he's just a super proactive teammate who writes ridiculously clean code. 10/10 would collaborate again!",
    authorName: "Dimas Maulana",
    authorPosition: "Full Stack Web Developer, Edumatrix Group",
  },
  {
    authorImg: "/testimonials/testimonial-ceo-goenakan-id.jpeg",
    authorText:
      "Teaming up with Baso was an absolute game-changer for Goenakan Indonesia! He built us a sweet mini e-commerce site AND a beast of an internal management system. Suddenly, tracking logistics, managing vendors, and handling cashflow became a breeze. He's super collaborative, works fast, and totally gets the vision. Any team would be lucky to have him!",
    authorName: "Nadya Yuniar Desi Prameswari",
    authorPosition:
      "Digital Marketing Strategist | Co-Founder of Goenakan Indonesia",
  },
];

// contact

export const contact = [
  {
    icon: <FiMail />,
    title: "Have a question?",
    subtitle: "I am here to help you build your vision.",
    description: "basoafrizamuhafriza@gmail.com",
  },
  {
    icon: <FiMapPin />,
    title: "Current Location",
    subtitle: "Yogyakarta, Indonesia",
    description: "Ready for global collaboration",
  },
];
