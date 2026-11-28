import React, { memo, useEffect, useRef } from 'react'

interface BayCinemagraphCanvasProps {
  src: string
  paused: boolean
  active: boolean
}

// Normalized 16:9 canvas buffer locked via `object-cover object-center` to match underlying artwork 1:1
const W = 640
const H = 360

/**
 * Cinemagraph optical water displacement layer.
 * Samples the painted bay water pixels from ncity-hero artwork directly
 * inside an organically feathered shoreline mask (excluding boardwalk, sand,
 * skyline buildings, and foreground palm fronds) and applies subtle multi-sine
 * horizontal wave shimmer — zero cartoon sprites, zero hard edges, zero lines.
 */
export const BayCinemagraphCanvas: React.FC<BayCinemagraphCanvasProps> = memo(
  ({ src, paused, active }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null)
    const pausedRef = useRef(paused)
    pausedRef.current = paused

    useEffect(() => {
      if (!active) return
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d', { alpha: true })
      if (!ctx) return
      ctx.clearRect(0, 0, W, H)

      let cancelled = false
      let rafId = 0
      let lastFrame = 0

      // Pre-scaled source buffer + pre-computed feathered alpha mask of the open bay
      const srcCanvas = document.createElement('canvas')
      srcCanvas.width = W
      srcCanvas.height = H
      const srcCtx = srcCanvas.getContext('2d')

      const maskCanvas = document.createElement('canvas')
      maskCanvas.width = W
      maskCanvas.height = H
      const maskCtx = maskCanvas.getContext('2d')

      const workCanvas = document.createElement('canvas')
      workCanvas.width = W
      workCanvas.height = H
      const workCtx = workCanvas.getContext('2d')

      if (!srcCtx || !maskCtx || !workCtx) return

      // Build feathered water contour matching ncity-hero-1600.jpg bay silhouette
      maskCtx.clearRect(0, 0, W, H)
      maskCtx.save()
      maskCtx.filter = 'blur(9px)'
      maskCtx.fillStyle = '#ffffff'
      maskCtx.beginPath()
      // Horizon water line (just below sun glare & distant headland)
      maskCtx.moveTo(W * 0.02, H * 0.535)
      maskCtx.lineTo(W * 0.24, H * 0.535)
      // Curve following inner bay shoreline (keeps boardwalk, promenade lamps & sand dry)
      maskCtx.bezierCurveTo(W * 0.42, H * 0.57, W * 0.54, H * 0.65, W * 0.575, H * 0.76)
      maskCtx.bezierCurveTo(W * 0.59, H * 0.84, W * 0.54, H * 0.92, W * 0.49, H * 0.97)
      // Return along lower foreground shoreline edge, staying right of foreground left palms
      maskCtx.lineTo(W * 0.23, H * 0.97)
      maskCtx.bezierCurveTo(W * 0.21, H * 0.83, W * 0.14, H * 0.72, W * 0.10, H * 0.66)
      maskCtx.bezierCurveTo(W * 0.05, H * 0.61, W * 0.02, H * 0.58, W * 0.02, H * 0.535)
      maskCtx.closePath()
      maskCtx.fill()

      // Subtract feathered palm cluster in lower-left corner so palm fronds remain razor sharp
      maskCtx.globalCompositeOperation = 'destination-out'
      const palmCut = maskCtx.createRadialGradient(
        W * 0.09,
        H * 0.87,
        W * 0.03,
        W * 0.11,
        H * 0.84,
        W * 0.17,
      )
      palmCut.addColorStop(0, 'rgba(0,0,0,1)')
      palmCut.addColorStop(0.65, 'rgba(0,0,0,0.85)')
      palmCut.addColorStop(1, 'rgba(0,0,0,0)')
      maskCtx.fillStyle = palmCut
      maskCtx.fillRect(0, H * 0.58, W * 0.32, H * 0.42)
      maskCtx.restore()

      const img = new Image()
      img.decoding = 'async'

      const startY = Math.floor(H * 0.52)
      const bandH = H - startY
      const sliceH = 2

      const renderFrame = (now: number) => {
        if (cancelled) return
        if (!pausedRef.current && now - lastFrame >= 32) {
          lastFrame = now
          const t = now * 0.001

          workCtx.clearRect(0, startY, W, bandH)

          // Perspective-scaled subtle horizontal wave displacement directly from artwork water
          for (let y = startY; y < H; y += sliceH) {
            const depth = (y - startY) / bandH // 0 at horizon -> 1 near foreground
            const amp = 0.6 + depth * 2.2
            const dx =
              Math.sin(y * 0.22 - t * 1.45) * amp +
              Math.cos(y * 0.09 + t * 0.85) * (amp * 0.45)
            const dy = Math.sin(y * 0.16 - t * 1.1) * (0.25 + depth * 0.4)
            workCtx.drawImage(srcCanvas, 0, y, W, sliceH, dx, y + dy, W, sliceH)
          }

          // Feathered mask clips displaced water seamlessly back into bay contour
          workCtx.globalCompositeOperation = 'destination-in'
          workCtx.drawImage(maskCanvas, 0, 0)
          workCtx.globalCompositeOperation = 'source-over'

          ctx.clearRect(0, 0, W, H)
          ctx.drawImage(workCanvas, 0, 0)
        }
        rafId = window.requestAnimationFrame(renderFrame)
      }

      const startLoop = () => {
        if (cancelled || rafId) return
        srcCtx.drawImage(img, 0, 0, W, H)
        rafId = window.requestAnimationFrame(renderFrame)
      }

      img.onload = startLoop
      img.src = src
      if (img.complete && img.naturalWidth > 0) {
        startLoop()
      }

      return () => {
        cancelled = true
        if (rafId) window.cancelAnimationFrame(rafId)
      }
    }, [src, active])

    if (!active) return null

    return (
      <canvas
        ref={canvasRef}
        width={W}
        height={H}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-92"
      />
    )
  },
)
