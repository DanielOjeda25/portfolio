/**
 * All the text of the site lives here. Edit this file to update the portfolio.
 * Todo el texto del sitio está aquí. Edita este archivo para actualizarlo.
 */
export type Locale = "en" | "es";

const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE = {
  name: "Daniel Ojeda",
  fullName: "Daniel Alejandro Ojeda",
  url: vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000",
  email: "danielalejandroojeda03@gmail.com",
  github: "https://github.com/DanielOjeda25",
  youtube: "https://www.youtube.com/@Tr3sdy",
  // Set the URL when the account is available again and the link shows up by itself.
  linkedin: "",
};

export type Project = {
  title: string;
  href?: string;
  image: string;
  role: string;
  description: string;
  tags: string[];
};

type Content = {
  meta: { title: string; description: string };
  nav: { home: string; work: string; projects: string; contact: string; theme: string; language: string };
  hero: { greeting: string; headline: string; intro: string; location: string; cv: string; cvHref: string; projects: string; scene: string };
  about: { title: string; paragraphs: string[]; teach: string; teachLink: string };
  projects: { title: string; intro: string; visit: string; items: Project[] };
  work: { title: string; items: { company: string; href?: string; role: string; period: string; points: string[] }[] };
  skills: { title: string; groups: { name: string; items: string[] }[] };
  education: { title: string; items: { name: string; place: string; period: string }[] };
  contact: { title: string; text: string; email: string; github: string };
};

