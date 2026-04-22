import { useState } from 'react'
import JobList from './components/JobList'
import JobDetail from './components/JobDetail'
import './App.css'

export default function App() {
  const [selectedJob, setSelectedJob] = useState(null)

  return (
    <div className="app">
      <header>
        <h1>Hiring Portal</h1>
        <p>Browse open positions and submit your application</p>
      </header>

      <main>
        {selectedJob ? (
          <JobDetail job={selectedJob} onBack={() => setSelectedJob(null)} />
        ) : (
          <JobList onSelect={setSelectedJob} />
        )}
      </main>
    </div>
  )
}
