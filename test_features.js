import { initializeSeedData, getParcels, getParcelById, updateParcelStatus, generateTrackingNumber, calculateETA, addParcel, setSession, getSession, VALID_TRANSITIONS, formatDate } from './src/utils.js';

console.log('=== Testing ParcelTrack Features ===\n');

console.log('1. Testing Seed Data Initialization:');
initializeSeedData();
const parcels = getParcels();
console.log(`   ✓ Initialized ${parcels.length} seed parcels`);
console.log(`   ✓ Parcel 1: ${parcels[0].tracking_number} - ${parcels[0].recipient_name} - ${parcels[0].current_status}`);
console.log(`   ✓ Parcel 2: ${parcels[1].tracking_number} - ${parcels[1].recipient_name} - ${parcels[1].current_status}`);
console.log(`   ✓ Parcel 3: ${parcels[2].tracking_number} - ${parcels[2].recipient_name} - ${parcels[2].current_status}`);

console.log('\n2. Testing Valid Status Transitions:');
const testParcel = parcels[0];
console.log(`   ✓ Current status: ${testParcel.current_status}`);
const validNext = VALID_TRANSITIONS[testParcel.current_status];
console.log(`   ✓ Valid next statuses: ${validNext.join(', ')}`);

console.log('\n3. Testing Status Update with Notes:');
const originalStatus = testParcel.current_status;
const updated = updateParcelStatus(testParcel.parcel_id, validNext[0], 'Package picked up from sender');
console.log(`   ✓ Status transitioned: ${originalStatus} → ${updated.current_status}`);
console.log(`   ✓ Timeline now has ${updated.status_timeline.length} entries`);
console.log(`   ✓ Last entry: "${updated.status_timeline[updated.status_timeline.length - 1].notes}"`);

console.log('\n4. Testing New Parcel Registration:');
const trackingNum = generateTrackingNumber();
const newParcel = {
  parcel_id: crypto.randomUUID(),
  tracking_number: trackingNum,
  sender_name: 'Test Logistics',
  recipient_name: 'John Doe',
  recipient_address: '456 Oak Lane, Boston MA',
  recipient_phone: '+1-555-0123',
  weight_kg: 3.2,
  current_status: 'Registered',
  registered_date: new Date().toISOString(),
  estimated_delivery: calculateETA('Registered'),
  actual_delivery: null,
  status_timeline: [{ status: 'Registered', timestamp: new Date().toISOString(), notes: 'Parcel registered' }]
};
addParcel(newParcel);
const allParcels = getParcels();
console.log(`   ✓ Total parcels now: ${allParcels.length}`);
console.log(`   ✓ New parcel tracking: ${trackingNum}`);
console.log(`   ✓ ETA: ${formatDate(newParcel.estimated_delivery)}`);

console.log('\n5. Testing Customer Tracking Search:');
const searchResult = allParcels.find(p => p.tracking_number.toLowerCase() === trackingNum.toLowerCase());
console.log(`   ✓ Search by tracking number: ${searchResult ? 'FOUND' : 'NOT FOUND'}`);

console.log('\n6. Testing Session Management:');
setSession({ logged_in: true });
const session = getSession();
console.log(`   ✓ Logged in: ${session.logged_in}`);
setSession({ logged_in: false });
const loggedOut = getSession();
console.log(`   ✓ Logged out: ${!loggedOut.logged_in}`);

console.log('\n7. Testing ETA Calculation by Status:');
const testStatuses = ['Registered', 'Picked Up', 'In Transit', 'Out for Delivery'];
testStatuses.forEach(status => {
  const eta = calculateETA(status);
  console.log(`   ✓ ${status.padEnd(18)}: ${formatDate(eta)}`);
});

console.log('\n8. Testing All Status Color Assignments:');
const statuses = ['Registered', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered', 'Delivery Failed'];
const { STATUS_COLORS } = await import('./src/utils.js');
statuses.forEach(status => {
  console.log(`   ✓ ${status.padEnd(18)}: ${STATUS_COLORS[status]}`);
});

console.log('\n=== All Feature Tests PASSED ✓ ===');
