import { useEffect, useMemo, useRef, useState } from 'react'
import { Stage, Layer, Line, Circle, Group } from 'react-konva'
import ColorPalette from '../components/ColorPalette'

const Canvas = () => {
  const [lines, setLines] = useState([])
  const [dots, setDots] = useState([])
  const [isDrawing, setIsDrawing] = useState(false)
  const [tool, setTool] = useState('line')
  const [showGrid, setShowGrid] = useState(true)
  const [gridSize, setGridSize] = useState(40)
  const [color, setColor] = useState('#7A2F2F')
  const [symmetry, setSymmetry] = useState('none') // none | v | h | r4
  const [history, setHistory] = useState([])
  const [redoStack, setRedoStack] = useState([])
  const [size, setSize] = useState({ width: 800, height: 600 })
  const containerRef = useRef(null)
  const stageRef = useRef()

  useEffect(() => {
    const handle = () => {
      if (!containerRef.current) return
      const w = containerRef.current.offsetWidth
      const h = Math.min(0.75 * w, 700)
      setSize({ width: w, height: h })
    }
    handle()
    window.addEventListener('resize', handle)
    return () => window.removeEventListener('resize', handle)
  }, [])

  const snap = (n) => Math.round(n / gridSize) * gridSize

  const pushHistory = (action) => {
    setHistory((h) => [...h, action])
    setRedoStack([])
  }

  const handleMouseDown = (e) => {
    const pos = e.target.getStage().getPointerPosition()
    const x = snap(pos.x)
    const y = snap(pos.y)
    if (tool === 'line') {
      setIsDrawing(true)
      setLines((prev) => [...prev, { points: [x, y], color }])
      pushHistory({ type: 'line-start' })
    } else if (tool === 'dot') {
      const dot = { x, y, id: Date.now() }
      setDots((prev) => [...prev, dot])
      pushHistory({ type: 'add-dot', dot })
    }
  }

  const handleMouseMove = (e) => {
    if (!isDrawing || tool !== 'line') return
    const stage = e.target.getStage()
    const point = stage.getPointerPosition()
    const x = snap(point.x)
    const y = snap(point.y)
    const lastLine = lines[lines.length - 1]
    if (lastLine) {
      lastLine.points = lastLine.points.concat([x, y])
      setLines([...lines])
    }
  }

  const handleMouseUp = () => {
    if (isDrawing) pushHistory({ type: 'line-end' })
    setIsDrawing(false)
  }

  const clearCanvas = () => {
    setLines([])
    setDots([])
  }

  const undoLast = () => {
    setHistory((h) => {
      if (h.length === 0) return h
      const newH = [...h]
      const last = newH.pop()
      setRedoStack((r) => [...r, last])
      if (last.type === 'add-dot') {
        setDots((d) => d.filter((dd) => dd.id !== last.dot.id))
      } else if (last.type === 'line-end' || last.type === 'line-start') {
        setLines((l) => l.slice(0, -1))
      }
      return newH
    })
  }

  const redo = () => {
    setRedoStack((r) => {
      if (r.length === 0) return r
      const newR = [...r]
      const action = newR.pop()
      if (action.type === 'add-dot') {
        setDots((d) => [...d, action.dot])
      } else if (action.type === 'line-end') {
        // cannot reconstruct intermediate points, kept simple
      }
      setHistory((h) => [...h, action])
      return newR
    })
  }

  const mirroredPoints = (pts, mode) => {
    if (mode === 'none') return [pts]
    const sets = [pts]
    const w = size.width
    const h = size.height
    if (mode === 'v' || mode === 'r4') {
      const v = pts.map((v, i) => (i % 2 === 0 ? w - v : v))
      sets.push(v)
    }
    if (mode === 'h' || mode === 'r4') {
      const hor = pts.map((v, i) => (i % 2 === 1 ? h - v : v))
      sets.push(hor)
    }
    if (mode === 'r4') {
      const both = pts.map((v, i) => (i % 2 === 0 ? w - v : h - v))
      sets.push(both)
    }
    return sets
  }

  const exportPNG = () => {
    const uri = stageRef.current.toDataURL({ pixelRatio: 2 })
    const a = document.createElement('a')
    a.href = uri
    a.download = 'kolam.png'
    a.click()
  }

  const exportSVG = () => {
    // basic SVG export of dots and lines
    const svgLines = lines
      .map((l) => `<polyline fill="none" stroke="${l.color}" stroke-width="3" points="${l.points.join(',')}" />`)
      .join('')
    const svgDots = dots
      .map((d) => `<circle cx="${d.x}" cy="${d.y}" r="4" fill="#7A2F2F" />`)
      .join('')
    const svg = `<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="${size.width}" height="${size.height}">${svgLines}${svgDots}</svg>`
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'kolam.svg'
    a.click()
    URL.revokeObjectURL(url)
  }

  // Simple animation playback: reveal lines sequentially
  const [isAnimating, setIsAnimating] = useState(false)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    if (!isAnimating) return
    const total = lines.reduce((sum, l) => sum + l.points.length, 0)
    let current = 0
    const id = setInterval(() => {
      current += 8
      const p = Math.min(current / total, 1)
      setProgress(p)
      if (p >= 1) {
        clearInterval(id)
        setIsAnimating(false)
      }
    }, 30)
    return () => clearInterval(id)
  }, [isAnimating])

  const getTruncatedPoints = (pts) => {
    if (!isAnimating) return pts
    const count = Math.max(2, Math.floor(pts.length * progress))
    return pts.slice(0, count)
  }

  return (
    <div className="max-w-7xl mx-auto section">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-serif font-bold text-kolam-gold mb-4">
          Kolam Design Canvas
        </h1>
        <p className="text-lg text-kolam-cream/85 max-w-2xl mx-auto">
          Create your own Kolam patterns using dots and lines. Start with dots as your foundation, then connect them with beautiful curves.
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Tools Panel */}
        <div className="card p-6 animate-scale-in">
          <h2 className="text-xl font-serif font-semibold text-kolam-dark mb-6">
            Tools
          </h2>
          
          <div className="space-y-4">
            {/* Tool Selection */}
            <div>
              <label className="block text-sm font-medium text-kolam-dark mb-2">
                Drawing Tool
              </label>
              <div className="space-y-2">
                <button
                  onClick={() => setTool('dot')}
                  className={`w-full p-3 rounded-lg border-2 transition-colors ${
                    tool === 'dot'
                      ? 'border-kolam-primary bg-kolam-primary/10 text-kolam-primary'
                      : 'border-kolam-light hover:border-kolam-secondary text-kolam-dark'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-current rounded-full"></div>
                    <span>Place Dots</span>
                  </div>
                </button>
                
                <button
                  onClick={() => setTool('line')}
                  className={`w-full p-3 rounded-lg border-2 transition-colors ${
                    tool === 'line'
                      ? 'border-kolam-maroon bg-kolam-maroon/10 text-kolam-maroon'
                      : 'border-kolam-sand hover:border-kolam-turmeric text-kolam-cream'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M3,17.25V21H6.75L17.81,9.94L14.06,6.19L3,17.25M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.13L18.87,8.88L20.71,7.04Z"/>
                    </svg>
                    <span>Draw Lines</span>
                  </div>
                </button>
              </div>
            </div>

            {/* Symmetry */}
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Symmetry</label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { key: 'none', label: 'None' },
                  { key: 'v', label: 'Vertical' },
                  { key: 'h', label: 'Horizontal' },
                  { key: 'r4', label: 'Radial' },
                ].map((s) => (
                  <button
                    key={s.key}
                    onClick={() => setSymmetry(s.key)}
                    className={`text-sm py-2 rounded-lg border ${
                      symmetry === s.key ? 'border-kolam-indigo text-kolam-indigo' : 'border-kolam-sand'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid Toggle */}
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-ink">Show Grid</label>
              <input type="checkbox" checked={showGrid} onChange={(e) => setShowGrid(e.target.checked)} />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink mb-1">Grid Size</label>
              <input type="range" min={20} max={80} step={5} value={gridSize} onChange={(e) => setGridSize(parseInt(e.target.value))} className="w-full" />
            </div>

            {/* Color Picker */}
            <div>
              <label className="block text-sm font-medium text-ink mb-2">Colors</label>
              <ColorPalette value={color} onChange={setColor} />
            </div>

            {/* Actions */}
            <div className="space-y-2">
              <button
                onClick={undoLast}
                className="w-full btn-secondary text-sm"
                disabled={lines.length === 0 && dots.length === 0}
              >
                Undo Last
              </button>
              <button
                onClick={redo}
                className="w-full btn-secondary text-sm"
                disabled={redoStack.length === 0}
              >
                Redo
              </button>
              
              <button
                onClick={clearCanvas}
                className="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                Clear All
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={exportPNG} className="btn-primary text-sm">Save PNG</button>
                <button onClick={exportSVG} className="btn-secondary text-sm">Save SVG</button>
              </div>
            </div>

            {/* Stats */}
            <div className="pt-4 border-t border-kolam-light">
              <div className="text-sm text-kolam-accent space-y-1">
                <div>Dots: {dots.length}</div>
                <div>Lines: {lines.length}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Canvas Area */}
        <div className="lg:col-span-3" ref={containerRef}>
          <div className="card p-6">
            <div className="bg-kolam-nightMaroon/60 rounded-lg shadow-inner border border-kolam-purple/50">
              <Stage
                width={size.width - 48}
                height={size.height}
                onMouseDown={handleMouseDown}
                onMousemove={handleMouseMove}
                onMouseup={handleMouseUp}
                ref={stageRef}
                className="mx-auto"
              >
                <Layer>
                  {/* Grid Background */}
                  {showGrid && (
                    <Group>
                      {Array.from({ length: Math.ceil((size.width - 48) / gridSize) + 1 }, (_, i) => (
                        <Line key={`v-${i}`} points={[i * gridSize, 0, i * gridSize, size.height]} stroke="#4b5563" strokeWidth={1} />
                      ))}
                      {Array.from({ length: Math.ceil(size.height / gridSize) + 1 }, (_, i) => (
                        <Line key={`h-${i}`} points={[0, i * gridSize, size.width - 48, i * gridSize]} stroke="#4b5563" strokeWidth={1} />
                      ))}
                    </Group>
                  )}
                  
                  {/* Dots */}
                  {dots.map((dot) => (
                    <Circle
                      key={dot.id}
                      x={dot.x}
                      y={dot.y}
                      radius={5}
                      fill={color}
                      draggable
                      onDragEnd={(e) => {
                        const nx = snap(e.target.x())
                        const ny = snap(e.target.y())
                        setDots((d) => d.map((dd) => (dd.id === dot.id ? { ...dd, x: nx, y: ny } : dd)))
                      }}
                    />
                  ))}
                  
                  {/* Lines */}
                  {lines.map((line, i) => (
                    <Group key={i}>
                      {mirroredPoints(line.points, symmetry).map((pts, idx) => (
                        <Line
                          key={idx}
                          points={getTruncatedPoints(pts)}
                          stroke={line.color}
                          strokeWidth={3}
                          lineCap="round"
                          lineJoin="round"
                          tension={0.4}
                          bezier={false}
                        />
                      ))}
                    </Group>
                  ))}
                </Layer>
              </Stage>
            </div>
            
            <div className="mt-4 text-center">
              <p className="text-sm text-ink/70">
                Every dot is a story, every line a tradition. Click to place dots; click and drag to draw.
              </p>
              <div className="mt-2 flex items-center justify-center gap-2">
                <button onClick={() => setIsAnimating(true)} className="btn-primary text-sm">Animate Drawing</button>
                {isAnimating && (
                  <span className="text-xs text-ink/60">Weaving patterns... {(progress * 100).toFixed(0)}%</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-8 card p-6">
        <h3 className="text-xl font-serif font-semibold text-kolam-dark mb-4">
          Kolam Drawing Tips
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-kolam-dark mb-2">Traditional Approach</h4>
            <ul className="text-sm text-kolam-accent space-y-1">
              <li>• Start by placing dots in a grid pattern</li>
              <li>• Connect dots with smooth, flowing curves</li>
              <li>• Maintain symmetry and balance</li>
              <li>• Use geometric patterns as your foundation</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-kolam-dark mb-2">Design Principles</h4>
            <ul className="text-sm text-kolam-accent space-y-1">
              <li>• Create radial patterns from the center</li>
              <li>• Use repetition for visual harmony</li>
              <li>• Balance complexity with simplicity</li>
              <li>• Let your creativity flow naturally</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Canvas

