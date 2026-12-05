import {
  java,
  python,
  docker,
  spring,
  altia,
  kubernetes,
  fundamentia,
  kafka,
  node,
  esencia,
  anabelperez,
} from "../assets";

// Nav links: `id` = section anchor; `titleKey` points at the translated label.
// El orden es el de la página: Hero → Sobre mí → Skills → Proyectos → Webs →
// Demos → Experiencia → Formación → Contacto.
export const navLinks = [
  { id: "about", titleKey: "nav.about" },
  { id: "skills", titleKey: "nav.skills" },
  { id: "projects", titleKey: "nav.projects" },
  { id: "webs", titleKey: "nav.webs" },
  { id: "demos", titleKey: "nav.demos" },
  { id: "experience", titleKey: "nav.experience" },
  { id: "formacion", titleKey: "nav.formacion" },
  { id: "contact", titleKey: "nav.contact" },
];

// Enlaces públicos (Contacto, Sobre mí, Hero).
export const socials = {
  email: "noelmartinezpomares@gmail.com",
  linkedin: "https://www.linkedin.com/in/noelmartinezpomares",
  github: "https://github.com/noelmartinnez",
  instagram: "https://www.instagram.com/noelmartinnez/",
  whatsapp: "https://wa.link/xzujgs",
};

// Core stack shown as 3D balls (names not translated).
const technologies = [
  { name: "Java", icon: java },
  { name: "Spring Boot", icon: spring },
  { name: "Python", icon: python },
  { name: "Node.js", icon: node },
  { name: "Kafka", icon: kafka },
  { name: "Docker", icon: docker },
  { name: "Kubernetes", icon: kubernetes },
];

// Invariant bases (icons/images/links). Translated text lives in src/i18n/data.js
// keyed by the same `id`; LanguageContext zips them together.
const experiencesBase = [
  // Logotipos transparentes y recortados: se pintan sin caja, a la misma altura.
  { id: "fundamentia", icon: fundamentia },
  { id: "altia", icon: altia },
];

const projectsBase = [
  // Los proyectos del CV van primero.
  {
    id: "imgtwin",
    file: "imgtwin/similarity.py",
    tags: [
      { name: "python" },
      { name: "tensorflow" },
      { name: "faiss" },
    ],
    source_code_link: "https://github.com/noelmartinnez/ImgTwin",
  },
  {
    id: "autobnb",
    file: "autobnb/booking.java",
    tags: [
      { name: "java" },
      { name: "springboot" },
      { name: "hibernate" },
    ],
    source_code_link: "https://github.com/noelmartinnez/AutoBnB",
  },
  {
    id: "connect4",
    file: "connect4/minimax.py",
    tags: [{ name: "python" }],
    source_code_link: "https://github.com/noelmartinnez/Connect-Four-AI-with-Python",
  },
  {
    id: "starwars",
    file: "starwars/people.page.ts",
    tags: [
      { name: "ionic" },
      { name: "angular" },
    ],
    source_code_link: "https://github.com/noelmartinnez/StarWars-Ionic-APP",
  },
  {
    id: "mnist",
    file: "mnist/train.py",
    tags: [
      { name: "python" },
      { name: "deeplearning" },
    ],
    source_code_link: "https://github.com/noelmartinnez/MNIST-with-Python",
  },
  {
    id: "backprop",
    file: "backprop/mlp.py",
    tags: [
      { name: "python" },
      { name: "neuralnetworks" },
    ],
    source_code_link: "https://github.com/noelmartinnez/Backpropagation-with-Python",
  },
];

const certificadosBase = [
  // Año y entidad según LinkedIn. Del más reciente al más antiguo.
  {
    id: "aifluency",
    year: "2026",
    issuer: "Anthropic",
    source_code_link: "https://verify.skilljar.com/c/enfv9mgx7orz",
  },
  {
    id: "jenkins",
    year: "2024",
    issuer: "Fundae",
    source_code_link: "https://drive.google.com/file/d/1khS0DbdeQ73pGXkQ4x4m86L-P4C2nVIm/view?usp=sharing",
  },
  {
    id: "cloud",
    year: "2024",
    issuer: "Google España",
    source_code_link: "https://skillshop.exceedlms.com/student/award/qPnTsT1Jwfo9sYZjZDxNxhCf",
  },
  {
    id: "js",
    year: "2023",
    issuer: "Edutin Academy",
    source_code_link: "https://drive.google.com/file/d/1ToVp3kXaBW32h7LiACkwTNXomqq5mf3E/view?usp=sharing",
  },
];

// Webs desarrolladas para clientes como trabajo freelance.
const freelanceBase = [
  {
    id: "esencia",
    image: esencia,
    live_link: "https://bellezaconesencia.es/",
  },
  {
    id: "anabelperez",
    image: anabelperez,
    live_link: "https://anabelperez.vercel.app/",
  },
];

// Clips del muro de webs (public/webs/, versionados .v1). `site` enlaza con
// freelanceBase por id; el nombre y la URL salen de data.freelance.
export const webClipsBase = [
  { id: "esencia-desktop", site: "esencia", kind: "desktop", ar: 1.6 },
  { id: "esencia-mobile", site: "esencia", kind: "mobile", ar: 0.4613 },
  { id: "anabelperez-desktop", site: "anabelperez", kind: "desktop", ar: 1.6 },
  { id: "anabelperez-mobile", site: "anabelperez", kind: "mobile", ar: 0.4613 },
].map((clip) => ({
  ...clip,
  video: `/webs/${clip.id}.v1.mp4`,
  poster: `/webs/${clip.id}.v1.webp`,
}));

const idiomasBase = [
  { id: "spanish" },
  {
    id: "english",
    year: "2024",
    issuer: "Trinity College London",
    source_code_link: "https://drive.google.com/file/d/1EPXq2uUIQjOEHVtYS5Qlg2KIqLFD8fXT/view?usp=sharing",
  },
  {
    id: "valenciano",
    year: "2024",
    issuer: "JQCV",
    source_code_link: "https://drive.google.com/file/d/1QExdkF5w5sFMJKeogAygoR8o63DvqmFM/view?usp=sharing",
  },
];

const educacionBase = [{ id: "ua" }];

// Real-time demos: invariant metadata only. Title/concept/ui text live in
// src/i18n/data.js keyed by the same `id`; `file` is the path shown in the window bar.
const demosBase = [
  { id: "ner", widgetKey: "ner", file: "privacyshield/ner.demo" },
  { id: "tokenizer", widgetKey: "tokenizer", file: "playground/tokenizer.demo" },
];

// Full skill set shown as category badges (tech names not translated; category titles are).
const skillsBase = [
  { id: "languages", skills: ["Java", "Python", "JavaScript (Node.js)", "SQL"] },
  { id: "backend", skills: ["Spring Boot", "Spring Cloud", "Spring Security", "Hibernate", "Camunda (BPM)", "REST APIs", "Microservices"] },
  { id: "data", skills: ["Kafka", "MySQL", "PostgreSQL", "Oracle"] },
  { id: "ai", skills: ["Spring AI", "Azure AI Foundry", "vLLM", "Prompt Engineering", "NER", "PyTorch", "Hugging Face"] },
  { id: "devops", skills: ["Docker", "Kubernetes", "Jenkins", "Harbor", "Argo CD", "JUnit", "Mockito", "Selenium", "Puppeteer"] },
];

export {
  technologies,
  experiencesBase,
  projectsBase,
  certificadosBase,
  freelanceBase,
  idiomasBase,
  educacionBase,
  skillsBase,
  demosBase,
};
