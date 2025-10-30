import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import FormInput from '@components/FormInput'
import * as Auth from '@api/auth'

const schema = z.object({ email: z.string().email() })

export default function ForgotPasswordPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<{email: string}>({ resolver: zodResolver(schema) })
  const onSubmit = async (v: { email: string }) => {
    await Auth.forgotPassword(v.email)
    alert('Te enviamos un código de verificación (válido 15 min). Revisa tu correo.')
    window.location.href = `/reset?email=${encodeURIComponent(v.email)}`
  }
  return (
    <div className="max-w-md mx-auto card p-6 space-y-4">
      <h1 className="h1">Recuperar contraseña</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <FormInput label="Correo" error={errors.email}>
          <input className="input" type="email" {...register('email')} />
        </FormInput>
        <button className="btn btn-primary w-full">Enviar código</button>
      </form>
    </div>
  )
}
