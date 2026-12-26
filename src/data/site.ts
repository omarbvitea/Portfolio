// El contenido sale del CV oficial (Oficial_CV.zip → main.tex), salvo Publínea, descrito a partir de su web y su código.

export const site = {
	name: 'Omar Vite',
	role: 'Frontend Developer',
	email: 'viteomar537.b@gmail.com',
	phone: '+51 942668989',
	whatsapp: 'https://wa.me/51942668989',
	github: 'https://github.com/omarbvitea',
}

export const nav = [
	{ label: 'Experiencia', href: '/#experiencia' },
	{ label: 'Proyectos', href: '/#proyectos' },
	{ label: 'Stack', href: '/#stack' },
	{ label: 'Certificados', href: '/#certificados' },
]

export const education = {
	school: 'Universidad Nacional de Ingeniería',
	degree: 'Licenciatura en Ciencias de la Computación en progreso',
	date: '2020 — Actualidad',
}

export const languages = ['Inglés (B2)', 'Español (Nativo)']

export type Shot = { src: string; alt: string; caption: string }

export type Job = {
	company: string
	url?: string
	date: string
	role: string
	summary: string
	bullets: string[]
	stack: string[]
	shots?: Shot[]
}

export const jobs: Job[] = [
	{
		company: 'Metrica',
		date: 'Ago. 2026 — Actualidad',
		role: 'Desarrollador Frontend Jr',
		summary:
			'Encargado del desarrollo y mantenimiento de aplicaciones web orientadas a procesos financieros y requerimientos bancarios.',
		bullets: [
			'Desarrollé interfaces y funcionalidades frontend para controles KYC (Know Your Customer), contribuyendo al cumplimiento de requerimientos y controles establecidos por el banco.',
			'Implementé y mantuve funcionalidades dentro de una arquitectura basada en microfrontends, favoreciendo la modularidad y mantenibilidad de las aplicaciones.',
			'Utilicé Google Analytics para analizar el comportamiento de los usuarios y obtener métricas solicitadas por el equipo, incluyendo tasas de conversión, abandono de formularios y avance entre etapas del flujo de onboarding, facilitando la identificación de oportunidades de mejora.',
			'Resolví vulnerabilidades y actualicé dependencias para fortalecer la seguridad y estabilidad de las aplicaciones.',
			'Actualicé y mantuve una librería privada de componentes UI, asegurando la compatibilidad y consistencia de las interfaces entre proyectos.',
		],
		stack: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'Microfrontends', 'Google Analytics', 'Git'],
	},
	{
		company: 'Fesosa',
		date: 'Jun. 2026 — Actualidad',
		role: 'Desarrollador Fullstack Semi Senior',
		summary:
			'Encargado de la evolución, optimización y desarrollo de nuevas soluciones para la plataforma web.',
		bullets: [
			'Mejoré la experiencia de usuario (UI/UX) y la consistencia visual de las plataformas mediante la creación de un Design System compartido, con repositorios independientes para componentes web y tokens de diseño, facilitando la homologación de interfaces y la reutilización de componentes y estilos en aplicaciones web y móviles.',
			'Reduje tiempos de carga y mejoré la fluidez de navegación mediante la optimización de componentes y recursos.',
			'Diseñé un sistema de navegación automatizada asistida por inteligencia artificial para la ejecución de flujos dentro de la plataforma.',
			'Desarrollé la landing page corporativa utilizando Astro, enfocada en la captación de clientes y el posicionamiento digital.',
			'Integré herramientas de inteligencia artificial en el flujo de desarrollo, utilizando Claude Code, Claude Design y Claude Desktop, junto con artefactos y skills personalizados para agilizar la implementación, el diseño de interfaces y la automatización de tareas.',
			'Propuse el desarrollo de una aplicación móvil a partir del análisis del tráfico de las plataformas web, identificando el predominio de usuarios móviles y priorizando las funcionalidades de uso más frecuente para mejorar la accesibilidad y la experiencia de usuario.',
		],
		stack: ['React.js', 'TypeScript', 'Astro', 'Tailwind CSS', 'Inteligencia Artificial'],
		shots: [
			{
				src: '/images/trabajo/fesosa-landing.webp',
				alt: 'Captura de la landing page corporativa: héroe oscuro con robots 3D, titular «Cada bot tiene un propósito» y bloque de métricas.',
				caption: 'Landing page corporativa · Astro',
			},
			{
				src: '/images/trabajo/fesosa-plataforma.webp',
				alt: 'Captura de la plataforma web en modo oscuro: conversación con el asistente, tarjetas de productos recomendados y accesos rápidos.',
				caption: 'Plataforma web',
			},
		],
	},
	{
		company: 'Banco de Crédito del Perú (BCP)',
		url: 'https://www.viabcp.com/',
		date: 'May. 2026 — Jul. 2026',
		role: 'Practicante Desarrollador Frontend',
		summary:
			'Participando en el desarrollo y mantenimiento de aplicaciones internas orientadas a procesos bancarios.',
		bullets: [
			'Desarrollo y mantenimiento de funcionalidades frontend utilizando Vue.js (Composition API) y TypeScript.',
			'Implementación de mejoras en experiencia de usuario y optimización de interfaces.',
			'Participación en iniciativas de modernización y mejora continua de aplicaciones internas.',
			'Colaboración con equipos multidisciplinarios bajo metodologías ágiles (Scrum) para la entrega de nuevas funcionalidades.',
			'Soporte y resolución de incidencias en entornos de desarrollo y producción.',
		],
		stack: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'Git', 'Agile'],
	},
	{
		company: 'Culqi',
		url: 'https://culqi.com/',
		date: 'Abr. 2025 — Jun. 2026',
		role: 'Practicante Desarrollador Frontend',
		summary: 'Empresa líder de pagos digitales perteneciente al grupo Credicorp.',
		bullets: [
			'Participé en el desarrollo de las bases de una nueva plataforma de ventas para comercios.',
			'Implementé y mantuve funcionalidades dentro de una arquitectura basada en microfrontends, mejorando la escalabilidad y modularidad de la aplicación.',
			'Desarrollé formularios complejos utilizando Zod y Vee Validate, centralizando reglas de negocio y validaciones.',
			'Brindé soporte y mantenimiento a aplicaciones en producción, resolviendo incidencias y optimizando funcionalidades existentes.',
			'Trabajé junto a equipos de backend, producto y diseño para desarrollar nuevas funcionalidades e integrar servicios API REST alineados con requerimientos de negocio.',
			'Resolví vulnerabilidades y actualicé dependencias para mantener la seguridad y estabilidad de los proyectos.',
			'Implementé pruebas unitarias con Vitest para componentes y lógica de negocio.',
		],
		stack: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'Pinia', 'Zod', 'Vee Validate', 'Vitest', 'Microfrontends'],
	},
	{
		company: 'MrCash',
		url: 'https://mrcash.com.pe/',
		date: 'Ene. 2025 — Mar. 2025',
		role: 'Desarrollador Full Stack Jr',
		summary:
			'Encargado del soporte, mantenimiento y desarrollo de nuevas funcionalidades para la plataforma.',
		bullets: [
			'Automatización del proceso de generación de recibos, reduciendo tareas manuales y errores operativos.',
			'Implementación de exportación de información a formatos CSV y Excel para procesos administrativos y reportes.',
			'Propuse e implementé una estrategia de optimización para el almacenamiento de imágenes, reduciendo costos y mejorando tiempos de carga.',
			'Desarrollé procesos de web scraping para la integración y sincronización automática de datos provenientes de fuentes externas.',
			'Brindé soporte continuo a la plataforma y desarrollé mejoras orientadas al rendimiento y estabilidad del sistema.',
			'Participé en el diseño e implementación de nuevas funcionalidades tanto en frontend como backend.',
		],
		stack: ['Vue.js', 'TypeScript', 'Vuetify', 'Node.js', 'Express', 'MySQL'],
	},
	{
		company: 'Andean Development',
		date: 'Sep. 2022 — Ago. 2024',
		role: 'Desarrollador Frontend Jr · Freelance',
		summary: 'Proyectos web para distintos clientes y rubros.',
		bullets: [
			'Implementé un Design System basado en Material Design para estandarizar componentes y acelerar el desarrollo.',
			'Maqueté interfaces responsive con HTML5 y CSS3 (Flexbox, Grid) a partir de diseños en Figma, garantizando compatibilidad multiplataforma.',
			'Diseñé y estructuré la arquitectura de rutas y módulos de diferentes proyectos.',
			'Integré aplicaciones frontend con APIs REST para consumo, filtrado y gestión de datos.',
			'Desarrollé paneles administrativos y backoffice para plataformas de cursos digitales.',
			'Implementé comunicación en tiempo real mediante WebSockets, habilitando mensajería bidireccional para plataformas de chatbot.',
			'Participé en la definición técnica de funcionalidades junto a clientes y equipos de desarrollo.',
		],
		stack: ['Nuxt.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Material Design', 'WebSockets'],
	},
]

