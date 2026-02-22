import React, { useState, useEffect } from 'react';
import { billService, paymentService } from '../services/api';

const Billing = () => {
  const [bills, setBills] = useState([]);
  const [selectedBill, setSelectedBill] = useState(null);
  const [paymentData, setPaymentData] = useState({
    bill: null,
    amount: '',
    paymentMethod: 'CREDIT_CARD',
  });

  useEffect(() => {
    loadBills();
  }, []);

  const loadBills = async () => {
    const response = await billService.getAllBills();
    setBills(response.data);
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    try {
      await paymentService.processPayment(paymentData);
      alert('Payment processed successfully!');
      setSelectedBill(null);
      loadBills();
    } catch (error) {
      alert('Error processing payment');
    }
  };

  const selectBillForPayment = (bill) => {
    setSelectedBill(bill);
    setPaymentData({
      bill: { id: bill.id },
      amount: bill.patientResponsibility - bill.paidAmount,
      paymentMethod: 'CREDIT_CARD',
    });
  };

  return (
    <div style={styles.container}>
      <h2>Billing & Payments</h2>
      
      {selectedBill && (
        <div style={styles.paymentForm}>
          <h3>Make Payment for {selectedBill.billNumber}</h3>
          <form onSubmit={handlePayment}>
            <p><strong>Amount Due:</strong> ${(selectedBill.patientResponsibility - selectedBill.paidAmount).toFixed(2)}</p>
            <input type="number" step="0.01" value={paymentData.amount} onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })} required style={styles.input} />
            <select value={paymentData.paymentMethod} onChange={(e) => setPaymentData({ ...paymentData, paymentMethod: e.target.value })} style={styles.input}>
              <option value="CREDIT_CARD">Credit Card</option>
              <option value="DEBIT_CARD">Debit Card</option>
              <option value="BANK_TRANSFER">Bank Transfer</option>
            </select>
            <button type="submit" style={styles.button}>Process Payment</button>
            <button type="button" onClick={() => setSelectedBill(null)} style={{ ...styles.button, backgroundColor: '#6c757d' }}>Cancel</button>
          </form>
        </div>
      )}

      <div style={styles.billsList}>
        {bills.map(bill => (
          <div key={bill.id} style={styles.billCard}>
            <h3>{bill.billNumber}</h3>
            <p><strong>Patient:</strong> {bill.patient?.firstName} {bill.patient?.lastName}</p>
            <p><strong>Total Amount:</strong> ${bill.totalAmount}</p>
            <p><strong>Insurance Covered:</strong> ${bill.insuranceCovered}</p>
            <p><strong>Your Responsibility:</strong> ${bill.patientResponsibility}</p>
            <p><strong>Paid:</strong> ${bill.paidAmount}</p>
            <p><strong>Status:</strong> <span style={{ color: bill.status === 'PAID' ? '#28a745' : '#ffc107' }}>{bill.status}</span></p>
            {bill.status !== 'PAID' && (
              <button onClick={() => selectBillForPayment(bill)} style={styles.button}>Pay Now</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '20px' },
  paymentForm: { backgroundColor: '#f0f8ff', padding: '20px', borderRadius: '8px', marginBottom: '20px', maxWidth: '500px' },
  input: { padding: '10px', fontSize: '14px', borderRadius: '4px', border: '1px solid #ccc', width: '100%', marginBottom: '10px' },
  button: { padding: '10px 20px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' },
  billsList: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' },
  billCard: { border: '1px solid #ddd', padding: '15px', borderRadius: '8px', backgroundColor: '#f9f9f9' },
};

export default Billing;
