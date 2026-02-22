import React, { useState, useEffect } from 'react';
import { patientService, claimService, billService } from '../services/api';

const Reports = () => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalClaims: 0,
    totalBills: 0,
    totalRevenue: 0,
    paidBills: 0,
    pendingBills: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const patients = await patientService.getAllPatients();
      const claims = await claimService.getAllClaims();
      const bills = await billService.getAllBills();
      
      const totalRevenue = bills.data.reduce((sum, bill) => sum + parseFloat(bill.totalAmount || 0), 0);
      const paidBills = bills.data.filter(b => b.status === 'PAID').length;
      const pendingBills = bills.data.filter(b => b.status !== 'PAID').length;
      
      setStats({
        totalPatients: patients.data.length,
        totalClaims: claims.data.length,
        totalBills: bills.data.length,
        totalRevenue: totalRevenue.toFixed(2),
        paidBills,
        pendingBills
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📊 System Reports & Summary</h1>
      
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
          <h2>{stats.totalBills}</h2>
          <p>Total Bills</p>
        </div>
        <div style={{ ...styles.statCard, backgroundColor: '#17a2b8' }}>
          <h2>${stats.totalRevenue}</h2>
          <p>Total Revenue</p>
        </div>
      </div>

      <div style={styles.detailsSection}>
        <h2>Billing Status</h2>
        <div style={styles.statusGrid}>
          <div style={styles.statusCard}>
            <span style={styles.statusIcon}>✅</span>
            <h3>{stats.paidBills}</h3>
            <p>Paid Bills</p>
          </div>
          <div style={styles.statusCard}>
            <span style={styles.statusIcon}>⏳</span>
            <h3>{stats.pendingBills}</h3>
            <p>Pending Bills</p>
          </div>
        </div>
      </div>

      <div style={styles.successSection}>
        <h2>🎉 Workflow Complete!</h2>
        <p style={styles.successText}>
          All processes have been successfully automated using AI agents and RPA bots.
        </p>
        <div style={styles.featuresList}>
          <div style={styles.featureItem}>✓ Patient Onboarding Automated</div>
          <div style={styles.featureItem}>✓ AI-Powered Claim Analysis</div>
          <div style={styles.featureItem}>✓ Automated Billing Generation</div>
          <div style={styles.featureItem}>✓ Real-time Payment Processing</div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '20px', maxWidth: '1200px', margin: '0 auto' },
  title: { textAlign: 'center', color: '#333', marginBottom: '30px', fontSize: '32px' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' },
  statCard: { padding: '30px', borderRadius: '10px', color: 'white', textAlign: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' },
  detailsSection: { backgroundColor: 'white', padding: '30px', borderRadius: '10px', marginBottom: '30px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
  statusGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' },
  statusCard: { padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' },
  statusIcon: { fontSize: '40px', display: 'block', marginBottom: '10px' },
  successSection: { backgroundColor: '#d4edda', padding: '40px', borderRadius: '10px', textAlign: 'center', border: '2px solid #28a745' },
  successText: { fontSize: '18px', color: '#155724', marginBottom: '20px' },
  featuresList: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px', marginTop: '20px' },
  featureItem: { padding: '15px', backgroundColor: 'white', borderRadius: '8px', fontSize: '16px', color: '#28a745', fontWeight: 'bold' }
};

export default Reports;
