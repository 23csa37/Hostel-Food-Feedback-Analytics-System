package com.hostelfoodfeedback.controller;

import com.hostelfoodfeedback.entity.Report;
import com.hostelfoodfeedback.service.ReportService;
import org.springframework.core.io.InputStreamResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.ByteArrayInputStream;
import java.util.List;

@RestController
public class ReportController {

    private final ReportService reportService;

    public ReportController(ReportService reportService) {
        this.reportService = reportService;
    }

    // --- Admin Report Endpoints ---

    @GetMapping("/api/admin/reports")
    public ResponseEntity<List<Report>> getAdminGeneratedReports() {
        return ResponseEntity.ok(reportService.getAllGeneratedReports());
    }

    @GetMapping("/api/admin/reports/download/{type}")
    public ResponseEntity<InputStreamResource> downloadAdminReport(
            @PathVariable String type,
            @RequestParam(defaultValue = "pdf") String format) {
        return buildReportResponse(type, format);
    }

    // --- Management Report Endpoints ---

    @GetMapping("/api/management/reports")
    public ResponseEntity<List<Report>> getMgmtGeneratedReports() {
        return ResponseEntity.ok(reportService.getAllGeneratedReports());
    }

    @GetMapping("/api/management/reports/download/{type}")
    public ResponseEntity<InputStreamResource> downloadMgmtReport(
            @PathVariable String type,
            @RequestParam(defaultValue = "pdf") String format) {
        return buildReportResponse(type, format);
    }

    private ResponseEntity<InputStreamResource> buildReportResponse(String type, String format) {
        ByteArrayInputStream reportStream;
        boolean isExcel = "excel".equalsIgnoreCase(format) || "xlsx".equalsIgnoreCase(format);
        String extension = isExcel ? ".xlsx" : ".pdf";
        String contentType = isExcel ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" : "application/pdf";

        // Generate reports based on type
        if (isExcel) {
            switch (type.toLowerCase()) {
                case "daily":
                    reportStream = reportService.generateDailyExcelReport();
                    break;
                case "weekly":
                    reportStream = reportService.generateWeeklyExcelReport();
                    break;
                case "monthly":
                    reportStream = reportService.generateMonthlyExcelReport();
                    break;
                case "yearly":
                    reportStream = reportService.generateYearlyExcelReport();
                    break;
                case "complaint":
                    reportStream = reportService.generateComplaintExcelReport();
                    break;
                case "food_quality":
                    reportStream = reportService.generateFoodQualityExcelReport();
                    break;
                default:
                    throw new IllegalArgumentException("Unknown report type: " + type);
            }
        } else {
            switch (type.toLowerCase()) {
                case "daily":
                    reportStream = reportService.generateDailyReport();
                    break;
                case "weekly":
                    reportStream = reportService.generateWeeklyReport();
                    break;
                case "monthly":
                    reportStream = reportService.generateMonthlyReport();
                    break;
                case "yearly":
                    reportStream = reportService.generateYearlyReport();
                    break;
                case "complaint":
                    reportStream = reportService.generateComplaintReport();
                    break;
                case "food_quality":
                    reportStream = reportService.generateFoodQualityReport();
                    break;
                default:
                    throw new IllegalArgumentException("Unknown report type: " + type);
            }
        }

        // Save report history in DB & File System
        reportService.saveAndRegisterReport(reportStream, type, extension);
        
        // Reset the stream to the beginning for downloading
        reportStream.reset();

        HttpHeaders headers = new HttpHeaders();
        headers.add("Content-Disposition", "attachment; filename=" + type + "_report" + extension);

        return ResponseEntity
                .ok()
                .headers(headers)
                .contentType(MediaType.parseMediaType(contentType))
                .body(new InputStreamResource(reportStream));
    }
}
