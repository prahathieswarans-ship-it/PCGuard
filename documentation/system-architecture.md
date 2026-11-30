# PCGuard – System Architecture

## 1. Architecture Overview

PCGuard will use a client-server architecture with a React frontend, Node.js and Express backend, and MongoDB database.

The frontend will communicate with the backend through REST APIs using HTTP requests.

The backend will handle business logic, authentication, authorization, validation and database operations.

## 2. Technology Architecture

### Frontend
Technology: React

Responsibilities:
- Display the user interface.
- Manage application navigation.
- Collect user input.
- Perform basic client-side validation.
- Communicate with backend APIs.
- Display device information and status.

### Backend
Technology: Node.js and Express.js

Responsibilities:
- Handle HTTP requests.
- Implement application business logic.
- Authenticate users.
- Enforce role-based authorization.
- Validate incoming data.
- Communicate with MongoDB.
- Handle device registration and recovery operations.

### Database
Technology: MongoDB

Responsibilities:
- Store student account information.
- Store registered device information.
- Store lost-and-found reports.
- Store recovery and handover records.
- Maintain data relationships and integrity.

## 3. High-Level Architecture

```mermaid
flowchart TD
    STUDENT["Student"]
    ADMIN["Administrator"]

    STUDENT --> FRONTEND["React Frontend"]
    ADMIN --> FRONTEND

    FRONTEND --> API["Express REST API"]

    API --> AUTH["Authentication & Authorization"]
    AUTH --> LOGIC["Business Logic"]

    LOGIC --> DB["MongoDB Database"]
    LOGIC --> FILES["File / Image Storage"]
    LOGIC --> QR["QR Code Generator"]

    DB --> STUDENTS["Students Collection"]
    DB --> DEVICES["Devices Collection"]
    DB --> LOST["Lost Reports Collection"]
    DB --> FOUND["Found Reports Collection"]
    DB --> RECOVERY["Recovery Records Collection"]
```

## 4. Database Design

The initial database name will be:

`pcguard`

Proposed collections:

### students
Stores student account information.

### devices
Stores electronic device registration records.

### lost_reports
Stores reports about lost or stolen devices.

### found_reports
Stores information about devices found and handed over to administrators.

### recovery_records
Stores device recovery and handover history.

## 5. Device Identification

Each registered device will have three identifiers:

1. MongoDB ObjectId – Internal database identifier.
2. Manufacturer Serial Number – Manufacturer-assigned identifier, when available.
3. PCGuard ID – Application-generated identifier.

A QR code will reference the device's PCGuard record through a controlled application route.

The QR code shall not contain private owner information.

## 6. Authentication and Authorization

The system shall distinguish between Student and Administrator roles.

Students shall only access their own device registrations and reports.

Administrators shall have permission to verify registrations, search ownership records and manage recovery operations.

Backend authorization shall be enforced independently of frontend navigation.

## 7. API Design

Initial planned API groups:

| API group | Responsibility |
|---|---|
| `/api/auth` | Registration and authentication |
| `/api/students` | Student account operations |
| `/api/devices` | Device registration and management |
| `/api/lost-reports` | Lost-device reporting |
| `/api/found-reports` | Found-device management |
| `/api/recovery` | Recovery and handover operations |
| `/api/admin` | Administrative operations |

## 8. Security Architecture

- Passwords shall be securely hashed.
- Protected endpoints shall require authentication.
- Role-based authorization shall be enforced on the backend.
- Sensitive information shall not be publicly exposed.
- Uploaded files shall be validated.
- Database credentials shall be stored in environment variables.
- Production communication shall use HTTPS.

## 9. Development Architecture

The project shall maintain separate frontend and backend applications.

```text
PCGuard/
│
├── frontend/
│   └── React Application
│
├── backend/
│   └── Node.js + Express Application
│
├── documentation/
│   ├── project-overview.md
│   ├── functional-requirements.md
│   └── system-architecture.md
│
├── .gitignore
└── README.md
```

## 10. Future Architecture Improvements

- Automated testing.
- Centralized logging.
- Notification services.
- Cloud-based file storage.
- Production deployment.
- Monitoring and backup systems.