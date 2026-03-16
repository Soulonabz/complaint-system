import { Link } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import Button from '../components/Button'

export default function Login() {
  return (
    <div className="min-h-screen bg-light-beige flex flex-col sm:flex-row">
      {/* Left: Branding */}
      <div className="flex flex-1 flex-col justify-center px-8 py-12 sm:px-12 lg:px-16">
        <div className="mb-12 flex items-center gap-2">
          <ShieldCheck className="h-10 w-10 text-primary-dark" />
          <div>
            <span className="block text-xl font-bold text-gray-900">Complaint</span>
            <span className="block text-sm text-gray-700">Management System</span>
          </div>
        </div>
        <p className="text-3xl font-bold tracking-tight text-primary-dark sm:text-4xl">
          Submit and Track
        </p>
        <p className="mt-2 text-lg text-gray-700">your complaints easily.</p>
      </div>

      {/* Divider */}
      <div className="hidden sm:block w-px bg-gray-300 self-stretch" />

      {/* Right: Login form */}
      <div className="flex flex-1 flex-col justify-center px-8 py-12 sm:px-12 lg:px-16">
        <div className="w-full max-w-md">
          <h1 className="text-2xl font-bold text-primary-dark">Welcome Back!</h1>
          <form className="mt-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-primary-dark">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 shadow-sm focus:border-accent-brown focus:ring-1 focus:ring-accent-brown"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-primary-dark">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 shadow-sm focus:border-accent-brown focus:ring-1 focus:ring-accent-brown"
              />
            </div>
            <Button type="submit" fullWidth className="py-3">
              Login
            </Button>
            <div className="flex flex-col gap-2 text-sm sm:flex-row sm:justify-between">
              <a
                href="#"
                className="text-accent-brown-form hover:text-accent-brown font-medium"
              >
                Forgot Password?
              </a>
              <span className="text-gray-600">
                Don&apos;t have an account?{' '}
                <Link to="/register" className="font-medium text-accent-brown-form underline hover:text-accent-brown">
                  Register
                </Link>
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