export type Project = {
	title: string
	links: { label: string; url: string }[]
	summary: string
	bullets: string[]
	stack: string[]
	/** La primera captura se muestra en grande. `url` es la página que se ve en la captura. */
	shots?: (Shot & { url: string })[]
}

export const projects: Project[] = [
	{
		title: 'Publínea',
		links: [{ label: 'Ver sitio en vivo', url: 'https://www.publinea.pe/' }],
		summary:
			'Sitio web de una agencia de marketing de Lima, con páginas propias para sus servicios, sus clientes y su fundadora.',
		bullets: [
			'Manuales de marca de clientes, cada uno con sus propios colores y una transición circular al abrirlo.',
			'Páginas independientes para Branding, Creación de contenido y Social media marketing.',
			'Showreel en video que se expande al hacer scroll.',
			'Datos estructurados (schema.org) y sitemap para buscadores.',
		],
		stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
		shots: [
			{
				src: '/images/proyectos/publinea-inicio.webp',
				url: 'https://www.publinea.pe/',
				alt: 'Portada de Publínea con el titular «Contenido que convierte seguidores en clientes».',
				caption: 'Inicio',
			},
			{
				src: '/images/proyectos/publinea-cliente.webp',
				url: 'https://www.publinea.pe/clientes/lumea',
				alt: 'Página del manual de marca de Lumea en Publínea.',
				caption: 'Manual de marca',
			},
			{
				src: '/images/proyectos/publinea-servicio.webp',
				url: 'https://www.publinea.pe/servicios/branding',
				alt: 'Página del servicio de branding de Publínea.',
				caption: 'Servicio',
			},
			{
				src: '/images/proyectos/publinea-fundadora.webp',
				url: 'https://www.publinea.pe/fundadora',
				alt: 'Página de la fundadora de Publínea.',
				caption: 'Fundadora',
			},
		],
	},
	{
		title: 'Elo Hell Toys',
		links: [
			{ label: 'Ver sitio en vivo', url: 'https://eht-amber.vercel.app/' },
			{ label: 'Ver código en GitHub', url: 'https://github.com/omarbvitea/EHT' },
		],
		summary:
			'Aplicación web moderna para la consulta de estadísticas de jugadores de Team Fight Tactics (TFT) mediante la API oficial de Riot Games, enfocada en tipado estricto y buenas prácticas de arquitectura frontend.',
		bullets: [
			'Búsqueda de invocadores por Riot ID y Tag con obtención de datos de cuenta.',
			'Consumo de la API de Riot Games con manejo de caché y estados de carga.',
			'Implementación de modelos internos mediante mappers para normalizar respuestas externas.',
			'Visualización de estadísticas mediante gráficos interactivos.',
		],
		stack: ['Vue 3', 'TypeScript', 'Vite', 'PrimeVue', 'Tailwind CSS', 'TanStack Query', 'Pinia'],
		shots: [
			{
				src: '/images/proyectos/elo-hell-toys.webp',
				url: 'https://eht-amber.vercel.app/',
				alt: 'Captura de Elo Hell Toys: buscador «Busca tu invocador» con campos Summoner y Tag sobre una partida de fondo.',
				caption: 'Buscador de invocadores',
			},
		],
	},
	{
		title: 'MrCRUD',
		links: [{ label: 'Ver código en GitHub', url: 'https://github.com/omarbvitea/MrCRUD' }],
		summary:
			'Aplicación Full Stack diseñada para demostrar una arquitectura Cliente-Servidor mediante una SPA responsiva conectada a una API REST para la gestión de usuarios.',
		bullets: [
			'Desarrollo de una API REST tipada con validación de datos.',
			'Implementación de operaciones CRUD sobre base de datos relacional.',
			'Integración frontend-backend mediante consumo de endpoints.',
			'Validación de datos de extremo a extremo (frontend y backend).',
		],
		stack: ['Node.js', 'Express', 'TypeScript', 'MySQL', 'Zod', 'Vue 3', 'Vite', 'Tailwind CSS', 'Pinia'],
	},
]

