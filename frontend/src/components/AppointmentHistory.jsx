import React, { useState, useEffect } from 'react';
import { appointmentAPI } from '../services/api';
import './AppointmentHistory.css';

const AppointmentHistory = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [rescheduleModal, setRescheduleModal] = useState({ show: false, appointmentId: null, newDateTime: '' });

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      const response = await appointmentAPI.getMyAppointments();
      setAppointments(response.data.data);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to load appointments' });
    } finally {
      setLoading(false);
    }
  };

  const handleCancelAppointment = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) {
      return;
    }

    try {
      await appointmentAPI.cancelAppointment(appointmentId);
      setMessage({ type: 'success', text: 'Appointment cancelled successfully' });
      loadAppointments();
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to cancel appointment' });
    }
  };

  const handleRescheduleAppointment = async () => {
    try {
      await appointmentAPI.rescheduleAppointment(
        rescheduleModal.appointmentId,
        rescheduleModal.newDateTime
      );
      setMessage({ type: 'success', text: 'Appointment rescheduled successfully' });
      setRescheduleModal({ show: false, appointmentId: null, newDateTime: '' });
      loadAppointments();
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to reschedule appointment' });
    }
  };

  const openRescheduleModal = (appointmentId) => {
    setRescheduleModal({ show: true, appointmentId, newDateTime: '' });
  };

  const getStatusBadgeClass = (status) => {
    const statusMap = {
      CONFIRMED: 'status-confirmed',
      RESCHEDULED: 'status-rescheduled',
      CANCELLED: 'status-cancelled',
      COMPLETED: 'status-completed',
    };
    return statusMap[status] || '';
  };

  const formatDateTime = (dateTime) => {
    return new Date(dateTime).toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getMinDateTime = () => {
    const now = new Date();
    now.setHours(now.getHours() + 1);
    return now.toISOString().slice(0, 16);
  };

  if (loading) {
    return <div className="loading">Loading appointments...</div>;
  }

  return (
    <div className="appointment-history">
      <h2>My Appointments</h2>

      {message.text && (
        <div className={`message ${message.type}`}>
          {message.text}
          <button onClick={() => setMessage({ type: '', text: '' })} className="close-msg">×</button>
        </div>
      )}

      {appointments.length === 0 ? (
        <div className="no-appointments">
          <p>No appointments found</p>
          <p className="hint">Book your first appointment to get started!</p>
        </div>
      ) : (
        <div className="appointments-list">
          {appointments.map((appointment) => (
            <div key={appointment.id} className="appointment-card">
              <div className="appointment-header">
                <h3>{appointment.doctor.fullName}</h3>
                <span className={`status-badge ${getStatusBadgeClass(appointment.status)}`}>
                  {appointment.status}
                </span>
              </div>

              <div className="appointment-details">
                <div className="detail-row">
                  <span className="label">Specialization:</span>
                  <span className="value">{appointment.doctor.specialization}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Date & Time:</span>
                  <span className="value">{formatDateTime(appointment.appointmentDateTime)}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Clinic:</span>
                  <span className="value">{appointment.doctor.clinicAddress}</span>
                </div>
                <div className="detail-row">
                  <span className="label">Fee:</span>
                  <span className="value">${appointment.doctor.consultationFee}</span>
                </div>
                {appointment.symptoms && (
                  <div className="detail-row">
                    <span className="label">Symptoms:</span>
                    <span className="value">{appointment.symptoms}</span>
                  </div>
                )}
              </div>

              {appointment.status !== 'CANCELLED' && appointment.status !== 'COMPLETED' && (
                <div className="appointment-actions">
                  <button 
                    onClick={() => openRescheduleModal(appointment.id)}
                    className="btn-reschedule"
                  >
                    Reschedule
                  </button>
                  <button 
                    onClick={() => handleCancelAppointment(appointment.id)}
                    className="btn-cancel"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Reschedule Modal */}
      {rescheduleModal.show && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Reschedule Appointment</h3>
            <div className="modal-content">
              <label>New Date & Time</label>
              <input
                type="datetime-local"
                value={rescheduleModal.newDateTime}
                onChange={(e) => setRescheduleModal({
                  ...rescheduleModal,
                  newDateTime: e.target.value
                })}
                min={getMinDateTime()}
                className="modal-input"
              />
            </div>
            <div className="modal-actions">
              <button 
                onClick={() => setRescheduleModal({ show: false, appointmentId: null, newDateTime: '' })}
                className="btn-cancel"
              >
                Cancel
              </button>
              <button 
                onClick={handleRescheduleAppointment}
                className="btn-submit"
                disabled={!rescheduleModal.newDateTime}
              >
                Confirm Reschedule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentHistory;
