import { useState } from 'react'
import { User, Smartphone, Moon, HeartPulse, Loader2, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react'
import { predictScore } from '../services/api'
import ResultCard from './ResultCard'

const COUNTRIES = ['India', 'USA', 'Canada', 'Australia', 'UK', 'Germany', 'Mexico', 'Turkey', 'France', 'Other']
const sel = (name, label, options, hint) => ({ name, label, type: 'select', options, hint })
const num = (name, label, hint, min, max, step, int) => ({ name, label, type: 'number', hint, min, max, step, int })

// Field names match the Pydantic StudentData model exactly.
const STEPS = [
  { title: 'Personal', icon: User, fields: [
    num('Age', 'Age', 'Whole number, 10 to 100', 10, 100, 1, true),
    sel('Gender', 'Gender', ['Male', 'Female']),
    { name: 'Country', label: 'Country', type: 'text', hint: 'Pick a suggestion or type your own' },
    sel('Academic_Level', 'Academic level', ['High School', 'Undergraduate', 'Graduate']),
  ] },
  { title: 'Digital life', icon: Smartphone, fields: [
    sel('Most_Used_Platform', 'Most used platform', ['Facebook', 'LinkedIn', 'Instagram', 'Snapchat', 'Twitter', 'YouTube', 'TikTok', 'LINE', 'KakaoTalk', 'VKontakte', 'WhatsApp', 'WeChat']),
    sel('Purpose_Of_Use', 'Purpose of use', ['Networking', 'Education', 'Entertainment', 'News']),
    num('Avg_Daily_Usage_Hours', 'Average daily usage (hours)', 'Between 0 and 24', 0, 24, 0.1),
    num('Daily_Unlocks', 'Daily phone unlocks', 'Whole number, 0 or more', 0, null, 1, true),
  ] },
  { title: 'Daily habits', icon: Moon, fields: [
    num('Study_Hours', 'Study hours per day', 'Between 0 and 24', 0, 24, 0.1),
    num('Physical_Activity_Hours', 'Physical activity (hours per day)', 'Between 0 and 24', 0, 24, 0.1),
    num('Sleep_Hours_Per_Night', 'Sleep per night (hours)', 'Between 0 and 24', 0, 24, 0.1),
  ] },
  { title: 'Stress', icon: HeartPulse, fields: [sel('Stress_Level', 'Stress level', ['Low', 'Medium', 'High', 'Very High'], 'How stressed you feel in general')] },
]
const ALL = STEPS.flatMap((s) => s.fields)
const empty = Object.fromEntries(ALL.map((f) => [f.name, '']))

function check(f, v) {
  if (v === '' || v === null) return 'This field is required.'
  if (f.type === 'text') return String(v).trim() ? '' : 'This field is required.'
  if (f.type === 'number') {
    const n = Number(v)
    if (Number.isNaN(n)) return 'Enter a number.'
    if (f.int && !Number.isInteger(n)) return 'Enter a whole number.'
    if (n < f.min) return `Must be at least ${f.min}.`
    if (f.max != null && n > f.max) return `Must be at most ${f.max}.`
  }
  return ''
}

export default function PredictionForm() {
  const [step, setStep] = useState(0)
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [apiError, setApiError] = useState('')
  const [score, setScore] = useState(null)
  const cur = STEPS[step]
  const last = step === STEPS.length - 1

  const validateStep = () => {
    const e = {}
    cur.fields.forEach((f) => { const m = check(f, values[f.name]); if (m) e[f.name] = m })
    setErrors(e)
    return !Object.keys(e).length
  }
  const change = (f, v) => { setValues((p) => ({ ...p, [f.name]: v })); if (errors[f.name]) setErrors((p) => ({ ...p, [f.name]: '' })) }
  const next = () => validateStep() && setStep((s) => s + 1)

  const submit = async (ev) => {
    ev.preventDefault()
    if (loading || !validateStep()) return
    const payload = {}
    ALL.forEach((f) => { payload[f.name] = f.type === 'number' ? Number(values[f.name]) : f.type === 'text' ? values[f.name].trim() : values[f.name] })
    setLoading(true); setApiError('')
    try { setScore(await predictScore(payload)) }
    catch (err) { setApiError(err.message) }
    finally { setLoading(false) }
  }

  const reset = () => { setValues(empty); setStep(0); setScore(null); setApiError('') }
  const input = 'mt-1 w-full rounded-xl border border-slate-200 dark:border-dk-border bg-white dark:bg-dk-bg dark:text-dk-text px-4 py-2.5 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-100 dark:focus:ring-teal-500/30'

  return (
    <section id="predict" className="mx-auto max-w-2xl px-5 py-20">
      <h2 className="text-center text-3xl font-bold">Get your prediction</h2>
      <p className="mt-2 text-center text-slate-600 dark:text-dk-mute">Four short steps. Your answers go straight to the model.</p>
      <div className="mt-8">
        {score !== null ? (
          <ResultCard score={score} onReset={reset} onReview={() => { setScore(null); setStep(0) }} />
        ) : (
          <form onSubmit={submit} noValidate className="rounded-3xl bg-white dark:bg-dk-card p-6 ring-1 ring-teal-100 dark:ring-dk-border sm:p-8">
            <ol className="mb-6 flex items-center justify-between gap-2" aria-label="Progress">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex flex-1 flex-col items-center gap-1 text-xs" aria-current={i === step ? 'step' : undefined}>
                  <span className={`grid h-9 w-9 place-items-center rounded-full transition ${i <= step ? 'bg-teal-600 text-white' : 'bg-teal-50 dark:bg-dk-border text-teal-600 dark:text-dk-teal'}`}><s.icon size={16} /></span>
                  <span className={i === step ? 'font-semibold' : 'text-slate-500 dark:text-dk-mute'}>{s.title}</span>
                </li>
              ))}
            </ol>
            <div className="space-y-4">
              {cur.fields.map((f) => (
                <div key={f.name}>
                  <label htmlFor={f.name} className="text-sm font-semibold">{f.label}</label>
                  {f.type === 'select' ? (
                    <select id={f.name} className={input} value={values[f.name]} onChange={(e) => change(f, e.target.value)} aria-invalid={!!errors[f.name]}>
                      <option value="">Select…</option>
                      {f.options.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input id={f.name} className={input} type={f.type} value={values[f.name]} onChange={(e) => change(f, e.target.value)}
                      list={f.type === 'text' ? 'countries' : undefined} min={f.min} max={f.max ?? undefined} step={f.step} inputMode={f.type === 'number' ? 'decimal' : undefined} aria-invalid={!!errors[f.name]} />
                  )}
                  {f.name === 'Country' && <datalist id="countries">{COUNTRIES.map((c) => <option key={c} value={c} />)}</datalist>}
                  {errors[f.name] ? <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors[f.name]}</p> : f.hint && <p className="mt-1 text-xs text-slate-500 dark:text-dk-mute">{f.hint}</p>}
                </div>
              ))}
            </div>
            {apiError && <div className="mt-5 flex gap-2 rounded-xl bg-red-50 dark:bg-red-950/40 p-3 text-sm text-red-700 dark:text-red-300" role="alert"><AlertCircle size={18} className="mt-0.5 shrink-0" />{apiError}</div>}
            <div className="mt-6 flex justify-between gap-3">
              <button type="button" disabled={step === 0 || loading} onClick={() => setStep((s) => s - 1)} className="inline-flex items-center gap-1 rounded-xl px-4 py-2.5 font-semibold ring-1 ring-slate-200 dark:ring-dk-border hover:bg-teal-50 dark:hover:bg-dk-border disabled:opacity-40"><ChevronLeft size={16} />Previous</button>
              {last ? (
                <button type="submit" disabled={loading} className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-6 py-2.5 font-semibold text-white hover:bg-teal-700 disabled:opacity-70">
                  {loading ? <><Loader2 size={16} className="animate-spin" />Predicting…</> : 'Get prediction'}
                </button>
              ) : (
                <button type="button" onClick={next} className="inline-flex items-center gap-1 rounded-xl bg-teal-600 px-6 py-2.5 font-semibold text-white hover:bg-teal-700">Continue<ChevronRight size={16} /></button>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
