import React, { useState, useEffect } from 'react';
import { doctorAPI, appointmentAPI } from '../services/api';
import './AppointmentBooking.css';

const AppointmentBooking = () => {
  const [doctors, setDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('specialization');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointmentData, setAppointmentData] = useState({
    appointmentDateTime: '',
    symptoms: '',
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      const response = await doctorAPI.searchDoctors({});
      setDoctors(response.data.data);
    } catch (error) {
      console.error('Error loading doctors:', error);
    }
  };

  const handleSearch = async () => {
    try {
      setLoading(true);
      const params = searchType === 'specialization' 
        ? { specialization: searchTerm }
        : { name: searchTerm };
      
      const response = await doctorAPI.searchDoctors(params);
      setDoctors(response.data.data);
      setMessage({ type: 'success', text: `Found ${response.data.data.length} doctors` });
    } catch (error) {
      setMessage({ type: 'error', text: 'Error searching doctors' });
    } finally {
      setLoading(false);
    }
  };

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    
    if (!selectedDoctor) {
      setMessage({ type: 'error', text: 'Please select a doctor' });
      return;
    }

    try {
      setLoading(true);
      const bookingData = {
        doctorId: selectedDoctor.id,
        appointmentDateTime: appointmentData.appointmentDateTime,
        symptoms: appointmentData.symptoms,
      };

      const response = await appointmentAPI.bookAppointment(bookingData);
      setMessage({ type: 'success', text: 'Appointment booked successfully! Check your email for confirmation.' });
      
      // Reset form
      setSelectedDoctor(null);
      setAppointmentData({ appointmentDateTime: '', symptoms: '' });
    } catch (error) {
      const errorMsg = error.response?.data?.message || 'Failed to book appointment';
      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  const getMinDateTime = () => {
    const now = new Date();
    now.setHours(now.getHours() + 1);
    return now.toISOString().slice(0, 16);
  };

  return (
    <div className="appointment-booking">
      <h2>Book Appointment</h2>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {/* Search Section */}
      <div className="search-section">
        <h3>Search Doctors</h3>
        <div className="search-controls">
          <select 
            value={searchType} 
            onChange={(e) => setSearchType(e.target.value)}
            className="search-type-select"
          >
            <option value="specialization">By Specialization</option>
            <option value="name">By Name</option>
          </select>
          
          <input
            type="text"
            placeholder={`Search by ${searchType}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          
          <button onClick={handleSearch} className="search-btn" disabled={loading}>
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </div>

      {/* Doctors List */}
      <div className="doctors-list">
        <h3>Available Doctors</h3>
        {doctors.length === 0 ? (
          <p className="no-data">No doctors found</p>
        ) : (
          <div className="doctors-grid">
            {doctors.map((doctor) => (
              <div 
                key={doctor.id} 
                className={`doctor-card ${selectedDoctor?.id === doctor.id ? 'selected' : ''}`}
                onClick={() => setSelectedDoctor(doctor)}
              >
                <div className="doctor-header">
                  <h4>{doctor.fullName}</h4>
                  <span className="specialization">{doctor.specialization}</span>
                </div>
                <div className="doctor-details">
                  <p><strong>Qualification:</strong> {doctor.qualification}</p>
                  <p><strong>Experience:</strong> {doctor.experienceYears} years</p>
                  <p><strong>Fee:</strong> ${doctor.consultationFee}</p>
                  <p><strong>Clinic:</strong> {doctor.clinicAddress}</p>
                </div>
                {selectedDoctor?.id === doctor.id && (
                  <div className="selected-badge">✓ Selected</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booking Form */}
      {selectedDoctor && (
        <div className="booking-form-section">
          <h3>Book Appointment with {selectedDoctor.fullName}</h3>
          <form onSubmit={handleBookAppointment} className="booking-form">
            <div className="form-group">
              <label>Appointment Date & Time *</label>
              <input
                type="datetime-local"
                value={appointmentData.appointmentDateTime}
                onChange={(e) => setAppointmentData({
                  ...appointmentData,
                  appointmentDateTime: e.target.value
                })}
                min={getMinDateTime()}
                required
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label>Symptoms / Reason for Visit</label>
              <textarea
                value={appointmentData.symptoms}
                onChange={(e) => setAppointmentData({
                  ...appointmentData,
                  symptoms: e.target.value
                })}
                placeholder="Describe your symptoms..."
                rows="4"
                className="form-textarea"
              />
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                onClick={() => setSelectedDoctor(null)}
                className="btn-cancel"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn-submit"
                disabled={loading}
              >
                {loading ? 'Booking...' : 'Confirm Booking'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default AppointmentBooking;
