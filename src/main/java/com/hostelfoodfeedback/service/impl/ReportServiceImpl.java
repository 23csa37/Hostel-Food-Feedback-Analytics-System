package com.hostelfoodfeedback.service.impl;

import com.hostelfoodfeedback.entity.Complaint;
import com.hostelfoodfeedback.entity.Feedback;
import com.hostelfoodfeedback.entity.Report;
import com.hostelfoodfeedback.entity.User;
import com.hostelfoodfeedback.repository.ComplaintRepository;
import com.hostelfoodfeedback.repository.FeedbackRepository;
import com.hostelfoodfeedback.repository.ReportRepository;
import com.hostelfoodfeedback.report.ExcelReportGenerator;
import com.hostelfoodfeedback.report.PdfReportGenerator;
import com.hostelfoodfeedback.report.ReportExporter;
import com.hostelfoodfeedback.service.AuthService;
import com.hostelfoodfeedback.service.ReportService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.io.ByteArrayInputStream;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReportServiceImpl implements ReportService {

    private final ReportRepository reportRepository;
    private final FeedbackRepository feedbackRepository;
    private final ComplaintRepository complaintRepository;
    private final PdfReportGenerator pdfReportGenerator;
    private final ExcelReportGenerator excelReportGenerator;
    private final ReportExporter reportExporter;
    private final AuthService authService;

    public ReportServiceImpl(ReportRepository reportRepository, FeedbackRepository feedbackRepository, ComplaintRepository complaintRepository, PdfReportGenerator pdfReportGenerator, ExcelReportGenerator excelReportGenerator, ReportExporter reportExporter, AuthService authService) {
        this.reportRepository = reportRepository;
        this.feedbackRepository = feedbackRepository;
        this.complaintRepository = complaintRepository;
        this.pdfReportGenerator = pdfReportGenerator;
        this.excelReportGenerator = excelReportGenerator;
        this.reportExporter = reportExporter;
        this.authService = authService;
    }

    @Override
    public ByteArrayInputStream generateDailyReport() {
        List<Feedback> data = feedbackRepository.findBySubmittedAtBetween(LocalDateTime.now().minusDays(1), LocalDateTime.now());
        return pdfReportGenerator.generateFeedbackPdfReport("Daily Hostel Food Feedback Report", data);
    }

    @Override
    public ByteArrayInputStream generateWeeklyReport() {
        List<Feedback> data = feedbackRepository.findBySubmittedAtBetween(LocalDateTime.now().minusWeeks(1), LocalDateTime.now());
        return pdfReportGenerator.generateFeedbackPdfReport("Weekly Hostel Food Feedback Report", data);
    }

    @Override
    public ByteArrayInputStream generateMonthlyReport() {
        List<Feedback> data = feedbackRepository.findBySubmittedAtBetween(LocalDateTime.now().minusMonths(1), LocalDateTime.now());
        return pdfReportGenerator.generateFeedbackPdfReport("Monthly Hostel Food Feedback Report", data);
    }

    @Override
    public ByteArrayInputStream generateYearlyReport() {
        List<Feedback> data = feedbackRepository.findBySubmittedAtBetween(LocalDateTime.now().minusYears(1), LocalDateTime.now());
        return pdfReportGenerator.generateFeedbackPdfReport("Yearly Hostel Food Feedback Report", data);
    }

    @Override
    public ByteArrayInputStream generateComplaintReport() {
        List<Complaint> data = complaintRepository.findAll();
        return pdfReportGenerator.generateComplaintPdfReport("Hostel Student Complaint Report", data);
    }

    @Override
    public ByteArrayInputStream generateFoodQualityReport() {
        List<Feedback> data = feedbackRepository.findAll();
        return pdfReportGenerator.generateFeedbackPdfReport("Overall Food Quality Report", data);
    }

    @Override
    public ByteArrayInputStream generateDailyExcelReport() {
        List<Feedback> data = feedbackRepository.findBySubmittedAtBetween(LocalDateTime.now().minusDays(1), LocalDateTime.now());
        return excelReportGenerator.generateFeedbackExcelReport("Daily Feedback", data);
    }

    @Override
    public ByteArrayInputStream generateWeeklyExcelReport() {
        List<Feedback> data = feedbackRepository.findBySubmittedAtBetween(LocalDateTime.now().minusWeeks(1), LocalDateTime.now());
        return excelReportGenerator.generateFeedbackExcelReport("Weekly Feedback", data);
    }

    @Override
    public ByteArrayInputStream generateMonthlyExcelReport() {
        List<Feedback> data = feedbackRepository.findBySubmittedAtBetween(LocalDateTime.now().minusMonths(1), LocalDateTime.now());
        return excelReportGenerator.generateFeedbackExcelReport("Monthly Feedback", data);
    }

    @Override
    public ByteArrayInputStream generateYearlyExcelReport() {
        List<Feedback> data = feedbackRepository.findBySubmittedAtBetween(LocalDateTime.now().minusYears(1), LocalDateTime.now());
        return excelReportGenerator.generateFeedbackExcelReport("Yearly Feedback", data);
    }

    @Override
    public ByteArrayInputStream generateComplaintExcelReport() {
        List<Complaint> data = complaintRepository.findAll();
        return excelReportGenerator.generateComplaintExcelReport("Complaints", data);
    }

    @Override
    public ByteArrayInputStream generateFoodQualityExcelReport() {
        List<Feedback> data = feedbackRepository.findAll();
        return excelReportGenerator.generateFeedbackExcelReport("Food Quality", data);
    }

    @Override
    @Transactional
    public Report saveAndRegisterReport(ByteArrayInputStream reportStream, String reportType, String fileExtension) {
        User user = authService.getCurrentUserProfile();
        String physicalPath = reportExporter.exportToFile(reportStream, reportType, fileExtension);

        Report report = new Report();
        report.setReportType(reportType.toUpperCase());
        report.setGeneratedBy(user);
        report.setFileName(physicalPath);

        return reportRepository.save(report);
    }

    @Override
    public List<Report> getAllGeneratedReports() {
        return reportRepository.findAll();
    }
}
