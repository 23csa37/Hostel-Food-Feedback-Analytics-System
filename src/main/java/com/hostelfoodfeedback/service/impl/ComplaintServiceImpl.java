package com.hostelfoodfeedback.service.impl;

import com.hostelfoodfeedback.entity.Complaint;
import com.hostelfoodfeedback.entity.Student;
import com.hostelfoodfeedback.enums.ComplaintStatus;
import com.hostelfoodfeedback.dto.request.ComplaintRequest;
import com.hostelfoodfeedback.dto.response.ComplaintResponse;
import com.hostelfoodfeedback.exception.ResourceNotFoundException;
import com.hostelfoodfeedback.mapper.ComplaintMapper;
import com.hostelfoodfeedback.repository.ComplaintRepository;
import com.hostelfoodfeedback.repository.StudentRepository;
import com.hostelfoodfeedback.service.ComplaintService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ComplaintServiceImpl implements ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final StudentRepository studentRepository;
    private final ComplaintMapper complaintMapper;

    public ComplaintServiceImpl(ComplaintRepository complaintRepository, StudentRepository studentRepository, ComplaintMapper complaintMapper) {
        this.complaintRepository = complaintRepository;
        this.studentRepository = studentRepository;
        this.complaintMapper = complaintMapper;
    }

    @Override
    @Transactional
    public ComplaintResponse raiseComplaint(ComplaintRequest request, String studentUsername) {
        Student student = studentRepository.findAll().stream()
                .filter(s -> s.getUser().getUsername().equals(studentUsername) || s.getEmail().equals(studentUsername))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found for user: " + studentUsername));

        Complaint complaint = complaintMapper.toEntity(request);
        complaint.setStudent(student);
        complaint.setStatus(ComplaintStatus.PENDING);

        Complaint saved = complaintRepository.save(complaint);
        return complaintMapper.toResponse(saved);
    }

    @Override
    public List<ComplaintResponse> getMyComplaints(String studentUsername) {
        Student student = studentRepository.findAll().stream()
                .filter(s -> s.getUser().getUsername().equals(studentUsername) || s.getEmail().equals(studentUsername))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found for user: " + studentUsername));

        return complaintRepository.findByStudentId(student.getId()).stream()
                .map(complaintMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<ComplaintResponse> getAllComplaints() {
        return complaintRepository.findAll().stream()
                .map(complaintMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<ComplaintResponse> getComplaintsByStatus(ComplaintStatus status) {
        return complaintRepository.findByStatus(status).stream()
                .map(complaintMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public ComplaintResponse updateComplaintStatus(Long id, ComplaintStatus status) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found with id: " + id));

        complaint.setStatus(status);
        Complaint updated = complaintRepository.save(complaint);
        return complaintMapper.toResponse(updated);
    }
}
