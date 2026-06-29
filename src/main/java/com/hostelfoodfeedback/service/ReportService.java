package com.hostelfoodfeedback.service;

import com.hostelfoodfeedback.entity.Report;

import java.io.ByteArrayInputStream;
import java.util.List;

public interface ReportService {
    ByteArrayInputStream generateDailyReport();
    ByteArrayInputStream generateWeeklyReport();
    ByteArrayInputStream generateMonthlyReport();
    ByteArrayInputStream generateYearlyReport();
    ByteArrayInputStream generateComplaintReport();
    ByteArrayInputStream generateFoodQualityReport();

    ByteArrayInputStream generateDailyExcelReport();
    ByteArrayInputStream generateWeeklyExcelReport();
    ByteArrayInputStream generateMonthlyExcelReport();
    ByteArrayInputStream generateYearlyExcelReport();
    ByteArrayInputStream generateComplaintExcelReport();
    ByteArrayInputStream generateFoodQualityExcelReport();

    Report saveAndRegisterReport(ByteArrayInputStream reportStream, String reportType, String fileExtension);
    List<Report> getAllGeneratedReports();
}
