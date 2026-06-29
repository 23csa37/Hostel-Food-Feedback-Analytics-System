package com.hostelfoodfeedback.mapper;

import com.hostelfoodfeedback.entity.Feedback;
import com.hostelfoodfeedback.dto.request.FeedbackRequest;
import com.hostelfoodfeedback.dto.response.FeedbackResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface FeedbackMapper {

    @Mapping(target = "menu.id", source = "menuId")
    Feedback toEntity(FeedbackRequest request);

    @Mapping(target = "studentId", source = "student.id")
    @Mapping(target = "studentName", source = "student.name")
    @Mapping(target = "menuId", source = "menu.id")
    @Mapping(target = "foodItems", source = "menu.foodItems")
    FeedbackResponse toResponse(Feedback feedback);
}
