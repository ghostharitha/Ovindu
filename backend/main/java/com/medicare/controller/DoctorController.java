package com.medicare.controller;

import com.medicare.dto.ApiResponse;
import com.medicare.entity.Doctor;
import com.medicare.service.DoctorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@RequiredArgsConstructor
public class DoctorController {
    
    private final DoctorService doctorService;
    
    @GetMapping("/search")
    public ResponseEntity<ApiResponse> searchDoctors(
            @RequestParam(required = false) String specialization,
            @RequestParam(required = false) String name) {
        
        List<Doctor> doctors;
        
        if (specialization != null && !specialization.isEmpty()) {
            doctors = doctorService.searchBySpecialization(specialization);
        } else if (name != null && !name.isEmpty()) {
            doctors = doctorService.searchByName(name);
        } else {
            doctors = doctorService.getAllDoctors();
        }
        
        return ResponseEntity.ok(new ApiResponse(true, "Doctors retrieved successfully", doctors));
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getDoctorById(@PathVariable Long id) {
        try {
            Doctor doctor = doctorService.getDoctorById(id);
            return ResponseEntity.ok(new ApiResponse(true, "Doctor found", doctor));
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}
