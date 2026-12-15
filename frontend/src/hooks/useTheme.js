import { useCallback, useEffect, useState } from 'react'

const KEY = 'mindmetrics-theme'
const initial = () => {
  try { const s = localStorage.getItem(KEY); if (s === 'dark' || s === 'light') return s } catch {}
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function useTheme() {
  const [theme, setTheme] = useState(initial)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
  }, [theme])
  const toggle = useCallback(() => {
    const root = document.documentElement
    root.classList.add('theme-anim')
    setTimeout(() => root.classList.remove('theme-anim'), 350)
    const next = theme === 'dark' ? 'light' : 'dark'
    try { localStorage.setItem(KEY, next) } catch {}
    setTheme(next)
  }, [theme])
  return [theme, toggle]
}
