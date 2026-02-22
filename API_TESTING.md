# API Testing Guide - MediBots

## 🔌 Base URL
```
http://localhost:8080/api
```

## 📝 Sample API Requests

### 1. Patient APIs

#### Create Patient
```bash
POST http://localhost:8080/api/patients
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "dateOfBirth": "1985-05-15",
  "email": "john.doe@email.com",
  "phone": "555-0123",
  "address": "123 Main St, City, State 12345",
  "insuranceProvider": "Blue Cross Blue Shield",
  "insurancePolicyNumber": "BC123456789"
}
```

#### Get All Patients
```bash
GET http://localhost:8080/api/patients
```

#### Get Patient by ID
```bash
GET http://localhost:8080/api/patients/1
```

### 2. Claim APIs

#### Create Claim
```bash
POST http://localhost:8080/api/claims
Content-Type: application/json

{
  "patient": {
    "id": 1
  },
  "serviceDate": "2024-01-15",
  "procedureCode": "99213",
  "diagnosisCode": "J06.9",
  "claimAmount": 500.00,
  "providerName": "City Hospital"
}
```

#### Get All Claims
```bash
GET http://localhost:8080/api/claims
```

#### Get Claims by Patient
```bash
GET http://localhost:8080/api/claims/patient/1
```

### 3. Bill APIs

#### Get All Bills
```bash
GET http://localhost:8080/api/bills
```

#### Get Bills by Patient
```bash
GET http://localhost:8080/api/bills/patient/1
```

#### Get Bill by ID
```bash
GET http://localhost:8080/api/bills/1
```

### 4. Payment APIs

#### Process Payment
```bash
POST http://localhost:8080/api/payments
Content-Type: application/json

{
  "bill": {
    "id": 1
  },
  "amount": 100.00,
  "paymentMethod": "CREDIT_CARD"
}
```

## 🧪 Testing Scenarios

### Scenario 1: Complete Patient Journey

#### Step 1: Register Patient
```json
POST /api/patients
{
  "firstName": "Jane",
  "lastName": "Smith",
  "dateOfBirth": "1990-03-20",
  "email": "jane.smith@email.com",
  "phone": "555-0456",
  "address": "456 Oak Ave, Town, State 67890",
  "insuranceProvider": "Aetna",
  "insurancePolicyNumber": "AET987654321"
}
```
**Expected**: Patient created with status PENDING

#### Step 2: Wait 60 seconds
**Expected**: OnboardingBot changes status to VERIFIED

#### Step 3: Submit Claim
```json
POST /api/claims
{
  "patient": {"id": 2},
  "serviceDate": "2024-01-20",
  "procedureCode": "99214",
  "diagnosisCode": "I10",
  "claimAmount": 750.00,
  "providerName": "Medical Center"
}
```
**Expected**: Claim created with AI risk score and recommendation

#### Step 4: Wait 120 seconds
**Expected**: ProcessingBot changes status to UNDER_REVIEW

#### Step 5: Manually approve claim (update status to APPROVED)

#### Step 6: Wait 180 seconds
**Expected**: BillingBot generates bill

#### Step 7: Process Payment
```json
POST /api/payments
{
  "bill": {"id": 1},
  "amount": 150.00,
  "paymentMethod": "CREDIT_CARD"
}
```
**Expected**: Payment processed, bill status updated

### Scenario 2: High-Risk Claim

#### Submit Claim with Missing Data
```json
POST /api/claims
{
  "patient": {"id": 1},
  "serviceDate": "2024-01-25",
  "procedureCode": "",
  "diagnosisCode": "",
  "claimAmount": 15000.00,
  "providerName": "Specialist Clinic"
}
```
**Expected**: High denial risk score (>60%), recommendation to review

### Scenario 3: Multiple Payments

#### Partial Payment 1
```json
POST /api/payments
{
  "bill": {"id": 1},
  "amount": 50.00,
  "paymentMethod": "CREDIT_CARD"
}
```
**Expected**: Bill status = PARTIALLY_PAID

#### Partial Payment 2
```json
POST /api/payments
{
  "bill": {"id": 1},
  "amount": 50.00,
  "paymentMethod": "DEBIT_CARD"
}
```
**Expected**: Bill status = PAID (if total reached)

## 📊 Expected Responses

