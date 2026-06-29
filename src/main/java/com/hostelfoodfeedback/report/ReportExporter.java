package com.hostelfoodfeedback.report;

import com.hostelfoodfeedback.util.FileUtil;
import org.springframework.stereotype.Component;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Component
public class ReportExporter {

    private static final String EXPORT_DIR = "generated-reports";

    public ReportExporter() {
        try {
            FileUtil.createDirectoryIfNotExists(EXPORT_DIR);
        } catch (IOException e) {
            // Log directory creation issue
        }
    }

    public String exportToFile(ByteArrayInputStream stream, String reportType, String fileExtension) {
        String timestamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
        String fileName = reportType.toLowerCase() + "_report_" + timestamp + fileExtension;
        
        File file = new File(EXPORT_DIR, fileName);
        try (FileOutputStream fos = new FileOutputStream(file)) {
            byte[] buffer = new byte[1024];
            int len;
            while ((len = stream.read(buffer)) != -1) {
                fos.write(buffer, 0, len);
            }
            return file.getAbsolutePath();
        } catch (IOException e) {
            throw new RuntimeException("Failed to export report to file system: " + e.getMessage());
        }
    }
}
