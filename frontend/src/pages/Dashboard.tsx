import { Link } from 'react-router-dom'
import { Plus, Upload, FileEdit, CircleCheck, XCircle, ChevronRight } from 'lucide-react'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'

const stats = [
  { title: 'Total Submitted', value: '12', icon: Upload },
  { title: 'In Review', value: '12', icon: FileEdit },
  { title: 'Resolved', value: '12', icon: CircleCheck },
  { title: 'Rejected', value: '12', icon: XCircle },
] as const

const tableRows = [
  { id: 'CMP 2026-0010', subject: 'Noise Issue', date: 'Feb 23, 2026', status: 'Resolved' as const },
  { id: 'CMP 2026-0009', subject: 'Water Leak', date: 'Feb 22, 2026', status: 'Rejected' as const },
  { id: 'CMP 2026-0008', subject: 'Parking', date: 'Feb 21, 2026', status: 'In Review' as const },
  { id: 'CMP 2026-0007', subject: 'Lighting', date: 'Feb 20, 2026', status: 'Resolved' as const },
]

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-light-beige">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link to="/submit-complaint">
            <Button icon={Plus}>Submit new Complaint</Button>
          </Link>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ title, value, icon }) => (
            <StatCard key={title} title={title} value={value} icon={icon} />
          ))}
        </div>

        <div className="overflow-hidden rounded-xl shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse">
              <thead>
                <tr className="bg-accent-brown">
                  <th className="px-4 py-3 text-left text-sm font-semibold text-white">
                    Tracking ID
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-white">
                    Subject
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-white">
                    Date
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-white">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-white">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, i) => (
                  <tr
                    key={row.id}
                    className={`bg-table-row ${i < tableRows.length - 1 ? 'border-b border-table-row/80' : ''}`}
                  >
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{row.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{row.subject}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{row.date}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        to={`/track/${encodeURIComponent(row.id)}`}
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary-dark hover:text-accent-brown"
                      >
                        View <ChevronRight className="h-4 w-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
