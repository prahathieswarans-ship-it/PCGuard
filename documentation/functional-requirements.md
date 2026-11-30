# PCGuard – Functional Requirements

## 1. Introduction

This document describes the functional requirements of PCGuard, including student operations, administrator operations, device management and lost-and-found workflows.

## 2. User Roles

The system has two primary roles:

1. Student
2. Administrator

Each role has different permissions and responsibilities.

## 3. Student Functional Requirements

### FR-001: Student Registration
The system shall allow students to create accounts using their college identity information.

### FR-002: Student Login
The system shall authenticate registered students before granting access to protected features.

### FR-003: Student Dashboard
The system shall display the student's registered devices, pending verifications and lost-device reports.

### FR-004: Device Registration
The system shall allow students to submit electronic device information.

Device information shall include:
- Device name.
- Category.
- Brand.
- Model.
- Manufacturer serial number, when available.
- Device photographs.
- Ownership evidence, where available.

### FR-005: Device Registration Status
The system shall display the verification status of each registered device.

Possible statuses:
- Pending.
- Approved.
- Rejected.
- Additional Information Required.

### FR-006: View Registered Devices
Students shall only be able to view devices associated with their own accounts.

### FR-007: Lost or Stolen Reporting
Students shall be able to report a registered device as lost or stolen.

### FR-008: Recovery Tracking
Students shall be able to view updates about their lost-device reports.

### FR-009: Device QR Code
The system shall generate a QR code for approved devices.


The QR code shall not expose private student information to unauthorized users.

## 4. Administrator Functional Requirements

### FR-010: Administrator Authentication
The system shall authenticate administrators and enforce administrator-specific permissions.

### FR-011: Administrator Dashboard
The system shall display:
- Total registered devices.
- Pending verification requests.
- Approved devices.
- Lost-device reports.
- Found-device reports.
- Recovery statistics.

### FR-012: Device Verification
Administrators shall be able to review submitted device information and ownership evidence.

### FR-013: Approve or Reject Registration
Administrators shall be able to approve or reject device registration requests.

### FR-014: Device Search
Authorized administrators shall be able to search device records using:
- Manufacturer serial number.
- PCGuard ID.

### FR-015: Duplicate Serial Number Detection
The system shall identify duplicate serial-number registration attempts and flag them for administrative investigation.

The system shall not reveal an existing owner's private information to another student.

### FR-016: Found Device Management
Administrators shall be able to record details of devices handed over to the college lost-and-found process.

### FR-017: Owner Identification
The system shall help authorized administrators identify the registered owner of a found device.

### FR-018: Device Handover
Administrators shall be able to record the return of a recovered device to its verified owner.

## 5. General System Requirements

### FR-019: Unique PCGuard ID
The system shall generate a unique PCGuard ID for every approved device.

### FR-020: Device Status Management
The system shall maintain device lifecycle statuses.

Possible statuses:
- Active.
- Lost.
- Stolen.
- Found.
- Recovered.
- Returned.

### FR-021: Ownership History
The system shall maintain records of important ownership verification and recovery activities.

### FR-022: Input Validation
The system shall validate submitted information before processing or storing it.

### FR-023: Access Control
The system shall restrict protected operations according to the authenticated user's role.

## 6. Non-Functional Requirements

### NFR-001: Security
Sensitive student information shall only be accessible to authorized users.

### NFR-002: Performance
Common application operations should complete within an acceptable response time under normal usage.

### NFR-003: Usability
The application shall provide a simple and understandable user interface.

### NFR-004: Reliability
The system shall handle invalid inputs and unexpected errors without losing existing records.

### NFR-005: Maintainability
The application shall use modular code organization to support future development.

### NFR-006: Scalability
The system architecture should support additional users, devices and college campuses in future versions.

### NFR-007: Data Integrity
The system shall prevent invalid or inconsistent device records.

### NFR-008: Privacy
The system shall minimize collection of personal information and restrict access to sensitive records.

## 7. Future Requirements

- Email and notification integration.
- Advanced reporting.
- College identity verification integration.
- Multi-campus administration.

## 8. Enhanced Device Identification Requirements

### FR-024: Device Information Collection
The system shall collect the following information during device registration:
- Device name.
- Device brand.
- Device model.
- Model number, where available.
- Manufacturer serial number, where available.

### FR-025: Serial Number Validation
The system shall validate manufacturer serial numbers using applicable manufacturer-specific rules wherever available.

The system shall support devices that do not have manufacturer serial numbers.

### FR-026: Duplicate Serial Number Detection
The system shall check submitted serial numbers against existing device registrations and flag potential duplicates for administrator investigation.

### FR-027: Physical Identification Description
The system shall allow students to describe distinctive physical characteristics of their devices.

Examples include:
- Scratches and dents.
- Stickers and markings.
- Colour variations.
- Damaged corners.
- Custom engravings.
- Other distinctive physical characteristics.

### FR-028: Physical Identification Images
The system shall allow students to upload photographs showing distinctive characteristics of their devices.

Students should be able to upload multiple photographs from different angles.

### FR-029: Device Identification Profile
The system shall maintain a device identification profile containing device specifications, serial number information, physical descriptions and identification photographs.

### FR-030: Administrator Identification Review
Administrators shall be able to review the device's identification profile and supporting evidence before approving ownership registration.

### FR-031: Devices Without Serial Numbers
The system shall support device registration using descriptive and photographic identification when a manufacturer serial number is unavailable.

Such registrations may require additional manual ownership verification.