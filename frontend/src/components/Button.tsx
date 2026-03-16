import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { type LucideIcon } from 'lucide-react'

export type ButtonVariant = 'primary' | 'secondary' | 'outline'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  icon?: LucideIcon
  iconPosition?: 'left' | 'right'
  fullWidth?: boolean
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-accent-brown hover:bg-accent-brown/90 text-white shadow-button',
  secondary: 'bg-primary-dark hover:bg-primary-dark/90 text-white shadow-button',
  outline: 'bg-transparent border-2 border-primary-dark text-primary-dark hover:bg-primary-dark hover:text-white',
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      icon: Icon,
      iconPosition = 'left',
      fullWidth,
      className = '',
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const base =
      'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-primary-dark focus:ring-offset-2 focus:ring-offset-light-beige disabled:opacity-50 disabled:pointer-events-none px-4 py-2.5 text-sm sm:text-base'
    const widthClass = fullWidth ? 'w-full' : ''
    const styles = `${base} ${variantStyles[variant]} ${widthClass} ${className}`

    return (
      <button
        ref={ref}
        className={styles}
        disabled={disabled}
        {...props}
      >
        {Icon && iconPosition === 'left' && <Icon className="h-5 w-5 shrink-0" />}
        {children}
        {Icon && iconPosition === 'right' && <Icon className="h-5 w-5 shrink-0" />}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
