const AnimatedRangoliBg = ({ className = '' }) => {
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`} aria-hidden>
      <svg className="w-full h-full" viewBox="0 0 1200 600" xmlns="http://www.w3.org/2000/svg" fill="none">
        <defs>
          <linearGradient id="festive" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#F2C14E" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#F2C14E" />
          </linearGradient>
        </defs>
        <g opacity="0.45" stroke="url(#festive)" strokeWidth="2" className="motif-stroke">
          <path d="M100 300 C 200 100, 400 100, 500 300 C 400 500, 200 500, 100 300 Z"/>
          <path d="M700 300 C 800 120, 1000 120, 1100 300 C 1000 480, 800 480, 700 300 Z"/>
          <circle cx="300" cy="300" r="60" />
          <circle cx="900" cy="300" r="60" />
        </g>
      </svg>
    </div>
  )
}

export default AnimatedRangoliBg

