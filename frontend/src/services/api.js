export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/rit-aiml-backend/api'

export async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}/${path}`, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  const data = await response.json().catch(() => ({
    success: false,
    message: 'The server returned an invalid response',
  }))

  if (!response.ok) {
    throw new Error(data.message || 'Request failed')
  }

  return data
}