export const CONTENT: Record<Locale, Content> = {
  en: {
    meta: {
      title: "Daniel Ojeda | Full Stack Developer",
      description:
        "Full stack developer from Argentina working with Next.js, React and Supabase. Available for remote work.",
    },
    nav: { home: "Home", work: "Experience", projects: "Projects", contact: "Email", theme: "Theme", language: "Language" },
    hero: {
      greeting: "Daniel Ojeda",
      headline: "I build web products end to end.",
      intro: "Full stack developer working with Next.js, React and Supabase. I make tools that people use to get their work done.",
      location: "Posadas, Argentina (UTC-3). Available for remote work.",
      cv: "Download CV",
      cvHref: "/cv/daniel-ojeda-cv-en.pdf",
      projects: "See projects",
      scene: "Animated 3D field of cubes that reacts to the pointer",
    },
    about: {
      title: "About",
      paragraphs: [
        "I started teaching myself to code in 2020 and have worked as a developer since 2022. Today I build software for the DTF textile printing industry and take on freelance web projects.",
        "I'm also in my second year of a software development degree, and Claude and Codex are part of how I work every day.",
      ],
      teach: "Away from client work I teach 3D on",
      teachLink: "my YouTube channel",
    },
    projects: {
      title: "Projects",
      intro: "Live products, with the part I was responsible for.",
      visit: "Open",
      items: [
        {
          title: "MussolTex",
          href: "https://saas.mussoltex.com/",
          image: "/projects/mussoltex.webp",
          role: "Full stack",
          description:
            "Online pre-press editor for textile printing: halftones, AI background removal, vectorization, roll nesting and file checks.",
          tags: ["Next.js", "Python", "Java"],
        },
        {
          title: "DTF Radar",
          href: "https://dtfradar.com/en",
          image: "/projects/dtf-radar.webp",
          role: "Personal project",
          description: "Price comparison site for DTF printing: 120+ suppliers in Argentina, Mexico and Spain, prices normalized per m² and free tools, in three languages.",
          tags: [],
        },
        {
          title: "DH LitiGroup",
          href: "https://www.dhlitigroup.com/",
          image: "/projects/dh-litigroup.webp",
          role: "Frontend and backend",
          description: "Training platform for trial lawyers with courses, memberships, a student campus and a shopping cart.",
          tags: ["Next.js"],
        },
        {
          title: "Landor Latam",
          href: "https://landorlatam.com/en",
          image: "/projects/landor-latam.webp",
          role: "Frontend",
          description: "Real estate platform in El Salvador with property listings, a comparison tool and a mortgage calculator.",
          tags: ["Next.js"],
        },
        {
          title: "BBLOOM",
          href: "https://bbloom.com/",
          image: "/projects/bbloom.webp",
          role: "Frontend",
          description: "Dating platform in Spanish and English with membership plans and a mobile app.",
          tags: ["Next.js"],
        },
        {
          title: "VOI",
          href: "https://www.voi.com.ar/",
          image: "/projects/voi.webp",
          role: "Web development",
          description: "Online ticketing platform for events in Argentina, with event listings, user accounts and a shopping cart.",
          tags: [],
        },
        {
          title: "DTF Europe",
          href: "https://dtfeurope.eu/",
          image: "/projects/dtf-europe.webp",
          role: "Website maintenance",
          description: "B2B online store for custom DTF transfers, shipping across the European Union and available in 22 languages.",
          tags: [],
        },
        {
          title: "DTF Barcelona",
          href: "https://dtfbarcelona.es/",
          image: "/projects/dtf-barcelona.webp",
          role: "Website maintenance",
          description: "Online store for DTF printing by the metre in Spain and Portugal, with an editor to upload and lay out designs.",
          tags: ["WordPress", "WooCommerce"],
        },
      ],
    },
    work: {
      title: "Experience",
      items: [
        {
          company: "DTF Europe",
          role: "Developer",
          period: "2025 – Present",
          points: [
            "I build the tools the company uses in its daily operations, including its internal management software.",
            "I work on an AI ordering assistant and ran side-by-side tests of two models.",
          ],
        },
        {
          company: "Cruz Negra",
          href: "https://cruznegradev.com/",
          role: "Freelance web developer",
          period: "2024 – Present",
          points: ["I developed the frontend of Landor Latam and BBLOOM, and both the frontend and backend of DH LitiGroup."],
        },
        {
          company: "SUSA Servicios Urbanos",
          href: "https://www.su-sa.com.ar/inicio",
          role: "Developer",
          period: "2022 – 2023",
          points: ["I developed bus tracking software for a passenger transport company."],
        },
        {
          company: "Bamana S.R.L.",
          role: "Developer",
          period: "2022 (5 months)",
          points: ["I built a web module, maintained the company platform and created internal mobile apps."],
        },
      ],
    },
    skills: {
      title: "Skills",
      groups: [
        { name: "Web", items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Zustand"] },
        { name: "Mobile", items: ["Expo", "React Native"] },
        { name: "Backend and data", items: ["Supabase", "SQL", "Python", "Java"] },
        { name: "Systems", items: ["Rust", "C++"] },
        { name: "Tools", items: ["Git", "Postman", "Claude", "Codex"] },
      ],
    },
    education: {
      title: "Education",
      items: [
        { name: "Software Development (Tecnicatura Superior)", place: "Instituto Superior Roque González", period: "2nd year, in progress" },
        { name: "Full Stack Java Web Development", place: "T-TEC, Polo TIC and Egg", period: "2021 – 2022" },
      ],
    },
    contact: {
      title: "Let's work together",
      text: "Looking for a developer for your team or your product? Write to me in English or Spanish.",
      email: "Send me an email",
      github: "GitHub",
    },
  },

  es: {
    meta: {
      title: "Daniel Ojeda | Desarrollador Full Stack",
      description:
        "Desarrollador full stack de Argentina. Trabajo con Next.js, React y Supabase. Disponible para trabajo remoto.",
    },
    nav: { home: "Inicio", work: "Experiencia", projects: "Proyectos", contact: "Correo", theme: "Tema", language: "Idioma" },
    hero: {
      greeting: "Daniel Ojeda",
      headline: "Creo productos web de punta a punta.",
      intro: "Desarrollador full stack con Next.js, React y Supabase. Hago herramientas que la gente usa para resolver su trabajo.",
      location: "Posadas, Argentina (UTC-3). Disponible para trabajo remoto.",
      cv: "Descargar CV",
      cvHref: "/cv/daniel-ojeda-cv-es.pdf",
      projects: "Ver proyectos",
      scene: "Campo animado de cubos 3D que reacciona al puntero",
    },
    about: {
      title: "Sobre mí",
      paragraphs: [
        "Empecé a programar por mi cuenta en 2020 y trabajo como desarrollador desde 2022. Hoy hago software para la industria de impresión textil DTF y proyectos web como freelance.",
        "También curso el segundo año de la tecnicatura en desarrollo de software, y uso Claude y Codex en mi trabajo diario.",
      ],
      teach: "Fuera del trabajo enseño 3D en",
      teachLink: "mi canal de YouTube",
    },
    projects: {
      title: "Proyectos",
      intro: "Productos en línea, con la parte que estuvo a mi cargo.",
      visit: "Abrir",
      items: [
        {
          title: "MussolTex",
          href: "https://saas.mussoltex.com/",
          image: "/projects/mussoltex.webp",
          role: "Full stack",
          description:
            "Editor online de preimpresión textil: tramado, eliminación de fondos con IA, vectorización, armado de rollos y control de archivos.",
          tags: ["Next.js", "Python", "Java"],
        },
        {
          title: "DTF Radar",
          href: "https://dtfradar.com/es",
          image: "/projects/dtf-radar.webp",
          role: "Proyecto personal",
          description: "Comparador de precios de impresión DTF: más de 120 proveedores de Argentina, México y España, precios normalizados por m² y herramientas gratis, en tres idiomas.",
          tags: [],
        },
        {
          title: "DH LitiGroup",
          href: "https://www.dhlitigroup.com/",
          image: "/projects/dh-litigroup.webp",
          role: "Frontend y backend",
          description: "Plataforma de formación para litigantes, con cursos, membresías, campus y carrito de compra.",
          tags: ["Next.js"],
        },
        {
          title: "Landor Latam",
          href: "https://landorlatam.com/es",
          image: "/projects/landor-latam.webp",
          role: "Frontend",
          description: "Plataforma inmobiliaria en El Salvador, con listado de propiedades, comparador y calculadora de financiamiento.",
          tags: ["Next.js"],
        },
        {
          title: "BBLOOM",
          href: "https://bbloom.com/es",
          image: "/projects/bbloom.webp",
          role: "Frontend",
          description: "Plataforma de citas en español e inglés, con planes de membresía y app móvil.",
          tags: ["Next.js"],
        },
        {
          title: "VOI",
          href: "https://www.voi.com.ar/",
          image: "/projects/voi.webp",
          role: "Desarrollo web",
          description: "Plataforma argentina de venta de entradas para eventos, con cartelera, cuentas de usuario y carrito de compra.",
          tags: [],
        },
        {
          title: "DTF Europe",
          href: "https://dtfeurope.eu/",
          image: "/projects/dtf-europe.webp",
          role: "Mantenimiento web",
          description: "Tienda online B2B de transfers DTF personalizados, con envíos a toda la Unión Europea y disponible en 22 idiomas.",
          tags: [],
        },
        {
          title: "DTF Barcelona",
          href: "https://dtfbarcelona.es/",
          image: "/projects/dtf-barcelona.webp",
          role: "Mantenimiento web",
          description: "Tienda online de impresión DTF por metros para España y Portugal, con un editor para subir y acomodar los diseños.",
          tags: ["WordPress", "WooCommerce"],
        },
      ],
    },
    work: {
      title: "Experiencia",
      items: [
        {
          company: "DTF Europe",
          role: "Desarrollador",
          period: "2025 – Actualidad",
          points: [
            "Programo las herramientas que la empresa usa en su operación diaria, incluido su software de gestión interna.",
            "Trabajo en un asistente de pedidos con IA e hice pruebas comparativas entre dos modelos.",
          ],
        },
        {
          company: "Cruz Negra",
          href: "https://cruznegradev.com/",
          role: "Desarrollador web freelance",
          period: "2024 – Actualidad",
          points: ["Desarrollé el frontend de Landor Latam y BBLOOM, y tanto el frontend como el backend de DH LitiGroup."],
        },
        {
          company: "SUSA Servicios Urbanos",
          href: "https://www.su-sa.com.ar/inicio",
          role: "Desarrollador",
          period: "2022 – 2023",
          points: ["Desarrollé un software de seguimiento de autobuses para una empresa de transporte de pasajeros."],
        },
        {
          company: "Bamana S.R.L.",
          role: "Desarrollador",
          period: "2022 (5 meses)",
          points: ["Desarrollé un módulo web, me encargué del mantenimiento de la plataforma y creé aplicaciones móviles internas."],
        },
      ],
    },
    skills: {
      title: "Tecnologías",
      groups: [
        { name: "Web", items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "Zustand"] },
        { name: "Móvil", items: ["Expo", "React Native"] },
        { name: "Backend y datos", items: ["Supabase", "SQL", "Python", "Java"] },
        { name: "Sistemas", items: ["Rust", "C++"] },
        { name: "Herramientas", items: ["Git", "Postman", "Claude", "Codex"] },
      ],
    },
    education: {
      title: "Formación",
      items: [
        { name: "Tecnicatura Superior en Desarrollo de Software", place: "Instituto Superior Roque González", period: "2.º año, en curso" },
        { name: "Desarrollo Java web full stack", place: "T-TEC, Polo TIC y Egg", period: "2021 – 2022" },
      ],
    },
    contact: {
      title: "Trabajemos juntos",
      text: "¿Buscas un desarrollador para tu equipo o tu producto? Escríbeme en español o en inglés.",
      email: "Enviarme un correo",
      github: "GitHub",
    },
  },
};
