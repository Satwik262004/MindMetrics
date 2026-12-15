import { ClipboardList, Cpu, Gauge } from 'lucide-react'
const factors = ['Digital platform usage', 'Daily screen usage', 'Daily phone unlocks', 'Academic background', 'Study hours', 'Physical activity', 'Sleep duration', 'Stress levels']
export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold">About MindMetrics</h2>
          <p className="mt-4 max-w-prose text-slate-600">MindMetrics is a machine learning project that explores how everyday habits relate to a predicted Mental Health Score. You enter details about your lifestyle, and a trained model returns a single number.</p>
          <p className="mt-3 max-w-prose text-slate-600">It is a learning project. It does not diagnose anything and makes no claim about clinical accuracy.</p>
        </div>
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {factors.map((f) => <li key={f} className="rounded-xl bg-teal-50 px-4 py-3 text-sm font-medium text-teal-700">{f}</li>)}
        </ul>
      </div>
    </section>
  )
}
const steps = [
  [ClipboardList, 'Share Your Information', 'Enter information about your digital lifestyle, academic routine, and daily habits.'],
  [Cpu, 'ML Model Processing', 'Your information is passed to the trained Random Forest model through the FastAPI backend.'],
  [Gauge, 'View Your Prediction', 'The application displays the predicted Mental Health Score returned by the model.'],
]
export function HowItWorks() {
  return (
    <section id="how" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-3xl font-bold">How it works</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map(([Icon, t, d], i) => (
            <li key={t} className="rounded-2xl bg-white p-6 ring-1 ring-slate-200">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-600"><Icon size={22} /></span>
              <h3 className="mt-4 font-semibold">Step {i + 1}: {t}</h3>
              <p className="mt-2 text-sm text-slate-600">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
