'use client'

import * as React from 'react'

export type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'lumenimob-poc-theme'

export const THEME_BOOTSTRAP_SCRIPT = `
(function(){
  try {
    var t = localStorage.getItem('${STORAGE_KEY}');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (t === 'dark' || (!t && prefersDark)) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {}
})();
`

function readTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function subscribeTheme(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener('lumenimob-theme-change', callback)
  return () => window.removeEventListener('lumenimob-theme-change', callback)
}

export function useTheme() {
  const theme = React.useSyncExternalStore(
    subscribeTheme,
    readTheme,
    (): ThemeMode => 'light',
  )

  const setTheme = React.useCallback((next: ThemeMode) => {
    if (next === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Ignore storage errors in private mode
    }
    window.dispatchEvent(new Event('lumenimob-theme-change'))
  }, [])

  const toggleTheme = React.useCallback(() => {
    setTheme(readTheme() === 'dark' ? 'light' : 'dark')
  }, [setTheme])

  return { theme, setTheme, toggleTheme }
}
