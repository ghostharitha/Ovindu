package com.medicare.service;

import com.medicare.dto.AuthResponse;
import com.medicare.dto.LoginRequest;
import com.medicare.dto.PatientRegistrationRequest;
import com.medicare.entity.Patient;
import com.medicare.repository.PatientRepository;
import com.medicare.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PatientService {
    
    private final PatientRepository patientRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    
    public AuthResponse registerPatient(PatientRegistrationRequest request) {
        if (patientRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        
        Patient patient = new Patient();
        patient.setFullName(request.getFullName());
        patient.setEmail(request.getEmail());
        patient.setPassword(passwordEncoder.encode(request.getPassword()));
        patient.setPhoneNumber(request.getPhoneNumber());
        patient.setAddress(request.getAddress());
        patient.setDateOfBirth(request.getDateOfBirth());
        
        Patient savedPatient = patientRepository.save(patient);
        String token = jwtUtil.generateToken(savedPatient.getEmail());
        
        return new AuthResponse(token, savedPatient.getEmail(), 
                               savedPatient.getFullName(), savedPatient.getId());
    }
    
    public AuthResponse loginPatient(LoginRequest request) {
        Patient patient = patientRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new RuntimeException("Invalid email or password"));
        
        if (!passwordEncoder.matches(request.getPassword(), patient.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }
        
        String token = jwtUtil.generateToken(patient.getEmail());
        return new AuthResponse(token, patient.getEmail(), 
                               patient.getFullName(), patient.getId());
    }
    
    public Patient getPatientByEmail(String email) {
        return patientRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("Patient not found"));
    }
}
