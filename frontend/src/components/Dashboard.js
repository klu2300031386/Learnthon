import React, { useState, useEffect } from 'react';
import { patientService, claimService, billService } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalClaims: 0,
    totalBills: 0,
    approvedClaims: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const patients = await patientService.getAllPatients();
    const claims = await claimService.getAllClaims();
    const bills = await billService.getAllBills();
    
    setStats({
      totalPatients: patients.data.length,
      totalClaims: claims.data.length,
      totalBills: bills.data.length,
      approvedClaims: claims.data.filter(c => c.status === 'APPROVED').length,
    });
  };

  return (
    <div style={styles.container}>
      <h1>Healthcare RCM Dashboard</h1>
      <p style={styles.subtitle}>AI-Powered Revenue Cycle Management</p>
      
      <div style={styles.statsGrid}>
        <div style={{ ...styles.statCard, backgroundColor: '#007bff' }}>
          <h2>{stats.totalPatients}</h2>
          <p>Total Patients</p>
        </div>
        <div style={{ ...styles.statCard, backgroundColor: '#28a745' }}>
          <h2>{stats.totalClaims}</h2>
          <p>Total Claims</p>
        </div>
        <div style={{ ...styles.statCard, backgroundColor: '#ffc107' }}>
          <h2>{stats.approvedClaims}</h2>
          <p>Approved Claims</p>
        </div>
        <div style={{ ...styles.statCard, backgroundColor: '#17a2b8' }}>
          <h2>{stats.totalBills}</h2>
          <p>Total Bills</p>
        </div>
      </div>

      <div style={styles.features}>
        <h2>AI & RPA Features</h2>
        <ul style={styles.featureList}>
          <li>✓ Automated Patient Onboarding Bot</li>
          <li>✓ AI-Powered Claim Denial Prediction</li>
          <li>✓ Intelligent Claims Processing Bot</li>
          <li>✓ Automated Billing Generation</li>
          <li>✓ Real-time Payment Processing</li>
        </ul>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '20px' },
  subtitle: { color: '#666', fontSize: '18px', marginBottom: '30px' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' },
  statCard: { padding: '30px', borderRadius: '8px', color: 'white', textAlign: 'center' },
  features: { backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '8px' },
  featureList: { fontSize: '16px', lineHeight: '2' },
};

export default Dashboard;
