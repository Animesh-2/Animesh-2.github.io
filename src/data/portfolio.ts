export const profile = {
  name: "Animesh Singh",
  roles: [
    "Full Stack Developer",
    "MERN Stack Builder",
    "Problem Solver",
    "Coffee → Code Converter",
  ],
  summary:
    "Accomplished Full Stack Web Developer skilled in JavaScript and the MERN stack. Expert in server-side APIs, database optimization, and frontend-backend integration. Strong problem-solving skills, adept in generative AI, and quick to learn new technologies.",
  intro:
    "A full-stack developer with a relentless passion for crafting innovative and robust digital solutions. With a keen eye for detail and a knack for problem-solving, I thrive in the dynamic world of web development.",
  phone: "+91 7905430027",
  email: "animeshsingrol@gmail.com",
  location: "Bengaluru, Karnataka",
  hometown: "Prayagraj, Uttar Pradesh",
  github: "https://github.com/Animesh-2",
  githubUser: "Animesh-2",
  linkedin: "https://www.linkedin.com/in/animesh-singh97/",
};

export const skills = [
  { name: "Java", img: "/images/java.png" },
  { name: "HTML5", img: "/images/html-5.png" },
  { name: "CSS3", img: "/images/css-3.png" },
  { name: "JavaScript", img: "/images/js.png" },
  { name: "React", img: "/images/physics.png" },
  { name: "Node.js", img: "/images/nodejs.png" },
  { name: "Express", img: "/images/express.png" },
  { name: "MongoDB", img: "/images/mongodb.png" },
  { name: "VS Code", img: "/images/visual-studio.png" },
  { name: "GitHub", img: "/images/github.png" },
];

export const moreSkills = ["RESTful APIs", "Git", "Chakra UI", "Socket.io", "Responsive Web Design", "Generative AI"];
export const softSkills = ["Problem Solving", "Adaptability"];

export type Milestone = {
  kind: "work" | "edu";
  title: string;
  org: string;
  period: string;
  points?: string[];
};

/** Newest first. */
export const journey: Milestone[] = [
  {
    kind: "work",
    title: "Part Time Interviewer",
    org: "Masai",
    period: "March – Present",
    points: [
      "Conducted technical interviews to evaluate candidate proficiency.",
      "Provided feedback on candidate strengths and areas for development, fostering continuous learning and improvement within the team.",
    ],
  },
  { kind: "edu", title: "Full Stack Web Development", org: "Masai", period: "Feb 2023 – Mar 2024" },
  { kind: "edu", title: "Master of Science in Physics", org: "Prof. Rajendra Singh University, Prayagraj", period: "Jun 2021 – Aug 2023" },
  { kind: "edu", title: "B.Tech in Mechanical Engineering", org: "SHUATS", period: "Jun 2015 – Jul 2019" },
];

export const certificate = { title: "Full Stack Web Development", issuer: "Masai" };

export type Project = {
  title: string;
  desc: string;
  img: string;
  w: number;
  h: number;
  stack: string[];
  github: string;
  live: string;
  points?: string[];
};

export const projects: Project[] = [
  {
    title: "WhatsApp Messenger",
    desc: "A real-time chat application with a creative interface, live messaging and authentication.",
    img: "/images/WhatsApp.png",
    w: 990,
    h: 605,
    stack: ["JavaScript", "React", "Node.js", "Express.js", "MongoDB", "Socket.io"],
    points: [
      "Developed a real-time messaging application using React for the front end and Node.js & Express.js for the back end.",
      "Implemented WebSocket communication via Socket.io for instant message updates.",
      "Integrated MongoDB for efficient data storage and retrieval of user messages and status.",
      "Designed a user-friendly interface with clear online indications and smooth chat experience.",
      "Conducted comprehensive testing to ensure real-time data synchronization and application reliability.",
    ],
    github: "https://github.com/Animesh-2/chat-app",
    live: "https://whatsapp-6up1.onrender.com/signup",
  },
  {
    title: "Shopcart",
    desc: "E-commerce platform that prioritizes a user-friendly, visually appealing interface and secure payment options.",
    img: "/images/Shopcart.png",
    w: 1343,
    h: 553,
    stack: ["React", "Chakra UI", "JavaScript", "Responsive Web Design"],
    points: [
      "Built a full-featured e-commerce website utilizing React and Chakra UI for a responsive, engaging UI.",
      "Developed complex functionalities including adding to cart, reviewing selections, and secure checkout process.",
      "Enforced responsive web design to ensure seamless user experience across various devices.",
      "Integrated various categories and product filters to enhance user search and browsing experience.",
      "Tested rigorously to ensure smooth shopping experience and compatibility across different browsers.",
    ],
    github: "https://github.com/DivYam062/eCommercebenevolent-boot",
    live: "https://e-commercebenevolent-boot.vercel.app/",
  },
  {
    title: "Telemedicine Website",
    desc: "A one-stop digital destination for all your healthcare needs.",
    img: "/images/Telemedicine.png",
    w: 1366,
    h: 609,
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Animesh-2/Telemedicine_website",
    live: "https://fastidious-sunflower-8937c8.netlify.app/",
  },
  {
    title: "Myntra Clone",
    desc: "Explore a vast array of trendsetting collections curated to keep you ahead in the fashion game.",
    img: "/images/Myntra.png",
    w: 1366,
    h: 601,
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Animesh-2/Myntra_clone",
    live: "https://calm-malasada-c0860b.netlify.app/",
  },
  {
    title: "BigBasket Clone",
    desc: "Grocery items, household essentials, personal care products and more, all in one place.",
    img: "/images/BigBasket.png",
    w: 1366,
    h: 597,
    stack: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Animesh-2/BigBasket_clone",
    live: "https://65142be051d2c92034e57797--starlit-quokka-c12c53.netlify.app/",
  },
];

export const sections = ["home", "about", "skills", "journey", "projects", "terminal", "contact"] as const;
