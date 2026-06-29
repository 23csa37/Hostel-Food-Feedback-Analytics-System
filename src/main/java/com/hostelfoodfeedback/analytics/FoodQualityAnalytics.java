package com.hostelfoodfeedback.analytics;

import java.util.Objects;

public class FoodQualityAnalytics {
    private double averageTasteRating;
    private double averageHygieneRating;
    private double averageQuantityRating;
    private double averageOverallRating;
    private double foodQualityScore; // Formatted out of 100

    public FoodQualityAnalytics() {
    }

    public FoodQualityAnalytics(double averageTasteRating, double averageHygieneRating, double averageQuantityRating, double averageOverallRating) {
        this.averageTasteRating = averageTasteRating;
        this.averageHygieneRating = averageHygieneRating;
        this.averageQuantityRating = averageQuantityRating;
        this.averageOverallRating = averageOverallRating;
        this.foodQualityScore = averageOverallRating * 20.0; // scale 1-5 to 20-100
    }

    public double getAverageTasteRating() {
        return averageTasteRating;
    }

    public void setAverageTasteRating(double averageTasteRating) {
        this.averageTasteRating = averageTasteRating;
    }

    public double getAverageHygieneRating() {
        return averageHygieneRating;
    }

    public void setAverageHygieneRating(double averageHygieneRating) {
        this.averageHygieneRating = averageHygieneRating;
    }

    public double getAverageQuantityRating() {
        return averageQuantityRating;
    }

    public void setAverageQuantityRating(double averageQuantityRating) {
        this.averageQuantityRating = averageQuantityRating;
    }

    public double getAverageOverallRating() {
        return averageOverallRating;
    }

    public void setAverageOverallRating(double averageOverallRating) {
        this.averageOverallRating = averageOverallRating;
        this.foodQualityScore = averageOverallRating * 20.0;
    }

    public double getFoodQualityScore() {
        return foodQualityScore;
    }

    public void setFoodQualityScore(double foodQualityScore) {
        this.foodQualityScore = foodQualityScore;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        FoodQualityAnalytics that = (FoodQualityAnalytics) o;
        return Double.compare(that.averageTasteRating, averageTasteRating) == 0 &&
                Double.compare(that.averageHygieneRating, averageHygieneRating) == 0 &&
                Double.compare(that.averageQuantityRating, averageQuantityRating) == 0 &&
                Double.compare(that.averageOverallRating, averageOverallRating) == 0 &&
                Double.compare(that.foodQualityScore, foodQualityScore) == 0;
    }

    @Override
    public int hashCode() {
        return Objects.hash(averageTasteRating, averageHygieneRating, averageQuantityRating, averageOverallRating, foodQualityScore);
    }

    @Override
    public String toString() {
        return "FoodQualityAnalytics{" +
                "averageTasteRating=" + averageTasteRating +
                ", averageHygieneRating=" + averageHygieneRating +
                ", averageQuantityRating=" + averageQuantityRating +
                ", averageOverallRating=" + averageOverallRating +
                ", foodQualityScore=" + foodQualityScore +
                '}';
    }
}
