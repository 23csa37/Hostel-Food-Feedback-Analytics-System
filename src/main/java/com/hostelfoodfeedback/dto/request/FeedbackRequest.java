package com.hostelfoodfeedback.dto.request;

import com.hostelfoodfeedback.enums.MealType;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import java.util.Objects;

public class FeedbackRequest {

    @NotNull(message = "Menu ID cannot be null")
    private Long menuId;

    @NotNull(message = "Meal type cannot be null")
    private MealType mealType;

    @NotNull(message = "Taste rating cannot be null")
    @Min(value = 1, message = "Taste rating must be at least 1")
    @Max(value = 5, message = "Taste rating cannot exceed 5")
    private Integer tasteRating;

    @NotNull(message = "Hygiene rating cannot be null")
    @Min(value = 1, message = "Hygiene rating must be at least 1")
    @Max(value = 5, message = "Hygiene rating cannot exceed 5")
    private Integer hygieneRating;

    @NotNull(message = "Quantity rating cannot be null")
    @Min(value = 1, message = "Quantity rating must be at least 1")
    @Max(value = 5, message = "Quantity rating cannot exceed 5")
    private Integer quantityRating;

    @NotNull(message = "Overall rating cannot be null")
    @Min(value = 1, message = "Overall rating must be at least 1")
    @Max(value = 5, message = "Overall rating cannot exceed 5")
    private Integer overallRating;

    private String comments;

    public FeedbackRequest() {
    }

    public FeedbackRequest(Long menuId, MealType mealType, Integer tasteRating, Integer hygieneRating, Integer quantityRating, Integer overallRating, String comments) {
        this.menuId = menuId;
        this.mealType = mealType;
        this.tasteRating = tasteRating;
        this.hygieneRating = hygieneRating;
        this.quantityRating = quantityRating;
        this.overallRating = overallRating;
        this.comments = comments;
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

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        FeedbackRequest that = (FeedbackRequest) o;
        return Objects.equals(menuId, that.menuId) &&
                mealType == that.mealType &&
                Objects.equals(tasteRating, that.tasteRating) &&
                Objects.equals(hygieneRating, that.hygieneRating) &&
                Objects.equals(quantityRating, that.quantityRating) &&
                Objects.equals(overallRating, that.overallRating) &&
                Objects.equals(comments, that.comments);
    }

    @Override
    public int hashCode() {
        return Objects.hash(menuId, mealType, tasteRating, hygieneRating, quantityRating, overallRating, comments);
    }

    @Override
    public String toString() {
        return "FeedbackRequest{" +
                "menuId=" + menuId +
                ", mealType=" + mealType +
                ", tasteRating=" + tasteRating +
                ", hygieneRating=" + hygieneRating +
                ", quantityRating=" + quantityRating +
                ", overallRating=" + overallRating +
                '}';
    }
}
