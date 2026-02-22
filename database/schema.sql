-- Healthcare RCM Database Schema
CREATE DATABASE IF NOT EXISTS healthcare_rcm;
USE healthcare_rcm;

-- Patients Table
CREATE TABLE IF NOT EXISTS patients (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    date_of_birth DATE,
    email VARCHAR(150),
    phone VARCHAR(20),
    address VARCHAR(255),
    insurance_provider VARCHAR(100),
    insurance_policy_number VARCHAR(50),
    onboarding_status ENUM('PENDING', 'VERIFIED', 'COMPLETED', 'REJECTED') DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Claims Table
CREATE TABLE IF NOT EXISTS claims (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    patient_id BIGINT,
    claim_number VARCHAR(50) UNIQUE,
    service_date DATE,
    procedure_code VARCHAR(20),
    diagnosis_code VARCHAR(20),
    claim_amount DECIMAL(10, 2),
    provider_name VARCHAR(150),
    status ENUM('SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'DENIED', 'RESUBMITTED', 'PAID') DEFAULT 'SUBMITTED',
    denial_risk_score DOUBLE,
    ai_recommendation TEXT,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    processed_at TIMESTAMP NULL,
    FOREIGN KEY (patient_id) REFERENCES patients(id)
);

-- Bills Table
CREATE TABLE IF NOT EXISTS bills (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    patient_id BIGINT,
    claim_id BIGINT,
    bill_number VARCHAR(50) UNIQUE,
    total_amount DECIMAL(10, 2),
    insurance_covered DECIMAL(10, 2),
    patient_responsibility DECIMAL(10, 2),
    paid_amount DECIMAL(10, 2) DEFAULT 0.00,
    status ENUM('GENERATED', 'SENT', 'PARTIALLY_PAID', 'PAID', 'OVERDUE') DEFAULT 'GENERATED',
    due_date DATE,
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    paid_at TIMESTAMP NULL,
    FOREIGN KEY (patient_id) REFERENCES patients(id),
    FOREIGN KEY (claim_id) REFERENCES claims(id)
);

-- Payments Table
CREATE TABLE IF NOT EXISTS payments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    bill_id BIGINT,
    transaction_id VARCHAR(50) UNIQUE,
    amount DECIMAL(10, 2),
    payment_method ENUM('CREDIT_CARD', 'DEBIT_CARD', 'BANK_TRANSFER', 'CASH', 'INSURANCE'),
    status ENUM('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED') DEFAULT 'PENDING',
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (bill_id) REFERENCES bills(id)
);
