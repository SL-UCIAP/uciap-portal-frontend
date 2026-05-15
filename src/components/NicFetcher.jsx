import { useState } from 'react'
import { fetchByNic } from '../api/api'

export default function NicFetcher() {
  const [nic, setNic] = useState('')
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleFetch(e) {
    e.preventDefault()
    if (!nic.trim()) return
    setLoading(true)
    setError(null)
    setResults(null)
    try {
      setResults(await fetchByNic(nic.trim()))
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const successCount = results?.filter((r) => r.status === 'SUCCESS').length ?? 0
  const failedCount = results?.filter((r) => r.status === 'FAILED').length ?? 0

  return (
    <div className="section">
      <h2 className="section-title">Fetch Documents by NIC</h2>

      <form className="card search-form" onSubmit={handleFetch}>
        <div className="search-row">
          <input
            className="search-input"
            value={nic}
            onChange={(e) => setNic(e.target.value)}
            placeholder="Enter NIC number…"
            required
          />
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? 'Fetching…' : 'Fetch Documents'}
          </button>
        </div>
      </form>

      {error && <div className="alert alert-error">{error}</div>}

      {results && (
        <>
          <div className="summary-bar">
            <span>
              <strong>{results.length}</strong> server{results.length !== 1 ? 's' : ''} queried
            </span>
            <span className="badge badge-active">{successCount} SUCCESS</span>
            <span className="badge badge-inactive">{failedCount} FAILED</span>
          </div>

          <div className="results-grid">
            {results.map((r, i) => (
              <div key={i} className={`result-card card ${r.status === 'FAILED' ? 'result-failed' : ''}`}>
                <div className="result-header">
                  <div className="result-meta">
                    <span className="result-name">{r.serverName}</span>
                    <span className="result-url">{r.endpointUrl}</span>
                  </div>
                  <span className={`badge ${r.status === 'SUCCESS' ? 'badge-active' : 'badge-inactive'}`}>
                    {r.status}
                  </span>
                </div>

                <div className="result-body">
                  {r.status === 'SUCCESS' ? (
                    <iframe
                      className="html-frame"
                      srcDoc={r.html}
                      title={`Response from ${r.serverName}`}
                      sandbox="allow-same-origin"
                    />
                  ) : (
                    <div className="error-message">
                      <span className="error-label">Error:</span> {r.error}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {!results && !loading && (
        <div className="empty">Enter a NIC number above to fetch documents from all active resource servers.</div>
      )}
    </div>
  )
}
