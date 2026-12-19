
import { useState } from 'react'
import './App.css'

const API = 'http://127.0.0.1:8000'

function getErrorMessage(data: any) {
  const detail = data?.detail ?? data?.message ?? data

  if (typeof detail === 'string') return detail
  return JSON.stringify(detail, null, 2)
}

function App() {
  const [incident, setIncident] = useState('Database connection timeout')
  const [service, setService] = useState('Backend API')
  const [logs, setLogs] = useState(
    'Connection pool exhausted. Unable to acquire database connection.'
  )

  const [analysis, setAnalysis] = useState('')
  const [memories, setMemories] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [rootCause, setRootCause] = useState('')
  const [resolution, setResolution] = useState('')
  const [feedbackStatus, setFeedbackStatus] = useState('successful')

  async function analyzeIncident() {
    setLoading(true)
    setError('')
    setSuccess('')
    setAnalysis('')
    setMemories([])

    try {
      const response = await fetch(`${API}/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          description: incident,
          service: service,
          logs: logs
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(getErrorMessage(data))
      }

      setAnalysis(
        typeof data.analysis === 'string'
          ? data.analysis
          : JSON.stringify(data.analysis ?? data, null, 2)
      )

      setMemories(
        Array.isArray(data.recalled_memories)
          ? data.recalled_memories
          : []
      )

      setSuccess('Incident analysis completed.')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to connect to backend.'
      )
    } finally {
      setLoading(false)
    }
  }

  async function submitFeedback() {
    setSaving(true)
    setError('')
    setSuccess('')

    try {
      const response = await fetch(`${API}/feedback`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          description: incident,
          service: service,
          logs: logs,
          root_cause: rootCause,
          resolution: resolution,
          outcome: feedbackStatus
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(getErrorMessage(data))
      }

      setSuccess('Engineer feedback submitted successfully!')
      setRootCause('')
      setResolution('')
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Feedback submission failed.'
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="app">

      <header className="topbar">
        <div className="brand">
          <span>✦</span> Incident Response Agent
        </div>
        <div className="status">● AI SYSTEM</div>
      </header>

      <section className="intro">
        <p className="eyebrow">DEVOPS INTELLIGENCE PLATFORM</p>
        <h1>Incident Command Center</h1>
        <p>
          Investigate incidents with AI powered by persistent Hindsight memory.
        </p>
      </section>

      <section className="layout">

        <div className="panel">
          <h2>🚨 New incident</h2>

          <label>Incident description</label>
          <input
            value={incident}
            onChange={e => setIncident(e.target.value)}
            placeholder="Describe the incident"
          />

          <label>Affected service</label>
          <select
            value={service}
            onChange={e => setService(e.target.value)}
          >
            <option>Backend API</option>
            <option>Database</option>
            <option>Frontend</option>
            <option>Authentication</option>
            <option>Payment Service</option>
          </select>

          <label>Production logs</label>
          <textarea
            rows={7}
            value={logs}
            onChange={e => setLogs(e.target.value)}
            placeholder="Paste production logs here"
          />

          <button
            className="primary"
            onClick={analyzeIncident}
            disabled={loading || !incident.trim()}
          >
            {loading ? 'Analyzing incident...' : '✦ Analyze with AI'}
          </button>
        </div>

        <div className="panel result">
          <h2>🧠 AI investigation</h2>

          {loading && (
            <p className="muted">Investigating incident...</p>
          )}

          {analysis && (
            <pre>{analysis}</pre>
          )}

          {!analysis && !loading && (
            <p className="muted">
              Submit an incident to see probable causes and diagnostic recommendations.
            </p>
          )}

          <div className="memory">
            <h3>Hindsight recalled memories</h3>

            {memories.length > 0 ? (
              memories.map((memory, index) => (
                <p className="memory-item" key={index}>
                  {typeof memory === 'string'
                    ? memory
                    : JSON.stringify(memory, null, 2)}
                </p>
              ))
            ) : (
              <p className="muted">
                No recalled memories displayed yet.
              </p>
            )}
          </div>
        </div>

      </section>

      <section className="panel feedback">
        <h2>✓ Engineer feedback</h2>

        <p className="muted">
          Record the verified outcome to help the agent learn from this incident.
        </p>

        <label>Verified root cause</label>
        <input
          value={rootCause}
          onChange={e => setRootCause(e.target.value)}
          placeholder="e.g. Database connection pool exhausted"
        />

        <label>Resolution applied</label>
        <textarea
          rows={3}
          value={resolution}
          onChange={e => setResolution(e.target.value)}
          placeholder="Describe the fix and verification..."
        />

        <label>Outcome</label>
        <select
          value={feedbackStatus}
          onChange={e => setFeedbackStatus(e.target.value)}
        >
          <option value="successful">Successful</option>
          <option value="unsuccessful">Unsuccessful</option>
          <option value="unconfirmed">Unconfirmed</option>
        </select>

        <button
          className="secondary"
          onClick={submitFeedback}
          disabled={saving || !incident.trim()}
        >
          {saving ? 'Saving...' : 'Save feedback to Hindsight'}
        </button>
      </section>

      {error && (
        <pre className="error">⚠ {error}</pre>
      )}

      {success && (
        <p className="success">{success}</p>
      )}

      <footer>
        Incident Response Agent · AI recommendations are hypotheses until verified by an engineer.
      </footer>

    </main>
  )
}

export default App
