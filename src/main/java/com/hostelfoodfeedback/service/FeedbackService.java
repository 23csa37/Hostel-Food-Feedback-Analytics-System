package com.hostelfoodfeedback.service;

import com.hostelfoodfeedback.dto.request.FeedbackRequest;
import com.hostelfoodfeedback.dto.response.FeedbackResponse;

import java.util.List;

public interface FeedbackService {
    FeedbackResponse submitFeedback(FeedbackRequest request, String studentUsername);
    List<FeedbackResponse> getMyFeedback(String studentUsername);
    List<FeedbackResponse> getAllFeedback();
    List<FeedbackResponse> getFeedbackByMenuId(Long menuId);
}
