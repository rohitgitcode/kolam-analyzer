import Motif from '../components/Motif'

const LearnMode = () => {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-serif font-bold text-kolam-gold mb-2">
          Learn Mode
        </h1>
        <p className="text-lg text-kolam-cream/85">Guided lessons and cultural context — coming soon</p>
      </div>

      <Motif className="mb-8" />

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-xl font-serif font-semibold text-kolam-gold mb-2">History</h3>
          <p className="text-sm text-kolam-cream/85">Origins, regional variations, and daily practice traditions.</p>
        </div>
        <div className="card p-6">
          <h3 className="text-xl font-serif font-semibold text-kolam-gold mb-2">Techniques</h3>
          <p className="text-sm text-kolam-cream/85">Dot grids, continuous lines, and symmetry strategies.</p>
        </div>
        <div className="card p-6">
          <h3 className="text-xl font-serif font-semibold text-kolam-gold mb-2">Mathematics</h3>
          <p className="text-sm text-kolam-cream/85">Graph theory, tiling, and transformations.</p>
        </div>
        <div className="card p-6">
          <h3 className="text-xl font-serif font-semibold text-kolam-gold mb-2">Practice</h3>
          <p className="text-sm text-kolam-cream/85">Step-by-step exercises with gradual complexity.</p>
        </div>
      </div>
    </div>
  )
}

export default LearnMode

