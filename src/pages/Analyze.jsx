import Motif from '../components/Motif'

const Analyze = () => {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-serif font-bold text-kolam-gold mb-2">
          Analyze Kolam
        </h1>
        <p className="text-lg text-kolam-cream/85">
          Coming soon: symmetry maps, motif extraction, and cultural narratives
        </p>
      </div>

      <Motif className="mb-8" />

      <div className="grid md:grid-cols-3 gap-6">
        <div className="card p-6">
          <h3 className="text-xl font-serif font-semibold text-kolam-gold mb-2">Symmetry</h3>
          <p className="text-sm text-kolam-cream/85">Detect axes, rotations, and reflective balance.</p>
        </div>
        <div className="card p-6">
          <h3 className="text-xl font-serif font-semibold text-kolam-gold mb-2">Topology</h3>
          <p className="text-sm text-kolam-cream/85">Trace continuous paths and crossings.</p>
        </div>
        <div className="card p-6">
          <h3 className="text-xl font-serif font-semibold text-kolam-gold mb-2">Cultural Notes</h3>
          <p className="text-sm text-kolam-cream/85">Stories, symbolism, and regional styles.</p>
        </div>
      </div>
    </div>
  )
}

export default Analyze

