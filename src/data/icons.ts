import {
	siCss, siDocker, siExpress, siFastapi, siFigma, siGit, siGithub, siGitlab, siHtml5, siJavascript,
	siJira, siMysql, siNodedotjs, siNuxt, siPinia, siPostgresql, siPrimevue, siPython, siReact,
	siTailwindcss, siTypescript, siVite, siVitest, siVuedotjs, siVuetify, siZod,
} from 'simple-icons'

type Icon = { path: string; color: string; stroke?: boolean }

const INK = [16, 33, 27]
const rgb = (hex: string) => [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))
const lum = (c: number[]) => {
	const [r, g, b] = c.map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
	return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** Color de marca, aclarado lo justo para que se distinga sobre el fondo oscuro. */
const onInk = (hex: string) => {
	let c = rgb(hex)
	if (Math.max(...c) < 60) return '#ffffff'
	while ((lum(c) + 0.05) / (lum(INK) + 0.05) < 4) c = c.map((v) => v + (255 - v) * 0.08)
	return `rgb(${c.map(Math.round).join(' ')})`
}
const brand = (i: { path: string; hex: string }): Icon => ({ path: i.path, color: onInk(i.hex) })

export const icons: Record<string, Icon> = {
	HTML5: brand(siHtml5),
	'CSS3 (Flexbox, Grid)': brand(siCss),
	JavaScript: brand(siJavascript),
	TypeScript: brand(siTypescript),
	'Vue 3 (Composition API)': brand(siVuedotjs),
	'Vue 3': brand(siVuedotjs),
	Nuxt: brand(siNuxt),
	React: brand(siReact),
	'React Native': brand(siReact),
	'Tailwind CSS': brand(siTailwindcss),
	Vuetify: brand(siVuetify),
	PrimeVue: brand(siPrimevue),
	Vitest: brand(siVitest),
	'Node JS': brand(siNodedotjs),
	'Node.js': brand(siNodedotjs),
	Python: brand(siPython),
	FastAPI: brand(siFastapi),
	Express: brand(siExpress),
	Docker: brand(siDocker),
	MySQL: brand(siMysql),
	Postgres: brand(siPostgresql),
	Git: brand(siGit),
	GitHub: brand(siGithub),
	GitLab: brand(siGitlab),
	Jira: brand(siJira),
	Figma: brand(siFigma),
	Vite: brand(siVite),
	Pinia: brand(siPinia),
	Zod: brand(siZod),
	// Conceptos sin logotipo propio
	'API REST': { path: 'M8 4H7a2 2 0 0 0-2 2v4l-2 2 2 2v4a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v4l2 2-2 2v4a2 2 0 0 1-2 2h-1M9 12h.01M12 12h.01M15 12h.01', color: 'var(--primary)', stroke: true },
	'Agile (Scrum)': { path: 'M20 11a8 8 0 0 0-14.3-4L3 10M3 4v6h6M4 13a8 8 0 0 0 14.3 4l2.7-3M21 20v-6h-6', color: 'var(--primary)', stroke: true },
}
