package com.hostelfoodfeedback.controller;

import com.hostelfoodfeedback.enums.ComplaintStatus;
import com.hostelfoodfeedback.dto.response.ComplaintResponse;
import com.hostelfoodfeedback.service.ComplaintService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @GetMapping
    public ResponseEntity<List<ComplaintResponse>> getAllComplaints() {
        List<ComplaintResponse> responses = complaintService.getAllComplaints();
        return ResponseEntity.ok(responses);
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<ComplaintResponse>> getComplaintsByStatus(@PathVariable ComplaintStatus status) {
        List<ComplaintResponse> responses = complaintService.getComplaintsByStatus(status);
        return ResponseEntity.ok(responses);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<ComplaintResponse> updateComplaintStatus(@PathVariable Long id, @RequestBody Map<String, String> requestMap) {
        ComplaintStatus status = ComplaintStatus.valueOf(requestMap.get("status").toUpperCase());
        ComplaintResponse response = complaintService.updateComplaintStatus(id, status);
        return ResponseEntity.ok(response);
    }
}
