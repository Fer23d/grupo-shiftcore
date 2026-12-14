import { useEffect, useRef, useState } from 'react'

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Rede de partículas conectadas que reage ao mouse. Pausa fora da tela e para quem prefere menos movimento.
export function NetworkCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    if (!canvas || !parent || prefersReducedMotion()) {
      return undefined
    }

    const context = canvas.getContext('2d')
    const pointer = { x: -9999, y: -9999 }
    let width = 0
    let height = 0
    let nodes = []
    let frame = 0
    let running = true
    let visible = true

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      width = parent.clientWidth
      height = parent.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(ratio, 0, 0, ratio, 0, 0)

      const count = Math.min(90, Math.round((width * height) / 16000))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        hot: Math.random() < 0.18,
      }))
    }

    function draw() {
      frame = window.requestAnimationFrame(draw)
      if (!visible || document.hidden) {
        return
      }

      context.clearRect(0, 0, width, height)
      const link = 130

      for (const node of nodes) {
        node.x += node.vx
        node.y += node.vy
        if (node.x < 0 || node.x > width) node.vx *= -1
        if (node.y < 0 || node.y > height) node.vy *= -1

        const dx = node.x - pointer.x
        const dy = node.y - pointer.y
        const distance = Math.hypot(dx, dy)
        if (distance < 140 && distance > 0) {
          node.x += (dx / distance) * 1.4
          node.y += (dy / distance) * 1.4
        }
      }

      for (let i = 0; i < nodes.length; i += 1) {
        for (let j = i + 1; j < nodes.length; j += 1) {
          const distance = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y)
          if (distance < link) {
            const alpha = (1 - distance / link) * 0.32
            context.strokeStyle = nodes[i].hot || nodes[j].hot ? `rgba(255,150,60,${alpha})` : `rgba(88,144,255,${alpha})`
            context.lineWidth = 1
            context.beginPath()
            context.moveTo(nodes[i].x, nodes[i].y)
            context.lineTo(nodes[j].x, nodes[j].y)
            context.stroke()
          }
        }

        const toPointer = Math.hypot(nodes[i].x - pointer.x, nodes[i].y - pointer.y)
        if (toPointer < 170) {
          context.strokeStyle = `rgba(120,200,255,${(1 - toPointer / 170) * 0.5})`
          context.beginPath()
          context.moveTo(nodes[i].x, nodes[i].y)
          context.lineTo(pointer.x, pointer.y)
          context.stroke()
        }
      }

      for (const node of nodes) {
        context.fillStyle = node.hot ? 'rgba(255,160,70,0.95)' : 'rgba(150,190,255,0.85)'
        context.beginPath()
        context.arc(node.x, node.y, node.hot ? 2.2 : 1.6, 0, Math.PI * 2)
        context.fill()
      }
    }

    function onMove(event) {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
    }

    function onLeave() {
      pointer.x = -9999
      pointer.y = -9999
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(parent)

    resize()
    draw()
    window.addEventListener('resize', resize)
    parent.addEventListener('pointermove', onMove)
    parent.addEventListener('pointerleave', onLeave)

    return () => {
      running = false
      window.cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      parent.removeEventListener('pointermove', onMove)
      parent.removeEventListener('pointerleave', onLeave)
      void running
    }
  }, [])

  return <canvas ref={canvasRef} className="network-canvas" aria-hidden="true" />
}

// Barra fina no topo que mostra o progresso da leitura da página.
export function ScrollProgressBar() {
  return <div className="scroll-progress" aria-hidden="true" />
}

// Luz que acompanha o cursor dentro de cards, painéis e artigos.
export function useCardSpotlight() {
  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) {
      return undefined
    }

    const selector = '.category-card, .product-entry, .catalog-entry, .blog-card, .product-about, .tech-stat'

    function onMove(event) {
      const card = event.target.closest?.(selector)
      if (!card) {
        return
      }
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      card.style.setProperty('--my', `${event.clientY - rect.top}px`)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])
}

// Número que sobe de 0 até o valor quando aparece na tela.
export function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const [value, setValue] = useState(() => (prefersReducedMotion() ? to : 0))

  useEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion()) {
      return undefined
    }

    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        return
      }
      observer.disconnect()
      const start = performance.now()
      const duration = 1200

      function tick(now) {
        const progress = Math.min(1, (now - start) / duration)
        setValue(Math.round(to * (1 - (1 - progress) ** 3)))
        if (progress < 1) {
          frame = window.requestAnimationFrame(tick)
        }
      }

      frame = window.requestAnimationFrame(tick)
    })

    observer.observe(element)
    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frame)
    }
  }, [to])

  return <span ref={ref}>{value}{suffix}</span>
}
