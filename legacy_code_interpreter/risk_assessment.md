# Risk Assessment - Legacy CRM

## Overview
This document identifies and prioritizes risks in the Legacy CRM example codebase.
Severity is assigned as Low, Medium, or High based on security impact, reliability impact, and difficulty of fixing the risk safely.

## Risk Table
| Risk | Severity | Notes |
| --- | --- | --- |
| Hardcoded credentials | High | Found in config.php, rotate credentials and move secrets to environment variables |
| Deprecated authentication library | High | Login depends on unsupported code, replace with secure session handling |
| Deprecated PHP API usage | High | Relies on removed or deprecated PHP functions, may break on upgrade |
| Missing unit tests | Medium | Critical payment and customer modules are untested, add tests before refactoring |
| Tight coupling between modules | Medium | Makes refactoring difficult and changes can break unrelated features |
| Weak input validation | High | Payment and customer forms may accept invalid or unsafe data |
| No logging | Low | Debugging failures is harder, add safe logging without passwords or payment data |
| Mixed procedural and OOP style | Medium | Inconsistent structure makes the codebase harder to understand and maintain |
| MySQL 5.6 database | Medium | Old database version may miss security fixes and modern features |
| Poor documentation | Low | Complex business rules are hard to verify, document plain English explanations |

## Priority Order
1. Fix hardcoded credentials and rotate exposed secrets first.
2. Replace deprecated authentication and PHP API usage in small verified steps.
3. Add tests around payment, login, and customer save behavior before refactoring.
4. Reduce coupling between database, business, and presentation logic.
5. Add safe logging and documentation for critical workflows.

## Mitigation Notes
- Do not store passwords, tokens, or payment card data in logs or configuration files.
- Test each modernization step before moving to the next risk.
- Keep changes small so failures are easy to find and reverse.
- Use AI explanations to understand legacy code, then verify every claim with code review and tests.