export const skills = [
	{
		group: 'Frontend',
		items: ['HTML5', 'CSS3 (Flexbox, Grid)', 'JavaScript', 'TypeScript', 'Vue 3 (Composition API)', 'Nuxt', 'React', 'Tailwind CSS', 'Vuetify', 'PrimeVue', 'Vitest', 'React Native'],
	},
	{ group: 'Backend', items: ['Node JS', 'Python', 'FastAPI', 'Express', 'Docker', 'API REST'] },
	{ group: 'Base de datos', items: ['MySQL', 'Postgres'] },
	{ group: 'Herramientas', items: ['Git', 'GitHub', 'GitLab', 'Jira', 'Figma', 'Agile (Scrum)'] },
]

export const certificates = [
	{
		name: 'Certified Senior Vue Dev',
		issuer: 'Certificates Dev',
		url: 'https://certificates.dev/c/a3857a32-2aea-48e8-8dd9-65855c8d8c53',
		img: '/images/certificados/vue-certificatesdev.webp',
		text: 'Desarrollo avanzado con Vue.js: Composition API, componentes reutilizables, gestión reactiva del estado, composables, ciclo de vida, optimización del rendimiento y buenas prácticas para aplicaciones escalables y mantenibles.',
	},
	{
		name: 'Certified Junior React Dev',
		issuer: 'Certificates Dev',
		url: 'https://certificates.dev/c/a16b9b3c-6f12-4a46-8c18-73c54fbebb19',
		img: '/images/certificados/react-certificatesdev.webp',
		text: 'Desarrollo de aplicaciones con React: interfaces interactivas, manejo del estado, uso de hooks y estructuración de componentes reutilizables.',
	},
	{
		name: 'Certified Junior Angular Dev',
		issuer: 'Certificates Dev',
		url: 'https://certificates.dev/c/a342b607-8466-4dc8-9a80-758acd28d085',
		img: '/images/certificados/angular-certificatesdev.webp',
		text: 'Aplicaciones web con Angular: componentes reutilizables, servicios, enrutamiento, directivas y consumo de APIs para interfaces dinámicas e interactivas.',
	},
	{
		name: 'Frontend Developer (React)',
		issuer: 'HackerRank',
		url: 'https://www.hackerrank.com/certificates/05c0a71a3710',
		img: '/images/certificados/react-hackerrank.webp',
		text: 'Valida habilidades en desarrollo frontend con React, incluyendo componentes, estado, props y buenas prácticas de desarrollo.',
	},
	{
		name: 'JavaScript',
		issuer: 'HackerRank',
		url: 'https://www.hackerrank.com/certificates/6eacca40e17c',
		img: '/images/certificados/hackerrank.webp',
		text: 'Valida conocimientos fundamentales de JavaScript, incluyendo sintaxis, estructuras básicas y lógica de programación.',
	},
	{
		name: 'Github Foundations',
		issuer: 'GitHub',
		url: 'https://www.credly.com/badges/1ba4e44f-0b4f-4086-94f7-dbda67c455d6/public_url',
		img: '/images/certificados/github.webp',
		text: 'Valida habilidades fundamentales en Git y GitHub: gestión de repositorios, control de versiones y colaboración en proyectos de desarrollo.',
	},
	{
		name: 'Scrum Foundation Professional',
		issuer: 'CertiOne',
		url: 'https://certione.org/certificate-verification/35EF7B8-35EF694-303684B/',
		img: '/images/certificados/scrum.webp',
		text: 'Valida conocimientos fundamentales en Scrum, incluyendo roles, eventos y artefactos clave para aplicar principios ágiles en proyectos.',
	},
	{
		name: 'Legacy JS Algorithms and Data Structures',
		issuer: 'freeCodeCamp',
		url: 'https://www.freecodecamp.org/certification/fcc1e3af434-5cd4-414b-afc8-4d3be4b47f83/javascript-algorithms-and-data-structures',
		img: '/images/certificados/legacy-js.webp',
		text: 'Algoritmos y estructuras de datos con JavaScript, enfocado en la implementación y optimización de soluciones eficientes.',
	},
]
