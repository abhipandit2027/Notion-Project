import React, { useState } from 'react'
import { registerForEvent } from '../api/registration'

const RegistrationForm = ({ eventId, eventData, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('') // Clear error when user types
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.name.trim() || !formData.email.trim()) {
      setError('Please fill in all fields')
      return
    }

    if (!formData.email.includes('@')) {
      setError('Please enter a valid email address')
      return
    }

    setLoading(true)
    setError('')

    try {
      const registration = await registerForEvent(eventId, formData)
      onSuccess(registration)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (!eventData) {
    return (
      <div className="bg-white border border-gray-200 p-8">
        <p className="text-gray-800">Event not found or unavailable</p>
      </div>
    )
  }

  const eventDate = new Date(eventData.eventDate).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })

  return (
    <div className="bg-white border border-gray-200">
      {/* Event Info */}
      <div className="p-8 border-b border-gray-100">
        <div className="text-center">
          <h2 className="text-2xl font-light text-black mb-3">Event Registration</h2>
          <div className="space-y-2">
            <p className="text-lg font-light text-black">{eventData.name}</p>
            <p className="text-gray-600 font-light">{eventDate}</p>
            <div className="inline-flex items-center space-x-2 mt-4">
              <div className="w-2 h-2 bg-black rounded-full"></div>
              <span className="text-sm font-light text-gray-700">
                {eventData.remainingSeats} seats remaining of {eventData.totalSeats}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Registration Form */}
      <div className="p-8">
        {eventData.remainingSeats === 0 ? (
          <div className="text-center py-8">
            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <p className="text-gray-800 font-light">Event is fully booked</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-light text-gray-700 mb-2 uppercase tracking-wide">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={loading}
                className="w-full px-0 py-3 border-0 border-b border-gray-200 bg-transparent focus:outline-none focus:border-black transition-colors disabled:opacity-50 font-light"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-light text-gray-700 mb-2 uppercase tracking-wide">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
                className="w-full px-0 py-3 border-0 border-b border-gray-200 bg-transparent focus:outline-none focus:border-black transition-colors disabled:opacity-50 font-light"
                placeholder="Enter your email address"
              />
            </div>

            {error && (
              <div className="border-l-2 border-gray-400 pl-4 py-2">
                <p className="text-gray-700 text-sm font-light">{error}</p>
              </div>
            )}

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-4 font-light uppercase tracking-wide hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-200"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <div className="w-4 h-4 border border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                    Registering...
                  </span>
                ) : (
                  'Register for Event'
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default RegistrationForm