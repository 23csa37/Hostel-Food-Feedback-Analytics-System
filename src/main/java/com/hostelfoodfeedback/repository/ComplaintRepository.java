package com.hostelfoodfeedback.repository;

import com.hostelfoodfeedback.entity.Complaint;
import com.hostelfoodfeedback.enums.ComplaintStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    List<Complaint> findByStudentId(Long studentId);
    List<Complaint> findByStatus(ComplaintStatus status);
    List<Complaint> findByCreatedAtBetween(LocalDateTime startDateTime, LocalDateTime endDateTime);
    long countByStatus(ComplaintStatus status);

    @Query("SELECT c.status, COUNT(c) FROM Complaint c GROUP BY c.status")
    List<Object[]> getComplaintCountGroupByStatus();

    @Query("SELECT c.priority, COUNT(c) FROM Complaint c GROUP BY c.priority")
    List<Object[]> getComplaintCountGroupByPriority();
}
