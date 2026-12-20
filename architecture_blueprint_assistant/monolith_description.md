# Monolithic Architecture - CarpoolConnect

## Components
- Auth Module: registration, login, identity verification, session tokens
- Ride Matching Module: route publishing, search, matching, detour limits
- Booking Module: seat reservations, accept/decline, recurring bookings, cancellation
- Payment Module: fare-share calculation, charges, driver payouts
- Notification Module: booking alerts, reminders, trip updates
- Eco-Impact Module: emissions estimate per trip, employer reporting
- Admin Module: verification review, disputes, platform oversight

## Data Flow
User -> Mobile App -> Monolith API -> Modules -> PostgreSQL Database
Payment Module -> External Payment Gateway
Notification Module -> Push and Email Providers

## Database Schema
- Users (id, name, email, role, verified, rating, created_at)
- Rides (id, driver_id, origin, destination, departure_time, seats_total, seats_available, status)
- Bookings (id, ride_id, passenger_id, status, fare_share, created_at)
- Payments (id, booking_id, payer_id, amount, status, created_at)

## Advantages
- Simpler deployment: one application, one release
- Easier debugging: one codebase, direct function calls between modules
- Lower infrastructure cost for a small team and early product
- Strong consistency: booking and payment share one database transaction

## Disadvantages
- Harder to scale modules independently during peak commute hours
- Risk of tight coupling between modules over time
- Larger codebase complexity as features grow
- One failure or deploy affects the whole platform
