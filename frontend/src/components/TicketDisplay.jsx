import React, { useEffect, useRef, useState } from 'react'
import QRCode from 'qrcode'
import { downloadTicketAsPNG, downloadTicketAsPDF } from '../utils/ticketDownload'

const TicketDisplay = ({ registration, onBack }) => {
  const [qrCodeUrl, setQrCodeUrl] = useState('')
  const ticketRef = useRef(null)

  useEffect(() => {
    generateQRCode()
  }, [registration])

  const generateQRCode = async () => {
    try {
      const qrUrl = await QRCode.toDataURL(registration.id, {
        width: 200,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      })
      setQrCodeUrl(qrUrl)
    } catch (error) {
      console.error('Failed to generate QR code:', error)
    }
  }

  const eventDate = new Date(registration.event.event_date).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })

  const handleDownloadPNG = () => {
    downloadTicketAsPNG(ticketRef.current, `notion-fest-2025-${registration.regNo}`)
  }

  const handleDownloadPDF = () => {
    downloadTicketAsPDF(ticketRef.current, `notion-fest-2025-${registration.regNo}`)
  }

  return (
    <div className="space-y-8">
      {/* Success Message */}
      <div className="bg-white border border-gray-200 p-6">
        <div className="flex items-center justify-center">
          <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mr-4">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-light text-black">Registration Successful</h3>
            <p className="text-gray-600 font-light">Your ticket has been generated</p>
          </div>
        </div>
      </div>

      {/* Ticket */}
      <div 
        ref={ticketRef}
        className="bg-white border-2 border-gray-200"
        style={{ fontFamily: 'Arial, sans-serif' }}
      >
        {/* Header */}
        <div className="text-center p-8 border-b border-gray-100">
          <h1 className="text-3xl font-light text-black tracking-wider mb-2">
            NOTION FEST
          </h1>
          <div className="w-16 h-0.5 bg-black mx-auto mb-2"></div>
          <p className="text-xl font-extralight text-black">2025</p>
          <p className="text-gray-600 font-light mt-4">{eventDate}</p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-8 p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-light text-gray-500 uppercase tracking-widest mb-1">
                Participant Name
              </label>
              <p className="text-xl font-light text-black">{registration.name}</p>
            </div>

            <div>
              <label className="block text-xs font-light text-gray-500 uppercase tracking-widest mb-1">
                Email Address
              </label>
              <p className="text-sm font-light text-gray-700">{registration.email}</p>
            </div>

            <div>
              <label className="block text-xs font-light text-gray-500 uppercase tracking-widest mb-1">
                Registration ID
              </label>
              <p className="text-sm font-mono font-light text-black">{registration.regNo}</p>
            </div>
          </div>

          <div className="flex items-center justify-center">
            {qrCodeUrl && (
              <div className="text-center">
                <div className="p-4 border border-gray-200 inline-block">
                  <img 
                    src={qrCodeUrl} 
                    alt="QR Code" 
                    className="w-32 h-32"
                  />
                </div>
                <p className="text-xs font-light text-gray-500 mt-3 uppercase tracking-wide">
                  Scan at venue
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 p-6 text-center">
          <p className="text-xs font-light text-gray-500 uppercase tracking-wide">
            Present this ticket at the event venue
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 justify-center">
        <button
          onClick={handleDownloadPNG}
          className="px-8 py-3 bg-black text-white font-light uppercase tracking-wide hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors"
        >
          Download PNG
        </button>
        
        <button
          onClick={handleDownloadPDF}
          className="px-8 py-3 bg-white text-black border border-black font-light uppercase tracking-wide hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors"
        >
          Download PDF
        </button>

        <button
          onClick={onBack}
          className="px-8 py-3 bg-gray-100 text-gray-700 font-light uppercase tracking-wide hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors"
        >
          Register Another
        </button>
      </div>
    </div>
  )
}

export default TicketDisplay