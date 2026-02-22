# MediBots System Architecture

## 🏗️ High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         PRESENTATION LAYER                       │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────┐  ┌─────────┐│
│  │  Dashboard   │  │   Patients   │  │  Claims  │  │ Billing ││
│  │  Component   │  │  Component   │  │Component │  │Component││
│  └──────────────┘  └──────────────┘  └──────────┘  └─────────┘│
│                                                                  │
│                      React.js Frontend                          │
│                      (Port 3000)                                │
└────────────────────────────┬─────────────────────────────────────┘
                             │ HTTP/REST
                             │ (Axios)
┌────────────────────────────▼─────────────────────────────────────┐
│                         API LAYER                                │
│                                                                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │ Patient  │  │  Claim   │  │   Bill   │  │ Payment  │       │
│  │Controller│  │Controller│  │Controller│  │Controller│       │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘       │
│       │             │              │             │              │
│       │             │              │             │              │
│  ┌────▼─────┐  ┌───▼──────┐  ┌───▼──────┐  ┌───▼──────┐      │
│  │ Patient  │  │  Claim   │  │   Bill   │  │ Payment  │      │
│  │ Service  │  │ Service  │  │ Service  │  │ Service  │      │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘      │
│       │             │              │             │              │
│                     │                                           │
│              ┌──────▼──────┐                                   │
│              │   AI Agent  │                                   │
│              │   Denial    │                                   │
│              │  Prediction │                                   │
│              └─────────────┘                                   │
│                                                                  │
│                   Spring Boot Backend                           │
│                   (Port 8080)                                   │
└────────────────────────────┬─────────────────────────────────────┘
                             │ JPA/Hibernate
                             │
┌────────────────────────────▼─────────────────────────────────────┐
│                      DATA ACCESS LAYER                           │
│                                                                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │ Patient  │  │  Claim   │  │   Bill   │  │ Payment  │       │
│  │Repository│  │Repository│  │Repository│  │Repository│       │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘       │
│       │             │              │             │              │
└───────┼─────────────┼──────────────┼─────────────┼──────────────┘
        │             │              │             │
┌───────▼─────────────▼──────────────▼─────────────▼──────────────┐
│                      DATABASE LAYER                              │
│                                                                  │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │ patients │  │  claims  │  │  bills   │  │ payments │       │
│  │  table   │  │  table   │  │  table   │  │  table   │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
│                                                                  │
│                      MySQL Database                             │
│                      (Port 3306)                                │
└──────────────────────────────────────────────────────────────────┘


┌──────────────────────────────────────────────────────────────────┐
│                      AUTOMATION LAYER                            │
│                                                                  │
│  ┌─────────────────────┐  ┌─────────────────────┐              │
│  │    RPA BOTS         │  │    AI AGENTS        │              │
│  │                     │  │                     │              │
│  │ ┌─────────────────┐ │  │ ┌─────────────────┐ │              │
│  │ │  Onboarding Bot │ │  │ │ Denial Predictor│ │              │
│  │ │  (60s interval) │ │  │ │  Risk Scoring   │ │              │
│  │ └─────────────────┘ │  │ └─────────────────┘ │              │
│  │                     │  │                     │              │
│  │ ┌─────────────────┐ │  │                     │              │
│  │ │ Processing Bot  │ │  │                     │              │
│  │ │ (120s interval) │ │  │                     │              │
│  │ └─────────────────┘ │  │                     │              │
│  │                     │  │                     │              │
│  │ ┌─────────────────┐ │  │                     │              │
│  │ │  Billing Bot    │ │  │                     │              │
│  │ │ (180s interval) │ │  │                     │              │
│  │ └─────────────────┘ │  │                     │              │
│  └─────────────────────┘  └─────────────────────┘              │
└──────────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow Diagrams

### 1. Patient Onboarding Flow
```
User Input → React Form → POST /api/patients → PatientService
                                                      ↓
                                              Save to Database
                                                      ↓
                                              Status: PENDING
                                                      ↓
                                          [Wait 60 seconds]
                                                      ↓
                                          OnboardingBot runs
                                                      ↓
                                          Validates patient data
                                                      ↓
                                          Status: VERIFIED
```

### 2. Claim Processing Flow
```
User Input → React Form → POST /api/claims → ClaimService
                                                    ↓
                                            AI Agent analyzes
                                                    ↓
                                            Calculate risk score
                                                    ↓
                                            Generate recommendation
                                                    ↓
                                            Save with AI data
                                                    ↓
                                            Status: SUBMITTED
                                                    ↓
                                        [Wait 120 seconds]
                                                    ↓
                                        ProcessingBot runs
                                                    ↓
                                        Reviews risk score
                                                    ↓
                                        Status: UNDER_REVIEW
```

### 3. Billing & Payment Flow
```
Approved Claim → [Wait 180 seconds] → BillingBot runs
                                            ↓
                                    Generate bill
                                            ↓
                                    Calculate amounts
                                            ↓
                                    Status: GENERATED
                                            ↓
User views bill → Click Pay Now → POST /api/payments
                                            ↓
                                    Process payment
                                            ↓
                                    Update bill status
                                            ↓
                                    Status: PAID
```

## 🎯 Component Interaction

### Frontend Components
```
App.js (Router)
    ├── Dashboard.js (Statistics)
    ├── PatientRegistration.js (Form)
    ├── ClaimsDashboard.js (List + Form)
    └── Billing.js (List + Payment)
         ↓
    api.js (Service Layer)
         ↓
    Axios HTTP Client
```

### Backend Components
```
Controller (REST Endpoints)
    ↓
Service (Business Logic)
    ↓
Repository (Data Access)
    ↓
Database (MySQL)

AI Agent ←→ Service (Integration)
RPA Bot ←→ Repository (Direct Access)
```

## 🔐 Security Flow
```
React Request → CORS Check → Controller → Validation
                                              ↓
                                        Service Layer
                                              ↓
                                        Transaction
                                              ↓
                                        Database
```

## ⚡ Automation Schedule
```
Time: 0s    60s   120s   180s   240s   300s   360s
      |      |      |      |      |      |      |
      └──────┴──────┴──────┴──────┴──────┴──────┴───→

Onboarding: ✓      ✓             ✓             ✓
Processing:        ✓             ✓             ✓
Billing:                  ✓             ✓
```

## 📊 Database Relationships
```
patients (1) ──────→ (N) claims
    │                     │
    │                     │
    ↓                     ↓
   (N) bills ←──────── (1) claims
    │
    │
    ↓
   (N) payments
```

## 🚀 Deployment Architecture
```
┌─────────────┐
│   Browser   │
└──────┬──────┘
       │
┌──────▼──────┐
│   Nginx     │ (Optional)
│ Port 80/443 │
└──────┬──────┘
       │
┌──────▼──────────┐
│  React App      │
│  Port 3000      │
└──────┬──────────┘
       │
┌──────▼──────────┐
│ Spring Boot     │
│  Port 8080      │
└──────┬──────────┘
       │
┌──────▼──────────┐
│  MySQL DB       │
│  Port 3306      │
└─────────────────┘
```

## 🎨 Technology Stack Visualization
```
┌─────────────────────────────────────┐
│         Frontend Stack              │
│  React 18 + React Router + Axios    │
└─────────────────────────────────────┘
                 ↕
┌─────────────────────────────────────┐
│         Backend Stack               │
│  Spring Boot + JPA + Lombok         │
└─────────────────────────────────────┘
                 ↕
┌─────────────────────────────────────┐
│         Database Stack              │
│         MySQL 8.0                   │
└─────────────────────────────────────┘
```
