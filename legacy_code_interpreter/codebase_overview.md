# Codebase Overview - Legacy CRM

## Overview
The Legacy CRM is a provided example of a legacy customer relationship management system used for this project.
It is a PHP web application with customer records, payment processing, authentication, and reporting features.
The goal of this analysis is to understand the codebase, identify risks, and propose modernization strategies with AI support.

## Age
First release in 2009, last major update in 2015.
The system has been in use for many years with small fixes, but without a major modernization effort.

## Size
Approximately 45,000 lines of code (LOC) in PHP.
Additional code includes HTML, CSS, JavaScript, and SQL queries embedded in application files.

## Main Dependencies
- PHP, legacy version with deprecated functions still in use
- MySQL 5.6 database
- Deprecated authentication library
- jQuery for browser interactions
- Apache web server

## Known Issues and Pain Points
- No automated tests for critical modules
- Mixed procedural and object-oriented programming style
- High coupling between modules, making refactoring difficult
- Hardcoded credentials found in configuration files
- Weak input validation and limited logging
- Deprecated API usage that may break with newer PHP versions
- Poor documentation for complex business rules

## Architecture Notes
- Customer, payment, authentication, and reporting code are tightly connected.
- Database queries are mixed with presentation logic in several files.
- Business rules are spread across controllers, helpers, and templates.
- Changes in one module can create unexpected effects in other modules.

## Modernization Goals
- Document complex code sections in plain English.
- Identify and prioritize security, reliability, and maintenance risks.
- Add tests around critical payment and authentication behavior before refactoring.
- Replace deprecated dependencies in small, verified steps.
- Reduce coupling between modules and separate database, business, and presentation logic.
