export const profile = {
  name: "Animesh Singh",
  roles: [
    "Full Stack Developer",
    "Product Builder",
    "AI-Native Developer",
    "Problem Solver",
    "Coffee → Code Converter",
  ],
  summary:
    "Accomplished Full Stack Web Developer skilled in JavaScript and the MERN stack. Expert in server-side APIs, database optimization, and frontend-backend integration. Strong problem-solving skills, adept in generative AI, and quick to learn new technologies.",
  intro:
    "A full-stack developer with a relentless passion for crafting innovative and robust digital solutions. With a keen eye for detail and a knack for problem-solving, I thrive in the dynamic world of web development.",
  phone: "+91 7905430027",
  email: "animeshsingrol@gmail.com",
  // Free key from https://web3forms.com (enter your email, key arrives instantly). Public by design. Empty = use FormSubmit.
  web3formsKey: "a9d3ebd1-5c73-4aa6-b935-79e0d8d159a9",
  // FormSubmit random-string alias (hides the email address in the form endpoint).
  formSubmitId: "a01bab43038692f462a1ea57db29c005",
  location: "Bengaluru, Karnataka",
  hometown: "Prayagraj, Uttar Pradesh",
  github: "https://github.com/Animesh-2",
  githubUser: "Animesh-2",
  linkedin: "https://www.linkedin.com/in/animesh-singh97/",
};

export type Skill = { name: string; img: string; cat: string };

export const skills: Skill[] = [
  { name: "HTML5", img: "/images/html-5.png", cat: "Frontend" },
  { name: "CSS3", img: "/images/css-3.png", cat: "Frontend" },
  { name: "JavaScript", img: "/images/js.png", cat: "Frontend" },
  { name: "React", img: "/images/physics.png", cat: "Frontend" },
  { name: "Next.js", img: "/images/nextjs.png", cat: "Frontend" },
  { name: "TypeScript", img: "/images/typescript.png", cat: "Frontend" },
  { name: "Tailwind CSS", img: "/images/tailwind.png", cat: "Frontend" },
  { name: "Redux", img: "/images/redux.png", cat: "Frontend" },
  { name: "Node.js", img: "/images/nodejs.png", cat: "Backend & Databases" },
  { name: "Express", img: "/images/express.png", cat: "Backend & Databases" },
  { name: "MongoDB", img: "/images/mongodb.png", cat: "Backend & Databases" },
  { name: "PostgreSQL", img: "/images/postgresql.png", cat: "Backend & Databases" },
  { name: "Java", img: "/images/java.png", cat: "Backend & Databases" },
  { name: "Claude Code", img: "/images/claude-code.png", cat: "AI & Dev Tools" },
  { name: "Antigravity", img: "/images/antigravity.png", cat: "AI & Dev Tools" },
  { name: "Docker", img: "/images/docker.png", cat: "AI & Dev Tools" },
  { name: "Git", img: "/images/git.png", cat: "AI & Dev Tools" },
  { name: "Postman", img: "/images/postman.png", cat: "AI & Dev Tools" },
  { name: "Linux", img: "/images/linux.png", cat: "AI & Dev Tools" },
  { name: "VS Code", img: "/images/visual-studio.png", cat: "AI & Dev Tools" },
  { name: "GitHub", img: "/images/github.png", cat: "AI & Dev Tools" },
];

export const skillGroups = ["Frontend", "Backend & Databases", "AI & Dev Tools"].map((cat) => ({
  cat,
  items: skills.filter((s) => s.cat === cat),
}));

export const moreSkills = ["RESTful APIs", "Chakra UI", "Socket.io", "Responsive Web Design", "Generative AI", "Vercel", "Netlify", "Render"];
export const softSkills = ["Problem Solving", "Adaptability"];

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

export const sections = ["home", "about", "skills", "projects", "terminal", "contact"] as const;
