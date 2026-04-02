import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppointmentBooking from './AppointmentBooking';
import AppointmentHistory from './AppointmentHistory';
import './PatientDashboard.css';

const PatientDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const fullName = localStorage.getItem('fullName') || 'Patient';
  const patientId = localStorage.getItem('patientId') || 'PAT001';

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">
          <div className="logo-icon">M</div>
          <span className="logo-text">MediCare</span>
        </div>

        <nav className="nav-menu">
          <button 
            className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <span className="nav-icon">📊</span>
            Overview
          </button>

          <button 
            className={`nav-item ${activeTab === 'book-appointment' ? 'active' : ''}`}
            onClick={() => setActiveTab('book-appointment')}
          >
            <span className="nav-icon">📅</span>
            Book Appointment
          </button>

          <button 
            className={`nav-item ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            <span className="nav-icon">📋</span>
            My Appointments
          </button>

          <button 
            className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <span className="nav-icon">👤</span>
            Profile
          </button>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="header">
          <div>
            <h1>Patient Portal</h1>
            <p>Welcome back, {fullName}</p>
          </div>
          <div className="user-info">
            <span className="patient-id">ID: {patientId}</span>
            <span className="account-status">Active Account</span>
          </div>
        </div>

        <div className="content-area">
          {activeTab === 'overview' && (
            <div className="overview-section">
              <h2>Dashboard Overview</h2>
              
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">📋</div>
                  <div className="stat-info">
                    <h3>Total Appointments</h3>
                    <p className="stat-value">View History</p>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon">🩺</div>
                  <div className="stat-info">
                    <h3>Primary Clinic</h3>
                    <p className="stat-value">Medicare Center</p>
                  </div>
                </div>
              </div>

              <div className="quick-actions">
                <h3>Quick Actions</h3>
                <div className="action-buttons">
                  <button 
                    className="action-btn"
                    onClick={() => setActiveTab('book-appointment')}
                  >
                    <span className="action-icon">📅</span>
                    <div>
                      <h4>Book Appointment</h4>
                      <p>Schedule with a doctor</p>
                    </div>
                  </button>

                  <button 
                    className="action-btn"
                    onClick={() => setActiveTab('appointments')}
                  >
                    <span className="action-icon">📋</span>
                    <div>
                      <h4>View Appointments</h4>
                      <p>Check your booking history</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'book-appointment' && <AppointmentBooking />}
          {activeTab === 'appointments' && <AppointmentHistory />}
          
          {activeTab === 'profile' && (
            <div className="profile-section">
              <h2>Profile Settings</h2>
              <p>Profile management coming soon...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
