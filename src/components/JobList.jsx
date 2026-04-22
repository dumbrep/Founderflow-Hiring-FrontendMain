import { useState, useEffect } from 'react'
import { fetchJobs } from '../api'
import './JobList.css'

export default function JobList({ onSelect }) {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchJobs()
      .then(setJobs)
      .catch(() => setError('Failed to load job listings.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="status">Loading jobs...</p>
  if (error) return <p className="status error">{error}</p>
  if (jobs.length === 0) return <p className="status">No open positions right now.</p>

  return (
    <div className="job-list">
      <h2>Open Positions</h2>
      <div className="cards">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="card"
            onClick={() => onSelect(job)}
          >
            <h3>{job.job_role}</h3>
          </div>
        ))}
      </div>
    </div>
  )
}
