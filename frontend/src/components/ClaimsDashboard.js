import React, { useState, useEffect } from 'react';
import { claimService, patientService } from '../services/api';

const ClaimsDashboard = () => {
  const [claims, setClaims] = useState([]);
  const [patients, setPatients] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    patient: { id: 1 },
    serviceDate: '',
    procedureCode: '',
    diagnosisCode: '',
    claimAmount: '',
    providerName: '',
  });

  useEffect(() => {
    loadClaims();
    loadPatients();
  }, []);

  const loadClaims = async () => {
    const response = await claimService.getAllClaims();
    setClaims(response.data);
  };

  const loadPatients = async () => {
    const response = await patientService.getAllPatients();
    setPatients(response.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await claimService.createClaim(formData);
      alert('Claim submitted! AI agent is analyzing denial risk.');
      setShowForm(false);
      loadClaims();
    } catch (error) {
      alert('Error submitting claim');
    }
  };

  const getRiskColor = (score) => {
    if (score < 0.3) return '#28a745';
    if (score < 0.6) return '#ffc107';
    return '#dc3545';
  };

  return (
    <div style={styles.container}>
      <h2>Claims Dashboard</h2>
      <button onClick={() => setShowForm(!showForm)} style={styles.button}>
        {showForm ? 'Cancel' : 'Submit New Claim'}
      </button>

      {showForm && (
        <form onSubmit={handleSubmit} style={styles.form}>
          <input type="date" placeholder="Service Date" onChange={(e) => setFormData({ ...formData, serviceDate: e.target.value })} required style={styles.input} />
          <input placeholder="Procedure Code" onChange={(e) => setFormData({ ...formData, procedureCode: e.target.value })} required style={styles.input} />
          <input placeholder="Diagnosis Code" onChange={(e) => setFormData({ ...formData, diagnosisCode: e.target.value })} required style={styles.input} />
          <input type="number" placeholder="Claim Amount" onChange={(e) => setFormData({ ...formData, claimAmount: e.target.value })} required style={styles.input} />
          <input placeholder="Provider Name" onChange={(e) => setFormData({ ...formData, providerName: e.target.value })} required style={styles.input} />
          <button type="submit" style={styles.button}>Submit Claim</button>
        </form>
      )}

      <div style={styles.claimsList}>
        {claims.map(claim => (
          <div key={claim.id} style={styles.claimCard}>
            <h3>{claim.claimNumber}</h3>
            <p><strong>Patient:</strong> {claim.patient?.firstName} {claim.patient?.lastName}</p>
            <p><strong>Amount:</strong> ${claim.claimAmount}</p>
            <p><strong>Status:</strong> {claim.status}</p>
            <p><strong>Denial Risk:</strong> <span style={{ color: getRiskColor(claim.denialRiskScore) }}>{(claim.denialRiskScore * 100).toFixed(0)}%</span></p>
            <p><strong>AI Recommendation:</strong> {claim.aiRecommendation}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '20px' },
  button: { padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginBottom: '20px' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px', maxWidth: '600px' },
  input: { padding: '10px', fontSize: '14px', borderRadius: '4px', border: '1px solid #ccc' },
  claimsList: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' },
  claimCard: { border: '1px solid #ddd', padding: '15px', borderRadius: '8px', backgroundColor: '#f9f9f9' },
};

export default ClaimsDashboard;
