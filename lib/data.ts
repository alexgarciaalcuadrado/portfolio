export interface SocialIcon {
  link: string;
  image: string;
  alt: string;
}

export interface Experience {
  company: string;
  companyUrl?: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
}

export interface Project {
  name: string;
  url: string;
  image: string;
  imageAlt: string;
  description: string;
}

export const githubUsername = "alexgarciaalcuadrado";

export const socialIcons: SocialIcon[] = [
  {
    link: "https://github.com/alexgarciaalcuadrado",
    image: "/Github.svg",
    alt: "Github",
  },
  {
    link: "https://www.linkedin.com/in/alexander-garcia-409918201/",
    image: "/LinkedIn.svg",
    alt: "LinkedIn",
  },
  {
    link: "mailto:alexgarciaalcuadrado@gmail.com",
    image: "/Email.png",
    alt: "Email",
  },
];

export const skills: string[] = [
  "JavaScript (ES6+)",
  "TypeScript",
  "React",
  "React Native",
  "Next.js",
  "HTML",
  "CSS / Sass / SCSS",
  "Tailwind CSS",
  "Material UI",
  "Bootstrap",
  "Ant Design",
  "Redux",
  "Formik",
  "TanStack",
  "Yup",
  "Node.js",
  "Express.js",
  "Java",
  "Python",
  "FastAPI",
  "SQL / PostgreSQL",
  "Sequelize",
  "Firebase",
  "Supabase",
  "Jest",
  "REST APIs",
  "Axios / Postman",
  "GitHub / GitLab",
  "Jenkins",
  "Webpack / Babel",
  "Kubernetes",
  "Terraform",
  "Datadog",
  "Recurly",
  "Claude",
  "GitHub Copilot",
  "ChatGPT",
];

export const experiences: Experience[] = [
  {
    company: "Hyperion360",
    role: "Software Engineer",
    period: "OCTOBER 2024 - PRESENT, REMOTE",
    description:
      "Own frontend infrastructure and UI development for two e-commerce product teams: Payments & Logistics, and Members & Storefront, working primarily with React and TypeScript. Expanded contribution to a second team in recognition of delivery speed and ability to take on additional ownership. Built internal administration tools supporting key operational workflows, including order refunds and customer credit adjustments. Partner with backend engineers and contribute to Java services with SQL, developing Java skills to support cross-stack delivery. Worked with Recurly for billing processes and Datadog for monitoring. Use AI-assisted tools to investigate complex bugs, improve implementation efficiency, and support code review and quality checks.",
    tags: ["React", "TypeScript", "Java", "SQL", "Recurly", "Datadog", "Claude"],
  },
  {
    company: "Hyperion360",
    role: "Software Engineer",
    period: "MARCH 2024 - OCTOBER 2024, REMOTE",
    description:
      "Developed frontend infrastructure and interfaces for a sales-forecasting product using React, TypeScript, and SCSS. Built and maintained form-driven interfaces with libraries including Formik, React Bootstrap, TanStack, and Yup. Worked with an Express.js backend and SQL/Sequelize to create and maintain database tables. Implemented Jest tests for server-side functionality.",
    tags: ["React", "TypeScript", "SCSS", "Formik", "TanStack", "Yup", "Express.js", "SQL", "Sequelize", "Jest"],
  },
  {
    company: "SIS Argentina",
    companyUrl: "https://sisargentina.com/",
    role: "Frontend Developer",
    period: "AUGUST 2022 - MARCH 2024, REMOTE",
    description:
      "Developed and maintained multiple web and mobile applications using React.js and React Native. Took ownership of maintenance for a video-consultation product and implemented core video-call functionality using Agora. Created and maintained reusable UI components with Material UI and Bootstrap. Built a serverless administration application from the ground up using React and Supabase. Maintained and updated WordPress projects.",
    tags: ["React", "React Native", "Material UI", "Bootstrap", "Supabase", "Agora", "WordPress"],
  },
  {
    company: "Freelance",
    role: "Developer",
    period: "JUNE 2022 - OCTOBER 2022, REMOTE",
    description:
      "Provided maintenance and upgrade services for JavaScript applications, using React and jQuery as required.",
    tags: ["React", "JavaScript", "jQuery"],
  },
];

export const projects: Project[] = [
  {
    name: "Fabfitfun",
    url: "https://fabfitfun.com/",
    image: "/fabfitfun.png",
    imageAlt: "Fabfitfun",
    description:
      "Lifestyle e-commerce platform. I own frontend infrastructure and UI with React and TypeScript across the Payments & Logistics and Members & Storefront teams, including internal admin tools for order refunds and customer credit adjustments.",
  },
  {
    name: "Mediline",
    url: "https://mediline.com.ar/",
    image: "/FirstProject.png",
    imageAlt: "Mediline project",
    description:
      "Video Call platform designed with React.js and React Native, using the best UX design practices and Agora's video conference service.",
  },
  {
    name: "Triunfo Seguros",
    url: "https://triunfoseguros.com/",
    image: "/Triunfo.png",
    imageAlt: "Triunfo Project",
    description:
      "Maintenance of their web page using WordPress, as well as developing their admin App with React Native.",
  },
  {
    name: "Gomeria Norte",
    url: "https://gomerianorte.com.ar/",
    image: "/Gomeria.png",
    imageAlt: "Gomeria Norte Project",
    description:
      "Serverless administration page built with React.js, Bootstrap, and Supabase as database.",
  },
];
