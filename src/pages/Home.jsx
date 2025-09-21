import { Link } from 'react-router-dom'
import Motif from '../components/Motif'
import AnimatedRangoliBg from '../components/AnimatedRangoliBg'
import MandalaDivider from '../components/MandalaDivider'

const Home = () => {
  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <section className="relative overflow-hidden text-center py-20 section rounded-3xl bg-kolam-deepViolet border border-kolam-purple/40 shadow-xl" style={{boxShadow:'0 0 40px rgba(242,193,78,0.08)'}}>
        <AnimatedRangoliBg />
        <div className="relative mb-8">
          <h1 className="text-5xl md:text-6xl font-serif font-bold text-kolam-gold mb-6 drop-shadow-sm">
            Kolam Design Analyzer
          </h1>
          <p className="text-xl md:text-2xl text-kolam-cream/90 font-serif italic mb-8 max-w-3xl mx-auto">
            “Where tradition meets algorithm, and every dot becomes a story.”
          </p>
        </div>
        
        <div className="relative mb-12">
          <Link to="/upload" className="btn-primary text-lg px-10 py-4 shadow-lg" style={{boxShadow:'0 0 0 3px rgba(242,193,78,0.25), 0 0 24px rgba(242,193,78,0.25)'}}>
            Get Started
          </Link>
        </div>
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-24 h-24 opacity-80 animate-spin-slow">
          <Motif />
        </div>
      </section>

      {/* About Kolam Section */}
      <MandalaDivider className="my-12" />
      <section className="py-16 section">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-serif font-semibold text-kolam-gold mb-6">
              The Art of Kolam
            </h2>
            <div className="space-y-4 text-kolam-cream leading-relaxed">
              <p>
                Kolam is a traditional Indian art form of drawing patterns using rice flour, 
                chalk, or colored powders. These intricate geometric designs are created 
                daily at the entrance of homes, serving as both decoration and spiritual 
                significance.
              </p>
              <p>
                Each pattern tells a story, carries cultural meaning, and represents the 
                harmony between mathematical precision and artistic expression. From simple 
                dots and lines to complex mandala-like structures, Kolam designs embody 
                centuries of wisdom and creativity.
              </p>
              <p>
                Our analyzer helps you explore this beautiful tradition through modern 
                technology, allowing you to create, analyze, and learn from these 
                timeless patterns.
              </p>
            </div>
          </div>
          
          <div className="relative">
            <div className="card p-8 text-center animate-scale-in">
              <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-kolam-turmeric to-kolam-indigo rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h3 className="text-xl font-serif font-semibold text-kolam-gold mb-3">
                Cultural Heritage
              </h3>
              <p className="text-kolam-cream/80">
                Preserving and celebrating the beauty of traditional Indian art forms
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 section">
        <h2 className="text-3xl font-serif font-semibold text-kolam-gold text-center mb-12">
          Explore Kolam Design
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card p-6 text-center animate-fade-in">
            <div className="w-16 h-16 mx-auto mb-4 bg-kolam-turmeric rounded-full flex items-center justify-center shadow-[0_0_16px_rgba(242,193,78,0.35)]">
              <svg className="w-8 h-8 text-kolam-nightMaroon" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-kolam-gold mb-3">Upload & Analyze</h3>
            <p className="text-kolam-cream/85 text-sm">
              Upload your Kolam images and discover their mathematical patterns and cultural significance.
            </p>
          </div>
          
          <div className="card p-6 text-center animate-fade-in" style={{animationDelay: '80ms'}}>
            <div className="w-16 h-16 mx-auto mb-4 bg-kolam-indigo rounded-full flex items-center justify-center shadow-[0_0_16px_rgba(59,76,155,0.35)]">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4M12,6A6,6 0 0,0 6,12A6,6 0 0,0 12,18A6,6 0 0,0 18,12A6,6 0 0,0 12,6M12,8A4,4 0 0,1 16,12A4,4 0 0,1 12,16A4,4 0 0,1 8,12A4,4 0 0,1 12,8Z"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-kolam-gold mb-3">Create & Design</h3>
            <p className="text-kolam-cream/85 text-sm">
              Use our interactive canvas to create your own Kolam patterns with precision tools.
            </p>
          </div>
          
          <div className="card p-6 text-center animate-fade-in" style={{animationDelay: '160ms'}}>
            <div className="w-16 h-16 mx-auto mb-4 bg-kolam-maroon rounded-full flex items-center justify-center shadow-[0_0_16px_rgba(122,47,47,0.35)]">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path d="M12,3L1,9L12,15L21,10.09V17H23V9M5,13.18V17.18L12,21L19,17.18V13.18L12,17L5,13.18Z"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-kolam-gold mb-3">Learn & Discover</h3>
            <p className="text-kolam-cream/85 text-sm">
              Explore the rich history and techniques behind traditional Kolam art forms.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

