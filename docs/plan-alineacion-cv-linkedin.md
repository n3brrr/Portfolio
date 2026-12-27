# Plan: alinear el portfolio con el CV y LinkedIn

Fecha: 2026-12-01 · Estado: PR #7 y PR #8 fusionados en `main`; tres commits posteriores pendientes de un PR nuevo; quedan los puntos de "Qué queda por hacer"

## Dónde lo dejé (2026-12-01)

- **Rama:** `feat/align-portfolio-with-cv`, subida a GitHub.
- **Fusionados en `main`:** PR #7 (CI, `bb78412`) y PR #8 (`a1e8759`, 2026-12-01 21:26).
- **Pendiente de fusionar:** `a0cdb7d`, `ff6f5e4` y `71caaa7` se subieron a la rama después de fusionar #8, así que no están en `main`. Se abre un PR nuevo desde esta rama hacia `main`.
- **Último commit:** `71caaa7`. No existe la rama `dev`; el repo trabaja con ramas cortas hacia `main`.
- **Verificado en local** sobre el estado final: `tsc`, `pnpm run lint` (0 errores) y `pnpm run build`; contenido renderizado, título, descripción, JSON-LD, `robots.txt`, `sitemap.xml` y la imagen OG.
- **No verificado:** el aspecto en un navegador (botón de CV y hero, versión en español, modo oscuro, móvil).

### Hecho

