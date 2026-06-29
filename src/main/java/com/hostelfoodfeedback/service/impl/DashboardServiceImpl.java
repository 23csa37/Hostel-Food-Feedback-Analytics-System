package com.hostelfoodfeedback.service.impl;

import com.hostelfoodfeedback.entity.Complaint;
import com.hostelfoodfeedback.entity.Feedback;
import com.hostelfoodfeedback.enums.ComplaintStatus;
import com.hostelfoodfeedback.dto.response.ComplaintResponse;
import com.hostelfoodfeedback.dto.response.DashboardResponse;
import com.hostelfoodfeedback.dto.response.FeedbackResponse;
import com.hostelfoodfeedback.dashboard.DashboardAggregator;
import com.hostelfoodfeedback.dashboard.DashboardStatistics;
import com.hostelfoodfeedback.mapper.ComplaintMapper;
import com.hostelfoodfeedback.mapper.FeedbackMapper;
import com.hostelfoodfeedback.repository.ComplaintRepository;
import com.hostelfoodfeedback.repository.FeedbackRepository;
import com.hostelfoodfeedback.service.DashboardService;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final DashboardAggregator aggregator;
    private final FeedbackRepository feedbackRepository;
    private final ComplaintRepository complaintRepository;
    private final FeedbackMapper feedbackMapper;
    private final ComplaintMapper complaintMapper;

    public DashboardServiceImpl(DashboardAggregator aggregator, FeedbackRepository feedbackRepository, ComplaintRepository complaintRepository, FeedbackMapper feedbackMapper, ComplaintMapper complaintMapper) {
        this.aggregator = aggregator;
        this.feedbackRepository = feedbackRepository;
        this.complaintRepository = complaintRepository;
        this.feedbackMapper = feedbackMapper;
        this.complaintMapper = complaintMapper;
    }

    @Override
    public DashboardResponse getDashboardStatistics() {
        DashboardStatistics stats = aggregator.aggregate();

        List<FeedbackResponse> latestFeedbacks = feedbackRepository.findAll(
                PageRequest.of(0, 5, Sort.by(Sort.Direction.DESC, "submittedAt"))
        ).getContent().stream()
                .map(feedbackMapper::toResponse)
                .collect(Collectors.toList());

        List<ComplaintResponse> latestComplaints = complaintRepository.findAll(
                PageRequest.of(0, 5, Sort.by(Sort.Direction.DESC, "createdAt"))
        ).getContent().stream()
                .map(complaintMapper::toResponse)
                .collect(Collectors.toList());

        String mostComplainedMeal = determineMostComplainedMeal();
        
        double complaintPercentage = stats.getTotalComplaints() == 0 ? 0.0 :
                ((double) stats.getResolvedComplaints() / stats.getTotalComplaints()) * 100.0;

        double foodQualityScore = stats.getAverageFoodRating() * 20.0; // Scaled to 100

        return new DashboardResponse(
                stats.getTotalStudents(),
                stats.getTotalFeedbacks(),
                stats.getTotalComplaints(),
                stats.getResolvedComplaints(),
                stats.getPendingComplaints(),
                stats.getAverageFoodRating(),
                foodQualityScore,
                complaintPercentage,
                mostComplainedMeal,
                latestFeedbacks,
                latestComplaints
        );
    }

    private String determineMostComplainedMeal() {
        List<Complaint> complaints = complaintRepository.findAll();
        Map<String, Integer> counts = new HashMap<>();
        counts.put("BREAKFAST", 0);
        counts.put("LUNCH", 0);
        counts.put("SNACKS", 0);
        counts.put("DINNER", 0);

        for (Complaint c : complaints) {
            String text = (c.getTitle() + " " + c.getDescription()).toUpperCase();
            if (text.contains("BREAKFAST")) {
                counts.put("BREAKFAST", counts.get("BREAKFAST") + 1);
            }
            if (text.contains("LUNCH")) {
                counts.put("LUNCH", counts.get("LUNCH") + 1);
            }
            if (text.contains("SNACKS") || text.contains("SNACK") || text.contains("TEA")) {
                counts.put("SNACKS", counts.get("SNACKS") + 1);
            }
            if (text.contains("DINNER") || text.contains("SUPPER")) {
                counts.put("DINNER", counts.get("DINNER") + 1);
            }
        }

        String mostComplained = "NONE";
        int max = 0;
        for (Map.Entry<String, Integer> entry : counts.entrySet()) {
            if (entry.getValue() > max) {
                max = entry.getValue();
                mostComplained = entry.getKey();
            }
        }
        return max == 0 ? "NONE" : mostComplained;
    }
}
