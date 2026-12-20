# Refined Specification

## User Stories

- **Original**: As a passenger, I want to book a seat in a driver's car so that my ride is reserved.
- **Refined**: As a passenger, I want to book a seat with offline protection and a clear cancellation policy so that my reservation is never lost silently.

- **Original**: As a user, I want to see my eco-impact so that I know how much emissions I saved.
- **Refined**: As a user, I want to see my estimated eco-impact, calculated from shared distance, so that I understand it is an estimate and not a measurement.

## APIs

- **Original**: POST /rides/book
- **Refined**: POST /rides/book { ride_id, passenger_id } with error responses 400, 401, 404, 409 when no seats are available.

- **Original**: POST /auth/login
- **Refined**: POST /auth/login { email, password } returning a session token, 401 on invalid credentials.

## Data Models

- **Original**: Ride: id, driver_id, passenger_ids, status
- **Refined**: Ride: id, driver_id, origin, destination, departure_time, seats_total, seats_available, status (open, full, completed, cancelled)

- **Original**: Booking status with undefined values.
- **Refined**: Booking status: pending, accepted, declined, cancelled, defined consistently in tech_spec.md and refined_spec.md.

## Consistency

- **Original**: Eco-impact described as exact emissions saved.
- **Refined**: Eco-impact described everywhere as an estimate based on shared distance.
