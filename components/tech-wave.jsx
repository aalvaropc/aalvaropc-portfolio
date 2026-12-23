import { useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'

// Full-bleed Palantir-inspired 3D topographic wave field in Tech Blue.
// Features depth-layered contours, faint meridian ribs, traveling telemetry
// pulses, pointer-reactive grid crosshairs, and damped click ripples.
export default function TechWave({ className }) {
  const canvasRef = useRef(null)
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext?.('2d')
    if (!ctx) return

    const isDark = resolvedTheme !== 'light'
    const reducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    )?.matches

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = null
    let inView = true
    let phase = 0.45

    const pointer = { x: 0.72, y: 0.48, targetX: 0.72, targetY: 0.48 }
    const ripples = []

    const lineCount = 26
    const ribCols = 14
    const pulses = [
      { row: 5, offset: 0.08, speed: 0.075 },
      { row: 10, offset: 0.36, speed: 0.058 },
      { row: 14, offset: 0.62, speed: 0.088 },
      { row: 18, offset: 0.21, speed: 0.064 },
      { row: 22, offset: 0.78, speed: 0.07 }
    ]

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width || window.innerWidth || 1280
      height = rect.height || 500
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const computePoint = (nx, depth, rowIdx, t) => {
      // Right-weighted topographic ridge so left side stays calm behind text
      const rightWeight = 0.38 + 0.62 * Math.pow(Math.max(0, Math.min(1, nx)), 0.85)
      const edgeFade = 0.25 + 0.75 * Math.pow(Math.sin(nx * Math.PI), 0.55)

      // Perspective vertical stacking: compressed in back, wider in front
      const pDepth = Math.pow(depth, 1.32)
      const baseY = height * (0.24 + pDepth * 0.64)

      const ampScale = (0.55 + depth * 0.75) * rightWeight * edgeFade

      const waveA =
        Math.sin(nx * 5.0 + t * 0.82 + depth * 3.8) * (30 * ampScale)
      const waveB =
        Math.cos(nx * 2.8 - t * 0.52 + depth * 5.2) * (18 * ampScale)
      const waveC =
        Math.sin(nx * 9.2 + t * 0.38 + rowIdx * 0.28) * (5.5 * ampScale)

      // Smooth pointer gravity deflection
      const dx = nx - pointer.x
      const dy = depth - pointer.y
      const pointerDist2 = dx * dx * 8 + dy * dy * 4.5
      const pointerLift =
        Math.exp(-pointerDist2) * (pointer.y - 0.5) * 44 * (0.4 + depth * 0.6)

      // Damped click ripples
      let rippleOffset = 0
      for (let r = 0; r < ripples.length; r++) {
        const rip = ripples[r]
        const rx = nx - rip.x
        const ry = (depth - rip.y) * 0.9
        const dist = Math.sqrt(rx * rx + ry * ry)
        const waveFront = dist - rip.age * 0.62
        if (waveFront < 0.24 && waveFront > -0.24) {
          const decay = Math.max(0, 1 - rip.age / 2.2)
          rippleOffset +=
            Math.sin(waveFront * 28) *
            Math.exp(-(waveFront * waveFront) * 48) *
            28 *
            decay
        }
      }

      const x = nx * width
      const y = baseY + waveA + waveB + waveC + pointerLift + rippleOffset
      return { x, y }
    }

    const drawGridTicks = () => {
      const spacing = 84
      const baseAlpha = isDark ? 0.08 : 0.065
      ctx.lineWidth = 1

      for (let x = spacing * 0.5; x < width; x += spacing) {
        const nx = x / width
        for (let y = spacing * 0.5; y < height; y += spacing) {
          const ny = y / height
          const dx = nx - pointer.x
          const dy = ny - pointer.y
          const glow = Math.exp(-(dx * dx * 18 + dy * dy * 12))
          const alpha = baseAlpha + glow * (isDark ? 0.42 : 0.3)

          ctx.strokeStyle = isDark
            ? `rgba(96, 165, 250, ${alpha.toFixed(3)})`
            : `rgba(22, 92, 232, ${alpha.toFixed(3)})`

          const size = 2.5 + glow * 2.5
          ctx.beginPath()
          ctx.moveTo(x - size, y)
          ctx.lineTo(x + size, y)
          ctx.moveTo(x, y - size)
          ctx.lineTo(x, y + size)
          ctx.stroke()
        }
      }
    }

    const drawFrame = t => {
      ctx.clearRect(0, 0, width, height)

      // Smooth pointer tracking
      pointer.x += (pointer.targetX - pointer.x) * 0.055
      pointer.y += (pointer.targetY - pointer.y) * 0.055

      // Advance & prune ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].age += 0.02
        if (ripples[i].age > 2.2) ripples.splice(i, 1)
      }

      drawGridTicks()

      // Store sampled grid points for meridian ribs & pulses
      const cols = Math.max(64, Math.min(130, Math.round(width / 12)))
      const grid = new Array(lineCount)

      for (let i = 0; i < lineCount; i++) {
        const depth = i / (lineCount - 1)
        const row = new Array(cols + 1)
        for (let c = 0; c <= cols; c++) {
          row[c] = computePoint(c / cols, depth, i, t)
        }
        grid[i] = row
      }

      // 1. Faint 3D wireframe meridian ribs (mostly on the open right side)
      ctx.lineWidth = 0.75
      for (let k = 1; k < ribCols; k++) {
        const nx = k / ribCols
        if (nx < 0.28) continue
        const colIdx = Math.min(cols, Math.round(nx * cols))
        const ribFade = Math.min(1, (nx - 0.28) / 0.35) * Math.sin(nx * Math.PI)
        const alpha = (isDark ? 0.095 : 0.075) * ribFade
        if (alpha < 0.01) continue

        ctx.strokeStyle = isDark
          ? `rgba(76, 154, 255, ${alpha.toFixed(3)})`
          : `rgba(22, 92, 232, ${alpha.toFixed(3)})`
        ctx.beginPath()
        for (let i = 0; i < lineCount; i++) {
          const pt = grid[i][colIdx]
          if (i === 0) ctx.moveTo(pt.x, pt.y)
          else ctx.lineTo(pt.x, pt.y)
        }
        ctx.stroke()
      }

      // 2. Layered 3D topographic contour lines
      for (let i = 0; i < lineCount; i++) {
        const depth = i / (lineCount - 1)
        const row = grid[i]
        const emphasis = Math.sin(depth * Math.PI)
        const isHeroCrest = i === 12 || i === 17

        const alpha = isDark
          ? 0.055 + depth * 0.14 + emphasis * 0.22 + (isHeroCrest ? 0.1 : 0)
          : 0.05 + depth * 0.11 + emphasis * 0.16 + (isHeroCrest ? 0.08 : 0)

        ctx.beginPath()
        ctx.strokeStyle = isDark
          ? `rgba(${isHeroCrest ? '110, 180, 255' : '64, 146, 255'}, ${alpha.toFixed(3)})`
          : `rgba(22, 92, 232, ${alpha.toFixed(3)})`
        ctx.lineWidth = isHeroCrest ? 1.4 : 0.65 + depth * 0.65

        for (let c = 0; c <= cols; c++) {
          const pt = row[c]
          if (c === 0) ctx.moveTo(pt.x, pt.y)
          else ctx.lineTo(pt.x, pt.y)
        }
        ctx.stroke()
      }

      // 3. Traveling telemetry pulses with tapered trails and soft halos
      for (const pulse of pulses) {
        const depth = pulse.row / (lineCount - 1)
        const headNx = (pulse.offset + t * pulse.speed) % 1
        const trailLen = 0.085
        const segments = 14

        // Tapered glowing trail
        for (let s = 0; s < segments; s++) {
          const f0 = s / segments
          const f1 = (s + 1) / segments
          const nx0 = headNx - f1 * trailLen
          const nx1 = headNx - f0 * trailLen
          if (nx0 < 0 || nx1 > 1) continue

          const p0 = computePoint(nx0, depth, pulse.row, t)
          const p1 = computePoint(nx1, depth, pulse.row, t)
          const segAlpha = (1 - f0) * (isDark ? 0.72 : 0.55)

          ctx.strokeStyle = isDark
            ? `rgba(125, 196, 255, ${segAlpha.toFixed(3)})`
            : `rgba(29, 99, 237, ${segAlpha.toFixed(3)})`
          ctx.lineWidth = 1.6 * (1 - f0 * 0.6)
          ctx.beginPath()
          ctx.moveTo(p0.x, p0.y)
          ctx.lineTo(p1.x, p1.y)
          ctx.stroke()
        }

        // Pulse head halo + bright core
        const head = computePoint(headNx, depth, pulse.row, t)
        const halo = ctx.createRadialGradient(
          head.x,
          head.y,
          0,
          head.x,
          head.y,
          14
        )
        if (isDark) {
          halo.addColorStop(0, 'rgba(147, 205, 255, 0.85)')
          halo.addColorStop(0.35, 'rgba(59, 130, 246, 0.28)')
          halo.addColorStop(1, 'rgba(59, 130, 246, 0)')
        } else {
          halo.addColorStop(0, 'rgba(29, 99, 237, 0.65)')
          halo.addColorStop(0.4, 'rgba(29, 99, 237, 0.18)')
          halo.addColorStop(1, 'rgba(29, 99, 237, 0)')
        }
        ctx.fillStyle = halo
        ctx.beginPath()
        ctx.arc(head.x, head.y, 14, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = isDark ? 'rgba(224, 242, 254, 0.95)' : '#1d63ed'
        ctx.beginPath()
        ctx.arc(head.x, head.y, 2.2, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const animate = () => {
      if (!inView) return
      phase += 0.011
      drawFrame(phase)
      rafId = window.requestAnimationFrame(animate)
    }

    const handlePointerMove = event => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      pointer.targetX = (event.clientX - rect.left) / rect.width
      pointer.targetY = (event.clientY - rect.top) / rect.height
    }

    const handleClick = event => {
      if (reducedMotion) return
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const y = event.clientY - rect.top
      if (y < 0 || y > rect.height) return
      ripples.push({
        x: (event.clientX - rect.left) / rect.width,
        y: y / rect.height,
        age: 0
      })
      if (ripples.length > 3) ripples.shift()
    }

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            ([entry]) => {
              const visible = entry.isIntersecting
              if (visible && !inView) {
                inView = true
                if (!reducedMotion) {
                  rafId = window.requestAnimationFrame(animate)
                }
              } else if (!visible && inView) {
                inView = false
                if (rafId) {
                  window.cancelAnimationFrame(rafId)
                  rafId = null
                }
              }
            },
            { threshold: 0 }
          )
        : null

    resize()
    drawFrame(phase)

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(animate)
      window.addEventListener('pointermove', handlePointerMove, {
        passive: true
      })
      window.addEventListener('click', handleClick, { passive: true })
    }

    window.addEventListener('resize', resize, { passive: true })
    observer?.observe(canvas)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('click', handleClick)
      observer?.disconnect()
    }
  }, [resolvedTheme])

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none select-none overflow-hidden',
        className
      )}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  )
}
