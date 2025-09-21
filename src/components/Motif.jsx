const Motif = ({ className = '' }) => {
  return (
    <div className={`w-full flex justify-center ${className}`} aria-hidden>
      <svg className="motif-stroke" width="320" height="40" viewBox="0 0 320 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g opacity="0.8">
          <defs>
            <linearGradient id="g1" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#D6A400" />
              <stop offset="100%" stopColor="#3B4C9B" />
            </linearGradient>
          </defs>
          {/* Dot grid */}
          {Array.from({ length: 16 }, (_, i) => (
            <circle key={`d-${i}`} cx={10 + i * 20} cy={10} r={1.5} fill="#E9DFC9" />
          ))}
          {Array.from({ length: 16 }, (_, i) => (
            <circle key={`d2-${i}`} cx={10 + i * 20} cy={30} r={1.5} fill="#E9DFC9" />
          ))}
          {/* Symmetric loops */}
          <path d="M20 20 C 40 0, 80 0, 100 20 C 80 40, 40 40, 20 20 Z" stroke="url(#g1)" strokeWidth="1.5" fill="none" />
          <path d="M120 20 C 140 0, 180 0, 200 20 C 180 40, 140 40, 120 20 Z" stroke="url(#g1)" strokeWidth="1.5" fill="none" />
          <path d="M220 20 C 240 0, 280 0, 300 20 C 280 40, 240 40, 220 20 Z" stroke="url(#g1)" strokeWidth="1.5" fill="none" />
        </g>
      </svg>
    </div>
  )
}

export default Motif

