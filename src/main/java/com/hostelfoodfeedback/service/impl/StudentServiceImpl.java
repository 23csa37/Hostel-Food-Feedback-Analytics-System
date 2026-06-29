package com.hostelfoodfeedback.service.impl;

import com.hostelfoodfeedback.dto.request.StudentRequest;
import com.hostelfoodfeedback.dto.response.StudentResponse;
import com.hostelfoodfeedback.entity.Hostel;
import com.hostelfoodfeedback.entity.Student;
import com.hostelfoodfeedback.entity.User;
import com.hostelfoodfeedback.exception.DuplicateResourceException;
import com.hostelfoodfeedback.exception.ResourceNotFoundException;
import com.hostelfoodfeedback.mapper.StudentMapper;
import com.hostelfoodfeedback.repository.HostelRepository;
import com.hostelfoodfeedback.repository.StudentRepository;
import com.hostelfoodfeedback.repository.UserRepository;
import com.hostelfoodfeedback.service.StudentService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;
    private final HostelRepository hostelRepository;
    private final UserRepository userRepository;
    private final StudentMapper studentMapper;

    public StudentServiceImpl(StudentRepository studentRepository,
                              HostelRepository hostelRepository,
                              UserRepository userRepository,
                              StudentMapper studentMapper) {

        this.studentRepository = studentRepository;
        this.hostelRepository = hostelRepository;
        this.userRepository = userRepository;
        this.studentMapper = studentMapper;
    }

    @Override
    @Transactional
    public StudentResponse createStudent(StudentRequest request) {

        if (studentRepository.existsByRegisterNumber(request.getRegisterNumber())) {
            throw new DuplicateResourceException("Register number is already registered!");
        }

        if (studentRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email is already registered!");
        }

        Hostel hostel = hostelRepository.findById(request.getHostelId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Hostel not found with id: " + request.getHostelId()));

        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found with id: " + request.getUserId()));

        if (studentRepository.findByUserId(user.getId()).isPresent()) {
            throw new DuplicateResourceException("Student profile already exists for this user.");
        }

        Student student = studentMapper.toEntity(request);

        student.setHostel(hostel);
        student.setUser(user);

        Student savedStudent = studentRepository.save(student);

        return studentMapper.toResponse(savedStudent);
    }

    @Override
    public StudentResponse getStudentById(Long id) {

        Student student = studentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Student not found with id: " + id));

        return studentMapper.toResponse(student);
    }

    @Override
    public StudentResponse getStudentByUserId(Long userId) {

        Student student = studentRepository.findByUserId(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Student not found with user id: " + userId));

        return studentMapper.toResponse(student);
    }

    @Override
    public List<StudentResponse> getAllStudents() {

        return studentRepository.findAll()
                .stream()
                .map(studentMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public StudentResponse updateStudent(Long id, StudentRequest request) {

        Student student = studentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Student not found with id: " + id));

        Hostel hostel = hostelRepository.findById(request.getHostelId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Hostel not found with id: " + request.getHostelId()));

        studentMapper.updateEntity(request, student);

        student.setHostel(hostel);

        Student updatedStudent = studentRepository.save(student);

        return studentMapper.toResponse(updatedStudent);
    }

    @Override
    @Transactional
    public void deleteStudent(Long id) {

        Student student = studentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Student not found with id: " + id));

        studentRepository.delete(student);
    }
}