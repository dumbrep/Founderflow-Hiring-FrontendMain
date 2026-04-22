import { useState, useRef } from 'react'
import { submitApplication } from '../api'
import './ApplicationForm.css'

export default function ApplicationForm({ selectedJobRole }) {
  const [userName, setUserName] = useState('')
  const [email, setEmail] = useState('')
  const [file, setFile] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const fileRef = useRef()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setResult(null)

    if (!selectedJobRole) {
      setError('Please select a job role above first.')
      return
    }

    const formData = new FormData()
    formData.append('user_name', userName)
    formData.append('email', email)
    formData.append('job_role', selectedJobRole)
    formData.append('resume', file)

    setSubmitting(true)
    try {
      const data = await submitApplication(formData)
      setResult(data)
      setUserName('')
      setEmail('')
      setFile(null)
      if (fileRef.current) fileRef.current.value = ''
    } catch (err) {
      const msg = err.response?.data?.detail || 'Submission failed. Please try again.'
      setError(msg)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="form-section">
      <h2>Apply{selectedJobRole ? ` for ${selectedJobRole}` : ''}</h2>

      {result && (
        <div className="success-msg">
          <p>Application submitted successfully!</p>
        </div>
      )}

      {error && <div className="error-msg">{error}</div>}

      <form onSubmit={handleSubmit}>
        <label>
          Full Name
          <input
            type="text"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Resume (PDF only)
          <input
            type="file"
            accept="application/pdf"
            ref={fileRef}
            onChange={(e) => setFile(e.target.files[0] || null)}
            required
          />
        </label>

        <button type="submit" disabled={submitting || !selectedJobRole}>
          {submitting ? 'Submitting...' : 'Submit Application'}
        </button>
      </form>
    </div>
  )
}
