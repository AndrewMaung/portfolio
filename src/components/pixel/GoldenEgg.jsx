import { useEffect, useState } from 'react'
import { Pixel } from './Pixel'
import { Bubble } from './Chicken'
import { useReducedMotion } from '../../hooks/motion'

/*
 * A golden egg hidden in the Toolkit. It is a real button: press it and it
 * cracks, then hatches into a chick. Nothing is stored; reload to hide it again.
 */
export default function GoldenEgg({ scale = 3, className = '' }) {
  const reduced = useReducedMotion()
  const [stage, setStage] = useState('egg') // egg → crack → chick
  useEffect(() => {
    if (stage !== 'crack') return
    const t = setTimeout(() => setStage('chick'), reduced ? 0 : 520)
    return () => clearTimeout(t)
  }, [stage, reduced])

  const hatched = stage === 'chick'
  return (
    <span className={`relative inline-flex items-end align-baseline ${className}`}>
      <button
        type="button"
        onClick={() => setStage((s) => (s === 'egg' ? 'crack' : s))}
        disabled={hatched}
        aria-label={hatched ? 'A golden chick, hatched' : 'A small golden egg. Press to hatch it'}
        className={`pixel-hit ${stage === 'egg' && !reduced ? 'pixel-wobble' : ''}`}
      >
        <Pixel name={hatched ? 'chick' : stage === 'crack' ? 'egg_crack' : 'egg_egg'} scale={scale} />
      </button>
      {hatched && (
        <Bubble text="You found the golden egg." center />
      )}
    </span>
  )
}
