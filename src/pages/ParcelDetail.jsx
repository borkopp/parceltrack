import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getParcelById, updateParcelStatus, VALID_TRANSITIONS, STATUS_COLORS, formatDate } from '../utils'

export default function ParcelDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [parcel, setParcel] = useState(null)
  const [selectedStatus, setSelectedStatus] = useState('')
  const [notes, setNotes] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const p = getParcelById(id)
    setParcel(p)
    if (p) {
      setSelectedStatus('')
    }
  }, [id])

  const handleStatusUpdate = (e) => {
    e.preventDefault()
    if (!selectedStatus) {
      setMessage('Please select a status')
      return
    }

    const updated = updateParcelStatus(id, selectedStatus, notes)
    if (updated) {
      setParcel(updated)
      setSelectedStatus('')
      setNotes('')
      setMessage('Status updated successfully!')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  if (!parcel) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Parcel not found</p>
      </div>
    )
  }

  const validNextStatuses = VALID_TRANSITIONS[parcel.current_status] || []

  const getStatusBadgeStyle = (status) => {
    return STATUS_COLORS[status] || 'bg-gray-500'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-gray-900">ParcelTrack</h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate('/dashboard')}
          className="text-blue-600 hover:text-blue-800 font-medium mb-6"
        >
          ← Back to Dashboard
        </button>

        <div className="bg-white rounded-lg shadow p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Parcel Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <p className="text-gray-600 text-sm">Tracking Number</p>
              <p className="text-lg font-semibold text-gray-900">{parcel.tracking_number}</p>
            </div>

            <div>
              <p className="text-gray-600 text-sm">Weight</p>
              <p className="text-lg font-semibold text-gray-900">{parcel.weight_kg} kg</p>
            </div>

            <div>
              <p className="text-gray-600 text-sm">Sender</p>
              <p className="text-lg font-semibold text-gray-900">{parcel.sender_name}</p>
            </div>

            <div>
              <p className="text-gray-600 text-sm">Recipient</p>
              <p className="text-lg font-semibold text-gray-900">{parcel.recipient_name}</p>
            </div>

            <div className="md:col-span-2">
              <p className="text-gray-600 text-sm">Delivery Address</p>
              <p className="text-lg font-semibold text-gray-900">{parcel.recipient_address}</p>
            </div>

            <div>
              <p className="text-gray-600 text-sm">Recipient Phone</p>
              <p className="text-lg font-semibold text-gray-900">{parcel.recipient_phone}</p>
            </div>

            <div>
              <p className="text-gray-600 text-sm">Registered Date</p>
              <p className="text-lg font-semibold text-gray-900">{formatDate(parcel.registered_date)}</p>
            </div>
          </div>

          <div className="border-t pt-6 mb-6">
            <p className="text-gray-600 text-sm mb-2">Current Status</p>
            <span className={`px-4 py-2 inline-flex text-sm leading-5 font-semibold rounded-lg text-white ${getStatusBadgeStyle(parcel.current_status)}`}>
              {parcel.current_status}
            </span>
          </div>

          {parcel.estimated_delivery && (
            <div>
              <p className="text-gray-600 text-sm">Estimated Delivery</p>
              <p className="text-lg font-semibold text-gray-900">{formatDate(parcel.estimated_delivery)}</p>
            </div>
          )}

          {parcel.actual_delivery && (
            <div className="mt-4">
              <p className="text-gray-600 text-sm">Actual Delivery</p>
              <p className="text-lg font-semibold text-green-600">{formatDate(parcel.actual_delivery)}</p>
            </div>
          )}
        </div>

        {validNextStatuses.length > 0 && (
          <div className="bg-white rounded-lg shadow p-8 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Update Status</h3>

            {message && (
              <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6">
                {message}
              </div>
            )}

            <form onSubmit={handleStatusUpdate} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Next Status</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select status...</option>
                  {validNextStatuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Notes (optional)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add any notes about this status update..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows="4"
                />
              </div>

              <button
                type="submit"
                className="bg-blue-600 text-white font-medium py-2 px-6 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Update Status
              </button>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg shadow p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Status Timeline</h3>

          <div className="space-y-4">
            {parcel.status_timeline.length === 0 ? (
              <p className="text-gray-500">No timeline entries yet</p>
            ) : (
              parcel.status_timeline.map((entry, index) => (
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
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
