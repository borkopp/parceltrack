import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getParcels, STATUS_COLORS, formatDate } from '../utils'

export default function Track() {
  const [trackingCode, setTrackingCode] = useState('')
  const [parcel, setParcel] = useState(null)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)

  const handleTrack = (e) => {
    e.preventDefault()
    setError('')
    setParcel(null)
    setSearched(true)

    if (!trackingCode.trim()) {
      setError('Please enter a tracking code')
      return
    }

    const parcels = getParcels()
    const found = parcels.find(p => p.tracking_number.toLowerCase() === trackingCode.toLowerCase())

    if (found) {
      setParcel(found)
    } else {
      setError('No parcel found with this tracking code')
    }
  }

  const getStatusBadgeStyle = (status) => {
    return STATUS_COLORS[status] || 'bg-gray-500'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">ParcelTrack</h1>
          <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
            Staff Login
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Track Your Parcel</h2>

          <form onSubmit={handleTrack} className="mb-8">
            <div className="flex gap-2">
              <input
                type="text"
                value={trackingCode}
                onChange={(e) => setTrackingCode(e.target.value)}
                placeholder="Enter tracking code (e.g., PT-DEMO0001)"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Track
              </button>
            </div>
          </form>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}

          {searched && !parcel && !error && (
            <div className="text-center text-gray-500 py-8">
              <p>Enter a tracking code and click Track to find your parcel</p>
            </div>
          )}

          {parcel && (
            <div className="space-y-8">
              <div className="border-b pb-6">
                <p className="text-gray-600 text-sm mb-2">Parcel Tracking Number</p>
                <p className="text-2xl font-bold text-gray-900 mb-6">{parcel.tracking_number}</p>

                <div className="flex items-center gap-4 mb-6">
                  <div>
                    <p className="text-gray-600 text-sm">Current Status</p>
                    <span className={`px-4 py-2 inline-flex text-lg leading-5 font-semibold rounded-lg text-white ${getStatusBadgeStyle(parcel.current_status)}`}>
                      {parcel.current_status}
                    </span>
                  </div>
                </div>

                {parcel.estimated_delivery && parcel.current_status !== 'Delivered' && (
                  <div>
                    <p className="text-gray-600 text-sm">Estimated Delivery</p>
                    <p className="text-lg font-semibold text-gray-900">{formatDate(parcel.estimated_delivery)}</p>
                  </div>
                )}

                {parcel.actual_delivery && parcel.current_status === 'Delivered' && (
                  <div>
                    <p className="text-gray-600 text-sm">Delivered On</p>
                    <p className="text-lg font-semibold text-green-600">{formatDate(parcel.actual_delivery)}</p>
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6">Delivery Timeline</h3>

                <div className="space-y-4">
                  {parcel.status_timeline.map((entry, index) => (
                    <div key={index} className="flex gap-4 pb-4 border-b last:border-b-0">
                      <div>
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full text-white ${getStatusBadgeStyle(entry.status)}`}>
                          {entry.status}
                        </span>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-700 font-medium">{formatDate(entry.timestamp)}</p>
                        {entry.notes && (
                          <p className="text-gray-600 text-sm mt-1">{entry.notes}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Parcel Details</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Recipient</p>
                    <p className="font-medium text-gray-900">{parcel.recipient_name}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Weight</p>
                    <p className="font-medium text-gray-900">{parcel.weight_kg} kg</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-gray-600">Delivery Address</p>
                    <p className="font-medium text-gray-900">{parcel.recipient_address}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Contact Number</p>
                    <p className="font-medium text-gray-900">{parcel.recipient_phone}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
