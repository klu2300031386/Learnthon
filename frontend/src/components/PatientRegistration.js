import React, { useState } from 'react';
import { patientService } from '../services/api';

const PatientRegistration = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    email: '',
    phone: '',
    address: '',
    insuranceProvider: '',
    insurancePolicyNumber: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await patientService.createPatient(formData);
      alert('Patient registered successfully! AI bot will process onboarding.');
      setFormData({
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        email: '',
        phone: '',
        address: '',
        insuranceProvider: '',
        insurancePolicyNumber: '',
      });
    } catch (error) {
      alert('Error registering patient');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div style={styles.container}>
      <h2>Patient Registration</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input name="firstName" placeholder="First Name" onChange={handleChange} value={formData.firstName} required style={styles.input} />
        <input name="lastName" placeholder="Last Name" onChange={handleChange} value={formData.lastName} required style={styles.input} />
        <input name="dateOfBirth" type="date" onChange={handleChange} value={formData.dateOfBirth} style={styles.input} />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} value={formData.email} required style={styles.input} />
        <input name="phone" placeholder="Phone" onChange={handleChange} value={formData.phone} style={styles.input} />
        <input name="address" placeholder="Address" onChange={handleChange} value={formData.address} style={styles.input} />
        <input name="insuranceProvider" placeholder="Insurance Provider" onChange={handleChange} value={formData.insuranceProvider} required style={styles.input} />
        <input name="insurancePolicyNumber" placeholder="Policy Number" onChange={handleChange} value={formData.insurancePolicyNumber} style={styles.input} />
        <button type="submit" style={styles.button}>Register Patient</button>
      </form>
    </div>
  );
};

const styles = {
  container: { padding: '20px', maxWidth: '600px', margin: '0 auto' },
  form: { display: 'flex', flexDirection: 'column', gap: '10px' },
  input: { padding: '10px', fontSize: '14px', borderRadius: '4px', border: '1px solid #ccc' },
  button: { padding: '12px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' },
};

export default PatientRegistration;
