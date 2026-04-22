import ApplicationForm from './ApplicationForm'
import './JobDetail.css'

export default function JobDetail({ job, onBack }) {
  return (
    <div className="job-detail">
      <button className="back-btn" onClick={onBack}>&larr; Back to all positions</button>

      <div className="detail-card">
        <h2>{job.job_role}</h2>
        <p className="description">{job.description}</p>
      </div>

      <ApplicationForm selectedJobRole={job.job_role} />
    </div>
  )
}
