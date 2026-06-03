import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { generateTrackingNumber, calculateETA, addParcel } from '../utils'

export default function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    sender_name: '',
    recipient_name: '',
    recipient_address: '',
    recipient_phone: '',
    weight_kg: ''
  })
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.sender_name.trim()) newErrors.sender_name = 'Sender name is required'
    if (!formData.recipient_name.trim()) newErrors.recipient_name = 'Recipient name is required'
    if (!formData.recipient_address.trim()) newErrors.recipient_address = 'Address is required'
    if (!formData.recipient_phone.trim()) newErrors.recipient_phone = 'Phone is required'
    if (!formData.weight_kg || formData.weight_kg <= 0) newErrors.weight_kg = 'Weight must be greater than 0'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validateForm()) return

    const now = new Date()
    const newParcel = {
      parcel_id: crypto.randomUUID(),
      tracking_number: generateTrackingNumber(),
      sender_name: formData.sender_name,
      recipient_name: formData.recipient_name,
      recipient_address: formData.recipient_address,
      recipient_phone: formData.recipient_phone,
      weight_kg: parseFloat(formData.weight_kg),
      current_status: 'Registered',
      registered_date: now.toISOString(),
      estimated_delivery: calculateETA('Registered'),
      actual_delivery: null,
      status_timeline: [
        {
          status: 'Registered',
          timestamp: now.toISOString(),
          notes: 'Parcel registered in system'
        }
      ]
    }

    addParcel(newParcel)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-gray-900">ParcelTrack</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Register New Parcel</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Sender Name</label>
              <input
                type="text"
                name="sender_name"
                value={formData.sender_name}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.sender_name ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.sender_name && <p className="text-red-600 text-sm mt-1">{errors.sender_name}</p>}
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Recipient Name</label>
              <input
                type="text"
                name="recipient_name"
                value={formData.recipient_name}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.recipient_name ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.recipient_name && <p className="text-red-600 text-sm mt-1">{errors.recipient_name}</p>}
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Delivery Address</label>
              <input
                type="text"
                name="recipient_address"
                value={formData.recipient_address}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.recipient_address ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.recipient_address && <p className="text-red-600 text-sm mt-1">{errors.recipient_address}</p>}
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Recipient Phone</label>
              <input
                type="tel"
                name="recipient_phone"
                value={formData.recipient_phone}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.recipient_phone ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.recipient_phone && <p className="text-red-600 text-sm mt-1">{errors.recipient_phone}</p>}
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Weight (kg)</label>
              <input
                type="number"
                name="weight_kg"
                step="0.1"
                value={formData.weight_kg}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.weight_kg ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.weight_kg && <p className="text-red-600 text-sm mt-1">{errors.weight_kg}</p>}
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white font-medium py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Register Parcel
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="flex-1 bg-gray-300 text-gray-800 font-medium py-2 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}
