export type StatusBadgeStatus = 'Resolved' | 'Rejected' | 'In Review' | 'Pending' | 'Submitted'

const statusStyles: Record<StatusBadgeStatus, string> = {
  Resolved: 'bg-status-resolved text-white',
  Rejected: 'bg-status-rejected text-white',
  'In Review': 'bg-status-in-review text-gray-900',
  Pending: 'bg-gray-500 text-white',
  Submitted: 'bg-primary-dark text-white',
}

interface StatusBadgeProps {
  status: StatusBadgeStatus
  className?: string
}

export default function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const styles = statusStyles[status] ?? 'bg-gray-400 text-white'
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium capitalize ${styles} ${className}`}
    >
      {status}
    </span>
  )
}
