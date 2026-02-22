import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import PatientRegistration from './components/PatientRegistration';
import ClaimsDashboard from './components/ClaimsDashboard';
import Billing from './components/Billing';
import Signup from './components/Signup';
import Login from './components/Login';
import Reports from './components/Reports';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<MainApp><Dashboard /></MainApp>} />
        <Route path="/patients" element={<MainApp><PatientRegistration /></MainApp>} />
        <Route path="/claims" element={<MainApp><ClaimsDashboard /></MainApp>} />
        <Route path="/billing" element={<MainApp><Billing /></MainApp>} />
        <Route path="/reports" element={<MainApp><Reports /></MainApp>} />
      </Routes>
    </Router>
  );
}

function MainApp({ children }) {
  return (
    <div style={styles.app}>
      <nav style={styles.nav}>
        <h1 style={styles.logo}>MediBots RCM</h1>
        <div style={styles.navLinks}>
          <Link to="/dashboard" style={styles.link}>Dashboard</Link>
          <Link to="/patients" style={styles.link}>Patients</Link>
          <Link to="/claims" style={styles.link}>Claims</Link>
          <Link to="/billing" style={styles.link}>Billing</Link>
          <Link to="/reports" style={styles.link}>Reports</Link>
          <Link to="/" style={styles.link}>Logout</Link>
        </div>
      </nav>
      <div style={styles.content}>
        {children}
      </div>
    </div>
  );
}

const styles = {
  app: { fontFamily: 'Arial, sans-serif', backgroundColor: '#e3f2fd', minHeight: '100vh' },
  nav: { backgroundColor: '#343a40', color: 'white', padding: '15px 30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  logo: { margin: 0, fontSize: '24px' },
  navLinks: { display: 'flex', gap: '20px' },
  link: { color: 'white', textDecoration: 'none', fontSize: '16px', padding: '8px 15px', borderRadius: '4px', transition: 'background 0.3s' },
  content: { minHeight: 'calc(100vh - 70px)' },
};

export default App;
