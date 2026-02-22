const cron = require('node-cron');
const db = require('./db');
const aiAgent = require('./aiAgent');

// Patient Onboarding Bot - Runs every 60 seconds
cron.schedule('*/1 * * * *', async () => {
  try {
    const [patients] = await db.query(
      "SELECT * FROM patients WHERE onboarding_status = 'PENDING'"
    );
    
    for (const patient of patients) {
      if (patient.first_name && patient.last_name && patient.email && patient.insurance_provider) {
        await db.query(
          "UPDATE patients SET onboarding_status = 'VERIFIED', updated_at = NOW() WHERE id = ?",
          [patient.id]
        );
        console.log(`[OnboardingBot] Patient ${patient.id} verified`);
      }
    }
  } catch (error) {
    console.error('[OnboardingBot] Error:', error.message);
  }
});

// Claim Processing Bot - Runs every 2 minutes
cron.schedule('*/2 * * * *', async () => {
  try {
    const [claims] = await db.query(
      "SELECT * FROM claims WHERE status = 'SUBMITTED'"
    );
    
    for (const claim of claims) {
      const riskScore = aiAgent.predictDenialRisk(claim);
      const recommendation = aiAgent.generateRecommendation(riskScore);
      
      if (riskScore < 0.6) {
        await db.query(
          "UPDATE claims SET status = 'UNDER_REVIEW', denial_risk_score = ?, ai_recommendation = ?, processed_at = NOW() WHERE id = ?",
          [riskScore, recommendation, claim.id]
        );
        console.log(`[ProcessingBot] Claim ${claim.id} processed - Risk: ${(riskScore * 100).toFixed(0)}%`);
      }
    }
  } catch (error) {
    console.error('[ProcessingBot] Error:', error.message);
  }
});

// Billing Bot - Runs every 3 minutes
cron.schedule('*/3 * * * *', async () => {
  try {
    const [claims] = await db.query(
      "SELECT * FROM claims WHERE status = 'APPROVED'"
    );
    
    for (const claim of claims) {
      const insuranceCovered = claim.claim_amount * 0.8;
      const patientResponsibility = claim.claim_amount * 0.2;
      const billNumber = 'BILL-' + Math.random().toString(36).substr(2, 8).toUpperCase();
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 30);
      
      await db.query(
        `INSERT INTO bills (patient_id, claim_id, bill_number, total_amount, insurance_covered, 
         patient_responsibility, paid_amount, status, due_date, generated_at) 
         VALUES (?, ?, ?, ?, ?, ?, 0, 'GENERATED', ?, NOW())`,
        [claim.patient_id, claim.id, billNumber, claim.claim_amount, insuranceCovered, 
         patientResponsibility, dueDate]
      );
      
      await db.query(
        "UPDATE claims SET status = 'PAID' WHERE id = ?",
        [claim.id]
      );
      
      console.log(`[BillingBot] Bill ${billNumber} generated for claim ${claim.id}`);
    }
  } catch (error) {
    console.error('[BillingBot] Error:', error.message);
  }
});

console.log('[RPA Bots] All bots started successfully');
console.log('[OnboardingBot] Running every 60 seconds');
console.log('[ProcessingBot] Running every 2 minutes');
console.log('[BillingBot] Running every 3 minutes');
