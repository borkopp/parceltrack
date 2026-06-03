# ParcelTrack — Product Requirements Document
> Use this document as full context to build the application from scratch.

---

## Overview

**ParcelTrack** is a real-time parcel tracking web application for a small local courier/postal service. It has two sides:

1. **Staff portal** — internal, login-protected. Staff register parcels, update delivery statuses, and monitor active deliveries.
2. **Customer tracking page** — public, no login. Customers enter a tracking code to see their parcel's status and timeline.

---

## Tech Stack

- **Frontend:** React (with React Router for navigation)
- **Styling:** Tailwind CSS
- **State:** React state + localStorage (no backend needed — persist all data in localStorage)
- **No authentication library needed** — simple hardcoded staff credentials are fine for the prototype

---

## User Roles

| Role | Access |
|---|---|
| **Postal Staff / Operations Officer** | Login required. Can register parcels, update statuses, view dashboard. |
| **Logistics Manager** | Same as staff — use the same login for simplicity. |
| **Customer** | No login. Public tracking page only. Read-only. |

---

## Pages & Routes

| Route | Page | Who sees it |
|---|---|---|
| `/login` | Staff Login | Staff |
| `/dashboard` | Active Deliveries Dashboard | Staff (protected) |
| `/register` | Register New Parcel | Staff (protected) |
| `/parcel/:id` | Parcel Detail & Status Update | Staff (protected) |
| `/track` | Customer Tracking Page | Public |

Redirect unauthenticated users from protected routes to `/login`.
After login, redirect to `/dashboard`.

---

## Data Model

Store everything in **localStorage**. Use two keys:

### `parcels` — array of parcel objects
```json
{
  "parcel_id": "uuid",
  "tracking_number": "PT-XXXXXXXX",
  "sender_name": "string",
  "recipient_name": "string",
  "recipient_address": "string",
  "recipient_phone": "string",
  "weight_kg": "number",
  "current_status": "string",
  "registered_date": "ISO datetime string",
  "estimated_delivery": "ISO datetime string",
  "actual_delivery": "ISO datetime string or null",
  "status_timeline": [
    {
      "status": "string",
      "timestamp": "ISO datetime string",
      "notes": "string"
    }
  ]
}
```

### `staff_session` — simple session flag
```json
{ "logged_in": true }
```

---

## Parcel Statuses (in order)

```
Registered → Picked Up → In Transit → Out for Delivery → Delivered
                                                        → Delivery Failed
```

Status can only move **forward**. Enforce this in the UI — only show valid next statuses in the dropdown.

---

## Estimated Delivery (ETA) Logic

Keep it simple. When a parcel is registered or its status updates, calculate ETA as:

| Current Status | ETA from now |
|---|---|
| Registered | +5 days |
| Picked Up | +4 days |
| In Transit | +3 days |
| Out for Delivery | +1 day |
| Delivered | Set `actual_delivery` to now, clear ETA |
| Delivery Failed | Add +2 days to current ETA |

---

## Screens — Detailed Requirements

### 1. Login Page (`/login`)
- Email and password fields
- Hardcode one valid account: `staff@parceltrack.com` / `admin123`
- On success: set `staff_session` in localStorage, redirect to `/dashboard`
- Show error message on wrong credentials

---

### 2. Dashboard (`/dashboard`)
- Header with app name + **Logout** button (clears session, redirects to `/login`)
- **"Register New Parcel"** button → navigates to `/register`
- Table of all parcels with columns:
  - Tracking Number
  - Recipient Name
  - Current Status (show as a colored badge)
  - Estimated Delivery
  - Action: "View Details" button → `/parcel/:id`
- If no parcels exist yet, show an empty state message
- Status badge colors:
  - Registered → grey
  - Picked Up → blue
  - In Transit → yellow/orange
  - Out for Delivery → purple
  - Delivered → green
  - Delivery Failed → red

---

### 3. Register New Parcel (`/register`)
- Form fields (all required):
  - Sender Name
  - Recipient Name
  - Delivery Address
  - Recipient Phone
  - Weight (kg)
- On submit:
  - Validate all fields are filled
  - Generate tracking number: `PT-` + 8 random uppercase alphanumeric characters
  - Set `current_status` = `"Registered"`
  - Set `registered_date` = now
  - Calculate initial ETA
  - Add first timeline entry: `{ status: "Registered", timestamp: now }`
  - Save to localStorage
  - Redirect to `/dashboard`
- "Cancel" button → back to dashboard

---

### 4. Parcel Detail Page (`/parcel/:id`)
- Display all parcel fields at the top (tracking number, sender, recipient, address, phone, weight)
- Current status badge (same color scheme as dashboard)
- **Update Status** section:
  - Dropdown showing only valid next statuses (based on current status)
  - Optional notes text field
  - "Update Status" button
  - On update: add entry to `status_timeline`, update `current_status`, recalculate ETA, save
- **Status Timeline** below — chronological list of all past statuses:
  - Each entry shows: status badge, timestamp (formatted nicely), notes if any
- "Back to Dashboard" button

---

### 5. Customer Tracking Page (`/track`)
- Accessible from the app's main URL — add a small "Track your parcel" link on the login page too
- Large heading: "Track Your Parcel"
- Tracking code input field + "Track" button
- On submit:
  - Search `parcels` in localStorage for matching `tracking_number` (case-insensitive)
  - If not found: show error "No parcel found with this tracking code"
  - If found: display:
    - Current status (large colored badge)
    - Estimated delivery date
    - Full status timeline (same style as detail page)
- No back-end needed — reads directly from localStorage

---

## Business Rules to Enforce in Code

1. All 5 parcel registration fields are required — block submit if any are empty
2. Tracking number is auto-generated — never user-editable
3. Status dropdown on detail page only shows valid forward transitions
4. Staff cannot access `/dashboard`, `/register`, or `/parcel/:id` without being logged in
5. Customer tracking page is always public — no auth check
6. When status is set to `Delivered`, set `actual_delivery` to current datetime

---

## Nice-to-Have (build these only after core features work)

- Search/filter bar on the dashboard (filter by status or recipient name)
- Confirmation modal before status update
- Print-friendly tracking result on customer page
- Responsive mobile layout

---

## Seed Data

On first load (if localStorage is empty), populate with **3 sample parcels** at different stages so the dashboard isn't empty:

| Tracking # | Recipient | Status |
|---|---|---|
| PT-DEMO0001 | Ana Kovač | In Transit |
| PT-DEMO0002 | Stefan Milov | Out for Delivery |
| PT-DEMO0003 | Maja Petrov | Delivered |
