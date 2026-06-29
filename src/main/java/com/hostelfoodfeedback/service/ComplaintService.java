package com.hostelfoodfeedback.service;

import com.hostelfoodfeedback.enums.ComplaintStatus;
import com.hostelfoodfeedback.dto.request.ComplaintRequest;
import com.hostelfoodfeedback.dto.response.ComplaintResponse;

import java.util.List;

public interface ComplaintService {
    ComplaintResponse raiseComplaint(ComplaintRequest request, String studentUsername);
    List<ComplaintResponse> getMyComplaints(String studentUsername);
    List<ComplaintResponse> getAllComplaints();
    List<ComplaintResponse> getComplaintsByStatus(ComplaintStatus status);
    ComplaintResponse updateComplaintStatus(Long id, ComplaintStatus status);
}
