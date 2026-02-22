const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');
const aiAgent = require('./aiAgent');
const authRoutes = require('./authRoutes');
require('./bots');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// ============ AUTH APIs ============
app.use('/api/auth', authRoutes);

// ============ PATIENT APIs ============
app.post('/api/patients', async (req, res) => {
  try {
    const { firstName, lastName, dateOfBirth, email, phone, address, insuranceProvider, insurancePolicyNumber } = req.body;
    
    const [result] = await db.query(
      `INSERT INTO patients (first_name, last_name, date_of_birth, email, phone, address, 
       insurance_provider, insurance_policy_number, onboarding_status, created_at, updated_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', NOW(), NOW())`,
      [firstName, lastName, dateOfBirth, email, phone, address, insuranceProvider, insurancePolicyNumber]
    );
    
    const [patient] = await db.query('SELECT * FROM patients WHERE id = ?', [result.insertId]);
    res.json(patient[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/patients', async (req, res) => {
  try {
    const [patients] = await db.query('SELECT * FROM patients ORDER BY created_at DESC');
    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/patients/:id', async (req, res) => {
  try {
    const [patient] = await db.query('SELECT * FROM patients WHERE id = ?', [req.params.id]);
    res.json(patient[0] || null);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ CLAIM APIs ============
app.post('/api/claims', async (req, res) => {
  try {
    const { patient, serviceDate, procedureCode, diagnosisCode, claimAmount, providerName } = req.body;
    
    const claimNumber = 'CLM-' + Math.random().toString(36).substr(2, 8).toUpperCase();
    const riskScore = aiAgent.predictDenialRisk({ procedureCode, diagnosisCode, claimAmount, serviceDate });
    const recommendation = aiAgent.generateRecommendation(riskScore);
    
    const [result] = await db.query(
      `INSERT INTO claims (patient_id, claim_number, service_date, procedure_code, diagnosis_code, 
       claim_amount, provider_name, status, denial_risk_score, ai_recommendation, submitted_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, 'SUBMITTED', ?, ?, NOW())`,
      [patient.id, claimNumber, serviceDate, procedureCode, diagnosisCode, claimAmount, providerName, riskScore, recommendation]
    );
    
    const [claim] = await db.query(
      'SELECT c.*, p.first_name, p.last_name FROM claims c JOIN patients p ON c.patient_id = p.id WHERE c.id = ?',
      [result.insertId]
    );
    
    const claimData = claim[0];
    claimData.patient = {
      id: claimData.patient_id,
      firstName: claimData.first_name,
      lastName: claimData.last_name
    };
    delete claimData.first_name;
    delete claimData.last_name;
    
    res.json(claimData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/claims', async (req, res) => {
  try {
    const [claims] = await db.query(
      'SELECT c.*, p.first_name, p.last_name FROM claims c JOIN patients p ON c.patient_id = p.id ORDER BY c.submitted_at DESC'
    );
    
    const claimsData = claims.map(c => ({
      ...c,
      patient: {
        id: c.patient_id,
        firstName: c.first_name,
        lastName: c.last_name
      }
    }));
    
    res.json(claimsData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/claims/patient/:patientId', async (req, res) => {
  try {
    const [claims] = await db.query(
      'SELECT c.*, p.first_name, p.last_name FROM claims c JOIN patients p ON c.patient_id = p.id WHERE c.patient_id = ? ORDER BY c.submitted_at DESC',
      [req.params.patientId]
    );
    
    const claimsData = claims.map(c => ({
      ...c,
      patient: {
        id: c.patient_id,
        firstName: c.first_name,
        lastName: c.last_name
      }
    }));
    
    res.json(claimsData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ BILL APIs ============
app.get('/api/bills', async (req, res) => {
  try {
    const [bills] = await db.query(
      `SELECT b.*, p.first_name, p.last_name, c.claim_number 
       FROM bills b 
       JOIN patients p ON b.patient_id = p.id 
       JOIN claims c ON b.claim_id = c.id 
       ORDER BY b.generated_at DESC`
    );
    
    const billsData = bills.map(b => ({
      ...b,
      patient: {
        id: b.patient_id,
        firstName: b.first_name,
        lastName: b.last_name
      },
      claim: {
        id: b.claim_id,
        claimNumber: b.claim_number
      }
    }));
    
    res.json(billsData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/bills/patient/:patientId', async (req, res) => {
  try {
    const [bills] = await db.query(
      `SELECT b.*, p.first_name, p.last_name, c.claim_number 
       FROM bills b 
       JOIN patients p ON b.patient_id = p.id 
       JOIN claims c ON b.claim_id = c.id 
       WHERE b.patient_id = ? 
       ORDER BY b.generated_at DESC`,
      [req.params.patientId]
    );
    
    const billsData = bills.map(b => ({
      ...b,
      patient: {
        id: b.patient_id,
        firstName: b.first_name,
        lastName: b.last_name
      },
      claim: {
        id: b.claim_id,
        claimNumber: b.claim_number
      }
    }));
    
    res.json(billsData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/bills/:id', async (req, res) => {
  try {
    const [bills] = await db.query(
      `SELECT b.*, p.first_name, p.last_name, c.claim_number 
       FROM bills b 
       JOIN patients p ON b.patient_id = p.id 
       JOIN claims c ON b.claim_id = c.id 
       WHERE b.id = ?`,
      [req.params.id]
    );
    
    if (bills.length === 0) {
      return res.json(null);
    }
    
    const b = bills[0];
    const billData = {
      ...b,
      patient: {
        id: b.patient_id,
        firstName: b.first_name,
        lastName: b.last_name
      },
      claim: {
        id: b.claim_id,
        claimNumber: b.claim_number
      }
    };
    
    res.json(billData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ PAYMENT APIs ============
app.post('/api/payments', async (req, res) => {
  try {
    const { bill, amount, paymentMethod } = req.body;
    
    const transactionId = 'TXN-' + Math.random().toString(36).substr(2, 8).toUpperCase();
    
    const [result] = await db.query(
      `INSERT INTO payments (bill_id, transaction_id, amount, payment_method, status, payment_date) 
       VALUES (?, ?, ?, ?, 'COMPLETED', NOW())`,
      [bill.id, transactionId, amount, paymentMethod]
    );
    
    const [billData] = await db.query('SELECT * FROM bills WHERE id = ?', [bill.id]);
    const currentBill = billData[0];
    
    const newPaidAmount = parseFloat(currentBill.paid_amount) + parseFloat(amount);
    let newStatus = 'PARTIALLY_PAID';
    
    if (newPaidAmount >= parseFloat(currentBill.patient_responsibility)) {
      newStatus = 'PAID';
      await db.query('UPDATE bills SET paid_amount = ?, status = ?, paid_at = NOW() WHERE id = ?', 
        [newPaidAmount, newStatus, bill.id]);
    } else {
      await db.query('UPDATE bills SET paid_amount = ?, status = ? WHERE id = ?', 
        [newPaidAmount, newStatus, bill.id]);
    }
    
    const [payment] = await db.query(
      'SELECT p.*, b.bill_number FROM payments p JOIN bills b ON p.bill_id = b.id WHERE p.id = ?',
      [result.insertId]
    );
    
    const paymentData = payment[0];
    paymentData.bill = {
      id: paymentData.bill_id,
      billNumber: paymentData.bill_number
    };
    delete paymentData.bill_number;
    
    res.json(paymentData);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`\n========================================`);
  console.log(`🏥 MediBots Healthcare RCM Backend`);
  console.log(`========================================`);
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`✅ Database: healthcare_rcm`);
  console.log(`✅ AI Agent: Active`);
  console.log(`✅ RPA Bots: Running`);
  console.log(`========================================\n`);
});