### Successful Patient Creation
```json
{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe",
  "dateOfBirth": "1985-05-15",
  "email": "john.doe@email.com",
  "phone": "555-0123",
  "address": "123 Main St, City, State 12345",
  "insuranceProvider": "Blue Cross Blue Shield",
  "insurancePolicyNumber": "BC123456789",
  "onboardingStatus": "PENDING",
  "createdAt": "2024-01-15T10:30:00",
  "updatedAt": "2024-01-15T10:30:00"
}
```

### Successful Claim Creation with AI
```json
{
  "id": 1,
  "patient": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe"
  },
  "claimNumber": "CLM-a1b2c3d4",
  "serviceDate": "2024-01-15",
  "procedureCode": "99213",
  "diagnosisCode": "J06.9",
  "claimAmount": 500.00,
  "providerName": "City Hospital",
  "status": "SUBMITTED",
  "denialRiskScore": 0.2,
  "aiRecommendation": "Low risk - Proceed with submission",
  "submittedAt": "2024-01-15T10:35:00",
  "processedAt": null
}
```

### Successful Bill Generation
```json
{
  "id": 1,
  "patient": {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe"
  },
  "claim": {
    "id": 1,
    "claimNumber": "CLM-a1b2c3d4"
  },
  "billNumber": "BILL-x9y8z7w6",
  "totalAmount": 500.00,
  "insuranceCovered": 400.00,
  "patientResponsibility": 100.00,
  "paidAmount": 0.00,
  "status": "GENERATED",
  "dueDate": "2024-02-14",
  "generatedAt": "2024-01-15T10:40:00",
  "paidAt": null
}
```

### Successful Payment Processing
```json
{
  "id": 1,
  "bill": {
    "id": 1,
    "billNumber": "BILL-x9y8z7w6"
  },
  "transactionId": "TXN-m5n4o3p2",
  "amount": 100.00,
  "paymentMethod": "CREDIT_CARD",
  "status": "COMPLETED",
  "paymentDate": "2024-01-15T10:45:00"
}
```

## 🔍 Testing with cURL

### Create Patient
```bash
curl -X POST http://localhost:8080/api/patients \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "dateOfBirth": "1985-05-15",
    "email": "john.doe@email.com",
    "phone": "555-0123",
    "address": "123 Main St",
    "insuranceProvider": "Blue Cross",
    "insurancePolicyNumber": "BC123456"
  }'
```

### Get All Claims
```bash
curl -X GET http://localhost:8080/api/claims
```

### Process Payment
```bash
curl -X POST http://localhost:8080/api/payments \
  -H "Content-Type: application/json" \
  -d '{
    "bill": {"id": 1},
    "amount": 100.00,
    "paymentMethod": "CREDIT_CARD"
  }'
```

## 🧪 Testing with Postman

### Import Collection
1. Create new collection "MediBots API"
2. Add requests for each endpoint
3. Set base URL variable: `{{baseUrl}}` = `http://localhost:8080/api`
4. Create environment with variables

### Test Scripts
```javascript
// Test: Patient Creation
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Patient has ID", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.id).to.exist;
});

pm.test("Status is PENDING", function () {
    var jsonData = pm.response.json();
    pm.expect(jsonData.onboardingStatus).to.eql("PENDING");
});
```

## 📈 Performance Testing

### Load Test Scenario
```
- 100 concurrent users
- Create 10 patients each
- Submit 5 claims per patient
- Process 3 payments per patient
- Duration: 5 minutes
```

### Expected Results
- Response time < 200ms
- Success rate > 99%
- No database errors
- Bots continue running

## 🐛 Error Scenarios

### Invalid Patient Data
```json
POST /api/patients
{
  "firstName": "",
  "lastName": ""
}
```
**Expected**: 400 Bad Request

### Non-existent Patient
```bash
GET /api/patients/9999
```
**Expected**: 404 Not Found or null

### Invalid Payment Amount
```json
POST /api/payments
{
  "bill": {"id": 1},
  "amount": -50.00,
  "paymentMethod": "CREDIT_CARD"
}
```
**Expected**: 400 Bad Request

## ✅ Validation Checklist

- [ ] Patient creation works
- [ ] OnboardingBot processes patients
- [ ] Claim submission works
- [ ] AI risk scoring works
- [ ] ProcessingBot processes claims
- [ ] BillingBot generates bills
- [ ] Payment processing works
- [ ] Bill status updates correctly
- [ ] All GET endpoints return data
- [ ] Error handling works

---
**Happy Testing! 🚀**
