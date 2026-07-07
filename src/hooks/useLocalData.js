import { useState, useEffect } from 'react'
import { loadData, saveData } from '../utils/storage.js'

// Keeps a piece of state in sync with localStorage, seeded from `fallback`
// the very first time. Both the public site and the admin pages call this
// with the SAME key, so an edit made in /admin shows up on the live site
// immediately (in this browser).
export default function useLocalData(key, fallback) {
  const [data, setData] = useState(() => loadData(key, fallback))

  useEffect(() => {
    saveData(key, data)
  }, [key, data])

  return [data, setData]
}
