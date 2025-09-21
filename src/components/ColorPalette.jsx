const DEFAULT_COLORS = [
  { key: 'maroon', value: '#7A2F2F' },
  { key: 'turmeric', value: '#D6A400' },
  { key: 'indigo', value: '#3B4C9B' },
  { key: 'cream', value: '#F7F2EA' },
  { key: 'sand', value: '#E9DFC9' },
]

const ColorPalette = ({ value, onChange }) => {
  return (
    <div className="flex items-center gap-3">
      {DEFAULT_COLORS.map((c) => (
        <button
          key={c.key}
          onClick={() => onChange(c.value)}
          className={`w-7 h-7 rounded-full border-2 ${
            value === c.value ? 'border-kolam-maroon scale-105' : 'border-kolam-sand'
          } transition-transform`}
          style={{ backgroundColor: c.value }}
          aria-label={`Choose ${c.key} color`}
        />
      ))}
    </div>
  )
}

export default ColorPalette

