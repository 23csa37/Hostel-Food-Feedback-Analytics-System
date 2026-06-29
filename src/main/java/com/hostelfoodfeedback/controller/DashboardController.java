package com.hostelfoodfeedback.controller;

import com.hostelfoodfeedback.dto.response.DashboardResponse;
import com.hostelfoodfeedback.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/api/admin/dashboard")
    public ResponseEntity<DashboardResponse> getAdminDashboard() {
        return ResponseEntity.ok(dashboardService.getDashboardStatistics());
    }

    @GetMapping("/api/management/dashboard")
    public ResponseEntity<DashboardResponse> getManagementDashboard() {
        return ResponseEntity.ok(dashboardService.getDashboardStatistics());
    }
}
