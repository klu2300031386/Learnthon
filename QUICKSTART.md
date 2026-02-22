# Quick Start Guide - MediBots Healthcare RCM

## 🚀 Get Started in 5 Minutes

### Step 1: Database Setup (1 min)
```bash
# Start MySQL and create database
mysql -u root -p
source database/schema.sql
exit
```

### Step 2: Start Backend (2 min)
```bash
cd backend
mvn spring-boot:run
```
✅ Backend running on http://localhost:8080

### Step 3: Start Frontend (2 min)
```bash
cd frontend
npm install
npm start
```
✅ Frontend running on http://localhost:3000

## 🎯 Test the System

### 1. Register a Patient
- Go to "Patients" tab
- Fill in patient details
- Click "Register Patient"
- ⏱️ Wait 1 minute - Onboarding bot will verify

### 2. Submit a Claim
- Go to "Claims" tab
- Click "Submit New Claim"
- Select patient and enter claim details
- ⚡ AI instantly predicts denial risk
- ⏱️ Wait 2 minutes - Processing bot reviews

### 3. View Bills
- Go to "Billing" tab
- ⏱️ Wait 3 minutes after claim approval
- Billing bot auto-generates bills

### 4. Make Payment
- Click "Pay Now" on any bill
- Enter payment details
- Process payment instantly

## 🤖 Watch the Bots Work

### Bot Schedule
- **Patient Onboarding Bot**: Every 60 seconds
- **Claim Processing Bot**: Every 120 seconds  
- **Billing Bot**: Every 180 seconds

### Check Logs
```bash
# Backend console shows bot activity
[PatientOnboardingBot] Processing pending patients...
[ClaimProcessingBot] Analyzing claim risk...
[BillingBot] Generating bills...
```

## 📊 Sample Data

### Test Patient
```
First Name: John
Last Name: Doe
Email: john.doe@email.com
Insurance: Blue Cross
Policy: BC123456
```

### Test Claim
```
Procedure Code: 99213
Diagnosis Code: J06.9
Amount: $500
Provider: City Hospital
```

## 🎨 UI Features

### Dashboard
- Real-time statistics
- System overview
- Bot status

### Color Coding
- 🟢 Green: Low risk (0-30%)
- 🟡 Yellow: Medium risk (30-60%)
- 🔴 Red: High risk (60-100%)

## ⚡ Pro Tips

1. **Faster Testing**: Reduce bot intervals in code
2. **Multiple Patients**: Register several to see batch processing
3. **Risk Testing**: Try claims with missing codes to see high risk
4. **Payment Flow**: Test partial and full payments

## 🐛 Troubleshooting

### Backend won't start
- Check MySQL is running
- Verify credentials in application.properties
- Ensure port 8080 is free

### Frontend won't start
- Run `npm install` first
- Check port 3000 is available
- Verify backend is running

### Bots not working
- Check backend console for errors
- Verify @EnableScheduling annotation
- Wait for scheduled interval

## 📞 Need Help?
Check README.md for detailed documentation

---
**Happy Testing! 🎉**
