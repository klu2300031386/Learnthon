# MediBots Project Structure

```
metabots/
│
├── backend/                          # Spring Boot Backend
│   ├── src/
│   │   └── main/
│   │       ├── java/com/medibots/
│   │       │   ├── HealthcareRcmApplication.java    # Main application
│   │       │   ├── CorsConfig.java                  # CORS configuration
│   │       │   │
│   │       │   ├── model/                           # Entity models
│   │       │   │   ├── Patient.java                 # Patient entity
│   │       │   │   ├── Claim.java                   # Claim entity
│   │       │   │   ├── Bill.java                    # Bill entity
│   │       │   │   └── Payment.java                 # Payment entity
│   │       │   │
│   │       │   ├── repository/                      # Data access layer
│   │       │   │   ├── PatientRepository.java
│   │       │   │   ├── ClaimRepository.java
│   │       │   │   ├── BillRepository.java
│   │       │   │   └── PaymentRepository.java
│   │       │   │
│   │       │   ├── service/                         # Business logic
│   │       │   │   ├── PatientService.java
│   │       │   │   ├── ClaimService.java
│   │       │   │   ├── BillService.java
│   │       │   │   └── PaymentService.java
│   │       │   │
│   │       │   ├── controller/                      # REST APIs
│   │       │   │   ├── PatientController.java
│   │       │   │   ├── ClaimController.java
│   │       │   │   ├── BillController.java
│   │       │   │   └── PaymentController.java
│   │       │   │
│   │       │   ├── ai/                              # AI Agents
│   │       │   │   └── ClaimDenialPredictionAgent.java
│   │       │   │
│   │       │   └── rpa/                             # RPA Bots
│   │       │       ├── PatientOnboardingBot.java
│   │       │       ├── ClaimProcessingBot.java
│   │       │       └── BillingBot.java
│   │       │
│   │       └── resources/
│   │           └── application.properties           # Configuration
│   │
│   └── pom.xml                                      # Maven dependencies
│
├── frontend/                         # React Frontend
│   ├── public/
│   │   └── index.html                               # HTML template
│   │
│   ├── src/
│   │   ├── components/                              # React components
│   │   │   ├── Dashboard.js                         # Main dashboard
│   │   │   ├── PatientRegistration.js               # Patient form
│   │   │   ├── ClaimsDashboard.js                   # Claims management
│   │   │   └── Billing.js                           # Billing & payments
│   │   │
│   │   ├── services/
│   │   │   └── api.js                               # API service layer
│   │   │
│   │   ├── App.js                                   # Main app with routing
│   │   └── index.js                                 # Entry point
│   │
│   └── package.json                                 # NPM dependencies
│
├── database/
│   └── schema.sql                                   # MySQL schema
│
├── README.md                                        # Full documentation
├── QUICKSTART.md                                    # Quick start guide
└── .gitignore                                       # Git ignore rules
```

## 🔑 Key Components

### Backend (Spring Boot)
- **Models**: JPA entities with Lombok
- **Repositories**: Spring Data JPA
- **Services**: Business logic layer
- **Controllers**: REST API endpoints
- **AI Agents**: Predictive analytics
- **RPA Bots**: Automated workflows

### Frontend (React)
- **Components**: Reusable UI components
- **Services**: API communication
- **Routing**: React Router for navigation
- **Styling**: Inline CSS-in-JS

### Database (MySQL)
- **4 Tables**: patients, claims, bills, payments
- **Relationships**: Foreign keys
- **Enums**: Status tracking

## 📦 Dependencies

### Backend
- Spring Boot Web
- Spring Data JPA
- MySQL Connector
- Lombok
- Validation

### Frontend
- React 18
- React Router DOM
- Axios
- React Scripts

## 🔄 Data Flow

```
User → React UI → Axios → REST API → Service → Repository → MySQL
                                          ↓
                                      AI Agent
                                          ↓
                                      RPA Bot
```

## 🤖 Automation Flow

```
Scheduled Bots → Repository → Process Data → Update Status → Save
```
