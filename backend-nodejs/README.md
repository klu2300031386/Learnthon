# MediBots Node.js Backend

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure database in `db.js`:
```javascript
host: 'localhost',
user: 'root',
password: 'root',  // Change this
database: 'healthcare_rcm'
```

3. Start server:
```bash
npm start
```

Server runs on: http://localhost:8080

## Features

- ✅ REST APIs for Patients, Claims, Bills, Payments
- ✅ AI Agent for claim denial prediction
- ✅ 3 RPA Bots (automated workflows)
- ✅ MySQL database integration
- ✅ CORS enabled for React frontend

## API Endpoints

- POST /api/patients
- GET /api/patients
- GET /api/patients/:id
- POST /api/claims
- GET /api/claims
- GET /api/claims/patient/:patientId
- GET /api/bills
- GET /api/bills/patient/:patientId
- GET /api/bills/:id
- POST /api/payments
