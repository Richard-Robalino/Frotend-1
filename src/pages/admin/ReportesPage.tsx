import { useEffect, useRef, useState } from 'react'
import * as Reports from '@api/reports'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

export default function ReportesPage() {
  const [data, setData] = useState<any>(null)
  useEffect(() => { Reports.getSummaryReports().then(setData) }, [])

  function exportPDF() {
    const doc = new jsPDF()
    doc.text('Reportes - Lina Hernández Peluquería', 14, 16)
    autoTable(doc, { head: [['Servicio', 'Reservas']], body: (data?.topServices||[]).map((r:any)=>[r._id, r.count]) })
    autoTable(doc, { head: [['Estilista', 'Promedio', 'Conteo']], body: (data?.ratingsByStylist||[]).map((r:any)=>[r._id, r.avg?.toFixed(2), r.count]) })
    autoTable(doc, { head: [['Estado', 'Citas']], body: (data?.bookingsByStatus||[]).map((r:any)=>[r._id, r.count]) })
    autoTable(doc, { head: [['Mes', 'Total']], body: (data?.revenueByMonth||[]).map((r:any)=>[r._id, `$${r.total?.toFixed?.(2) ?? r.total}`]) })
    doc.save('reportes.pdf')
  }

  return (
    <div className="space-y-4">
      <h1 className="h1">Reportes</h1>
      {!data ? <p>Cargando...</p> : (
        <div className="card p-4 space-y-4">
          <div>
            <h3 className="h3">Servicios más solicitados</h3>
            <ul className="list-disc pl-6 text-gray-700">
              {data.topServices.map((r:any) => <li key={r._id}>{r._id}: {r.count}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="h3">Calificaciones por estilista</h3>
            <ul className="list-disc pl-6 text-gray-700">
              {data.ratingsByStylist.map((r:any) => <li key={r._id}>{r._id}: {r.avg?.toFixed(2)} ({r.count})</li>)}
            </ul>
          </div>
          <div>
            <h3 className="h3">Citas por estado</h3>
            <ul className="list-disc pl-6 text-gray-700">
              {data.bookingsByStatus.map((r:any) => <li key={r._id}>{r._id}: {r.count}</li>)}
            </ul>
          </div>
          <div>
            <h3 className="h3">Ingresos por mes</h3>
            <ul className="list-disc pl-6 text-gray-700">
              {data.revenueByMonth.map((r:any) => <li key={r._id}>{r._id}: ${r.total}</li>)}
            </ul>
          </div>
          <button className="btn btn-primary" onClick={exportPDF}>Descargar PDF</button>
        </div>
      )}
    </div>
  )
}
