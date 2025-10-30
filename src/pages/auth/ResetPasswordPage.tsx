import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import FormInput from '@components/FormInput'
import * as Auth from '@api/auth'

const PASSWORD_POLICY = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-={}\[\]|;:'\",.<>\/?]).{8,}$/
const schema = z.object({
  email: z.string().email(),
  code: z.string().length(6, 'Código de 6 dígitos'),
  newPassword: z.string().regex(PASSWORD_POLICY, 'Mínimo 8, 1 mayúscula, 1 número y 1 carácter especial')
})

export default function ResetPasswordPage() {
  const params = new URLSearchParams(window.location.search)
  const emailPrefill = params.get('email') || ''
  const { register, handleSubmit, formState: { errors } } = useForm<{email: string; code: string; newPassword: string}>({
    resolver: zodResolver(schema),
    defaultValues: { email: emailPrefill }
  })
  const onSubmit = async (v: any) => {
    await Auth.resetPassword(v.email, v.code, v.newPassword)
    alert('Contraseña actualizada. Ya puedes iniciar sesión.')
    window.location.href = '/login'
  }
  return (
    <div className="max-w-md mx-auto card p-6 space-y-4">
      <h1 className="h1">Restablecer contraseña</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <FormInput label="Correo" error={errors.email}><input className="input" type="email" {...register('email')} /></FormInput>
        <FormInput label="Código (6 dígitos)" error={errors.code}><input className="input" {...register('code')} /></FormInput>
        <FormInput label="Nueva contraseña" error={errors.newPassword}><input className="input" type="password" {...register('newPassword')} /></FormInput>
        <button className="btn btn-primary w-full">Actualizar</button>
      </form>
    </div>
  )
}
