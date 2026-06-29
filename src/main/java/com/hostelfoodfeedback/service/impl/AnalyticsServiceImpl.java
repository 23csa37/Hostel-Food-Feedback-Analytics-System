package com.hostelfoodfeedback.service.impl;

import com.hostelfoodfeedback.analytics.ComplaintAnalytics;
import com.hostelfoodfeedback.analytics.FoodQualityAnalytics;
import com.hostelfoodfeedback.analytics.TrendAnalytics;
import com.hostelfoodfeedback.entity.Complaint;
import com.hostelfoodfeedback.entity.Feedback;
import com.hostelfoodfeedback.enums.ComplaintStatus;
import com.hostelfoodfeedback.enums.Priority;
import com.hostelfoodfeedback.repository.ComplaintRepository;
import com.hostelfoodfeedback.repository.FeedbackRepository;
import com.hostelfoodfeedback.service.AnalyticsService;
import org.springframework.stereotype.Service;

import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AnalyticsServiceImpl implements AnalyticsService {

    private final FeedbackRepository feedbackRepository;
    private final ComplaintRepository complaintRepository;

    public AnalyticsServiceImpl(FeedbackRepository feedbackRepository, ComplaintRepository complaintRepository) {
        this.feedbackRepository = feedbackRepository;
        this.complaintRepository = complaintRepository;
    }

    @Override
    public FoodQualityAnalytics getFoodQualityAnalytics() {
        Double taste = feedbackRepository.getAverageTasteRating();
        Double hygiene = feedbackRepository.getAverageHygieneRating();
        Double qty = feedbackRepository.getAverageQuantityRating();
        Double overall = feedbackRepository.getAverageOverallRating();

        return new FoodQualityAnalytics(
                taste != null ? taste : 0.0,
                hygiene != null ? hygiene : 0.0,
                qty != null ? qty : 0.0,
                overall != null ? overall : 0.0
        );
    }

    @Override
    public ComplaintAnalytics getComplaintAnalytics() {
        long total = complaintRepository.count();
        long resolved = complaintRepository.countByStatus(ComplaintStatus.RESOLVED);
        long pending = complaintRepository.countByStatus(ComplaintStatus.PENDING);
        long inProgress = complaintRepository.countByStatus(ComplaintStatus.IN_PROGRESS);
        long rejected = complaintRepository.countByStatus(ComplaintStatus.REJECTED);

        Map<String, Long> statusDistribution = new HashMap<>();
        statusDistribution.put(ComplaintStatus.PENDING.name(), pending);
        statusDistribution.put(ComplaintStatus.IN_PROGRESS.name(), inProgress);
        statusDistribution.put(ComplaintStatus.RESOLVED.name(), resolved);
        statusDistribution.put(ComplaintStatus.REJECTED.name(), rejected);

        Map<String, Long> priorityDistribution = new HashMap<>();
        for (Priority p : Priority.values()) {
            priorityDistribution.put(p.name(), 0L);
        }
        List<Object[]> priorityCounts = complaintRepository.getComplaintCountGroupByPriority();
        for (Object[] row : priorityCounts) {
            if (row[0] != null) {
                priorityDistribution.put(((Priority) row[0]).name(), (Long) row[1]);
            }
        }

        String mostComplainedMeal = determineMostComplainedMeal();

        return new ComplaintAnalytics(
                total,
                resolved,
                pending,
                inProgress,
                rejected,
                mostComplainedMeal,
                statusDistribution,
                priorityDistribution
        );
    }

    @Override
    public TrendAnalytics getTrendAnalytics() {
        List<Feedback> allFeedbacks = feedbackRepository.findAll();

        // 1. Monthly feedback trend (formatted "YYYY-MM" -> Average Rating)
        Map<String, Double> monthlyTrend = allFeedbacks.stream()
                .collect(Collectors.groupingBy(
                        f -> f.getSubmittedAt().format(DateTimeFormatter.ofPattern("yyyy-MM")),
                        Collectors.averagingDouble(Feedback::getOverallRating)
                ));

        // 2. Yearly feedback trend ("YYYY" -> Average Rating)
        Map<String, Double> yearlyTrend = allFeedbacks.stream()
                .collect(Collectors.groupingBy(
                        f -> f.getSubmittedAt().format(DateTimeFormatter.ofPattern("yyyy")),
                        Collectors.averagingDouble(Feedback::getOverallRating)
                ));

        // 3. Hostel wise comparison (Hostel name -> Average Rating)
        Map<String, Double> hostelComparison = allFeedbacks.stream()
                .filter(f -> f.getStudent() != null && f.getStudent().getHostel() != null)
                .collect(Collectors.groupingBy(
                        f -> f.getStudent().getHostel().getHostelName(),
                        Collectors.averagingDouble(Feedback::getOverallRating)
                ));

        // 4. Meal wise comparison (Meal Type name -> Average Rating)
        Map<String, Double> mealComparison = allFeedbacks.stream()
                .collect(Collectors.groupingBy(
                        f -> f.getMealType().name(),
                        Collectors.averagingDouble(Feedback::getOverallRating)
                ));

        // 5. Top rated meal and lowest rated meal
        Map<String, Double> foodItemRatings = allFeedbacks.stream()
                .filter(f -> f.getMenu() != null && f.getMenu().getFoodItems() != null)
                .collect(Collectors.groupingBy(
                        f -> f.getMenu().getFoodItems(),
                        Collectors.averagingDouble(Feedback::getOverallRating)
                ));

        String topRated = "No data";
        String lowestRated = "No data";

        if (!foodItemRatings.isEmpty()) {
            topRated = Collections.max(foodItemRatings.entrySet(), Map.Entry.comparingByValue()).getKey();
            lowestRated = Collections.min(foodItemRatings.entrySet(), Map.Entry.comparingByValue()).getKey();
        }

        return new TrendAnalytics(
                monthlyTrend,
                yearlyTrend,
                hostelComparison,
                mealComparison,
                topRated,
                lowestRated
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
