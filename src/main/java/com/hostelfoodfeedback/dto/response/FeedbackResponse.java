package com.hostelfoodfeedback.dto.response;

import com.hostelfoodfeedback.enums.MealType;
import java.time.LocalDateTime;
import java.util.Objects;

public class FeedbackResponse {
    private Long id;
    private Long studentId;
    private String studentName;
    private Long menuId;
    private MealType mealType;
    private String foodItems;
    private Integer tasteRating;
    private Integer hygieneRating;
    private Integer quantityRating;
    private Integer overallRating;
    private String comments;
    private LocalDateTime submittedAt;

    public FeedbackResponse() {
    }

    public FeedbackResponse(Long id, Long studentId, String studentName, Long menuId, MealType mealType, String foodItems, Integer tasteRating, Integer hygieneRating, Integer quantityRating, Integer overallRating, String comments, LocalDateTime submittedAt) {
        this.id = id;
        this.studentId = studentId;
        this.studentName = studentName;
        this.menuId = menuId;
        this.mealType = mealType;
        this.foodItems = foodItems;
        this.tasteRating = tasteRating;
        this.hygieneRating = hygieneRating;
        this.quantityRating = quantityRating;
        this.overallRating = overallRating;
        this.comments = comments;
        this.submittedAt = submittedAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public Long getMenuId() {
        return menuId;
    }

    public void setMenuId(Long menuId) {
        this.menuId = menuId;
    }

    public MealType getMealType() {
        return mealType;
    }

    public void setMealType(MealType mealType) {
        this.mealType = mealType;
    }

    public String getFoodItems() {
        return foodItems;
    }

    public void setFoodItems(String foodItems) {
        this.foodItems = foodItems;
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
        FeedbackResponse that = (FeedbackResponse) o;
        return Objects.equals(id, that.id) &&
                Objects.equals(studentId, that.studentId) &&
                Objects.equals(studentName, that.studentName) &&
                Objects.equals(menuId, that.menuId) &&
                mealType == that.mealType &&
                Objects.equals(foodItems, that.foodItems) &&
                Objects.equals(tasteRating, that.tasteRating) &&
                Objects.equals(hygieneRating, that.hygieneRating) &&
                Objects.equals(quantityRating, that.quantityRating) &&
                Objects.equals(overallRating, that.overallRating) &&
                Objects.equals(comments, that.comments) &&
                Objects.equals(submittedAt, that.submittedAt);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, studentId, studentName, menuId, mealType, foodItems, tasteRating, hygieneRating, quantityRating, overallRating, comments, submittedAt);
    }

    @Override
    public String toString() {
        return "FeedbackResponse{" +
                "id=" + id +
                ", studentName='" + studentName + '\'' +
                ", mealType=" + mealType +
                ", overallRating=" + overallRating +
                '}';
    }
}
