const BASE = '/api'

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, options)
  if (res.status === 204) return null
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || `HTTP ${res.status}`)
  }
  return res.json()
}

export const getResourceServers = () =>
  request('/resource-servers')

export const createResourceServer = (data) =>
  request('/resource-servers', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

export const deleteResourceServer = (id) =>
  request(`/resource-servers/${id}`, { method: 'DELETE' })

export const toggleResourceServer = (id) =>
  request(`/resource-servers/${id}/toggle`, { method: 'PATCH' })

export const fetchByNic = (nic) =>
  request(`/fetch/${encodeURIComponent(nic)}`)
