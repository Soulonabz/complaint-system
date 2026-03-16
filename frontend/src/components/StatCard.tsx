import { type LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
}

export default function StatCard({ title, value, icon: Icon }: StatCardProps) {
  return (
    <div className="rounded-xl bg-primary-dark p-5 shadow-card flex flex-col gap-3">
      <span className="text-white/90 text-sm font-medium">{title}</span>
      <div className="flex items-center justify-between">
        <span className="text-2xl sm:text-3xl font-bold text-white">{value}</span>
        <Icon className="h-10 w-10 text-white/90 shrink-0" />
      </div>
    </div>
  )
}
