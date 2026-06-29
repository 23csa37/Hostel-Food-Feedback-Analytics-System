package com.hostelfoodfeedback.service;

import com.hostelfoodfeedback.analytics.ComplaintAnalytics;
import com.hostelfoodfeedback.analytics.FoodQualityAnalytics;
import com.hostelfoodfeedback.analytics.TrendAnalytics;

public interface AnalyticsService {
    FoodQualityAnalytics getFoodQualityAnalytics();
    ComplaintAnalytics getComplaintAnalytics();
    TrendAnalytics getTrendAnalytics();
}
