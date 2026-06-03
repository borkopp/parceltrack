export const VALID_TRANSITIONS = {
  'Registered': ['Picked Up'],
  'Picked Up': ['In Transit'],
  'In Transit': ['Out for Delivery'],
  'Out for Delivery': ['Delivered', 'Delivery Failed'],
  'Delivered': [],
  'Delivery Failed': ['Out for Delivery'],
}

export const STATUS_COLORS = {
  'Registered': 'bg-gray-500',
  'Picked Up': 'bg-blue-500',
  'In Transit': 'bg-yellow-500',
  'Out for Delivery': 'bg-purple-500',
  'Delivered': 'bg-green-500',
  'Delivery Failed': 'bg-red-500',
}

export const generateTrackingNumber = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let result = 'PT-'
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export const calculateETA = (status, currentETA) => {
  const now = new Date()
  const etaMap = {
    'Registered': 5,
    'Picked Up': 4,
    'In Transit': 3,
    'Out for Delivery': 1,
    'Delivered': null,
    'Delivery Failed': 2,
  }

  if (status === 'Delivered') {
    return null
  }

  if (status === 'Delivery Failed' && currentETA) {
    const current = new Date(currentETA)
    current.setDate(current.getDate() + 2)
    return current.toISOString()
  }

  const days = etaMap[status]
  if (days === null) return null

  const eta = new Date(now)
  eta.setDate(eta.getDate() + days)
  return eta.toISOString()
}

export const initializeSeedData = () => {
  const now = new Date()
  const seedParcels = [
    {
      parcel_id: crypto.randomUUID(),
      tracking_number: 'PT-DEMO0001',
      sender_name: 'Company A',
      recipient_name: 'Ana Kovač',
      recipient_address: '123 Main St, City',
      recipient_phone: '+123456789',
      weight_kg: 2.5,
      current_status: 'In Transit',
      registered_date: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      estimated_delivery: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000).toISOString(),
      actual_delivery: null,
      status_timeline: [
        {
          status: 'Registered',
          timestamp: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          notes: 'Parcel registered'
        },
        {
          status: 'Picked Up',
          timestamp: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(),
          notes: 'Picked up from sender'
        },
        {
          status: 'In Transit',
          timestamp: now.toISOString(),
          notes: 'In transit to destination'
        }
      ]
    },
    {
      parcel_id: crypto.randomUUID(),
      tracking_number: 'PT-DEMO0002',
      sender_name: 'Company B',
      recipient_name: 'Stefan Milov',
      recipient_address: '456 Oak Ave, Town',
      recipient_phone: '+987654321',
      weight_kg: 1.2,
      current_status: 'Out for Delivery',
      registered_date: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      estimated_delivery: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString(),
      actual_delivery: null,
      status_timeline: [
        {
          status: 'Registered',
          timestamp: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          notes: 'Parcel registered'
        },
        {
          status: 'Picked Up',
          timestamp: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          notes: 'Picked up'
        },
        {
          status: 'In Transit',
          timestamp: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          notes: 'In transit'
        },
        {
          status: 'Out for Delivery',
          timestamp: now.toISOString(),
          notes: 'Out for delivery today'
        }
      ]
    },
    {
      parcel_id: crypto.randomUUID(),
      tracking_number: 'PT-DEMO0003',
      sender_name: 'Company C',
      recipient_name: 'Maja Petrov',
      recipient_address: '789 Elm Rd, Village',
      recipient_phone: '+555666777',
      weight_kg: 3.8,
      current_status: 'Delivered',
      registered_date: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
      estimated_delivery: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      actual_delivery: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      status_timeline: [
        {
          status: 'Registered',
          timestamp: new Date(now.getTime() - 4 * 24 * 60 * 60 * 1000).toISOString(),
          notes: 'Parcel registered'
        },
        {
          status: 'Picked Up',
          timestamp: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          notes: 'Picked up'
        },
        {
          status: 'In Transit',
          timestamp: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          notes: 'In transit'
        },
        {
          status: 'Out for Delivery',
          timestamp: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000 - 2 * 60 * 60 * 1000).toISOString(),
          notes: 'Out for delivery'
        },
        {
          status: 'Delivered',
          timestamp: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          notes: 'Successfully delivered'
        }
      ]
    }
  ]

  localStorage.setItem('parcels', JSON.stringify(seedParcels))
  localStorage.setItem('staff_session', JSON.stringify({ logged_in: false }))
}

export const getParcels = () => {
  const data = localStorage.getItem('parcels')
  return data ? JSON.parse(data) : []
}

export const saveParcels = (parcels) => {
  localStorage.setItem('parcels', JSON.stringify(parcels))
}

export const getSession = () => {
  const data = localStorage.getItem('staff_session')
  return data ? JSON.parse(data) : { logged_in: false }
}

export const setSession = (session) => {
  localStorage.setItem('staff_session', JSON.stringify(session))
}

export const getParcelById = (id) => {
  const parcels = getParcels()
  return parcels.find(p => p.parcel_id === id)
}

export const updateParcelStatus = (parcelId, newStatus, notes) => {
  const parcels = getParcels()
  const parcel = parcels.find(p => p.parcel_id === parcelId)

  if (!parcel) return null

  parcel.current_status = newStatus
  parcel.estimated_delivery = calculateETA(newStatus, parcel.estimated_delivery)

  if (newStatus === 'Delivered') {
    parcel.actual_delivery = new Date().toISOString()
  }

  parcel.status_timeline.push({
    status: newStatus,
    timestamp: new Date().toISOString(),
    notes: notes || ''
  })

  saveParcels(parcels)
  return parcel
}

export const addParcel = (parcel) => {
  const parcels = getParcels()
  parcels.push(parcel)
  saveParcels(parcels)
  return parcel
}

export const formatDate = (isoString) => {
  if (!isoString) return 'N/A'
  const date = new Date(isoString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
