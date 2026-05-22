import { useEffect, useRef } from 'react'

export function useAnimationSync(cb: (t: number) => void) {
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    function loop(t: number) {
      cb(t)
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [cb])
}
