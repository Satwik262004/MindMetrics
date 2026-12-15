const API_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')

export async function predictScore(payload) {
  let res
  try {
    res = await fetch(`${API_URL}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error(`Cannot reach the backend at ${API_URL}. Start FastAPI and try again.`)
  }
  if (res.status === 422) {
    const body = await res.json().catch(() => ({}))
    const detail = Array.isArray(body.detail)
      ? body.detail.map((d) => `${d.loc?.slice(-1)[0]}: ${d.msg}`).join('; ')
      : 'Invalid input.'
    throw new Error(`The server rejected some values (${detail}).`)
  }
  if (!res.ok) throw new Error(`Server error (${res.status}). Check the FastAPI terminal for details.`)
  const data = await res.json()
  if (typeof data.predicted_mental_health_score !== 'number') throw new Error('Unexpected response from the server.')
  return data.predicted_mental_health_score
}
