import Navbar from '../components/Navbar'

export default function Profile() {
  return (
    <div className="min-h-screen bg-light-beige">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <h1 className="text-xl font-semibold text-primary-dark">Profile</h1>
        <p className="mt-2 text-gray-600">Manage your account settings.</p>
      </main>
    </div>
  )
}