| Commit | Contenido |
|---|---|
| `a4f24aa` | Bugs de i18n, textos hardcodeados, `mailto` roto, teléfono eliminado de los datos, typos |
| `0ad60cd` | Perfil, experiencia (Freelance, DBR, Sector Alarm) y educación según el CV |
| `6770cc9` | Skills agrupadas, con las anteriores en "También he trabajado con" |
| `2a9572b` | Proyectos: RitualKiller reescrito, Transferir y Homelab nuevos, los demás como proyectos de práctica |
| `5ac8cab` | Certificaciones e idiomas |
| `6e1dd33` | SEO: metadatos, JSON-LD, sitemap y robots |
| `a0cdb7d` (PR nuevo, sin fusionar) | Contexto de LinkedIn (Laravel, disponibilidad, ventas, IA, skills de Microsoft) y CV descargable sin teléfono |
| `1354b16`, `285a28d` | README y plan (en #8) |
| `ff6f5e4`, `71caaa7` (PR nuevo, sin fusionar) | Decisión "CV primero" y este plan |

### Decisiones tomadas

- Cuando el CV y LinkedIn discrepan, gana el CV. Por eso se quitó el certificado de Codecademy (el CV solo lista CS50 AI).
- Sector Alarm se mantiene tal como estaba (mayo – octubre 2024).
- El teléfono no se publica en ningún sitio, porque el repo es público.
- El nombre lleva tilde ("Rubén"), como en el CV.
- Los proyectos ficticios se mantienen, etiquetados como proyectos de práctica.

## Qué queda por hacer

| Pendiente | Quién | Notas |
|---|---|---|
| Revisar el sitio tras fusionar el PR nuevo | Rubén | Hero, botón de CV, español, modo oscuro y móvil |
| Fusionar el PR nuevo (`a0cdb7d`..`71caaa7`) | Rubén | Con merge commit; después sincronizar la rama de trabajo con `main` |
| Cambios en LinkedIn | Rubén | Fechas, número de webs, nivel de inglés, tildes y erratas exactas de la sección 6 |
| Fechas reales de Sector Alarm | Rubén | Portfolio: may. – oct. 2024; LinkedIn: may. 2024 – feb. 2025 |
| URL de Seragro S.C.A. y permiso del cliente | Rubén | Para añadir la web freelance como proyecto |
| CV en español | Rubén aporta el contenido | Hoy el sitio en español enlaza el PDF en inglés. Ver nota técnica abajo |
| Rutas `/en` y `/es` | PR aparte | SEO por idioma: `generateMetadata`, `hreflang` y `lang` en servidor; es el cambio más grande |
| Logos de DBR y Freelance | Rubén | Sin archivos; se muestran las iniciales |
| Imagen OG con el avatar vacío en local | Por investigar | Carga `me.webp` desde la URL de producción; no se tocó ese código y no se ha comprobado en producción |
| Sección de trayectoria (línea de tiempo) | Opcional | El contexto de ventas ya está en "Sobre mí" |
| Borrar `content/*.mdx` de plantilla | Opcional | Siete artículos con autor "John Doe" que ninguna ruta usa |

### Notas técnicas para retomar

- Gestor de paquetes: **pnpm**. El lockfile es solo `pnpm-lock.yaml`; `package-lock.json` se eliminó.
- Para repetir el PDF sin teléfono (por ejemplo, el CV en español): se hizo con PyMuPDF, borrando la línea de contacto con una redacción real y volviéndola a escribir sin el teléfono (Calibri, porque la fuente embebida no tiene mapeo Unicode). Hay que comprobar después que el número no está en el texto extraído ni en el contenido de la página. Los scripts estaban en el directorio temporal de la sesión y no se guardaron en el repo.
- Hay un documento de Docs vacío (solo esquema) creado al principio: https://claude.ai/artifact/4EED661NjJdWXNkSUe1EYv. Se puede borrar.

## 1. Objetivo y principios

El portfolio debe **imitar al máximo el CV y LinkedIn en los hechos** (titular, cargos, fechas, skills, métricas) y **añadir el contexto personal** que un CV no cabe: el porqué, el recorrido, lo que haces fuera del código. El CV es la base y la inspiración; lo que el portfolio ya tiene y aporta personalidad se conserva.

Todo el contenido debe existir en **español e inglés**.

### Fuentes y limitaciones

| Fuente | Estado |
|---|---|
| CV (`Ruben-Torres-CV.pdf`) | Leído completo. Es la referencia de hechos. |
| Portfolio (este repo) | Inventariado completo (ver sección 2). |
| LinkedIn (`/in/rubentorresdev/`) | **No leído**: LinkedIn devuelve HTTP 999 a clientes automatizados. Pendiente de contrastar (ver sección 6). |
| Análisis RankedIn (export del 2026-11-14) | Solo puntuaciones y lectura de trayectoria; no contiene el texto del perfil. |

Dato relevante del análisis de RankedIn: lee el perfil como una **transición de ventas a IT**. Ni el CV ni el portfolio lo cuentan hoy. Los detalles de esa etapa están pendientes de confirmar con Rubén; no se inventan.

## 2. Estado actual del portfolio

Sitio de una sola página (Next.js 16, App Router). Textos en dos sitios con las mismas claves en `en` y `es`:

- `src/i18n/translations.ts`: etiquetas de interfaz.
- `src/data/resume.tsx`: contenido del CV (`DATA_EN` líneas 19-228, `DATA_ES` líneas 230-439).

Secciones actuales (`src/components/home-content.tsx`): hero, about, work, education, skills, projects, hackathons, contact, más un dock inferior. No hay CV descargable, idiomas, certificaciones, footer ni JSON-LD.

## 3. Diferencias detectadas

| Área | Portfolio hoy | CV | Acción |
|---|---|---|---|
| Titular (`R:25`) | "FullStack Developer, passionate about building cool stuff and helping people." | "Full Stack Developer · React, TypeScript, Node.js" | Reescribir |
| Bio (`R:27`) | Genérica; termina con deporte | Resumen con métricas (5.000+ visitas, app interna en empresa de ~200 personas) | Resumen del CV + contexto propio |
| Experiencia | Solo Sector Alarm (may-oct 2024, Security Analyst) | Freelance (may 2026-actualidad) + DBR Automation (Junior IT, IT Intern) | Añadir ambas; **mantener Sector Alarm** |
| Educación (`R:90`) | "Higher Degree in Web Application Development" | "Associate-level degree in Web Application Development" | Alinear redacción |
| Skills (`R:30`) | 14 planas, incluye MySQL, MongoDB, Java, C++, Vite | 4 grupos, ~30 techs | Agrupar y completar |
| Proyectos | Aura Store, CineMaster, Terral Studio, RitualKiller | RitualKiller, Transferir, Homelab | Añadir los del CV; conservar los actuales |
| Certificaciones | No existe | CS50 AI with Python (Harvard/edX, 2026) | Sección nueva |
| Idiomas | No existe | Inglés profesional · Español nativo | Sección nueva |
| Teléfono (`R:49`) | Número incompleto, sin prefijo +34 | Número completo con prefijo +34 | Quitar de los datos públicos (decidir si se muestra) |
| Nombre | "Ruben" | "Rubén" (también en README) | Unificar con acento |
| CV descargable | No hay | — | Añadir PDFs EN y ES |

## 4. Cambios por sección (con texto propuesto)

### 4.1 Hero
- Titular del CV. Ubicación visible ("Málaga, Spain · Remote (CET)"; hoy `R:23` no se renderiza).
- Una línea de contexto propia.
- Botón **Download CV / Descargar CV** (EN y ES).
- Disponibilidad: pendiente de decisión.

| | Texto |
|---|---|
| EN | Full Stack Developer · React, TypeScript, Node.js |
| ES | Full Stack Developer · React, TypeScript, Node.js |

### 4.2 Sobre mí
Resumen del CV, seguido de dos párrafos de contexto.

**EN (resumen del CV):** Full Stack Developer (React, TypeScript, Node.js, PostgreSQL) who ships production software: an internal inventory app built inside a 200-person company's IT team and freelance sites that grew a client's traffic from ~100–200 to 5,000+ monthly visits. Builds with AI agents under close review and CI.

**ES (resumen del CV):** Full Stack Developer (React, TypeScript, Node.js, PostgreSQL) que despliega software en producción: una app interna de inventario dentro del equipo de IT de una empresa de unas 200 personas y webs freelance que llevaron el tráfico de un cliente de ~100–200 a más de 5.000 visitas mensuales. Trabaja con agentes de IA bajo revisión exhaustiva y CI.

Párrafos de contexto a redactar cuando estén los datos:
1. **Trayectoria:** ventas → sistemas (MEDAC) → desarrollo web (CESUR) → producción (DBR, freelance). *Pendiente: detalles de la etapa en ventas.*
2. **Cómo trabajo y fuera del código:** agentes de IA con revisión y CI, mentalidad de cliente, deporte, homelab.

### 4.3 Trayectoria (sección nueva, opcional)
Línea de tiempo que mezcla trabajo y estudios. Es la forma natural de contar la transición a IT y a desarrollo.

### 4.4 Experiencia
Cuatro tramos, de más reciente a más antiguo. Los bullets van en markdown (`react-markdown` ya los renderiza) y los chips de stack en el campo `badges`, hoy sin uso.

| Entrada | Fechas (EN / ES) | Puntos clave |
|---|---|---|
| Freelance Full Stack Developer (part-time) | May 2026 – Present / mayo 2026 – Actualidad | Webs para una empresa B2B y una barbería (Astro, React, TS, Tailwind) en Cloudflare Pages; Lighthouse 99 y 97; tráfico B2B de ~100–200 a 5.000+; reservas +35% según Google Business Profile |
| DBR Automation S.L. · Junior IT | Jun 2026 – Nov 2026 / jun – nov 2026 | App de inventario (100+ dispositivos) como único desarrollador; sincronización con Intune/Entra ID vía Microsoft Graph y registros SAP; React/TS migrado a Laravel; Docker tras revisión senior; ~20 min menos por consulta; migración de 150+ equipos a Azure/Intune (~3 h ahorradas por máquina); respuesta a un incidente de ransomware |
| DBR Automation S.L. · IT Intern | Apr 2026 – Jun 2026 / abr – jun 2026 | Contratado a tiempo completo tras las prácticas |
| Sector Alarm · Security Analyst | May 2024 – Oct 2024 / mayo – octubre 2024 | Se mantiene. Corregir el EN: "I used to monitor and analyze security events and incidents." (hoy "I use to monitorize") |

Notas:
- DBR son dos cargos en una empresa: añadir `roles[]` a la tarjeta en vez de duplicarla.
- Faltan logos de DBR y Freelance (o un icono genérico).
- La entrada Freelance es la única con `end` vacío, así que por fin usará `t.work.present`.
- Cada entrada puede llevar una línea de contexto propia ("qué aprendí / por qué importó").

### 4.5 Proyectos
Orden propuesto: RitualKiller, Transferir, Homelab, webs freelance reales (si el cliente lo permite), y después los proyectos personales de práctica.

| Proyecto | Estado | Contenido |
|---|---|---|
| RitualKiller | Existe; reescribir | Lógica de juego en SQL en el servidor (10 migraciones, 59 políticas RLS, 2 Edge Functions); CI con formato, tipos, lint, tests unitarios y de BD, y build; feed social, moderación, exportación, i18n y accesibilidad |
| Transferir | **Nuevo** | Transferencia P2P con WebRTC; servidor de signaling en Node con rate limiting y tokens; los archivos no pasan por el servidor; Docker, Caddy, CI. Repo: `github.com/n3brrr/transfer` |
| Homelab | **Nuevo** | Dos servidores sin cabeza (Debian 13, Proxmox VE 9); ~30 servicios en contenedores; acceso solo por Tailscale con HTTPS automático (Caddy); Uptime Kuma y ntfy; 26 hallazgos de dos revisiones de seguridad corregidos |
| Aura Store, CineMaster, Terral Studio | Se mantienen | Etiquetar como "proyectos personales / de práctica" y colocarlos detrás de los reales |

Notas:
- Homelab no tiene web ni repo: comprobar que `project-card.tsx` tolera `image` vacío, o usar un diagrama.
- Cada proyecto del CV gana el porqué y el reto técnico, que el CV no puede contar.
- Corregir el typo EN "ficticious" (`R:166`).
- Homelab podría tener sección propia o tarjeta destacada.

### 4.6 Skills
Pasar de lista plana a 4 grupos, con las categorías traducidas:

| Grupo (EN / ES) | Contenido |
|---|---|
| Languages & frameworks / Lenguajes y frameworks | TypeScript, JavaScript (ES6+), React, Next.js, Astro, Node.js, Laravel (PHP), Python, SQL, HTML5, CSS3, Tailwind CSS |
| Data & APIs / Datos y APIs | PostgreSQL, Supabase (RLS, Edge Functions), REST APIs, WebSockets, WebRTC, Microsoft Graph API |
| DevOps & testing | Docker, GitHub Actions (CI/CD), Vitest, Vercel, Cloudflare Pages, Caddy, Linux, Azure |
| Tools / Herramientas | Git, Claude Code (flujos agénticos con revisión humana) |

- Decidir qué hacer con MySQL, MongoDB, Java, C++ y Vite, que están en el portfolio y no en el CV. El icono de C++ usa el de C#.
- Faltan iconos para varias techs: usar chips de texto donde no existan.
- Pequeña sección "aprendiendo ahora" (Azure, IA).

### 4.7 Educación, certificaciones e idiomas

| Entrada | EN | ES |
|---|---|---|
| CESUR, 2024–2026 | Associate-level degree in Web Application Development | Técnico Superior en Desarrollo de Aplicaciones Web |
| MEDAC, 2022–2024 | Vocational diploma in IT Systems and Networks | Técnico en Sistemas Microinformáticos y Redes |
| Certificación | CS50's Introduction to AI with Python, Harvard (edX), 2026 | CS50's Introduction to AI with Python, Harvard (edX), 2026 |
| Idiomas | English: professional working proficiency · Spanish: native | Inglés: nivel profesional de trabajo · Español: nativo |

### 4.8 Hackathons
Se mantiene "Solidare Hackathon 2026". Corregir el contador: con `count = 1` sale "attended 1+ hackathons" (`T:36`, `T:78`). Reescribir en singular o quitar el número.

### 4.9 Contacto
- Corregir `mailto:[...]` con corchetes (`R:67`, `R:278`).
- El tooltip del dock muestra la clave "email" en vez de `social.name` (`navbar.tsx:73`).
- Teléfono: decidir si se muestra públicamente (por defecto no; el repo es público).
- Botón de CV (ver 4.1).

## 5. Cambios técnicos

### 5.1 i18n
- Mover a `T` los textos solo en inglés: `not-found.tsx` (4 textos), `aria-label="Open ${title}"` en `project-card.tsx:119`, y el "Home" hardcodeado en `R:46` y `R:257`.
- `language-toggle.tsx:21-22` duplica `t.nav.switchTo`: usar el diccionario.
- `t.nav.home` y `t.nav.language` no se usan: usarlos o eliminarlos.
- Limpiar campos que nunca se leen: `badges` (se pasará a usar), `active`, `video`, `locationLink`, `hackathons[].links`.

### 5.2 SEO y descubribilidad
Hoy los metadatos, la imagen OG y `<html lang="en">` son solo inglés, y el idioma vive en localStorage, así que Google solo ve inglés.

- **Decisión de arquitectura:**
  - *Recomendado:* rutas `/en` y `/es` con `generateMetadata` por idioma, `hreflang` y `lang` correcto en servidor. Es el cambio más grande del plan.
  - *Mínimo:* mantener el cliente y solo actualizar metadatos y añadir JSON-LD.
- JSON-LD `Person`: `jobTitle`, `sameAs` (LinkedIn, GitHub), `knowsLanguage`, `alumniOf`.
- Añadir `sitemap.ts`, `robots.ts` y favicon (no existen).
- Actualizar `description` y la imagen OG; **comprobar que las fuentes de `public/fonts` renderizan la "é"**.

### 5.3 CV descargable
- `public/cv/Ruben-Torres-CV-en.pdf` (existe) y `-es.pdf` (**hay que generarlo**).

### 5.4 Limpieza opcional
- `content/*.mdx` son 7 artículos de plantilla con `author: "John Doe"` que ninguna ruta consume. Eliminarlos junto con `content-collections.ts`, o conservarlos si habrá blog.
- Actualizar el README con el nombre y lo que describe.

## 6. Lado LinkedIn

### Contraste con el perfil real (texto pegado el 2026-12-01)

**Decisión (2026-12-01):** cuando el CV y LinkedIn discrepan, gana el CV. Sector Alarm se queda en el portfolio tal como está (mayo – octubre 2024), aunque el CV no lo mencione.

Lo que LinkedIn aporta y ya está en el portfolio: titular con Laravel, disponibilidad inmediata, la etapa en ventas, el uso diario de IA con revisión, el contexto de sistemas, las skills de Microsoft (Entra ID, Microsoft 365, SAP Business One) y la fecha de emisión de CS50 AI.

**Qué cambiar en LinkedIn para que coincida con el CV** (el portfolio ya sigue el CV):

| Dato | LinkedIn hoy | Debe decir (CV) |
|---|---|---|
| Inicio como freelance | mar. 2026 | may. 2026 (el propio "Acerca de" ya dice "since May") |
| Webs freelance entregadas | 3 | 2 (B2B y barbería), en "Acerca de" y en la experiencia |
| Prácticas en DBR | ene. – mar. 2026 | abr. – jun. 2026 |
| Junior IT en DBR | mar. – nov. 2026 | jun. – nov. 2026 |
| Inglés | Competencia profesional completa | Competencia profesional |
| Nombre | Ruben Torres | Rubén Torres |
| Certificados | 4 | El CV solo lista CS50 AI; el portfolio también |

Sector Alarm: LinkedIn dice may. 2024 – feb. 2025 y el portfolio may. – oct. 2024. El CV no lo recoge, así que no hay regla que lo resuelva; conviene que las dos fuentes digan lo mismo.

**Erratas exactas en LinkedIn** (según el texto pegado):

1. Experiencia, Sector Alarm: "Security Analys" debe ser "Security Analyst".
2. Destacado, GitHub: "Here you can see all the proyects I have realiced and I am in progress." Tiene tres fallos: "proyects" (projects), "realiced" (built o realized) y "I am in progress" (la frase no tiene sentido). Propuesta: "Here you can see all the projects I have built and the ones I'm working on."
3. Idiomas: "Ingles" debe ser "Inglés" (falta la tilde).
4. Nombre y titular: "Ruben" debe ser "Rubén" (falta la tilde).
5. "Acerca de" frente a Experiencia: el texto dice "since May" y la experiencia dice "mar. de 2026".

**Inconsistencias de idioma** (no son erratas): Destacado, Portfolio está en español ("Aquí podrás ver mis creaciones profesionales.") en un perfil escrito en inglés. La formación de Cesur mezcla idiomas ("Desarrollo de aplicaciones web, Web/Multimedia Management and Webmaster"); es el campo estándar de LinkedIn y se puede editar.

**Aún sin reflejar en el portfolio:** el sitio de Seragro S.C.A. (exportación agroalimentaria), que LinkedIn muestra como trabajo freelance. Hace falta su URL y confirmar con el cliente que se puede mostrar.

### Mejoras derivadas del análisis RankedIn (2026-11-14)
- Puntuaciones más bajas: engagement 7/100, contenido 20/100, credibilidad 48/100 (total 43/100).
- Añadir portfolio y proyectos en "Destacados"; publicar sobre RitualKiller o el homelab.
- Contar la transición de ventas a IT en "Acerca de", igual que en el portfolio.
- Dejar un rol claro: Full Stack. El análisis sugiere como objetivo Junior Full-stack o Junior Cloud Engineer.

## 7. Fases y commits

1. `fix(i18n)`: bugs y typos, `mailto`, teléfono, textos hardcodeados.
2. `feat(resume)`: experiencia, educación, bio y titular.
3. `feat(skills)`: grupos de skills.
4. `feat(projects)`: RitualKiller, Transferir y Homelab.
5. `feat(sections)`: certificaciones, idiomas, trayectoria y CV descargable.
6. `feat(seo)`: metadatos, JSON-LD, sitemap y, si se elige, rutas por idioma.

Verificación: `pnpm run lint` y `pnpm run build` (el CI ya los ejecuta), revisión visual en ES y EN, modo claro y oscuro, móvil, y comprobar que los PDFs descargan.

## 8. Decisiones y datos pendientes

Resuelto el 2026-12-01: gana el CV; Sector Alarm se mantiene; CV descargable sí, teléfono no.

1. **Webs freelance:** URL del sitio de Seragro S.C.A. y permiso de los clientes para mostrarlas como proyectos.
2. **CV en español:** crear una versión en español del PDF para el sitio en español.
3. **Sector Alarm:** confirmar las fechas reales (portfolio: may. – oct. 2024; LinkedIn: may. 2024 – feb. 2025).
4. **Rutas `/en` y `/es`** o solo metadatos mínimos (recomendación: rutas).
5. **Cambios en LinkedIn** de la sección 6.
