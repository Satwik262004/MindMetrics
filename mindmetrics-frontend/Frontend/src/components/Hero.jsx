import { ArrowRight, Moon, Smartphone, Dumbbell, BookOpen } from 'lucide-react'
const chips = [[Smartphone, 'Screen time', 'top-6 left-0'], [Moon, 'Sleep', 'top-1/3 right-0'], [Dumbbell, 'Activity', 'bottom-16 left-2'], [BookOpen, 'Study', 'bottom-2 right-8']]
export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-b from-teal-50 via-sky-50/60 to-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <p className="mb-4 inline-block rounded-full bg-white px-3 py-1 text-sm font-medium text-teal-700 ring-1 ring-teal-100">Understand Your Digital Lifestyle. Explore Your Mental Wellbeing.</p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">Your Daily Habits Tell a Story About Your Wellbeing.</h1>
          <p className="mt-5 max-w-lg text-lg text-slate-600">Explore how your digital lifestyle, academic routine, sleep, physical activity, and stress relate to your predicted mental health score.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#predict" className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-3 font-semibold text-white transition hover:bg-teal-700">Get Your Prediction <ArrowRight size={18} /></a>
            <a href="#how" className="rounded-xl bg-white px-6 py-3 font-semibold ring-1 ring-slate-200 transition hover:bg-teal-50">Explore How It Works</a>
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-sm" aria-hidden="true">
          <svg viewBox="0 0 200 200" className="h-full w-full">
            <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#14a39a" /><stop offset="1" stopColor="#38bdf8" /></linearGradient></defs>
            <circle cx="100" cy="100" r="92" fill="#d5f2ef" opacity=".5" />
            <circle cx="100" cy="100" r="68" fill="none" stroke="#a7e3dd" strokeWidth="1.5" strokeDasharray="3 6" />
            <circle cx="100" cy="100" r="44" fill="url(#g)" />
            <path d="M70 102h18l8-18 12 34 9-22 5 6h18" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {chips.map(([Icon, label, pos]) => (
            <span key={label} className={`absolute ${pos} flex items-center gap-2 rounded-full bg-white px-3 py-2 text-sm font-medium shadow-sm ring-1 ring-teal-100`}><Icon size={16} className="text-teal-600" />{label}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
