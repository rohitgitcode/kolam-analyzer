const MandalaDivider = ({ className = '' }) => {
  return (
    <div className={`w-full ${className}`} aria-hidden>
      <svg className="w-full h-10" viewBox="0 0 1200 80" xmlns="http://www.w3.org/2000/svg" fill="none">
        <defs>
          <linearGradient id="divg" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#2E8B57" />
            <stop offset="50%" stopColor="#D6A400" />
            <stop offset="100%" stopColor="#5B2C83" />
          </linearGradient>
        </defs>
        <path d="M0 40 Q 100 10, 200 40 T 400 40 T 600 40 T 800 40 T 1000 40 T 1200 40" stroke="url(#divg)" strokeWidth="2" className="motif-stroke"/>
      </svg>
    </div>
  )
}

export default MandalaDivider


