import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Gavel, FolderOpen, Trash2 } from 'lucide-react'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import FormCard from '../components/FormCard'
import type { ComplaintCategory } from '../types/api'

const CATEGORIES: { value: ComplaintCategory; label: string }[] = [
  { value: 'general', label: 'General' },
  { value: 'billing', label: 'Billing' },
  { value: 'technical', label: 'Technical' },
  { value: 'service', label: 'Service' },
  { value: 'other', label: 'Other' },
]

interface FormDetails {
  category: ComplaintCategory | ''
  subject: string
  description: string
  location: string
  dateOfIncident: string
}

const initialDetails: FormDetails = {
  category: '',
  subject: '',
  description: '',
  location: '',
  dateOfIncident: '',
}

export default function SubmitComplaint() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [details, setDetails] = useState<FormDetails>(initialDetails)
  const [files, setFiles] = useState<File[]>([])
  const [dragActive, setDragActive] = useState(false)

  const updateDetail = (field: keyof FormDetails, value: string) => {
    setDetails((prev) => ({ ...prev, [field]: value }))
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
    const dropped = Array.from(e.dataTransfer.files).filter(
      (f) =>
        ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'].includes(f.type) &&
        f.size <= 50 * 1024 * 1024
    )
    setFiles((prev) => [...prev, ...dropped])
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragActive(false)
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files ? Array.from(e.target.files) : []
    const valid = selected.filter(
      (f) =>
        ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'].includes(f.type) &&
        f.size <= 50 * 1024 * 1024
    )
    setFiles((prev) => [...prev, ...valid])
    e.target.value = ''
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleCancel = () => {
    if (step === 1) navigate(-1)
    else setStep(1)
  }

  const handleNext = () => {
    if (step === 1) setStep(2)
    else {
      // Submit flow – could call API here
      navigate('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-light-beige">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
        <p className="mb-4 text-sm text-gray-500">
          {step === 1 ? 'Complaint Details' : 'Uploading Evidence'}
        </p>

        {step === 1 && (
          <FormCard title="Complaint Details" icon={Gavel} className="mb-6">
            <div className="space-y-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                <label className="w-36 shrink-0 text-sm font-medium text-white">
                  Category:
                </label>
                <select
                  value={details.category}
                  onChange={(e) => updateDetail('category', e.target.value)}
                  className="flex-1 rounded-lg border border-gray-400 bg-light-beige px-3 py-2 text-gray-900 focus:border-primary-dark focus:ring-1 focus:ring-primary-dark"
                >
                  <option value="">Select...</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                <label className="w-36 shrink-0 text-sm font-medium text-white">
                  Subject:
                </label>
                <input
                  type="text"
                  value={details.subject}
                  onChange={(e) => updateDetail('subject', e.target.value)}
                  className="flex-1 rounded-lg border border-gray-400 bg-light-beige px-3 py-2 text-gray-900 focus:border-primary-dark focus:ring-1 focus:ring-primary-dark"
                  placeholder="Brief subject"
                />
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
                <label className="w-36 shrink-0 pt-2 text-sm font-medium text-white">
                  Description:
                </label>
                <textarea
                  value={details.description}
                  onChange={(e) => updateDetail('description', e.target.value)}
                  rows={4}
                  className="flex-1 rounded-lg border border-dashed border-gray-600 bg-light-beige px-3 py-2 text-gray-900 placeholder:text-gray-500 focus:border-primary-dark focus:ring-1 focus:ring-primary-dark"
                  placeholder="Type a simple Description..."
                />
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                <label className="w-36 shrink-0 text-sm font-medium text-white">
                  Location:
                </label>
                <input
                  type="text"
                  value={details.location}
                  onChange={(e) => updateDetail('location', e.target.value)}
                  className="flex-1 rounded-lg border border-gray-400 bg-light-beige px-3 py-2 text-gray-900 focus:border-primary-dark focus:ring-1 focus:ring-primary-dark"
                />
              </div>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
                <label className="w-36 shrink-0 text-sm font-medium text-white">
                  Date of Incident:
                </label>
                <input
                  type="date"
                  value={details.dateOfIncident}
                  onChange={(e) => updateDetail('dateOfIncident', e.target.value)}
                  className="flex-1 rounded-lg border border-gray-400 bg-light-beige px-3 py-2 text-gray-900 focus:border-primary-dark focus:ring-1 focus:ring-primary-dark"
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" onClick={handleCancel}>
                Cancel
              </Button>
              <Button onClick={handleNext}>Next</Button>
            </div>
          </FormCard>
        )}

        {step === 2 && (
          <FormCard title="Complaint Details" icon={Gavel} className="mb-6">
            <div className="flex flex-col gap-6 lg:flex-row">
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                className={`flex flex-1 flex-col items-center justify-center rounded-xl border-2 border-dashed py-12 transition-colors ${
                  dragActive
                    ? 'border-accent-brown bg-light-beige/50'
                    : 'border-gray-500 bg-light-beige/30'
                }`}
              >
                <FolderOpen className="mb-4 h-16 w-16 text-gray-700" />
                <p className="mb-1 text-center font-semibold text-gray-800">
                  Choose a file or Drag & drop it here
                </p>
                <p className="mb-4 text-center text-sm text-gray-600">
                  JPG, PNG, JPEG, or PDF formats, up to 50MB
                </p>
                <label className="cursor-pointer">
                  <span className="inline-block rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white">
                    Browse File
                  </span>
                  <input
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.pdf"
                    className="hidden"
                    onChange={handleFileSelect}
                  />
                </label>
              </div>
              <div className="flex w-full flex-col lg:w-72">
                <h3 className="mb-3 text-sm font-semibold text-white">Uploaded Files</h3>
                <ul className="space-y-2">
                  {files.length === 0 ? (
                    <li className="text-sm text-white/80">No files yet</li>
                  ) : (
                    files.map((file, i) => (
                      <li
                        key={`${file.name}-${i}`}
                        className="flex items-center justify-between gap-2 rounded-lg bg-primary-dark-header/80 px-3 py-2 text-white"
                      >
                        <span className="truncate text-sm">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => removeFile(i)}
                          className="rounded-full p-1.5 text-white hover:bg-white/20"
                          aria-label="Remove file"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <Button variant="secondary" onClick={handleCancel}>
                Cancel
              </Button>
              <Button onClick={handleNext}>Next</Button>
            </div>
          </FormCard>
        )}
      </main>
    </div>
  )
}
