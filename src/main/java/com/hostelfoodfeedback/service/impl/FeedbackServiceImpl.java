package com.hostelfoodfeedback.service.impl;

import com.hostelfoodfeedback.entity.Feedback;
import com.hostelfoodfeedback.entity.Menu;
import com.hostelfoodfeedback.entity.Student;
import com.hostelfoodfeedback.dto.request.FeedbackRequest;
import com.hostelfoodfeedback.dto.response.FeedbackResponse;
import com.hostelfoodfeedback.exception.ResourceNotFoundException;
import com.hostelfoodfeedback.mapper.FeedbackMapper;
import com.hostelfoodfeedback.repository.FeedbackRepository;
import com.hostelfoodfeedback.repository.MenuRepository;
import com.hostelfoodfeedback.repository.StudentRepository;
import com.hostelfoodfeedback.service.FeedbackService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class FeedbackServiceImpl implements FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final StudentRepository studentRepository;
    private final MenuRepository menuRepository;
    private final FeedbackMapper feedbackMapper;

    public FeedbackServiceImpl(FeedbackRepository feedbackRepository, StudentRepository studentRepository, MenuRepository menuRepository, FeedbackMapper feedbackMapper) {
        this.feedbackRepository = feedbackRepository;
        this.studentRepository = studentRepository;
        this.menuRepository = menuRepository;
        this.feedbackMapper = feedbackMapper;
    }

    @Override
    @Transactional
    public FeedbackResponse submitFeedback(FeedbackRequest request, String studentUsername) {
        Student student = studentRepository.findByEmail(studentUsername)
                .orElseGet(() -> studentRepository.findAll().stream()
                        .filter(s -> s.getUser().getUsername().equals(studentUsername))
                        .findFirst()
                        .orElseThrow(() -> new ResourceNotFoundException("Student profile not found for user: " + studentUsername)));

        Menu menu = menuRepository.findById(request.getMenuId())
                .orElseThrow(() -> new ResourceNotFoundException("Menu not found with id: " + request.getMenuId()));

        Feedback feedback = feedbackMapper.toEntity(request);
        feedback.setStudent(student);
        feedback.setMenu(menu);

        Feedback saved = feedbackRepository.save(feedback);
        return feedbackMapper.toResponse(saved);
    }

    @Override
    public List<FeedbackResponse> getMyFeedback(String studentUsername) {
        Student student = studentRepository.findAll().stream()
                .filter(s -> s.getUser().getUsername().equals(studentUsername) || s.getEmail().equals(studentUsername))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found for user: " + studentUsername));

        return feedbackRepository.findByStudentId(student.getId()).stream()
                .map(feedbackMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<FeedbackResponse> getAllFeedback() {
        return feedbackRepository.findAll().stream()
                .map(feedbackMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<FeedbackResponse> getFeedbackByMenuId(Long menuId) {
        return feedbackRepository.findByMenuId(menuId).stream()
                .map(feedbackMapper::toResponse)
                .collect(Collectors.toList());
    }
}
