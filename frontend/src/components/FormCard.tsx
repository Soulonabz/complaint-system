import { type ReactNode } from 'react'
import { type LucideIcon } from 'lucide-react'

interface FormCardProps {
  title: string
  icon?: LucideIcon
  children: ReactNode
  className?: string
}

export default function FormCard({ title, icon: Icon, children, className = '' }: FormCardProps) {
  return (
    <div
      className={`overflow-hidden rounded-2xl shadow-card ${className}`}
    >
      <div className="flex items-center gap-2 bg-primary-dark-header px-6 py-4">
        {Icon && <Icon className="h-6 w-6 text-white shrink-0" />}
        <h2 className="text-lg font-semibold text-white">{title}</h2>
      </div>
      <div className="bg-accent-brown-form p-6">{children}</div>
    </div>
  )
}
