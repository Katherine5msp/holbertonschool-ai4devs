# Specification Changelog

## Change 1
- File: user_stories.md
- Update: Added offline and error handling acceptance criteria to User Story 3 (booking).
- Reason: Missing edge case - booking must fail safely without connection instead of losing the reservation.

## Change 2
- File: user_stories.md
- Update: Added cancellation policy criteria to User Story 3.
- Reason: Ambiguous requirement - neither driver nor passenger knew what happens on late cancellation.

## Change 3
- File: tech_spec.md
- Update: Added error responses section (400, 401, 404, 409) for API endpoints.
- Reason: Missing edge case - endpoints described success only, with no failure behavior.

## Change 4
- File: tech_spec.md
- Update: Added status values for Ride (open, full, completed, cancelled) and Booking (pending, accepted, declined, cancelled).
- Reason: Inconsistent terminology - status was used in models without defined values.

## Change 5
- File: product_idea.md
- Update: Clarified that eco-impact is an estimate based on shared distance, not a measured value.
- Reason: Overly strong claim - the original wording implied exact emissions measurement.

## Change 6
- File: system_architecture.mmd
- Update: Added Database connections from Booking and Eco-Impact services.
- Reason: Completeness - diagram omitted data flow for two services that store data.
