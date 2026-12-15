import { Brain } from 'lucide-react'
const links = [['Home', '#home'], ['About', '#about'], ['How it works', '#how'], ['Predict', '#predict']]
export default function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-teal-100 bg-white/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Main">
        <a href="#home" className="flex items-center gap-2 font-bold text-lg">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-teal-500 to-sky-500 text-white"><Brain size={20} /></span>
          MindMetrics
        </a>
        <ul className="flex items-center gap-1 text-sm font-medium">
          {links.map(([t, h]) => (
            <li key={h} className={t === 'Home' ? 'hidden sm:block' : t === 'About' ? 'hidden sm:block' : ''}>
              <a href={h} className={`rounded-lg px-3 py-2 transition hover:bg-teal-50 ${t === 'Predict' ? 'bg-teal-600 text-white hover:bg-teal-700' : ''}`}>{t}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
