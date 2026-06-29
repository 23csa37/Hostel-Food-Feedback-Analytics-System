package com.hostelfoodfeedback.analytics;

import java.util.Map;
import java.util.Objects;

public class TrendAnalytics {
    private Map<String, Double> monthlyFeedbackTrend;
    private Map<String, Double> yearlyFeedbackTrend;
    private Map<String, Double> hostelWiseComparison;
    private Map<String, Double> mealWiseComparison;
    private String topRatedMeal;
    private String lowestRatedMeal;

    public TrendAnalytics() {
    }

    public TrendAnalytics(Map<String, Double> monthlyFeedbackTrend, Map<String, Double> yearlyFeedbackTrend, Map<String, Double> hostelWiseComparison, Map<String, Double> mealWiseComparison, String topRatedMeal, String lowestRatedMeal) {
        this.monthlyFeedbackTrend = monthlyFeedbackTrend;
        this.yearlyFeedbackTrend = yearlyFeedbackTrend;
        this.hostelWiseComparison = hostelWiseComparison;
        this.mealWiseComparison = mealWiseComparison;
        this.topRatedMeal = topRatedMeal;
        this.lowestRatedMeal = lowestRatedMeal;
    }

    public Map<String, Double> getMonthlyFeedbackTrend() {
        return monthlyFeedbackTrend;
    }

    public void setMonthlyFeedbackTrend(Map<String, Double> monthlyFeedbackTrend) {
        this.monthlyFeedbackTrend = monthlyFeedbackTrend;
    }

    public Map<String, Double> getYearlyFeedbackTrend() {
        return yearlyFeedbackTrend;
    }

    public void setYearlyFeedbackTrend(Map<String, Double> yearlyFeedbackTrend) {
        this.yearlyFeedbackTrend = yearlyFeedbackTrend;
    }

    public Map<String, Double> getHostelWiseComparison() {
        return hostelWiseComparison;
    }

    public void setHostelWiseComparison(Map<String, Double> hostelWiseComparison) {
        this.hostelWiseComparison = hostelWiseComparison;
    }

    public Map<String, Double> getMealWiseComparison() {
        return mealWiseComparison;
    }

    public void setMealWiseComparison(Map<String, Double> mealWiseComparison) {
        this.mealWiseComparison = mealWiseComparison;
    }

    public String getTopRatedMeal() {
        return topRatedMeal;
    }

    public void setTopRatedMeal(String topRatedMeal) {
        this.topRatedMeal = topRatedMeal;
    }

    public String getLowestRatedMeal() {
        return lowestRatedMeal;
    }

    public void setLowestRatedMeal(String lowestRatedMeal) {
        this.lowestRatedMeal = lowestRatedMeal;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        TrendAnalytics that = (TrendAnalytics) o;
        return Objects.equals(monthlyFeedbackTrend, that.monthlyFeedbackTrend) &&
                Objects.equals(yearlyFeedbackTrend, that.yearlyFeedbackTrend) &&
                Objects.equals(hostelWiseComparison, that.hostelWiseComparison) &&
                Objects.equals(mealWiseComparison, that.mealWiseComparison) &&
                Objects.equals(topRatedMeal, that.topRatedMeal) &&
                Objects.equals(lowestRatedMeal, that.lowestRatedMeal);
    }

    @Override
    public int hashCode() {
        return Objects.hash(monthlyFeedbackTrend, yearlyFeedbackTrend, hostelWiseComparison, mealWiseComparison, topRatedMeal, lowestRatedMeal);
    }

    @Override
    public String toString() {
        return "TrendAnalytics{" +
                "topRatedMeal='" + topRatedMeal + '\'' +
                ", lowestRatedMeal='" + lowestRatedMeal + '\'' +
                '}';
    }
}
