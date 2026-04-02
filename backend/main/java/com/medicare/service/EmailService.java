package com.medicare.service;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {
    
    private final JavaMailSender mailSender;
    
    public void sendAppointmentConfirmation(String to, String patientName, 
                                           String doctorName, String appointmentTime) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("Appointment Confirmation - Medicare");
        message.setText(String.format(
            "Dear %s,\n\n" +
            "Your appointment has been confirmed.\n\n" +
            "Doctor: %s\n" +
            "Date & Time: %s\n\n" +
            "Please arrive 10 minutes early.\n\n" +
            "Thank you,\nMedicare Team",
            patientName, doctorName, appointmentTime
        ));
        
        mailSender.send(message);
    }
    
    public void sendAppointmentCancellation(String to, String patientName, 
                                           String doctorName, String appointmentTime) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("Appointment Cancelled - Medicare");
        message.setText(String.format(
            "Dear %s,\n\n" +
            "Your appointment has been cancelled.\n\n" +
            "Doctor: %s\n" +
            "Date & Time: %s\n\n" +
            "Thank you,\nMedicare Team",
            patientName, doctorName, appointmentTime
        ));
        
        mailSender.send(message);
    }
    
    public void sendAppointmentReschedule(String to, String patientName, 
                                         String doctorName, String newAppointmentTime) {
        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("Appointment Rescheduled - Medicare");
        message.setText(String.format(
            "Dear %s,\n\n" +
            "Your appointment has been rescheduled.\n\n" +
            "Doctor: %s\n" +
            "New Date & Time: %s\n\n" +
            "Thank you,\nMedicare Team",
            patientName, doctorName, newAppointmentTime
        ));
        
        mailSender.send(message);
    }
}
