package com.hostelfoodfeedback.controller;

import com.hostelfoodfeedback.dto.request.HostelRequest;
import com.hostelfoodfeedback.dto.response.HostelResponse;
import com.hostelfoodfeedback.service.HostelService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/hostels")
public class HostelController {

    private final HostelService hostelService;

    public HostelController(HostelService hostelService) {
        this.hostelService = hostelService;
    }

    @PostMapping
    public ResponseEntity<HostelResponse> createHostel(@Valid @RequestBody HostelRequest request) {
        HostelResponse response = hostelService.createHostel(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/{id}")
    public ResponseEntity<HostelResponse> getHostelById(@PathVariable Long id) {
        HostelResponse response = hostelService.getHostelById(id);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<HostelResponse>> getAllHostels() {
        List<HostelResponse> responses = hostelService.getAllHostels();
        return ResponseEntity.ok(responses);
    }

    @PutMapping("/{id}")
    public ResponseEntity<HostelResponse> updateHostel(@PathVariable Long id, @Valid @RequestBody HostelRequest request) {
        HostelResponse response = hostelService.updateHostel(id, request);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteHostel(@PathVariable Long id) {
        hostelService.deleteHostel(id);
        return ResponseEntity.ok(Map.of("message", "Hostel deleted successfully"));
    }
}
