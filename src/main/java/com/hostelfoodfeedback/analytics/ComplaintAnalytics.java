package com.hostelfoodfeedback.analytics;

import java.util.Map;
import java.util.Objects;

public class ComplaintAnalytics {
    private long totalComplaints;
    private long resolvedComplaints;
    private long pendingComplaints;
    private long inProgressComplaints;
    private long rejectedComplaints;
    private double resolutionPercentage;
    private String mostComplainedMeal;
    private Map<String, Long> statusDistribution;
    private Map<String, Long> priorityDistribution;

    public ComplaintAnalytics() {
    }

    public ComplaintAnalytics(long totalComplaints, long resolvedComplaints, long pendingComplaints, long inProgressComplaints, long rejectedComplaints, String mostComplainedMeal, Map<String, Long> statusDistribution, Map<String, Long> priorityDistribution) {
        this.totalComplaints = totalComplaints;
        this.resolvedComplaints = resolvedComplaints;
        this.pendingComplaints = pendingComplaints;
        this.inProgressComplaints = inProgressComplaints;
        this.rejectedComplaints = rejectedComplaints;
        this.resolutionPercentage = totalComplaints == 0 ? 0.0 : ((double) resolvedComplaints / totalComplaints) * 100.0;
        this.mostComplainedMeal = mostComplainedMeal;
        this.statusDistribution = statusDistribution;
        this.priorityDistribution = priorityDistribution;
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

    public long getInProgressComplaints() {
        return inProgressComplaints;
    }

    public void setInProgressComplaints(long inProgressComplaints) {
        this.inProgressComplaints = inProgressComplaints;
    }

    public long getRejectedComplaints() {
        return rejectedComplaints;
    }

    public void setRejectedComplaints(long rejectedComplaints) {
        this.rejectedComplaints = rejectedComplaints;
    }

    public double getResolutionPercentage() {
        return resolutionPercentage;
    }

    public void setResolutionPercentage(double resolutionPercentage) {
        this.resolutionPercentage = resolutionPercentage;
    }

    public String getMostComplainedMeal() {
        return mostComplainedMeal;
    }

    public void setMostComplainedMeal(String mostComplainedMeal) {
        this.mostComplainedMeal = mostComplainedMeal;
    }

    public Map<String, Long> getStatusDistribution() {
        return statusDistribution;
    }

    public void setStatusDistribution(Map<String, Long> statusDistribution) {
        this.statusDistribution = statusDistribution;
    }

    public Map<String, Long> getPriorityDistribution() {
        return priorityDistribution;
    }

    public void setPriorityDistribution(Map<String, Long> priorityDistribution) {
        this.priorityDistribution = priorityDistribution;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        ComplaintAnalytics that = (ComplaintAnalytics) o;
        return totalComplaints == that.totalComplaints &&
                resolvedComplaints == that.resolvedComplaints &&
                pendingComplaints == that.pendingComplaints &&
                inProgressComplaints == that.inProgressComplaints &&
                rejectedComplaints == that.rejectedComplaints &&
                Double.compare(that.resolutionPercentage, resolutionPercentage) == 0 &&
                Objects.equals(mostComplainedMeal, that.mostComplainedMeal) &&
                Objects.equals(statusDistribution, that.statusDistribution) &&
                Objects.equals(priorityDistribution, that.priorityDistribution);
    }

    @Override
    public int hashCode() {
        return Objects.hash(totalComplaints, resolvedComplaints, pendingComplaints, inProgressComplaints, rejectedComplaints, resolutionPercentage, mostComplainedMeal, statusDistribution, priorityDistribution);
    }

    @Override
    public String toString() {
        return "ComplaintAnalytics{" +
                "totalComplaints=" + totalComplaints +
                ", resolvedComplaints=" + resolvedComplaints +
                ", resolutionPercentage=" + resolutionPercentage +
                ", mostComplainedMeal='" + mostComplainedMeal + '\'' +
                '}';
    }
}
