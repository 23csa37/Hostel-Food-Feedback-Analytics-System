package com.hostelfoodfeedback.entity;

import com.hostelfoodfeedback.enums.MealType;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.Objects;

@Entity
@Table(name = "feedbacks")
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "menu_id", nullable = false)
    private Menu menu;

    @Enumerated(EnumType.STRING)
    @Column(name = "meal_type", nullable = false, length = 20)
    private MealType mealType;

    @Column(name = "taste_rating", nullable = false)
    private Integer tasteRating;

    @Column(name = "hygiene_rating", nullable = false)
    private Integer hygieneRating;

    @Column(name = "quantity_rating", nullable = false)
    private Integer quantityRating;

    @Column(name = "overall_rating", nullable = false)
    private Integer overallRating;

    @Column(columnDefinition = "TEXT")
    private String comments;

    @Column(name = "submitted_at", nullable = false, updatable = false)
    private LocalDateTime submittedAt;

    public Feedback() {
    }

    public Feedback(Long id, Student student, Menu menu, MealType mealType, Integer tasteRating, Integer hygieneRating, Integer quantityRating, Integer overallRating, String comments, LocalDateTime submittedAt) {
        this.id = id;
        this.student = student;
        this.menu = menu;
        this.mealType = mealType;
        this.tasteRating = tasteRating;
        this.hygieneRating = hygieneRating;
        this.quantityRating = quantityRating;
        this.overallRating = overallRating;
        this.comments = comments;
        this.submittedAt = submittedAt;
    }

    @PrePersist
    protected void onCreate() {
        this.submittedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Student getStudent() {
        return student;
    }

    public void setStudent(Student student) {
        this.student = student;
    }

    public Menu getMenu() {
        return menu;
    }

    public void setMenu(Menu menu) {
        this.menu = menu;
    }

    public MealType getMealType() {
        return mealType;
    }

    public void setMealType(MealType mealType) {
        this.mealType = mealType;
    }

    public Integer getTasteRating() {
        return tasteRating;
    }

    public void setTasteRating(Integer tasteRating) {
        this.tasteRating = tasteRating;
    }

    public Integer getHygieneRating() {
        return hygieneRating;
    }

    public void setHygieneRating(Integer hygieneRating) {
        this.hygieneRating = hygieneRating;
    }

    public Integer getQuantityRating() {
        return quantityRating;
    }

    public void setQuantityRating(Integer quantityRating) {
        this.quantityRating = quantityRating;
    }

    public Integer getOverallRating() {
        return overallRating;
    }

    public void setOverallRating(Integer overallRating) {
        this.overallRating = overallRating;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(LocalDateTime submittedAt) {
        this.submittedAt = submittedAt;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        Feedback feedback = (Feedback) o;
        return Objects.equals(id, feedback.id) &&
                mealType == feedback.mealType &&
                Objects.equals(tasteRating, feedback.tasteRating) &&
                Objects.equals(hygieneRating, feedback.hygieneRating) &&
                Objects.equals(quantityRating, feedback.quantityRating) &&
                Objects.equals(overallRating, feedback.overallRating) &&
                Objects.equals(comments, feedback.comments) &&
                Objects.equals(submittedAt, feedback.submittedAt);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, mealType, tasteRating, hygieneRating, quantityRating, overallRating, comments, submittedAt);
    }

    @Override
    public String toString() {
        return "Feedback{" +
                "id=" + id +
                ", mealType=" + mealType +
                ", tasteRating=" + tasteRating +
                ", hygieneRating=" + hygieneRating +
                ", quantityRating=" + quantityRating +
                ", overallRating=" + overallRating +
                ", comments='" + comments + '\'' +
                ", submittedAt=" + submittedAt +
                '}';
    }
}
