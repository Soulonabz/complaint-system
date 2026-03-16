import Navbar from '../components/Navbar'

export default function MyComplaints() {
  return (
    <div className="min-h-screen bg-light-beige">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <h1 className="text-xl font-semibold text-primary-dark">My Complaints</h1>
        <p className="mt-2 text-gray-600">Your submitted complaints will appear here.</p>
      </main>
    </div>
  )
}
