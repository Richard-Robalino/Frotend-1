export default function DateFilters({ value, onChange }: { value: { day?: string; month?: string; year?: string }, onChange: (v: any) => void }) {
  return (
    <div className="flex gap-2 items-end">
      <div>
        <label className="label">Día</label>
        <input type="date" className="input" value={value.day || ''} onChange={e => onChange({ ...value, day: e.target.value })} />
      </div>
      <div>
        <label className="label">Mes</label>
        <input type="month" className="input" value={value.month || ''} onChange={e => onChange({ ...value, month: e.target.value })} />
      </div>
      <div>
        <label className="label">Año</label>
        <input type="number" className="input" placeholder="YYYY" value={value.year || ''} onChange={e => onChange({ ...value, year: e.target.value })} />
      </div>
    </div>
  )
}
