package com.hostelfoodfeedback.dto.response;

import java.util.List;
import java.util.Objects;

public class DashboardResponse {
    private long totalStudents;
    private long totalFeedbacks;
    private long totalComplaints;
    private long resolvedComplaints;
    private long pendingComplaints;
    private double averageFoodRating;
    private double foodQualityScore;
    private double complaintPercentage;
    private String mostComplainedMeal;
    private List<FeedbackResponse> latestFeedbacks;
    private List<ComplaintResponse> latestComplaints;

    public DashboardResponse() {
    }

    public DashboardResponse(long totalStudents, long totalFeedbacks, long totalComplaints, long resolvedComplaints, long pendingComplaints, double averageFoodRating, double foodQualityScore, double complaintPercentage, String mostComplainedMeal, List<FeedbackResponse> latestFeedbacks, List<ComplaintResponse> latestComplaints) {
        this.totalStudents = totalStudents;
        this.totalFeedbacks = totalFeedbacks;
        this.totalComplaints = totalComplaints;
        this.resolvedComplaints = resolvedComplaints;
        this.pendingComplaints = pendingComplaints;
        this.averageFoodRating = averageFoodRating;
        this.foodQualityScore = foodQualityScore;
        this.complaintPercentage = complaintPercentage;
        this.mostComplainedMeal = mostComplainedMeal;
        this.latestFeedbacks = latestFeedbacks;
        this.latestComplaints = latestComplaints;
    }

    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public long getTotalFeedbacks() {
        return totalFeedbacks;
    }

    public void setTotalFeedbacks(long totalFeedbacks) {
        this.totalFeedbacks = totalFeedbacks;
    }

    public long getTotalComplaints() {
        return totalComplaints;
    }

    public void setTotalComplaints(long totalComplaints) {
        this.totalComplaints = totalComplaints;
    }

    public long getResolvedComplaints() {
        return resolvedComplaints;
    }

    public void setResolvedComplaints(long resolvedComplaints) {
        this.resolvedComplaints = resolvedComplaints;
    }

    public long getPendingComplaints() {
        return pendingComplaints;
    }

    public void setPendingComplaints(long pendingComplaints) {
        this.pendingComplaints = pendingComplaints;
    }

    public double getAverageFoodRating() {
        return averageFoodRating;
    }

    public void setAverageFoodRating(double averageFoodRating) {
        this.averageFoodRating = averageFoodRating;
    }

    public double getFoodQualityScore() {
        return foodQualityScore;
    }

    public void setFoodQualityScore(double foodQualityScore) {
        this.foodQualityScore = foodQualityScore;
    }

    public double getComplaintPercentage() {
        return complaintPercentage;
    }

    public void setComplaintPercentage(double complaintPercentage) {
        this.complaintPercentage = complaintPercentage;
    }

    public String getMostComplainedMeal() {
        return mostComplainedMeal;
    }

    public void setMostComplainedMeal(String mostComplainedMeal) {
        this.mostComplainedMeal = mostComplainedMeal;
    }

    public List<FeedbackResponse> getLatestFeedbacks() {
        return latestFeedbacks;
    }

    public void setLatestFeedbacks(List<FeedbackResponse> latestFeedbacks) {
        this.latestFeedbacks = latestFeedbacks;
    }

    public List<ComplaintResponse> getLatestComplaints() {
        return latestComplaints;
    }

    public void setLatestComplaints(List<ComplaintResponse> latestComplaints) {
        this.latestComplaints = latestComplaints;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        DashboardResponse that = (DashboardResponse) o;
        return totalStudents == that.totalStudents &&
                totalFeedbacks == that.totalFeedbacks &&
                totalComplaints == that.totalComplaints &&
                resolvedComplaints == that.resolvedComplaints &&
                pendingComplaints == that.pendingComplaints &&
                Double.compare(that.averageFoodRating, averageFoodRating) == 0 &&
                Double.compare(that.foodQualityScore, foodQualityScore) == 0 &&
                Double.compare(that.complaintPercentage, complaintPercentage) == 0 &&
                Objects.equals(mostComplainedMeal, that.mostComplainedMeal) &&
                Objects.equals(latestFeedbacks, that.latestFeedbacks) &&
                Objects.equals(latestComplaints, that.latestComplaints);
    }

    @Override
    public int hashCode() {
        return Objects.hash(totalStudents, totalFeedbacks, totalComplaints, resolvedComplaints, pendingComplaints, averageFoodRating, foodQualityScore, complaintPercentage, mostComplainedMeal, latestFeedbacks, latestComplaints);
    }

    @Override
    public String toString() {
        return "DashboardResponse{" +
                "totalStudents=" + totalStudents +
                ", totalFeedbacks=" + totalFeedbacks +
                ", totalComplaints=" + totalComplaints +
                ", averageFoodRating=" + averageFoodRating +
                '}';
    }
}
