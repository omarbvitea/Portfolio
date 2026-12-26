const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches

/* ---------- Text reveal: split headings into words ---------- */
document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
	const label = el.textContent?.trim().replace(/\s+/g, ' ') ?? ''
	el.setAttribute('aria-label', label)
	let i = 0
	const splitNode = (node: Node) => {
		if (node.nodeType === Node.TEXT_NODE) {
			const frag = document.createDocumentFragment()
			const parts = (node.textContent ?? '').split(/(\s+)/)
			parts.forEach((part) => {
				if (!part) return
				if (/^\s+$/.test(part)) {
					frag.appendChild(document.createTextNode(' '))
					return
				}
				const w = document.createElement('span')
				w.className = 'w'
				w.setAttribute('aria-hidden', 'true')
				const wi = document.createElement('span')
				wi.className = 'wi'
				wi.style.setProperty('--i', String(i++))
				wi.textContent = part
				w.appendChild(wi)
				frag.appendChild(w)
			})
			node.parentNode?.replaceChild(frag, node)
		} else if (node.nodeType === Node.ELEMENT_NODE && (node as Element).tagName !== 'BR') {
			Array.from(node.childNodes).forEach(splitNode)
		}
	}
	Array.from(el.childNodes).forEach(splitNode)
})

/* ---------- Reveal on scroll ---------- */
const revealables = document.querySelectorAll('[data-reveal], .fade-up')
if (reduce || !('IntersectionObserver' in window)) {
	revealables.forEach((el) => el.classList.add('is-in'))
} else {
	const io = new IntersectionObserver(
		(entries) => {
			entries.forEach((e) => {
				if (e.isIntersecting) {
					e.target.classList.add('is-in')
					io.unobserve(e.target)
				}
			})
		},
		{ rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
	)
	revealables.forEach((el) => io.observe(el))
}

/* ---------- Header state on scroll ---------- */
const header = document.querySelector('.header')
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8)
onScroll()
window.addEventListener('scroll', onScroll, { passive: true })

/* ---------- Custom cursor ---------- */
const cursor = document.querySelector<HTMLElement>('.cursor')
if (cursor && finePointer) {
	let x = -100,
		y = -100,
		cx = x,
		cy = y
	const ease = reduce ? 1 : 0.2
	window.addEventListener(
		'pointermove',
		(e) => {
			x = e.clientX
			y = e.clientY
			cursor.classList.add('is-visible')
		},
		{ passive: true },
	)
	document.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'))
	window.addEventListener('pointerdown', () => cursor.classList.add('is-down'))
	window.addEventListener('pointerup', () => cursor.classList.remove('is-down'))

	const loop = () => {
		cx += (x - cx) * ease
		cy += (y - cy) * ease
		const s = cursor.classList.contains('is-down') ? 0.85 : 1
		cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(${s})`
		requestAnimationFrame(loop)
	}
	loop()

	document.addEventListener('pointerover', (e) => {
		const t = e.target as Element
		const view = t.closest('[data-cursor="ver"]')
		const link = t.closest('a, button')
		cursor.classList.toggle('is-view', !!view)
		cursor.classList.toggle('is-link', !view && !!link)
	})
}

/* ---------- Copy email ---------- */
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
	const original = btn.textContent
	btn.addEventListener('click', async () => {
		try {
			await navigator.clipboard.writeText(btn.dataset.copy ?? '')
			btn.textContent = '¡Copiado!'
		} catch {
			btn.textContent = 'Selecciona y copia'
		}
		setTimeout(() => (btn.textContent = original), 2000)
	})
})

/* ---------- Mobile menu ---------- */
const toggle = document.querySelector<HTMLButtonElement>('.menu-toggle')
toggle?.addEventListener('click', () => {
	const open = toggle.getAttribute('aria-expanded') === 'true'
	toggle.setAttribute('aria-expanded', String(!open))
	document.body.classList.toggle('menu-open', !open)
})
document.querySelectorAll('.mnav a').forEach((a) =>
	a.addEventListener('click', () => {
		toggle?.setAttribute('aria-expanded', 'false')
		document.body.classList.remove('menu-open')
	}),
)

/* ---------- Pestañas de experiencia ---------- */
document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
	const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'))
	const select = (tab: HTMLButtonElement) => {
		tabs.forEach((t) => {
			const on = t === tab
			t.setAttribute('aria-selected', String(on))
			t.tabIndex = on ? 0 : -1
			const panel = document.getElementById(t.getAttribute('aria-controls') ?? '')
			if (panel) panel.hidden = !on
		})
		// en móvil la lista es horizontal: centra la pestaña sin mover la página
		const list = tab.parentElement
		list?.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' })
	}
	tabs.forEach((tab, i) => {
		tab.addEventListener('click', () => select(tab))
		tab.addEventListener('keydown', (e) => {
			const next = {
				ArrowDown: i + 1,
				ArrowRight: i + 1,
				ArrowUp: i - 1,
				ArrowLeft: i - 1,
				Home: 0,
				End: tabs.length - 1,
			}[e.key]
			if (next === undefined) return
			e.preventDefault()
			const target = tabs[(next + tabs.length) % tabs.length]
			target.focus()
			select(target)
		})
	})
})

/* ---------- Modo claro / oscuro ---------- */
const themeToggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]')
if (themeToggle) {
	const root = document.documentElement
	const isDark = () => root.dataset.theme === 'dark'
	const sync = () => {
		const text = `Cambiar a modo ${isDark() ? 'claro' : 'oscuro'}`
		themeToggle.setAttribute('aria-label', text)
		themeToggle.title = text
		document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')!.content = isDark() ? '#171310' : '#fffaf0'
	}
	sync()
	themeToggle.addEventListener('click', () => {
		if (isDark()) delete root.dataset.theme
		else root.dataset.theme = 'dark'
		sync()
		try {
			localStorage.setItem('tema', isDark() ? 'dark' : 'light')
		} catch {}
	})
}
