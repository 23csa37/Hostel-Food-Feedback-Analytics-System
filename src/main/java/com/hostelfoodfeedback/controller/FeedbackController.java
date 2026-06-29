package com.hostelfoodfeedback.controller;

import com.hostelfoodfeedback.dto.response.FeedbackResponse;
import com.hostelfoodfeedback.service.FeedbackService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin/feedback")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    @GetMapping
    public ResponseEntity<List<FeedbackResponse>> getAllFeedback() {
        List<FeedbackResponse> responses = feedbackService.getAllFeedback();
        return ResponseEntity.ok(responses);
    }

    @GetMapping("/menu/{menuId}")
    public ResponseEntity<List<FeedbackResponse>> getFeedbackByMenuId(@PathVariable Long menuId) {
        List<FeedbackResponse> responses = feedbackService.getFeedbackByMenuId(menuId);
        return ResponseEntity.ok(responses);
    }
}
