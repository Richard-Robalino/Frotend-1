import { FieldError } from 'react-hook-form'

export default function FormInput({ label, error, children }: { label?: string; error?: FieldError; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      {label && <label className="label">{label}</label>}
      {children}
      {error && <p className="text-sm text-red-600">{error.message}</p>}
    </div>
  )
}
