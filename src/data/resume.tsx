import React from "react";
import { Icons } from "@/components/icons";
import type { CaseStudySlug } from "@/data/case-studies";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Java } from "@/components/ui/svgs/java";
import { Tailwind } from "@/components/ui/svgs/tailwind";
import { Git } from "@/components/ui/svgs/git";
import { Astro } from "@/components/ui/svgs/astro";
import { MySQL } from "@/components/ui/svgs/mysql";
import { MongoDB } from "@/components/ui/svgs/mongodb";
import { Vite } from "@/components/ui/svgs/vite";
import { Python } from "@/components/ui/svgs/python";

type IconComponent = React.ComponentType<{ className?: string }>;

export interface Skill {
  name: string;
  icon?: IconComponent;
}

export interface SkillGroup {
  title: string;
  skills: readonly Skill[];
}

export interface Social {
  name: string;
  url: string;
  icon: IconComponent;
  navbar: boolean;
}

export interface WorkRole {
  title: string;
  start: string;
  end?: string;
}

export interface Work {
  company: string;
  href?: string;
  location: string;
  logoUrl: string;
  badges: readonly string[];
  /** Most recent role first. */
  roles: readonly WorkRole[];
  /** Markdown. */
  description: string;
}

export interface Education {
  school: string;
  href: string;
  degree: string;
  logoUrl: string;
  start: string;
  end: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  href?: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface ProjectLink {
  type: string;
  href: string;
  icon: React.ReactNode;
}

export interface Project {
  title: string;
  /** Main link of the card. Omit when the project has no public page. */
  href?: string;
  dates?: string;
  /** Slug of its case study in src/data/case-studies.ts. */
  caseStudy?: CaseStudySlug;
  /** Small label next to the date, e.g. "Practice project". */
  note?: string;
  description: string;
  technologies: readonly string[];
  links: readonly ProjectLink[];
  image?: string;
  /** Animated diagram shown when there is no screenshot. */
  visual?: "transfer" | "homelab";
}

export interface Hackathon {
  title: string;
  dates: string;
  location: string;
  description: string;
  image: string;
  links: readonly { title: string; href: string; icon: React.ReactNode }[];
}

export interface ResumeData {
  name: string;
  initials: string;
  url: string;
  location: string;
  availability: string;
  cvUrl: string;
  description: string;
  summary: string;
  avatarUrl: string;
  skillGroups: readonly SkillGroup[];
  navbar: readonly { href: string; icon: IconComponent }[];
  contact: {
    email: string;
    social: Record<string, Social>;
  };
  work: readonly Work[];
  education: readonly Education[];
  certifications: readonly Certification[];
  languages: readonly Language[];
  projects: readonly Project[];
  hackathons: readonly Hackathon[];
}

export const DATA_EN: ResumeData = {
  name: "Rubén Torres",
  initials: "RT",
  url: "https://rubentorres.vercel.app",
  location: "Málaga, Spain · Remote (CET)",
  availability: "Available immediately",
  cvUrl: "/cv/Ruben-Torres-CV-en.pdf",
  description: "Full Stack Developer · React, TypeScript, Laravel, Node.js",
  summary: [
    "Full Stack Developer (React, TypeScript, Node.js, PostgreSQL) who ships production software: an internal inventory app built inside a 200-person company's IT team and freelance sites that grew a client's traffic from ~100–200 to 5,000+ monthly visits. Builds with AI agents under close review and CI.",
    "My systems background means I understand the full picture, from identity and devices to the UI people actually use. Sales experience taught me to listen to clients and explain technical work in plain terms.",
    "I use AI every day, and I don't ship code I can't explain line by line. I'm moving toward AI engineering by building LLM-powered features.",
    "Outside of work I run a small homelab of self-hosted services, and I'm a very active person who enjoys playing sports.",
  ].join("\n\n"),
  avatarUrl: "/me.webp",
  skillGroups: [
    {
      title: "Languages & frameworks",
      skills: [
        { name: "TypeScript", icon: Typescript },
        { name: "JavaScript (ES6+)" },
        { name: "React", icon: ReactLight },
        { name: "Next.js", icon: NextjsIconDark },
        { name: "Astro", icon: Astro },
        { name: "Node.js", icon: Nodejs },
        { name: "Laravel (PHP)" },
        { name: "Python", icon: Python },
        { name: "SQL" },
        { name: "HTML5" },
        { name: "CSS3" },
        { name: "Tailwind CSS", icon: Tailwind },
      ],
    },
    {
      title: "Data & APIs",
      skills: [
        { name: "PostgreSQL", icon: Postgresql },
        { name: "Supabase (RLS, Edge Functions)" },
        { name: "REST APIs" },
        { name: "WebSockets" },
        { name: "WebRTC" },
        { name: "Microsoft Graph API" },
      ],
    },
    {
      title: "DevOps & testing",
      skills: [
        { name: "Docker", icon: Docker },
        { name: "GitHub Actions (CI/CD)" },
        { name: "Vitest" },
        { name: "Vercel" },
        { name: "Cloudflare Pages" },
        { name: "Caddy" },
        { name: "Linux" },
        { name: "Azure" },
      ],
    },
    {
      title: "Microsoft & systems",
      skills: [
        { name: "Microsoft 365" },
        { name: "Entra ID" },
        { name: "Intune" },
        { name: "SAP Business One" },
        { name: "PowerShell" },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "Git", icon: Git },
        { name: "Claude Code" },
      ],
    },
    {
      title: "Also worked with",
      skills: [
        { name: "MySQL", icon: MySQL },
        { name: "MongoDB", icon: MongoDB },
        { name: "Java", icon: Java },
        { name: "C++" },
        { name: "Vite", icon: Vite },
      ],
    },
  ],
  navbar: [{ href: "/", icon: HomeIcon }],
  contact: {
    email: "rubentorresdev@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/n3brrr",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rubentorresdev/",
        icon: Icons.linkedin,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:rubentorresdev@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Freelance",
      location: "Málaga, Spain (remote)",
      logoUrl: "",
      badges: [
        "Astro",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Cloudflare Pages",
      ],
      roles: [{ title: "Full Stack Developer (part-time)", start: "May 2026" }],
      description: [
        "- Designed, built and deployed websites for a B2B company and a barbershop (Astro, React, TypeScript, Tailwind CSS) on Cloudflare Pages, with Lighthouse scores of 99 and 97, owning requirements and delivery end to end.",
        "- B2B site: grew monthly traffic from ~100–200 to 5,000+ visits after the relaunch, generating more sales inquiries.",
        "- Barbershop site: online bookings up 35%+ according to Google Business Profile.",
      ].join("\n"),
    },
    {
      company: "DBR Automation S.L.",
      location: "Málaga, Spain",
      logoUrl: "",
      badges: [
        "React",
        "TypeScript",
        "Laravel",
        "Docker",
        "Microsoft Graph API",
        "Microsoft 365",
        "SAP Business One",
        "Azure",
        "Python",
        "PowerShell",
      ],
      roles: [
        { title: "Junior IT", start: "June 2026", end: "November 2026" },
        { title: "IT Intern", start: "April 2026", end: "June 2026" },
      ],
      description: [
        "Industrial automation company (~200 employees). Hired full-time after the internship.",
        "",
        "- Built, as sole developer, an internal asset-inventory app that maps 100+ devices to their users across multiple sites, used by IT and HR.",
        "- Synced device and user data automatically from Intune and Entra ID through the Microsoft Graph API and wrote assignments to the company's SAP asset records.",
        "- First built in React and TypeScript, then migrated to Laravel to integrate it with the company intranet and meet its security requirements.",
        "- Replaced a spreadsheet that tracked only IMEI and serial numbers, cutting device lookups by up to ~20 minutes each; shipped with Docker after senior code review.",
        "- Systems work: migrated 150+ devices to Azure and Intune, automated imaging with Python and PowerShell (~3 h saved per machine) and helped respond to a ransomware incident.",
        "- Provided IT support to end users.",
      ].join("\n"),
    },
    {
      company: "Sector Alarm",
      href: "https://sectoralarm.es/",
      location: "Málaga, Spain",
      logoUrl: "/SectorAlarm-logo.webp",
      badges: [],
      roles: [
        { title: "Security Analyst", start: "May 2024", end: "October 2024" },
      ],
      description: "Monitored and analyzed security events and incidents.",
    },
  ],
  education: [
    {
      school: "Cesur",
      href: "https://cesurformacion.com/",
      degree: "Associate-level degree in Web Application Development",
      logoUrl: "/cesur-logo.webp",
      start: "2024",
      end: "2026",
    },
    {
      school: "Medac",
      href: "https://medac.es",
      degree: "Vocational diploma in IT Systems and Networks",
      logoUrl: "/medac-logo.webp",
      start: "2022",
      end: "2024",
    },
  ],
  certifications: [
    {
      name: "CS50's Introduction to AI with Python",
      issuer: "Harvard University (edX)",
      date: "July 2026",
      href: "https://cs50.harvard.edu/ai/",
    },
  ],
  languages: [
    { name: "English", level: "Professional working proficiency" },
    { name: "Spanish", level: "Native" },
  ],
  projects: [
    {
      title: "RitualKiller",
      caseStudy: "ritualkiller",
      href: "https://ritualkiller.vercel.app/",
      dates: "January 2026",
      description:
        "Gamified habit tracker with streaks, rewards and challenges. All game logic lives server-side in SQL (10 migrations, 59 row-level-security policies, 2 Edge Functions), so the client can never grant itself rewards or permissions. A GitHub Actions pipeline runs format, type-check, lint, unit and database tests and build on every push. Includes a social feed, moderation, data export, i18n and accessibility.",
      technologies: ["Vite.js", "TypeScript", "React", "Supabase", "PostgreSQL", "GitHub Actions", "TailwindCSS"],
      links: [
        {
          type: "Website",
          href: "https://ritualkiller.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/n3brrr/RitualKiller",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Preview-RitualKiller.webp",
    },
    {
      title: "Kairos",
      caseStudy: "kairos",
      href: "https://github.com/n3brrr/Kairos",
      dates: "November 2026",
      description:
        "A local task board for one person and their Claude Code agents. Agents connect over MCP, take tasks and attach evidence, but only a human can approve. Every rule lives in one pure domain layer and every change lands in an append-only, hash-chained history.",
      technologies: ["Python", "FastAPI", "SQLite", "React", "TypeScript", "MCP", "Docker"],
      links: [
        {
          type: "Source",
          href: "https://github.com/n3brrr/Kairos",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Preview-Kairos.webp",
    },
    {
      title: "Transferir",
      caseStudy: "transferir",
      visual: "transfer",
      href: "https://github.com/n3brrr/transfer",
      description:
        "Peer-to-peer file transfer app: files go straight between browsers over WebRTC and never touch the server. A Node.js WebSocket signaling server handles connection setup, with rate limiting and tokens. Ships with Docker, Caddy and CI.",
      technologies: ["React", "Node.js", "WebRTC", "WebSockets", "Docker", "Caddy"],
      links: [
        {
          type: "Source",
          href: "https://github.com/n3brrr/transfer",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "Homelab",
      visual: "homelab",
      description:
        "Two headless servers (Debian 13, Proxmox VE 9) running ~30 containerized services, including a self-hosted dev stack (Gitea, Woodpecker CI, Coolify, Mailpit) on a test VM. No open router ports: access only over Tailscale with automatic HTTPS (Caddy). Monitoring with Uptime Kuma and ntfy. Hardened after two security reviews (26 findings fixed).",
      technologies: ["Debian 13", "Proxmox VE 9", "Docker", "Tailscale", "Caddy", "Uptime Kuma", "ntfy"],
      links: [],
    },
    {
      title: "B2B agri-food exporter",
      dates: "2026",
      note: "Client work",
      description:
        "Multilingual website for an agri-food export company, owned from requirements to delivery. After the relaunch, monthly traffic went from ~100–200 to 5,000+ visits and brought in more sales inquiries.",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      links: [],
    },
    {
      title: "Neighborhood barbershop",
      dates: "2026",
      note: "Client work",
      description:
        "Website for a classic barbershop in Málaga, built for local search: a page per service, structured data and all business details in a single source. Static HTML, with React only where there is interaction, and cookie-free analytics.",
      technologies: ["Astro", "React", "TypeScript", "Tailwind CSS", "Cloudflare Pages"],
      links: [],
    },
    {
      title: "Aura Store",
      href: "https://aurastore-one.vercel.app/",
      dates: "2026",
      note: "Practice project",
      description:
        "Static storefront for a fictional clothing brand: a seasonal shop grid, a product viewer that tilts in 3D and a specification sheet. Built with Astro, so only the interactive parts load JavaScript.",
      technologies: ["Astro", "TypeScript", "React", "GSAP", "TailwindCSS"],
      links: [
        {
          type: "Website",
          href: "https://aurastore-one.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/n3brrr/Aura-Store",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Preview-AuraStore.webp",
    },
    {
      title: "CineMaster",
      href: "https://cinemasters.vercel.app/",
      dates: "February 2026",
      note: "Practice project",
      description:
        "CineMaster is a movie app that helps you find movies to watch.",
      technologies: ["Vite.js", "Typescript", "React", "TailwindCSS"],
      links: [
        {
          type: "Website",
          href: "https://cinemasters.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/n3brrr/CineMaster",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Preview-Cinemaster.webp",
    },
    {
      title: "Terral Studio",
      href: "https://terral-studio.vercel.app/",
      dates: "2026",
      note: "Practice project",
      description:
        "Terral Studio is a website for a fictional architecture studio based in Malaga, Spain.",
      technologies: ["Astro", "Typescript", "React", "TailwindCSS"],
      links: [
        {
          type: "Website",
          href: "https://terral-studio.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/n3brrr/terral-studio",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Preview-TerralStudio.webp",
    },
  ],
  hackathons: [
    {
      title: "Solidare Hackathon 2026",
      dates: "2026",
      location: "Malaga, Spain",
      description:
        "Developed a web application which helped people to find shelters of animals in Spain.",
      image: "/Hackaton1-organizator.webp",
      links: [],
    },
  ],
};

export const DATA_ES: ResumeData = {
  name: "Rubén Torres",
  initials: "RT",
  url: "https://rubentorres.vercel.app",
  location: "Málaga, España · Remoto (CET)",
  availability: "Disponibilidad inmediata",
  cvUrl: "/cv/Ruben-Torres-CV-en.pdf",
  description: "Full Stack Developer · React, TypeScript, Laravel, Node.js",
  summary: [
    "Full Stack Developer (React, TypeScript, Node.js, PostgreSQL) que despliega software en producción: una app interna de inventario dentro del equipo de IT de una empresa de unas 200 personas y webs freelance que llevaron el tráfico de un cliente de ~100–200 a más de 5.000 visitas mensuales. Trabaja con agentes de IA bajo revisión exhaustiva y CI.",
    "Mi formación en sistemas me da una visión completa, desde la identidad y los dispositivos hasta la interfaz que usa la gente. La experiencia en ventas me enseñó a escuchar a los clientes y a explicar el trabajo técnico con palabras sencillas.",
    "Uso la IA a diario y no entrego código que no sepa explicar línea a línea. Estoy evolucionando hacia la ingeniería de IA construyendo funcionalidades con LLM.",
    "Fuera del trabajo mantengo un pequeño homelab con servicios autoalojados, y soy una persona muy activa que disfruta haciendo deporte.",
  ].join("\n\n"),
  avatarUrl: "/me.webp",
  skillGroups: [
    {
      title: "Lenguajes y frameworks",
      skills: [
        { name: "TypeScript", icon: Typescript },
        { name: "JavaScript (ES6+)" },
        { name: "React", icon: ReactLight },
        { name: "Next.js", icon: NextjsIconDark },
        { name: "Astro", icon: Astro },
        { name: "Node.js", icon: Nodejs },
        { name: "Laravel (PHP)" },
        { name: "Python", icon: Python },
        { name: "SQL" },
        { name: "HTML5" },
        { name: "CSS3" },
        { name: "Tailwind CSS", icon: Tailwind },
      ],
    },
    {
      title: "Datos y APIs",
      skills: [
        { name: "PostgreSQL", icon: Postgresql },
        { name: "Supabase (RLS, Edge Functions)" },
        { name: "REST APIs" },
        { name: "WebSockets" },
        { name: "WebRTC" },
        { name: "Microsoft Graph API" },
      ],
    },
    {
      title: "DevOps y testing",
      skills: [
        { name: "Docker", icon: Docker },
        { name: "GitHub Actions (CI/CD)" },
        { name: "Vitest" },
        { name: "Vercel" },
        { name: "Cloudflare Pages" },
        { name: "Caddy" },
        { name: "Linux" },
        { name: "Azure" },
      ],
    },
    {
      title: "Microsoft y sistemas",
      skills: [
        { name: "Microsoft 365" },
        { name: "Entra ID" },
        { name: "Intune" },
        { name: "SAP Business One" },
        { name: "PowerShell" },
      ],
    },
    {
      title: "Herramientas",
      skills: [
        { name: "Git", icon: Git },
        { name: "Claude Code" },
      ],
    },
    {
      title: "También he trabajado con",
      skills: [
        { name: "MySQL", icon: MySQL },
        { name: "MongoDB", icon: MongoDB },
        { name: "Java", icon: Java },
        { name: "C++" },
        { name: "Vite", icon: Vite },
      ],
    },
  ],
  navbar: [{ href: "/", icon: HomeIcon }],
  contact: {
    email: "rubentorresdev@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/n3brrr",
        icon: Icons.github,
        navbar: true,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rubentorresdev/",
        icon: Icons.linkedin,

        navbar: true,
      },
      email: {
        name: "Enviar Email",
        url: "mailto:rubentorresdev@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Freelance",
      location: "Málaga, España (remoto)",
      logoUrl: "",
      badges: [
        "Astro",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Cloudflare Pages",
      ],
      roles: [
        { title: "Full Stack Developer (media jornada)", start: "mayo 2026" },
      ],
      description: [
        "- Diseñé, construí y desplegué webs para una empresa B2B y una barbería (Astro, React, TypeScript, Tailwind CSS) en Cloudflare Pages, con puntuaciones de Lighthouse de 99 y 97, responsabilizándome de los requisitos y de la entrega de principio a fin.",
        "- Web B2B: el tráfico mensual pasó de ~100–200 a más de 5.000 visitas tras el relanzamiento, generando más consultas comerciales.",
        "- Web de la barbería: las reservas online subieron más de un 35 % según Google Business Profile.",
      ].join("\n"),
    },
    {
      company: "DBR Automation S.L.",
      location: "Málaga, España",
      logoUrl: "",
      badges: [
        "React",
        "TypeScript",
        "Laravel",
        "Docker",
        "Microsoft Graph API",
        "Microsoft 365",
        "SAP Business One",
        "Azure",
        "Python",
        "PowerShell",
      ],
      roles: [
        { title: "Junior IT", start: "junio 2026", end: "noviembre 2026" },
        { title: "Prácticas de IT", start: "abril 2026", end: "junio 2026" },
      ],
      description: [
        "Empresa de automatización industrial (~200 empleados). Contratado a tiempo completo tras las prácticas.",
        "",
        "- Construí, como único desarrollador, una app interna de inventario de activos que relaciona más de 100 dispositivos con sus usuarios en varias sedes, usada por IT y RR. HH.",
        "- Sincronicé automáticamente los datos de dispositivos y usuarios desde Intune y Entra ID mediante la Microsoft Graph API y escribí las asignaciones en los registros de activos SAP de la empresa.",
        "- Primero la desarrollé en React y TypeScript y después la migré a Laravel para integrarla con la intranet de la empresa y cumplir sus requisitos de seguridad.",
        "- Sustituí una hoja de cálculo que solo registraba IMEI y números de serie, reduciendo hasta ~20 minutos cada búsqueda de dispositivo; la desplegué con Docker tras la revisión de código de un senior.",
        "- Trabajo de sistemas: migré más de 150 dispositivos a Azure e Intune, automaticé el imaging con Python y PowerShell (~3 h ahorradas por equipo) y ayudé a responder a un incidente de ransomware.",
        "- Di soporte de IT a los usuarios finales.",
      ].join("\n"),
    },
    {
      company: "Sector Alarm",
      href: "https://sectoralarm.es/",
      location: "Málaga, España",
      logoUrl: "/SectorAlarm-logo.webp",
      badges: [],
      roles: [
        {
          title: "Analista de Seguridad",
          start: "mayo 2024",
          end: "octubre 2024",
        },
      ],
      description: "Monitorizaba y analizaba eventos e incidentes de seguridad.",
    },
  ],
  education: [
    {
      school: "Cesur",
      href: "https://cesurformacion.com/",
      degree: "Técnico Superior en Desarrollo de Aplicaciones Web",
      logoUrl: "/cesur-logo.webp",
      start: "2024",
      end: "2026",
    },
    {
      school: "Medac",
      href: "https://medac.es",
      degree: "Técnico en Sistemas Microinformáticos y Redes",
      logoUrl: "/medac-logo.webp",
      start: "2022",
      end: "2024",
    },
  ],
  certifications: [
    {
      name: "CS50's Introduction to AI with Python",
      issuer: "Harvard University (edX)",
      date: "julio 2026",
      href: "https://cs50.harvard.edu/ai/",
    },
  ],
  languages: [
    { name: "Inglés", level: "Nivel profesional de trabajo" },
    { name: "Español", level: "Nativo" },
  ],
  projects: [
    {
      title: "RitualKiller",
      caseStudy: "ritualkiller",
      href: "https://ritualkiller.vercel.app/",
      dates: "enero 2026",
      description:
        "Rastreador de hábitos gamificado con rachas, recompensas y desafíos. Toda la lógica del juego vive en el servidor, en SQL (10 migraciones, 59 políticas de seguridad a nivel de fila, 2 Edge Functions), así que el cliente nunca puede concederse recompensas ni permisos. Un pipeline de GitHub Actions ejecuta formato, tipos, lint, tests unitarios y de base de datos, y build en cada push. Incluye feed social, moderación, exportación de datos, i18n y accesibilidad.",
      technologies: ["Vite.js", "TypeScript", "React", "Supabase", "PostgreSQL", "GitHub Actions", "TailwindCSS"],
      links: [
        {
          type: "Sitio Web",
          href: "https://ritualkiller.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Código",
          href: "https://github.com/n3brrr/RitualKiller",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Preview-RitualKiller.webp",
    },
    {
      title: "Kairos",
      caseStudy: "kairos",
      href: "https://github.com/n3brrr/Kairos",
      dates: "noviembre 2026",
      description:
        "Tablero de tareas local para una persona y sus agentes de Claude Code. Los agentes se conectan por MCP, toman tareas y adjuntan evidencias, pero solo una persona puede aprobar. Todas las reglas viven en una única capa de dominio pura y cada cambio queda en un historial inmutable encadenado por hash.",
      technologies: ["Python", "FastAPI", "SQLite", "React", "TypeScript", "MCP", "Docker"],
      links: [
        {
          type: "Código",
          href: "https://github.com/n3brrr/Kairos",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Preview-Kairos.webp",
    },
    {
      title: "Transferir",
      caseStudy: "transferir",
      visual: "transfer",
      href: "https://github.com/n3brrr/transfer",
      description:
        "App de transferencia de archivos entre pares: los archivos van directamente entre navegadores por WebRTC y nunca pasan por el servidor. Un servidor de señalización WebSocket en Node.js gestiona el establecimiento de la conexión, con límite de peticiones y tokens. Incluye Docker, Caddy y CI.",
      technologies: ["React", "Node.js", "WebRTC", "WebSockets", "Docker", "Caddy"],
      links: [
        {
          type: "Código",
          href: "https://github.com/n3brrr/transfer",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "Homelab",
      visual: "homelab",
      description:
        "Dos servidores sin pantalla (Debian 13, Proxmox VE 9) que ejecutan ~30 servicios en contenedores, incluido un stack de desarrollo autoalojado (Gitea, Woodpecker CI, Coolify, Mailpit) en una máquina virtual de pruebas. Sin puertos abiertos en el router: acceso solo por Tailscale con HTTPS automático (Caddy). Monitorización con Uptime Kuma y ntfy. Reforzado tras dos revisiones de seguridad (26 hallazgos corregidos).",
      technologies: ["Debian 13", "Proxmox VE 9", "Docker", "Tailscale", "Caddy", "Uptime Kuma", "ntfy"],
      links: [],
    },
    {
      title: "Exportadora agroalimentaria B2B",
      dates: "2026",
      note: "Trabajo para cliente",
      description:
        "Web multilingüe para una empresa de exportación agroalimentaria, a mi cargo desde los requisitos hasta la entrega. Tras el relanzamiento, el tráfico mensual pasó de ~100–200 a más de 5.000 visitas y llegaron más consultas comerciales.",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      links: [],
    },
    {
      title: "Barbería de barrio",
      dates: "2026",
      note: "Trabajo para cliente",
      description:
        "Web de una barbería clásica de Málaga, pensada para la búsqueda local: una página por servicio, datos estructurados y todos los datos del negocio en una única fuente. HTML estático, con React solo donde hay interacción, y analítica sin cookies.",
      technologies: ["Astro", "React", "TypeScript", "Tailwind CSS", "Cloudflare Pages"],
      links: [],
    },
    {
      title: "Aura Store",
      href: "https://aurastore-one.vercel.app/",
      dates: "2026",
      note: "Proyecto de práctica",
      description:
        "Escaparate estático de una marca de ropa ficticia: catálogo de temporada, visor de producto con inclinación 3D y ficha técnica. Hecho con Astro, así que solo cargan JavaScript las partes interactivas.",
      technologies: ["Astro", "TypeScript", "React", "GSAP", "TailwindCSS"],
      links: [
        {
          type: "Sitio Web",
          href: "https://aurastore-one.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Código",
          href: "https://github.com/n3brrr/Aura-Store",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Preview-AuraStore.webp",
    },
    {
      title: "CineMaster",
      href: "https://cinemasters.vercel.app/",
      dates: "febrero 2026",
      note: "Proyecto de práctica",
      description:
        "CineMaster es una aplicación de películas que te ayuda a encontrar qué ver.",
      technologies: ["Vite.js", "Typescript", "React", "TailwindCSS"],
      links: [
        {
          type: "Sitio Web",
          href: "https://cinemasters.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Código",
          href: "https://github.com/n3brrr/CineMaster",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Preview-Cinemaster.webp",
    },
    {
      title: "Terral Studio",
      href: "https://terral-studio.vercel.app/",
      dates: "2026",
      note: "Proyecto de práctica",
      description:
        "Terral Studio es la web de un estudio de arquitectura ficticio con sede en Málaga, España.",
      technologies: ["Astro", "Typescript", "React", "TailwindCSS"],
      links: [
        {
          type: "Sitio Web",
          href: "https://terral-studio.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Código",
          href: "https://github.com/n3brrr/terral-studio",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Preview-TerralStudio.webp",
    },
  ],
  hackathons: [
    {
      title: "Solidare Hackathon 2026",
      dates: "2026",
      location: "Málaga, España",
      description:
        "Desarrollamos una aplicación web que ayudaba a la gente a encontrar refugios de animales en España.",
      image: "/Hackaton1-organizator.webp",
      links: [],
    },
  ],
};

// Backwards compat: default DATA is English
export const DATA = DATA_EN;

export type Locale = "en" | "es";

export function getResumeData(locale: string) {
  return locale === "es" ? DATA_ES : DATA_EN;
}

