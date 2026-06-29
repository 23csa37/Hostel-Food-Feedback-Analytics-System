package com.hostelfoodfeedback.report;

import com.hostelfoodfeedback.entity.Complaint;
import com.hostelfoodfeedback.entity.Feedback;
import com.itextpdf.text.*;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import org.springframework.stereotype.Component;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.util.List;

@Component
public class PdfReportGenerator {

    public PdfReportGenerator() {
    }

    public ByteArrayInputStream generateFeedbackPdfReport(String title, List<Feedback> feedbacks) {
        Document document = new Document(PageSize.A4);
        ByteArrayOutputStream out = new ByteArrayOutputStream();

        try {
            PdfWriter.getInstance(document, out);
            document.open();

            // Document Title
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18, BaseColor.DARK_GRAY);
            Paragraph docTitle = new Paragraph(title, titleFont);
            docTitle.setAlignment(Element.ALIGN_CENTER);
            docTitle.setSpacingAfter(20);
            document.add(docTitle);

            // Table of Feedbacks
            PdfPTable table = new PdfPTable(6);
            table.setWidthPercentage(100);
            table.setWidths(new float[]{1.5f, 2f, 1f, 1f, 1f, 3f});

            // Header cells
            Font headFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 10, BaseColor.WHITE);
            String[] headers = {"Student", "Food Item", "Taste", "Hygiene", "Quantity", "Comments"};
            for (String header : headers) {
                PdfPCell cell = new PdfPCell(new Phrase(header, headFont));
                cell.setBackgroundColor(BaseColor.GRAY);
                cell.setHorizontalAlignment(Element.ALIGN_CENTER);
                cell.setPadding(5);
                table.addCell(cell);
            }

            // Data cells
            Font dataFont = FontFactory.getFont(FontFactory.HELVETICA, 9);
            for (Feedback feedback : feedbacks) {
                table.addCell(new PdfPCell(new Phrase(feedback.getStudent().getName(), dataFont)));
                table.addCell(new PdfPCell(new Phrase(feedback.getMenu().getFoodItems(), dataFont)));
                table.addCell(new PdfPCell(new Phrase(String.valueOf(feedback.getTasteRating()), dataFont)));
                table.addCell(new PdfPCell(new Phrase(String.valueOf(feedback.getHygieneRating()), dataFont)));
                table.addCell(new PdfPCell(new Phrase(String.valueOf(feedback.getQuantityRating()), dataFont)));
                table.addCell(new PdfPCell(new Phrase(feedback.getComments() != null ? feedback.getComments() : "", dataFont)));
            }

            document.add(table);
            document.close();

        } catch (DocumentException ex) {
            // Handle error appropriately or propagate
        }

        return new ByteArrayInputStream(out.toByteArray());
    }

    public ByteArrayInputStream generateComplaintPdfReport(String title, List<Complaint> complaints) {
        Document document = new Document(PageSize.A4);
        ByteArrayOutputStream out = new ByteArrayOutputStream();

        try {
            PdfWriter.getInstance(document, out);
            document.open();

            // Document Title
            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 18, BaseColor.DARK_GRAY);
            Paragraph docTitle = new Paragraph(title, titleFont);
            docTitle.setAlignment(Element.ALIGN_CENTER);
            docTitle.setSpacingAfter(20);
            document.add(docTitle);

            // Table of Complaints
            PdfPTable table = new PdfPTable(6);
            table.setWidthPercentage(100);
            table.setWidths(new float[]{1.5f, 2f, 3f, 1.5f, 1.5f, 2f});

            // Header cells
            Font headFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 10, BaseColor.WHITE);
            String[] headers = {"Student", "Title", "Description", "Priority", "Status", "Raised On"};
            for (String header : headers) {
                PdfPCell cell = new PdfPCell(new Phrase(header, headFont));
                cell.setBackgroundColor(BaseColor.GRAY);
                cell.setHorizontalAlignment(Element.ALIGN_CENTER);
                cell.setPadding(5);
                table.addCell(cell);
            }

            // Data cells
            Font dataFont = FontFactory.getFont(FontFactory.HELVETICA, 9);
            for (Complaint complaint : complaints) {
                table.addCell(new PdfPCell(new Phrase(complaint.getStudent().getName(), dataFont)));
                table.addCell(new PdfPCell(new Phrase(complaint.getTitle(), dataFont)));
                table.addCell(new PdfPCell(new Phrase(complaint.getDescription(), dataFont)));
                table.addCell(new PdfPCell(new Phrase(complaint.getPriority().name(), dataFont)));
                table.addCell(new PdfPCell(new Phrase(complaint.getStatus().name(), dataFont)));
                table.addCell(new PdfPCell(new Phrase(complaint.getCreatedAt().toString(), dataFont)));
            }

            document.add(table);
            document.close();

        } catch (DocumentException ex) {
            // Handle error appropriately
        }

        return new ByteArrayInputStream(out.toByteArray());
    }
}
