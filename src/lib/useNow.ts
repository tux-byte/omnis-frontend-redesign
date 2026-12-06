import { useEffect, useState } from 'react'

/** Re-renders every `ms` with the current time (clocks, countdowns, clock-derived status). */
export function useNow(ms = 1000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), ms)
    return () => clearInterval(id)
  }, [ms])
  return now
}
