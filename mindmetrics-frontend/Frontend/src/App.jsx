import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, HowItWorks } from './components/Sections'
import PredictionForm from './components/PredictionForm'

export default function App() {
  return (
    <>
      <Navbar />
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
