import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, HowItWorks } from './components/Sections'
import PredictionForm from './components/PredictionForm'
import useTheme from './hooks/useTheme'

export default function App() {
  const [theme, toggleTheme] = useTheme()
  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <PredictionForm />
      </main>
      <footer className="border-t border-slate-100 py-8 text-center text-sm text-slate-500">MindMetrics · Educational ML project, not a clinical tool.</footer>
    </>
  )
}
