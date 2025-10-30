import { useAuth } from '@contexts/AuthContext'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import FormInput from '@components/FormInput'
import { useNavigate } from 'react-router-dom'

const PASSWORD_POLICY = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-={}\[\]|;:'\",.<>\/?]).{8,}$/

const schema = z.object({
  nombre: z.string().min(2),
  apellido: z.string().min(2),
  cedula: z.string().min(8),
  telefono: z.string().optional(),
  genero: z.enum(['M','F','O']).optional(),
  email: z.string().email(),
  password: z.string().regex(PASSWORD_POLICY, 'Mínimo 8, 1 mayúscula, 1 número y 1 carácter especial')
})

type Values = z.infer<typeof schema>

export default function RegisterPage() {
  const { register: doRegister } = useAuth()
  const nav = useNavigate()
  const { register, handleSubmit, formState: { errors } } = useForm<Values>({ resolver: zodResolver(schema) })

  async function onSubmit(values: Values) {
    await doRegister(values)
    nav('/login')
  }

  return (
    <div className="max-w-lg mx-auto card p-6 space-y-4">
      <h1 className="h1">Crear cuenta (Cliente)</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="grid md:grid-cols-2 gap-3">
        <FormInput label="Nombre" error={errors.nombre}><input className="input" {...register('nombre')} /></FormInput>
        <FormInput label="Apellido" error={errors.apellido}><input className="input" {...register('apellido')} /></FormInput>
        <FormInput label="Cédula" error={errors.cedula}><input className="input" {...register('cedula')} /></FormInput>
        <FormInput label="Teléfono" error={errors.telefono}><input className="input" {...register('telefono')} /></FormInput>
        <FormInput label="Género" error={errors.genero}>
          <select className="input" {...register('genero')}>
            <option value="">Seleccione</option>
            <option value="M">Masculino</option>
            <option value="F">Femenino</option>
            <option value="O">Otro</option>
          </select>
        </FormInput>
        <FormInput label="Correo" error={errors.email}><input className="input" type="email" {...register('email')} /></FormInput>
        <FormInput label="Contraseña" error={errors.password}><input className="input" type="password" {...register('password')} /></FormInput>
        <div className="md:col-span-2">
          <button className="btn btn-primary w-full">Crear cuenta</button>
        </div>
      </form>
    </div>
  )
}
