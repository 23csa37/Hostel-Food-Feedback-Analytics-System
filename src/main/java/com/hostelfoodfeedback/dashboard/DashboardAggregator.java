package com.hostelfoodfeedback.dashboard;

import com.hostelfoodfeedback.enums.ComplaintStatus;
import com.hostelfoodfeedback.repository.ComplaintRepository;
import com.hostelfoodfeedback.repository.FeedbackRepository;
import com.hostelfoodfeedback.repository.StudentRepository;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.temporal.TemporalAdjusters;

@Component
public class DashboardAggregator {
    private final StudentRepository studentRepository;
    private final FeedbackRepository feedbackRepository;
    private final ComplaintRepository complaintRepository;

    public DashboardAggregator(StudentRepository studentRepository, FeedbackRepository feedbackRepository, ComplaintRepository complaintRepository) {
        this.studentRepository = studentRepository;
        this.feedbackRepository = feedbackRepository;
        this.complaintRepository = complaintRepository;
    }

    public DashboardStatistics aggregate() {
        long totalStudents = studentRepository.count();
        long totalFeedbacks = feedbackRepository.count();
        long totalComplaints = complaintRepository.count();

        long resolvedComplaints = complaintRepository.countByStatus(ComplaintStatus.RESOLVED);
        long pendingComplaints = complaintRepository.countByStatus(ComplaintStatus.PENDING);

        Double avgRatingObj = feedbackRepository.getAverageOverallRating();
        double averageFoodRating = avgRatingObj != null ? avgRatingObj : 0.0;

        LocalDateTime startOfMonth = LocalDateTime.now().with(TemporalAdjusters.firstDayOfMonth()).with(LocalTime.MIN);
        LocalDateTime endOfMonth = LocalDateTime.now().with(TemporalAdjusters.lastDayOfMonth()).with(LocalTime.MAX);

        long currentMonthFeedbacks = feedbackRepository.findBySubmittedAtBetween(startOfMonth, endOfMonth).size();
        long currentMonthComplaints = complaintRepository.findByCreatedAtBetween(startOfMonth, endOfMonth).size();

        return new DashboardStatistics(
                totalStudents,
                totalFeedbacks,
                totalComplaints,
                resolvedComplaints,
                pendingComplaints,
                averageFoodRating,
                currentMonthFeedbacks,
                currentMonthComplaints
        );
    }
}
