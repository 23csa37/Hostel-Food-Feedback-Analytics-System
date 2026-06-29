package com.hostelfoodfeedback.repository;

import com.hostelfoodfeedback.entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    List<Feedback> findByStudentId(Long studentId);
    List<Feedback> findByMenuId(Long menuId);
    List<Feedback> findBySubmittedAtBetween(LocalDateTime startDateTime, LocalDateTime endDateTime);

    @Query("SELECT AVG(f.overallRating) FROM Feedback f")
    Double getAverageOverallRating();

    @Query("SELECT AVG(f.tasteRating) FROM Feedback f")
    Double getAverageTasteRating();

    @Query("SELECT AVG(f.hygieneRating) FROM Feedback f")
    Double getAverageHygieneRating();

    @Query("SELECT AVG(f.quantityRating) FROM Feedback f")
    Double getAverageQuantityRating();

    @Query("SELECT f.mealType, AVG(f.overallRating) FROM Feedback f GROUP BY f.mealType")
    List<Object[]> getAverageRatingGroupByMealType();

    @Query("SELECT f.student.hostel.id, f.student.hostel.hostelName, AVG(f.overallRating) FROM Feedback f GROUP BY f.student.hostel.id, f.student.hostel.hostelName")
    List<Object[]> getAverageRatingGroupByHostel();

    @Query("SELECT f.menu.foodItems, AVG(f.overallRating) FROM Feedback f GROUP BY f.menu.foodItems ORDER BY AVG(f.overallRating) DESC")
    List<Object[]> getFoodItemsAverageRatingDesc();
}
