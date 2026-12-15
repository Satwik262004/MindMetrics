import { Brain, Moon, Sun } from 'lucide-react'
const links = [['Home', '#home'], ['About', '#about'], ['How it works', '#how'], ['Predict', '#predict']]
export default function Navbar({ theme, onToggleTheme }) {
  const dark = theme === 'dark'
  return (
    <header className="sticky top-0 z-30 border-b border-teal-100 bg-white/85 backdrop-blur dark:border-dk-border dark:bg-dk-bg/85">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Main">
        <a href="#home" className="flex items-center gap-2 font-bold text-lg">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-sky-500 text-white"><Brain size={20} /></span>
          MindMetrics
        </a>
        <div className="flex items-center gap-1">
          <ul className="flex items-center gap-1 text-sm font-medium">
            {links.map(([t, h]) => (
              <li key={h} className={t === 'Home' || t === 'About' ? 'hidden sm:block' : ''}>
                <a href={h} className={`rounded-lg px-3 py-2 transition ${t === 'Predict' ? 'bg-teal-600 text-white hover:bg-teal-700' : 'hover:bg-teal-50 dark:hover:bg-dk-card'}`}>{t}</a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="group ml-1 grid h-9 w-9 place-items-center rounded-lg text-slate-600 transition hover:bg-teal-50 hover:text-teal-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:text-dk-mute dark:hover:bg-dk-card dark:hover:text-dk-teal"
          >
            {dark ? <Moon size={18} className="transition-transform duration-300 group-hover:-rotate-12" /> : <Sun size={18} className="transition-transform duration-300 group-hover:rotate-45" />}
          </button>
        </div>
      </nav>
    </header>
  )
}
