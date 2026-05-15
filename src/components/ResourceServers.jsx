import { useEffect, useState } from 'react'
import {
  getResourceServers,
  createResourceServer,
  deleteResourceServer,
  toggleResourceServer,
} from '../api/api'

const emptyForm = { name: '', endpointUrl: '', active: true }

export default function ResourceServers() {
  const [servers, setServers] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    loadServers()
  }, [])

  async function loadServers() {
    setLoading(true)
    setError(null)
    try {
      setServers(await getResourceServers())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim() || !form.endpointUrl.trim()) return
    setSubmitting(true)
    try {
      const created = await createResourceServer(form)
      setServers((prev) => [...prev, created])
      setForm(emptyForm)
    } catch (e) {
      setError(e.message)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleToggle(id) {
    try {
      const updated = await toggleResourceServer(id)
      setServers((prev) => prev.map((s) => (s.id === id ? updated : s)))
    } catch (e) {
      setError(e.message)
    }
  }

  async function handleDelete(id) {
    if (!confirm('Remove this resource server?')) return
    try {
      await deleteResourceServer(id)
      setServers((prev) => prev.filter((s) => s.id !== id))
    } catch (e) {
      setError(e.message)
    }
  }

  return (
    <div className="section">
      <h2 className="section-title">Resource Servers</h2>

      <form className="card add-form" onSubmit={handleSubmit}>
        <h3 className="form-title">Register New Server</h3>
        <div className="form-row">
          <div className="field">
            <label>Name</label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. Colombo General Hospital"
              required
            />
          </div>
          <div className="field">
            <label>Endpoint URL</label>
            <input
              value={form.endpointUrl}
              onChange={(e) => setForm({ ...form, endpointUrl: e.target.value })}
              placeholder="e.g. http://hospital.local/api/report"
              required
            />
          </div>
          <div className="field field-check">
            <label>
              <input
                type="checkbox"
                checked={form.active}
                onChange={(e) => setForm({ ...form, active: e.target.checked })}
              />
              Active
            </label>
          </div>
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? 'Registering…' : 'Register'}
          </button>
        </div>
      </form>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <div className="loading">Loading servers…</div>
      ) : servers.length === 0 ? (
        <div className="empty">No resource servers registered yet.</div>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Endpoint URL</th>
                <th>Status</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {servers.map((s) => (
                <tr key={s.id}>
                  <td className="id-cell">{s.id}</td>
                  <td className="name-cell">{s.name}</td>
                  <td className="url-cell">
                    <span className="url-text">{s.endpointUrl}</span>
                  </td>
                  <td>
                    <span className={`badge ${s.active ? 'badge-active' : 'badge-inactive'}`}>
                      {s.active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="date-cell">
                    {new Date(s.createdAt).toLocaleString()}
                  </td>
                  <td className="actions-cell">
                    <button
                      className={`btn btn-sm ${s.active ? 'btn-warning' : 'btn-success'}`}
                      onClick={() => handleToggle(s.id)}
                    >
                      {s.active ? 'Disable' : 'Enable'}
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(s.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
