import { Link } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import Button from '../components/Button'

export default function Register() {
  return (
    <div className="min-h-screen bg-light-beige flex flex-col sm:flex-row">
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
      <div className="hidden sm:block w-px bg-gray-300 self-stretch" />
      <div className="flex flex-1 flex-col justify-center px-8 py-12 sm:px-12 lg:px-16">
        <div className="w-full max-w-md">
          <h1 className="text-2xl font-bold text-primary-dark">Create Account</h1>
          <form className="mt-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-primary-dark">
                Full name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 shadow-sm focus:border-accent-brown focus:ring-1 focus:ring-accent-brown"
              />
            </div>
            <div>
              <label htmlFor="reg-email" className="block text-sm font-medium text-primary-dark">
                Email address
              </label>
              <input
                id="reg-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 shadow-sm focus:border-accent-brown focus:ring-1 focus:ring-accent-brown"
              />
            </div>
            <div>
              <label htmlFor="reg-password" className="block text-sm font-medium text-primary-dark">
                Password
              </label>
              <input
                id="reg-password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                className="mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 shadow-sm focus:border-accent-brown focus:ring-1 focus:ring-accent-brown"
              />
            </div>
            <Button type="submit" fullWidth className="py-3">
              Register
            </Button>
            <p className="text-center text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-accent-brown-form underline hover:text-accent-brown">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
