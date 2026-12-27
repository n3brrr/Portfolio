import type { Locale } from "@/i18n/config";

export const caseStudySlugs = ["ritualkiller", "kairos", "transferir"] as const;
export type CaseStudySlug = (typeof caseStudySlugs)[number];

export interface CaseStudyText {
  summary: string;
  /** One paragraph per item. */
  problem: readonly string[];
  decisions: readonly { title: string; body: string }[];
  result: readonly string[];
  change: readonly string[];
}

export interface CaseStudy {
  title: string;
  source: string;
  demo?: string;
  text: Record<Locale, CaseStudyText>;
}

export const CASE_STUDIES: Record<CaseStudySlug, CaseStudy> = {
  ritualkiller: {
    title: "RitualKiller",
    source: "https://github.com/n3brrr/RitualKiller",
    demo: "https://ritualkiller.vercel.app/",
    text: {
      en: {
        summary:
          "A gamified habit tracker where the browser is never trusted with rewards. Final degree project, built by two people.",
        problem: [
          "In a habit tracker with streaks, points and a shop, the points are only worth something if nobody can make them up. The app has no server of its own: the browser talks directly to Supabase, and its public key is visible to anyone.",
          "So any user can skip the interface and call the API by hand, repeat requests, open two tabs or change the clock on their device. Hiding a button protects nothing.",
        ],
        decisions: [
          {
            title: "Game rules live in the database",
            body: "Rewards, streaks, achievements and purchases are SQL functions. The client asks to complete a ritual, and Postgres decides the date, the streak and the points. The tables behind the economy cannot be written to directly.",
          },
          {
            title: "Row-level security on every public table",
            body: "Each person reads and writes only their own data. Other people's profiles come from a view that exposes public columns only.",
          },
          {
            title: "Tests that attack the app",
            body: "The database tests apply every migration to an in-memory Postgres and act as an anonymous or signed-in user: they try to forge inventory, grant themselves achievements or send arbitrary dates, and check that each attempt is refused.",
          },
          {
            title: "Trust the person, not the client",
            body: "Someone can still mark a habit they did not do. We accepted that on purpose: policing it would make the app worse for everyone else.",
          },
        ],
        result: [
          "A public app in Spanish and English with rituals, goals, a shop, a community feed, moderation and data export.",
          "Every push runs format, types, lint, build and four kinds of tests: client, database, Edge Functions and end to end.",
        ],
        change: [
          "I would generate the TypeScript types from the database schema from the start. Today each service declares its rows by hand, so the schema and the client can drift apart without any warning.",
          "I would also make two-factor login mandatory for administrators sooner. It is decided but not built, and a stolen administrator account controls almost everything.",
        ],
      },
      es: {
        summary:
          "Un rastreador de hábitos gamificado en el que nunca se confía al navegador el reparto de recompensas. Trabajo de fin de grado, hecho entre dos personas.",
        problem: [
          "En una app de hábitos con rachas, puntos y tienda, los puntos solo valen algo si nadie puede inventárselos. La app no tiene servidor propio: el navegador habla directamente con Supabase, y su clave pública está a la vista de cualquiera.",
          "Así que cualquier usuario puede saltarse la interfaz y llamar a la API a mano, repetir peticiones, abrir dos pestañas o cambiar el reloj de su dispositivo. Ocultar un botón no protege nada.",
        ],
        decisions: [
          {
            title: "Las reglas del juego viven en la base de datos",
            body: "Recompensas, rachas, logros y compras son funciones SQL. El cliente pide completar un ritual, y Postgres decide la fecha, la racha y los puntos. En las tablas de la economía no se puede escribir directamente.",
          },
          {
            title: "Seguridad a nivel de fila en todas las tablas públicas",
            body: "Cada persona lee y escribe solo sus datos. Los perfiles ajenos salen de una vista que solo expone columnas públicas.",
          },
          {
            title: "Tests que atacan la app",
            body: "Los tests de base de datos aplican todas las migraciones sobre un Postgres en memoria y actúan como un usuario anónimo o con sesión: intentan falsificar inventario, concederse logros o enviar fechas arbitrarias, y comprueban que se rechaza cada intento.",
          },
          {
            title: "Confiar en la persona, no en el cliente",
            body: "Alguien puede marcar un hábito que no ha cumplido. Lo aceptamos a propósito: vigilarlo empeoraría la app para todos los demás.",
          },
        ],
        result: [
          "Una app pública en español e inglés con rituales, objetivos, tienda, comunidad, moderación y exportación de datos.",
          "Cada push pasa formato, tipos, lint, build y cuatro clases de tests: cliente, base de datos, Edge Functions y de extremo a extremo.",
        ],
        change: [
          "Generaría los tipos de TypeScript a partir del esquema de la base de datos desde el principio. Hoy cada servicio declara sus filas a mano, así que el esquema y el cliente pueden desajustarse sin ningún aviso.",
          "También haría antes obligatorio el segundo factor para los administradores. Está decidido pero sin construir, y una cuenta de administrador robada lo controla casi todo.",
        ],
      },
    },
  },
  kairos: {
    title: "Kairos",
    source: "https://github.com/n3brrr/Kairos",
    text: {
      en: {
        summary:
          "A local task board where AI agents do the work and a person keeps the last word.",
        problem: [
          "I work with several Claude Code agents. When each one keeps its own notes, it is hard to know who is doing what, what is waiting for me and whether something marked as done was ever checked.",
          "An ordinary board records statuses but does not enforce them. I needed one where an agent could not approve its own work, whatever route it used to get in.",
        ],
        decisions: [
          {
            title: "A single door for every change",
            body: "The web app and the agents go through the same use cases, and the rules sit in a domain layer with no input or output. A new way in cannot weaken them, and they can be tested without a server or a database.",
          },
          {
            title: "Agents ask, a person decides",
            body: "Each agent connects over MCP with its own token, which can be revoked. It can take tasks, attach evidence and ask for a review. No tool lets it approve, cancel or delete.",
          },
          {
            title: "A history that cannot be edited quietly",
            body: "Every change is stored in the same transaction as its event, and each event keeps the hash of the previous one. I ruled out rebuilding the whole state from events: too much complexity for this size.",
          },
          {
            title: "SQLite instead of PostgreSQL",
            body: "There is one person, a handful of agents and few writes. One file in a Docker volume is enough and saves running another service.",
          },
        ],
        result: [
          "The first stage closed in December 2026, about four weeks after the first commit. Kairos already tracks its own development: one of its tasks went from ready to done on the real board, with its pull request merged.",
          "It is still early: there are no scheduled backups, so I do not keep anything irreplaceable only there.",
        ],
        change: [
          "I would build backups before the richer dashboard. Without them I cannot rely on the tool every day, and daily use is what teaches me the most.",
          "I would isolate the agents' tokens for real. Today a guard stops a session that loses its way, not one that sets out to read another agent's token.",
        ],
      },
      es: {
        summary:
          "Un tablero de tareas local en el que los agentes de IA hacen el trabajo y una persona tiene la última palabra.",
        problem: [
          "Trabajo con varios agentes de Claude Code. Si cada uno lleva sus propias notas, cuesta saber quién hace qué, qué está esperando por mí y si algo marcado como hecho se llegó a comprobar.",
          "Un tablero normal registra estados, pero no los hace cumplir. Necesitaba uno en el que un agente no pudiera aprobar su propio trabajo, entrara por donde entrara.",
        ],
        decisions: [
          {
            title: "Una sola puerta para todos los cambios",
            body: "La web y los agentes pasan por los mismos casos de uso, y las reglas están en una capa de dominio sin entrada ni salida. Una vía de acceso nueva no puede debilitarlas, y se prueban sin servidor ni base de datos.",
          },
          {
            title: "Los agentes piden, una persona decide",
            body: "Cada agente se conecta por MCP con su propio token, que se puede revocar. Puede tomar tareas, adjuntar evidencias y pedir revisión. Ninguna herramienta le deja aprobar, cancelar ni borrar.",
          },
          {
            title: "Un historial que no se edita a escondidas",
            body: "Cada cambio se guarda en la misma transacción que su evento, y cada evento lleva el hash del anterior. Descarté reconstruir todo el estado a partir de eventos: demasiada complejidad para este tamaño.",
          },
          {
            title: "SQLite en lugar de PostgreSQL",
            body: "Hay una persona, unos pocos agentes y pocas escrituras. Basta con un archivo en un volumen de Docker, y me ahorro mantener otro servicio.",
          },
        ],
        result: [
          "La primera etapa se cerró en diciembre de 2026, unas cuatro semanas después del primer commit. Kairos ya lleva su propio desarrollo: una de sus tareas pasó de lista a hecha en el tablero real, con su pull request fusionado.",
          "Sigue en una fase temprana: no hay copias de seguridad programadas, así que no guardo solo ahí nada irreemplazable.",
        ],
        change: [
          "Haría las copias de seguridad antes que un panel más completo. Sin ellas no puedo apoyarme en la herramienta a diario, y el uso diario es lo que más me enseña.",
          "Aislaría de verdad los tokens de los agentes. Hoy una protección frena a la sesión que se despista, no a la que se propone leer el token de otro agente.",
        ],
      },
    },
  },
  transferir: {
    title: "Transferir",
    source: "https://github.com/n3brrr/transfer",
    text: {
      en: {
        summary:
          "Send files and text between two devices on the same network without uploading them anywhere.",
        problem: [
          "Moving a file from a phone to a computer usually means uploading it to a cloud service, sending it to yourself in a chat or looking for a cable. I wanted to open a page on both devices, pair them with a code and send it.",
          "The hard part is that anyone could be on the other end. Even a paired device may be compromised, so everything it sends has to be treated as hostile.",
        ],
        decisions: [
          {
            title: "The server only introduces the devices",
            body: "It passes on the WebRTC handshake over a WebSocket and stays out of the way. Files and text travel encrypted from browser to browser; rooms live in memory and there is no database.",
          },
          {
            title: "The code is not enough",
            body: "Codes expire after five minutes, failed attempts are limited, and whoever created the room must accept the other device. Seeing the code over someone's shoulder does not let you in.",
          },
          {
            title: "Everything received is checked",
            body: "Sizes, identifiers, file names and types are validated before use. A security review of the code found, for example, that the other device could overwrite entries in my own list; that is now fixed.",
          },
          {
            title: "Home network only",
            body: "There is no relay server, so it does not connect devices on different networks. In exchange there is no traffic to pay for and nothing exposed to the internet.",
          },
        ],
        result: [
          "A working app for phone and computer that runs with a single Docker command. It shows speed and time left, and waits two minutes for a device that drops out.",
          "The security review is published in the repository, with what was fixed and which risks are accepted.",
        ],
        change: [
          "I would write the tests alongside the code. I put them off, and pairing, reconnection and file splitting are exactly the parts where a mistake is hard to spot by hand.",
          "I would add an optional verification code between the two devices. It would also protect them if the signaling server itself were compromised.",
        ],
      },
      es: {
        summary:
          "Enviar archivos y textos entre dos dispositivos de la misma red sin subirlos a ningún sitio.",
        problem: [
          "Pasar un archivo del móvil al ordenador suele significar subirlo a la nube, enviártelo por un chat o buscar un cable. Quería abrir una página en los dos dispositivos, emparejarlos con un código y enviarlo.",
          "Lo difícil es que al otro lado puede haber cualquiera. Incluso un dispositivo emparejado puede estar comprometido, así que todo lo que envía hay que tratarlo como hostil.",
        ],
        decisions: [
          {
            title: "El servidor solo presenta a los dispositivos",
            body: "Reenvía el saludo de WebRTC por un WebSocket y se aparta. Los archivos y textos viajan cifrados de navegador a navegador; las salas viven en memoria y no hay base de datos.",
          },
          {
            title: "El código no basta",
            body: "Los códigos caducan a los cinco minutos, los intentos fallidos están limitados y quien crea la sala debe aceptar al otro dispositivo. Ver el código por encima del hombro no te deja entrar.",
          },
          {
            title: "Se comprueba todo lo que llega",
            body: "Tamaños, identificadores, nombres y tipos de archivo se validan antes de usarse. Una revisión de seguridad del código encontró, por ejemplo, que el otro dispositivo podía sobrescribir entradas de mi propia lista; ya está corregido.",
          },
          {
            title: "Solo en la red de casa",
            body: "No hay servidor de retransmisión, así que no conecta dispositivos de redes distintas. A cambio, no hay tráfico que pagar ni nada expuesto a internet.",
          },
        ],
        result: [
          "Una app que funciona en móvil y ordenador y arranca con un solo comando de Docker. Muestra velocidad y tiempo restante, y espera dos minutos al dispositivo que se cae.",
          "La revisión de seguridad está publicada en el repositorio, con lo que se corrigió y los riesgos que se aceptan.",
        ],
        change: [
          "Escribiría los tests a la vez que el código. Los aplacé, y el emparejamiento, la reconexión y el troceado de archivos son justo las partes donde cuesta ver un error a mano.",
          "Añadiría un código de verificación opcional entre los dos dispositivos. También los protegería si el propio servidor de señalización estuviera comprometido.",
        ],
      },
    },
  },
};
