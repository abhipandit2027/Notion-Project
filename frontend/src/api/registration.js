const API_BASE = '/api'

export const registerForEvent = async (eventId, userData) => {
  const response = await fetch(`${API_BASE}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      eventId,
      ...userData
    })
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.error || 'Registration failed')
  }

  return data.registration
}

export const getEventDetails = async (eventId) => {
  const response = await fetch(`${API_BASE}/event/${eventId}`)
  
  if (!response.ok) {
    throw new Error('Failed to fetch event details')
  }

  return response.json()
}

export const getTicketDetails = async (registrationId) => {
  const response = await fetch(`${API_BASE}/ticket/${registrationId}`)
  
  if (!response.ok) {
    throw new Error('Failed to fetch ticket details')
  }

  return response.json()
}