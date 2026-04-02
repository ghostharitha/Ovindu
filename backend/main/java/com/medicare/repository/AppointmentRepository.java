package com.medicare.repository;

import com.medicare.entity.Appointment;
import com.medicare.entity.AppointmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByPatientId(Long patientId);
    List<Appointment> findByDoctorId(Long doctorId);
    
    Optional<Appointment> findByDoctorIdAndAppointmentDateTimeAndStatusNot(
        Long doctorId, 
        LocalDateTime appointmentDateTime, 
        AppointmentStatus status
    );
    
    boolean existsByDoctorIdAndAppointmentDateTimeAndStatusNot(
        Long doctorId, 
        LocalDateTime appointmentDateTime, 
        AppointmentStatus status
    );
}
