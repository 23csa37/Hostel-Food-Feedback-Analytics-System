package com.hostelfoodfeedback.dashboard;

import java.util.Objects;

public class DashboardStatistics {
    private long totalStudents;
    private long totalFeedbacks;
    private long totalComplaints;
    private long resolvedComplaints;
    private long pendingComplaints;
    private double averageFoodRating;
    private long currentMonthFeedbacks;
    private long currentMonthComplaints;

    public DashboardStatistics() {
    }

    public DashboardStatistics(long totalStudents, long totalFeedbacks, long totalComplaints, long resolvedComplaints, long pendingComplaints, double averageFoodRating, long currentMonthFeedbacks, long currentMonthComplaints) {
        this.totalStudents = totalStudents;
        this.totalFeedbacks = totalFeedbacks;
        this.totalComplaints = totalComplaints;
        this.resolvedComplaints = resolvedComplaints;
        this.pendingComplaints = pendingComplaints;
        this.averageFoodRating = averageFoodRating;
        this.currentMonthFeedbacks = currentMonthFeedbacks;
        this.currentMonthComplaints = currentMonthComplaints;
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

    public long getCurrentMonthFeedbacks() {
        return currentMonthFeedbacks;
    }

    public void setCurrentMonthFeedbacks(long currentMonthFeedbacks) {
        this.currentMonthFeedbacks = currentMonthFeedbacks;
    }

    public long getCurrentMonthComplaints() {
        return currentMonthComplaints;
    }

    public void setCurrentMonthComplaints(long currentMonthComplaints) {
        this.currentMonthComplaints = currentMonthComplaints;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        DashboardStatistics that = (DashboardStatistics) o;
        return totalStudents == that.totalStudents &&
                totalFeedbacks == that.totalFeedbacks &&
                totalComplaints == that.totalComplaints &&
                resolvedComplaints == that.resolvedComplaints &&
                pendingComplaints == that.pendingComplaints &&
                Double.compare(that.averageFoodRating, averageFoodRating) == 0 &&
                currentMonthFeedbacks == that.currentMonthFeedbacks &&
                currentMonthComplaints == that.currentMonthComplaints;
    }

    @Override
    public int hashCode() {
        return Objects.hash(totalStudents, totalFeedbacks, totalComplaints, resolvedComplaints, pendingComplaints, averageFoodRating, currentMonthFeedbacks, currentMonthComplaints);
    }

    @Override
    public String toString() {
        return "DashboardStatistics{" +
                "totalStudents=" + totalStudents +
                ", totalFeedbacks=" + totalFeedbacks +
                ", totalComplaints=" + totalComplaints +
                ", averageFoodRating=" + averageFoodRating +
                '}';
    }
}
