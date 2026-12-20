# Microservices Architecture - CarpoolConnect

## Services
- API Gateway: routing, authentication check, rate limiting
- Auth Service: registration, login, JWT tokens, identity verification
- Ride Matching Service: route publishing, search, matching, detour limits
- Booking Service: seat reservations, accept/decline, recurring bookings, cancellation
- Payment Service: fare-share calculation, charges, driver payouts
- Notification Service: booking alerts, reminders, trip updates
- Eco-Impact Service: emissions estimate, employer reporting

## Communication
- REST APIs between client and services via API Gateway
- Synchronous REST between Booking, Matching, and Payment for reservation flow
- Event-driven messaging with a message queue for notifications and eco-impact updates
- Each service publishes domain events such as BookingConfirmed and TripCompleted

## Databases
- Auth Service -> PostgreSQL
- Ride Matching Service -> PostgreSQL with geospatial indexes
- Booking Service -> PostgreSQL
- Payment Service -> PostgreSQL
- Notification Service -> Redis queue
- Eco-Impact Service -> PostgreSQL

## Deployment
- Docker containers orchestrated with Kubernetes
- CI/CD pipelines for each service, independent deploys
- Hosted on a managed cloud Kubernetes service
- Horizontal scaling for Matching and Booking during peak commute hours
- Centralized logging, metrics, and tracing across services
