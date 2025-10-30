export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="container-xy py-6 text-sm text-gray-600 flex items-center justify-between">
        <p>© {new Date().getFullYear()} Lina Hernández Peluquería</p>
        <p>Hecho con React + TypeScript + Vite</p>
      </div>
    </footer>
  )
}
