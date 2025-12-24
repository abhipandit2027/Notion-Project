import React, { useState, useEffect } from 'react'
import RegistrationForm from './components/RegistrationForm'
import TicketDisplay from './components/TicketDisplay'
import { getEventDetails } from './api/registration'

function App() {
  const [currentView, setCurrentView] = useState('registration')
  const [registrationData, setRegistrationData] = useState(null)
  const [eventData, setEventData] = useState(null)
  const [loading, setLoading] = useState(true)

  // Default event ID - in production this would come from routing
  const eventId = 'dc0a0017-8851-484b-b9b0-89791cdd14f9'

  useEffect(() => {
    loadEventData()
  }, [])

  const loadEventData = async () => {
    try {
      const event = await getEventDetails(eventId)
      setEventData(event)
    } catch (error) {
      console.error('Failed to load event:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRegistrationSuccess = (registration) => {
    setRegistrationData(registration)
    setCurrentView('ticket')
  }

  const handleBackToRegistration = () => {
    setCurrentView('registration')
    setRegistrationData(null)
    loadEventData() // Refresh event data
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-gray-300 border-t-white rounded-full animate-spin mx-auto"></div>
          <p className="mt-6 text-gray-400 font-light">Loading event details...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-2xl mx-auto px-6 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-light text-black tracking-wide">NOTION FEST</h1>
            <div className="w-16 h-0.5 bg-black mx-auto mt-2 mb-3"></div>
            <p className="text-2xl font-extralight text-black">2025</p>
            <p className="text-gray-600 mt-4 font-light">An exclusive event experience</p>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12">
        {currentView === 'registration' && (
          <RegistrationForm
            eventId={eventId}
            eventData={eventData}
            onSuccess={handleRegistrationSuccess}
          />
        )}

        {currentView === 'ticket' && registrationData && (
          <TicketDisplay
            registration={registrationData}
            onBack={handleBackToRegistration}
          />
        )}
      </main>
    </div>
  )
}

export default App