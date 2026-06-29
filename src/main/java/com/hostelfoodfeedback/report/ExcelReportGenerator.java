package com.hostelfoodfeedback.report;

import com.hostelfoodfeedback.entity.Complaint;
import com.hostelfoodfeedback.entity.Feedback;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.springframework.stereotype.Component;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.util.List;

@Component
public class ExcelReportGenerator {

    public ExcelReportGenerator() {
    }

    public ByteArrayInputStream generateFeedbackExcelReport(String sheetName, List<Feedback> feedbacks) {
        try (Workbook workbook = new XSSFWorkbook(); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Sheet sheet = workbook.createSheet(sheetName);

            // Row for Header
            Row headerRow = sheet.createRow(0);

            // Header Font & Style
            Font headerFont = workbook.createFont();
            headerFont.setBold(true);
            headerFont.setColor(IndexedColors.WHITE.getIndex());

            CellStyle headerCellStyle = workbook.createCellStyle();
            headerCellStyle.setFont(headerFont);
            headerCellStyle.setFillForegroundColor(IndexedColors.GREY_50_PERCENT.getIndex());
            headerCellStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

            String[] columns = {"ID", "Student Name", "Meal Type", "Food Items", "Taste Rating", "Hygiene Rating", "Quantity Rating", "Overall Rating", "Comments", "Submitted At"};

            for (int i = 0; i < columns.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(columns[i]);
                cell.setCellStyle(headerCellStyle);
            }

            int rowIdx = 1;
            for (Feedback feedback : feedbacks) {
                Row row = sheet.createRow(rowIdx++);

                row.createCell(0).setCellValue(feedback.getId());
                row.createCell(1).setCellValue(feedback.getStudent().getName());
                row.createCell(2).setCellValue(feedback.getMealType().name());
                row.createCell(3).setCellValue(feedback.getMenu().getFoodItems());
                row.createCell(4).setCellValue(feedback.getTasteRating());
                row.createCell(5).setCellValue(feedback.getHygieneRating());
                row.createCell(6).setCellValue(feedback.getQuantityRating());
                row.createCell(7).setCellValue(feedback.getOverallRating());
                row.createCell(8).setCellValue(feedback.getComments() != null ? feedback.getComments() : "");
                row.createCell(9).setCellValue(feedback.getSubmittedAt().toString());
            }

            for (int i = 0; i < columns.length; i++) {
                sheet.autoSizeColumn(i);
            }

            workbook.write(out);
            return new ByteArrayInputStream(out.toByteArray());
        } catch (IOException e) {
            throw new RuntimeException("Fail to import data to Excel file: " + e.getMessage());
        }
    }

    public ByteArrayInputStream generateComplaintExcelReport(String sheetName, List<Complaint> complaints) {
        try (Workbook workbook = new XSSFWorkbook(); ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Sheet sheet = workbook.createSheet(sheetName);

            // Row for Header
            Row headerRow = sheet.createRow(0);

            // Header Font & Style
            Font headerFont = workbook.createFont();
            headerFont.setBold(true);
            headerFont.setColor(IndexedColors.WHITE.getIndex());

            CellStyle headerCellStyle = workbook.createCellStyle();
            headerCellStyle.setFont(headerFont);
            headerCellStyle.setFillForegroundColor(IndexedColors.GREY_50_PERCENT.getIndex());
            headerCellStyle.setFillPattern(FillPatternType.SOLID_FOREGROUND);

            String[] columns = {"ID", "Student Name", "Title", "Description", "Status", "Priority", "Created At", "Updated At"};

            for (int i = 0; i < columns.length; i++) {
                Cell cell = headerRow.createCell(i);
                cell.setCellValue(columns[i]);
                cell.setCellStyle(headerCellStyle);
            }

            int rowIdx = 1;
            for (Complaint complaint : complaints) {
                Row row = sheet.createRow(rowIdx++);

                row.createCell(0).setCellValue(complaint.getId());
                row.createCell(1).setCellValue(complaint.getStudent().getName());
                row.createCell(2).setCellValue(complaint.getTitle());
                row.createCell(3).setCellValue(complaint.getDescription());
                row.createCell(4).setCellValue(complaint.getStatus().name());
                row.createCell(5).setCellValue(complaint.getPriority().name());
                row.createCell(6).setCellValue(complaint.getCreatedAt().toString());
                row.createCell(7).setCellValue(complaint.getUpdatedAt().toString());
            }

            for (int i = 0; i < columns.length; i++) {
                sheet.autoSizeColumn(i);
            }

            workbook.write(out);
            return new ByteArrayInputStream(out.toByteArray());
        } catch (IOException e) {
            throw new RuntimeException("Fail to import data to Excel file: " + e.getMessage());
        }
    }
}
