# Fraud Alert API - API Requirements

## Domain Overview
The Fraud Alert API supports real-time fraud monitoring for financial transactions. It receives transactions, evaluates risk signals, creates fraud alerts, and helps analysts review, assign, escalate, and resolve suspicious activity. The domain combines transaction screening, alert management, case notes, and risk reporting.

## Target Users
- Fraud analysts who review and resolve alerts.
- Risk managers who monitor alert volume, severity, and trends.
- System administrators who manage users, roles, and alert rules.
- Auditors who need read-only access to alerts and case history.
- External banking systems that submit transactions for screening.

## Core Entities
- User: an analyst, manager, administrator, or auditor with a role.
- Account: a customer account linked to transactions.
- Transaction: a financial movement submitted for fraud screening.
- FraudAlert: a suspicious-activity record created from a transaction or manually by an analyst.
- CaseNote: an analyst note attached to a fraud alert.

## Core Operations
1. POST /auth/register - Register a new user account.
2. POST /auth/login - Authenticate a user and return a JWT token.
3. POST /transactions - Submit a transaction for fraud screening.
4. GET /transactions/{transactionId} - Retrieve one transaction and its risk result.
5. GET /alerts - List fraud alerts with filtering, sorting, and pagination.
6. GET /alerts/{alertId} - Retrieve the details of one fraud alert.
7. POST /alerts - Create a fraud alert manually.
8. PATCH /alerts/{alertId} - Update alert status, severity, or assigned analyst.
9. POST /alerts/{alertId}/notes - Add a case note to a fraud alert.
10. POST /alerts/{alertId}/escalate - Escalate a fraud alert to a risk manager.
11. GET /accounts/{accountId}/risk-summary - Retrieve an account risk summary.
12. DELETE /alerts/{alertId} - Delete a fraud alert (administrators only).

## Data Validation Rules
- Transaction amount is required and must be greater than zero.
- Currency is required and must be a three-letter ISO 4217 code, such as USD or EUR.
- Account ID, transaction ID, and timestamp are required for every transaction.
- Timestamps must use ISO 8601 format.
- Email addresses must be valid and unique for each user.
- Passwords must contain at least eight characters.
- Alert severity must be one of: low, medium, high, critical.
- Alert status must be one of: open, under_review, escalated, resolved, false_positive.
- Risk score must be an integer between 0 and 100.
- Case notes cannot be empty and cannot exceed 1000 characters.

## Business Rules
- A transaction with a risk score of 70 or higher creates a fraud alert automatically.
- Critical alerts must be assigned to an analyst or escalated to a risk manager.
- Only administrators can delete fraud alerts.
- Auditors have read-only access and cannot modify alerts.
- Every status change is recorded in the alert history for auditing.

## Request and Response Format
- All requests and responses use JSON.
- Successful responses include the requested data and, for lists, pagination metadata.
- List endpoints support page and limit query parameters for pagination.
- Dates and timestamps in responses use ISO 8601 format.

## Error Handling
- 400 Bad Request: invalid or missing input data.
- 401 Unauthorized: missing or invalid authentication token.
- 403 Forbidden: the user role does not allow the operation.
- 404 Not Found: the requested transaction, alert, or account does not exist.
- 409 Conflict: duplicate transaction ID or duplicate user email.
- 500 Internal Server Error: unexpected server failure.

## Non-Functional Requirements
- Latency: read endpoints respond in under 200 ms at the 95th percentile.
- Latency: transaction screening responds in under 500 ms at the 95th percentile.
- Authentication: JWT bearer tokens are required for all endpoints except register and login.
- Authorization: role-based access control for analysts, managers, administrators, and auditors.
- Rate limits: maximum 100 requests per minute per authenticated user.
- Security: all traffic uses HTTPS, and passwords are stored hashed, never in plain text.
- Availability: the API targets 99.9 percent uptime.
- Auditability: alert changes, assignments, and escalations are logged with user and timestamp.
