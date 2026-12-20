# Technical Specification: CarpoolConnect

## System Components
- **Authentication Service**: registration, login, identity verification, and session tokens.
- **Ride Matching Service**: route publishing, search, matching by route and schedule, and detour limits.
- **Booking Service**: seat reservations, accept/decline requests, recurring bookings, and reminders.
- **Payment Service**: fare-share calculation, charges, and driver payouts.
- **Notification Service**: booking alerts, reminders, and trip updates.
- **Eco-Impact Service**: emissions-saved calculation per trip and employer reporting.

## Data Models
- **User**: id, name, email, role (driver/passenger/employer), verified, rating, created_at
- **Ride**: id, driver_id, origin, destination, departure_time, seats_total, seats_available, status
- **Booking**: id, ride_id, passenger_id, status, fare_share, created_at
- **Payment**: id, booking_id, payer_id, amount, status, created_at

## API Endpoints
- POST /auth/register - body: name, email, password, role
- POST /auth/login - body: email, password
- POST /rides - body: origin, destination, departure_time, seats_total
- POST /rides/search - body: pickup, destination, departure_time, max_detour_minutes
- POST /rides/book - body: ride_id, passenger_id
- PATCH /bookings/{id} - body: status (accepted/declined/cancelled)
- POST /payment/charge - body: booking_id, payment_method_id
- GET /users/{id}/eco-impact - returns total CO2 saved and monthly summary

## Error Responses
- 400 Bad Request: invalid or missing parameters
- 401 Unauthorized: missing or invalid session token
- 404 Not Found: ride or booking does not exist
- 409 Conflict: no seats available for the requested ride

## Status Values
- Ride status: open, full, completed, cancelled
- Booking status: pending, accepted, declined, cancelled
