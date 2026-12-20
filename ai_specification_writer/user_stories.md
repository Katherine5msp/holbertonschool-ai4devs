# User Stories: CarpoolConnect

### User Story 1
As a passenger, I want to search for nearby drivers so that I can find a quick ride.

**Acceptance Criteria**:
- User enters pickup and destination.
- System displays available drivers within 5 km.
- Ride can be booked in under 2 minutes.

**Priority**: MVP

### User Story 2
As a driver, I want to publish my commute route and schedule so that passengers traveling the same way can join me.

**Acceptance Criteria**:
- Driver enters origin, destination, departure time, and available seats.
- Route is visible to matching passengers.
- Driver can edit or cancel a published route.

**Priority**: MVP

### User Story 3
As a passenger, I want to book a seat in a driver's car so that my ride is reserved.

**Acceptance Criteria**:
- Passenger selects a route and confirms the booking.
- Driver receives a booking notification.
- Seat count decreases after booking.

**Priority**: MVP

### User Story 4
As a user, I want a verified profile so that other users can trust me.

**Acceptance Criteria**:
- User verifies identity with a work email or ID.
- Verified badge appears on the profile.
- Unverified users cannot book or publish rides.

**Priority**: MVP

### User Story 5
As a passenger, I want to pay my share of fuel costs in the app so that I do not need cash.

**Acceptance Criteria**:
- Fare share is calculated from distance and seats.
- Passenger pays with a saved payment method.
- Driver receives payment after the trip.

**Priority**: High

### User Story 6
As a driver, I want to accept or decline booking requests so that I control who rides with me.

**Acceptance Criteria**:
- Driver sees passenger profile and rating before deciding.
- Declined passengers are notified automatically.
- Accepted bookings appear in the driver's trip list.

**Priority**: High

### User Story 7
As a user, I want to rate and review my trip partners so that the community stays safe and reliable.

**Acceptance Criteria**:
- Rating prompt appears after each completed trip.
- Ratings use a 1 to 5 star scale with an optional comment.
- Average rating is shown on each profile.

**Priority**: High

### User Story 8
As a commuter, I want recurring commute scheduling so that I do not book the same ride every day.

**Acceptance Criteria**:
- User selects days of the week and times.
- System creates the recurring bookings automatically.
- User can pause or cancel the recurrence.

**Priority**: Medium

### User Story 9
As a passenger, I want ride reminders so that I do not miss my pickup.

**Acceptance Criteria**:
- Reminder is sent 30 minutes before pickup.
- Reminder shows pickup point and driver details.
- User can turn reminders on or off.

**Priority**: Medium

### User Story 10
As a user, I want to see my eco-impact so that I know how much emissions I saved.

**Acceptance Criteria**:
- Each shared trip calculates estimated CO2 saved.
- Profile shows total emissions saved over time.
- Monthly summary is available.

**Priority**: Medium

### User Story 11
As an employer, I want a dashboard of employee commuting so that I can report sustainability impact.

**Acceptance Criteria**:
- Dashboard shows total shared trips and emissions saved.
- Data can be exported for reporting.
- Only aggregated data is shown, not individual trips.

**Priority**: Low

### User Story 12
As a driver, I want route matching that limits detours so that sharing does not make my commute much longer.

**Acceptance Criteria**:
- Matches show estimated added detour time.
- Driver can set a maximum detour limit.
- Routes over the limit are not suggested.

**Priority**: Low

## Edge Cases

- Offline booking: if the connection is lost during booking, the reservation is not confirmed and the passenger is notified to retry.
- Cancellation: cancelling less than 1 hour before departure notifies the other party and frees the seat.
