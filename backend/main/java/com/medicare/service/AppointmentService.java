package com.medicare.service;

import com.medicare.dto.AppointmentRequest;
import com.medicare.entity.Appointment;
import com.medicare.entity.AppointmentStatus;
import com.medicare.entity.Doctor;
import com.medicare.entity.Patient;
import com.medicare.repository.AppointmentRepository;
import com.medicare.repository.DoctorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AppointmentService {
    
    private final AppointmentRepository appointmentRepository;
    private final DoctorRepository doctorRepository;
    private final EmailService emailService;
    
    @Transactional
    public Appointment bookAppointment(AppointmentRequest request, Patient patient) {
        Doctor doctor = doctorRepository.findById(request.getDoctorId())
            .orElseThrow(() -> new RuntimeException("Doctor not found"));
        
        // Check if slot is already booked
        boolean isSlotBooked = appointmentRepository.existsByDoctorIdAndAppointmentDateTimeAndStatusNot(
            request.getDoctorId(), 
            request.getAppointmentDateTime(), 
            AppointmentStatus.CANCELLED
        );
        
        if (isSlotBooked) {
            throw new RuntimeException("This slot is already booked. Please choose another time.");
        }
        
        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setAppointmentDateTime(request.getAppointmentDateTime());
        appointment.setSymptoms(request.getSymptoms());
        appointment.setStatus(AppointmentStatus.CONFIRMED);
        
        Appointment savedAppointment = appointmentRepository.save(appointment);
        
        // Send confirmation email
        try {
            emailService.sendAppointmentConfirmation(
                patient.getEmail(),
                patient.getFullName(),
                doctor.getFullName(),
                appointment.getAppointmentDateTime().toString()
            );
        } catch (Exception e) {
            // Log error but don't fail the booking
        }
        
        return savedAppointment;
    }
    
    @Transactional
    public Appointment rescheduleAppointment(Long appointmentId, LocalDateTime newDateTime, Patient patient) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
            .orElseThrow(() -> new RuntimeException("Appointment not found"));
        
        if (!appointment.getPatient().getId().equals(patient.getId())) {
            throw new RuntimeException("Unauthorized to reschedule this appointment");
        }
        
        if (appointment.getStatus() == AppointmentStatus.CANCELLED) {
            throw new RuntimeException("Cannot reschedule a cancelled appointment");
        }
        
        // Check if new slot is available
        boolean isSlotBooked = appointmentRepository.existsByDoctorIdAndAppointmentDateTimeAndStatusNot(
            appointment.getDoctor().getId(), 
            newDateTime, 
            AppointmentStatus.CANCELLED
        );
        
        if (isSlotBooked) {
            throw new RuntimeException("This slot is already booked. Please choose another time.");
        }
        
        appointment.setAppointmentDateTime(newDateTime);
        appointment.setStatus(AppointmentStatus.RESCHEDULED);
        
        Appointment updatedAppointment = appointmentRepository.save(appointment);
        
        // Send reschedule email
        try {
            emailService.sendAppointmentReschedule(
                patient.getEmail(),
                patient.getFullName(),
                appointment.getDoctor().getFullName(),
                newDateTime.toString()
            );
        } catch (Exception e) {
            // Log error
        }
        
        return updatedAppointment;
    }
    
    @Transactional
    public void cancelAppointment(Long appointmentId, Patient patient) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
            .orElseThrow(() -> new RuntimeException("Appointment not found"));
        
        if (!appointment.getPatient().getId().equals(patient.getId())) {
            throw new RuntimeException("Unauthorized to cancel this appointment");
        }
        
        appointment.setStatus(AppointmentStatus.CANCELLED);
        appointmentRepository.save(appointment);
        
        // Send cancellation email
        try {
            emailService.sendAppointmentCancellation(
                patient.getEmail(),
                patient.getFullName(),
                appointment.getDoctor().getFullName(),
                appointment.getAppointmentDateTime().toString()
            );
        } catch (Exception e) {
            // Log error
        }
    }
    
    public List<Appointment> getPatientAppointments(Patient patient) {
        return appointmentRepository.findByPatientId(patient.getId());
    }
}
