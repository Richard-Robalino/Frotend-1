import { useAuth } from '@contexts/AuthContext'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import FormInput from '@components/FormInput'
import GoogleLoginButton from './GoogleLoginButton'
import { useNavigate } from 'react-router-dom'

const schema = z.object({
  email: z.string().email({ message: 'Correo inválido' }),
  password: z.string().min(1, 'Necesitas tu contraseña')
})

type Values = z.infer<typeof schema>

export default function LoginPage() {
  const { login } = useAuth()
  const nav = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema) })

  async function onSubmit(values: Values) {
    await login(values.email, values.password)
    nav('/')
  }

  return (
    <div className="max-w-md mx-auto card p-6 space-y-4">
      <h1 className="h1">Iniciar sesión</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
        <FormInput label="Correo" error={errors.email}>
          <input className="input" type="email" {...register('email')} />
        </FormInput>
        <FormInput label="Contraseña" error={errors.password}>
          <input className="input" type="password" {...register('password')} />
        </FormInput>
        <button className="btn btn-primary w-full" type="submit">Entrar</button>
      </form>
      <div className="text-center">
        <a className="link" href="/forgot">¿Olvidaste tu contraseña?</a>
      </div>
      <GoogleLoginButton />
    </div>
  )
}
