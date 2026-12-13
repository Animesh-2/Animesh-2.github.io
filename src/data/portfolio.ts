export const profile = {
  name: "Animesh Singh",
  roles: [
    "Full Stack Developer",
    "MERN Stack Builder",
    "Problem Solver",
    "Coffee → Code Converter",
  ],
  intro:
    "A full-stack developer with a relentless passion for crafting innovative and robust digital solutions. With a keen eye for detail and a knack for problem-solving, I thrive in the dynamic world of web development.",
  phone: "7905430027",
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

export type Project = {
  title: string;
  desc: string;
  img: string;
  w: number;
  h: number;
  stack: string[];
  github: string;
  live: string;
};

export const projects: Project[] = [
  {
    title: "WhatsApp Messenger",
    desc: "A real-time chat application with a creative interface, live messaging and authentication.",
    img: "/images/WhatsApp.png",
    w: 990,
    h: 605,
    stack: ["React", "Node", "Express", "MongoDB", "Socket.io"],
    github: "https://github.com/Animesh-2/chat-app",
    live: "https://whatsapp-6up1.onrender.com/signup",
  },
  {
    title: "Shopcart",
    desc: "E-commerce platform that prioritizes a user-friendly, visually appealing interface and secure payment options.",
    img: "/images/Shopcart.png",
    w: 1343,
    h: 553,
    stack: ["React", "Redux", "Express"],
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
