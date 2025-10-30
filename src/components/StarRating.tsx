export default function StarRating({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex gap-1">
      {[1,2,3,4,5].map(n => (
        <button key={n} onClick={() => onChange(n)} aria-label={`${n} estrellas`}>
          <span className={n <= value ? 'text-yellow-500' : 'text-gray-300'}>★</span>
        </button>
      ))}
    </div>
  )
}
