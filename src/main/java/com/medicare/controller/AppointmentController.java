package com.medicare.controller;

import com.medicare.dto.ApiResponse;
import com.medicare.dto.AppointmentRequest;
import com.medicare.entity.Appointment;
import com.medicare.entity.Patient;
import com.medicare.service.AppointmentService;
import com.medicare.service.PatientService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class AppointmentController {
    
    private final AppointmentService appointmentService;
    private final PatientService patientService;
    
    @PostMapping("/book")
    public ResponseEntity<ApiResponse> bookAppointment(
            @Valid @RequestBody AppointmentRequest request,
            Authentication authentication) {
        try {
            Patient patient = patientService.getPatientByEmail(authentication.getName());
            Appointment appointment = appointmentService.bookAppointment(request, patient);
            return ResponseEntity.ok(new ApiResponse(true, "Appointment booked successfully", appointment));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    @PutMapping("/{id}/reschedule")
    public ResponseEntity<ApiResponse> rescheduleAppointment(
            @PathVariable Long id,
            @RequestParam LocalDateTime newDateTime,
            Authentication authentication) {
        try {
            Patient patient = patientService.getPatientByEmail(authentication.getName());
            Appointment appointment = appointmentService.rescheduleAppointment(id, newDateTime, patient);
            return ResponseEntity.ok(new ApiResponse(true, "Appointment rescheduled successfully", appointment));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    @DeleteMapping("/{id}/cancel")
    public ResponseEntity<ApiResponse> cancelAppointment(
            @PathVariable Long id,
            Authentication authentication) {
        try {
            Patient patient = patientService.getPatientByEmail(authentication.getName());
            appointmentService.cancelAppointment(id, patient);
            return ResponseEntity.ok(new ApiResponse(true, "Appointment cancelled successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new ApiResponse(false, e.getMessage()));
        }
    }
    
    @GetMapping("/my-appointments")
    public ResponseEntity<ApiResponse> getMyAppointments(Authentication authentication) {
        try {
            Patient patient = patientService.getPatientByEmail(authentication.getName());
            List<Appointment> appointments = appointmentService.getPatientAppointments(patient);
            return ResponseEntity.ok(new ApiResponse(true, "Appointments retrieved successfully", appointments));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new ApiResponse(false, e.getMessage()));
        }
    }
}
