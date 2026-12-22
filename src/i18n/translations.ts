import type { Locale } from "./config";

export const translations = {
  en: {
    nav: {
      home: "Home",
      theme: "Theme",
      switchTo: "Switch to Spanish",
    },
    hero: {
      greeting: "Hi, I'm",
      downloadCv: "Download CV",
    },
    about: {
      title: "About",
    },
    work: {
      title: "Work Experience",
      present: "Present",
    },
    education: {
      title: "Education",
    },
    credentials: {
      certifications: "Certifications",
      languages: "Languages",
    },
    skills: {
      title: "Skills",
    },
    projects: {
      badge: "My Projects",
      title: "Check out my latest work",
      description:
        "I've worked on a variety of projects, from simple websites to complex web applications and self-hosted infrastructure. Here are a few of my favorites.",
      open: "Open {title}",
    },
    hackathons: {
      badge: "Hackathons",
      title: "I like building things",
      description:
        "During my time studying, I took part in hackathons, where people from around the country come together and build incredible things in 2-3 days. It was eye-opening to see the endless possibilities brought to life by a group of motivated and passionate individuals.",
    },
    contact: {
      badge: "Contact",
      title: "Get in Touch",
      prefix: "Want to chat? Just",
      link: "send me an email",
    },
    diagrams: {
      transfer: {
        alt: "Two browsers connect through a signaling server, then send the file directly to each other",
        server: "Signaling server",
        handshake: "only to connect",
        direct: "file goes direct · WebRTC",
        peerA: "Browser A",
        peerB: "Browser B",
      },
      homelab: {
        alt: "Private access through Tailscale to two servers running containerized services",
        caption: "~30 containers · no open ports",
      },
    },
    notFound: {
      title: "Page Not Found",
      description:
        "The page you're looking for doesn't exist or may have been moved.",
      home: "Go to Home",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      theme: "Tema",
      switchTo: "Cambiar a inglés",
    },
    hero: {
      greeting: "Hola, soy",
      downloadCv: "Descargar CV (en inglés)",
    },
    about: {
      title: "Sobre mí",
    },
    work: {
      title: "Experiencia Laboral",
      present: "Actualidad",
    },
    education: {
      title: "Educación",
    },
    credentials: {
      certifications: "Certificaciones",
      languages: "Idiomas",
    },
    skills: {
      title: "Habilidades",
    },
    projects: {
      badge: "Mis Proyectos",
      title: "Descubre mis últimos trabajos",
      description:
        "He trabajado en una gran variedad de proyectos, desde sitios web simples hasta aplicaciones web complejas e infraestructura autoalojada. Aquí tienes algunos de mis favoritos.",
      open: "Abrir {title}",
    },
    hackathons: {
      badge: "Hackathones",
      title: "Me gusta construir cosas",
      description:
        "Durante mis estudios, participé en hackathones, donde gente de todo el país se reúne para construir cosas increíbles en 2-3 días. Fue revelador ver las infinitas posibilidades que cobraban vida gracias a un grupo de personas motivadas y apasionadas.",
    },
    contact: {
      badge: "Contacto",
      title: "Ponte en Contacto",
      prefix: "¿Quieres charlar? Solo",
      link: "envíame un email",
    },
    diagrams: {
      transfer: {
        alt: "Dos navegadores se conectan a través de un servidor de señalización y después se envían el archivo directamente",
        server: "Señalización",
        handshake: "solo para conectar",
        direct: "archivo directo · WebRTC",
        peerA: "Navegador A",
        peerB: "Navegador B",
      },
      homelab: {
        alt: "Acceso privado por Tailscale a dos servidores que ejecutan servicios en contenedores",
        caption: "~30 contenedores · sin puertos abiertos",
      },
    },
    notFound: {
      title: "Página no encontrada",
      description:
        "La página que buscas no existe o puede haberse movido.",
      home: "Ir al inicio",
    },
  },
} as const;

export type Translations = typeof translations.en;
export type TranslationKey = keyof Translations;

export function getTranslations(locale: Locale) {
  return translations[locale] ?? translations.en;
}
