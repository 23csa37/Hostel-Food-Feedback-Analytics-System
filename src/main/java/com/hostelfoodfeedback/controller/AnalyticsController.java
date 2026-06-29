package com.hostelfoodfeedback.controller;

import com.hostelfoodfeedback.analytics.ComplaintAnalytics;
import com.hostelfoodfeedback.analytics.FoodQualityAnalytics;
import com.hostelfoodfeedback.analytics.TrendAnalytics;
import com.hostelfoodfeedback.service.AnalyticsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    // --- Admin Endpoints ---

    @GetMapping("/api/admin/analytics/quality")
    public ResponseEntity<FoodQualityAnalytics> getAdminQualityAnalytics() {
        return ResponseEntity.ok(analyticsService.getFoodQualityAnalytics());
    }

    @GetMapping("/api/admin/analytics/complaints")
    public ResponseEntity<ComplaintAnalytics> getAdminComplaintAnalytics() {
        return ResponseEntity.ok(analyticsService.getComplaintAnalytics());
    }

    @GetMapping("/api/admin/analytics/trends")
    public ResponseEntity<TrendAnalytics> getAdminTrendAnalytics() {
        return ResponseEntity.ok(analyticsService.getTrendAnalytics());
    }

    // --- Management Endpoints ---

    @GetMapping("/api/management/analytics/quality")
    public ResponseEntity<FoodQualityAnalytics> getMgmtQualityAnalytics() {
        return ResponseEntity.ok(analyticsService.getFoodQualityAnalytics());
    }

    @GetMapping("/api/management/analytics/complaints")
    public ResponseEntity<ComplaintAnalytics> getMgmtComplaintAnalytics() {
        return ResponseEntity.ok(analyticsService.getComplaintAnalytics());
    }

    @GetMapping("/api/management/analytics/trends")
    public ResponseEntity<TrendAnalytics> getMgmtTrendAnalytics() {
        return ResponseEntity.ok(analyticsService.getTrendAnalytics());
    }
}
