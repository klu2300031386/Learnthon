import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.iconContainer}>
          <span style={styles.icon}>🏥</span>
        </div>
        <h1 style={styles.title}>MediBots</h1>
        <h2 style={styles.subtitle}>Healthcare Revenue Cycle Management</h2>
        <div style={styles.features}>
          <div style={styles.feature}>
            <span style={styles.featureIcon}>🤖</span>
            <p>AI-Powered Automation</p>
          </div>
          <div style={styles.feature}>
            <span style={styles.featureIcon}>💰</span>
            <p>Smart Billing</p>
          </div>
          <div style={styles.feature}>
            <span style={styles.featureIcon}>📊</span>
            <p>Real-time Analytics</p>
          </div>
        </div>
        <p style={styles.description}>
          Automate patient onboarding, claims processing, billing, and payments 
          with intelligent bots and predictive AI agents.
        </p>
        <div style={styles.buttonGroup}>
          <button onClick={() => navigate('/login')} style={styles.loginBtn}>
            Login
          </button>
          <button onClick={() => navigate('/signup')} style={styles.signupBtn}>
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    minHeight: '100vh', 
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px'
  },
  card: { 
    maxWidth: '700px', 
    width: '100%',
    backgroundColor: 'white', 
    borderRadius: '16px', 
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
    padding: '60px 40px',
    textAlign: 'center'
  },
  iconContainer: {
    marginBottom: '20px'
  },
  icon: {
    fontSize: '80px',
    display: 'inline-block',
    animation: 'pulse 2s infinite'
  },
  title: { 
    fontSize: '48px', 
    color: '#667eea', 
    marginBottom: '10px',
    fontWeight: 'bold'
  },
  subtitle: { 
    fontSize: '24px', 
    color: '#333', 
    marginBottom: '30px'
  },
  features: {
    display: 'flex',
    justifyContent: 'space-around',
    marginBottom: '30px',
    gap: '20px'
  },
  feature: {
    flex: 1,
    padding: '20px',
    backgroundColor: '#f8f9fa',
    borderRadius: '10px'
  },
  featureIcon: {
    fontSize: '40px',
    display: 'block',
    marginBottom: '10px'
  },
  description: { 
    fontSize: '16px', 
    color: '#666', 
    lineHeight: '1.6',
    marginBottom: '40px'
  },
  buttonGroup: { 
    display: 'flex', 
    gap: '20px', 
    justifyContent: 'center'
  },
  loginBtn: { 
    padding: '15px 40px', 
    backgroundColor: '#007bff', 
    color: 'white', 
    border: 'none', 
    borderRadius: '8px', 
    cursor: 'pointer', 
    fontSize: '18px', 
    fontWeight: 'bold',
    transition: 'transform 0.2s'
  },
  signupBtn: { 
    padding: '15px 40px', 
    backgroundColor: '#28a745', 
    color: 'white', 
    border: 'none', 
    borderRadius: '8px', 
    cursor: 'pointer', 
    fontSize: '18px', 
    fontWeight: 'bold',
    transition: 'transform 0.2s'
  }
};

export default Home;
