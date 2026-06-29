package com.hostelfoodfeedback.mapper;

import com.hostelfoodfeedback.entity.Complaint;
import com.hostelfoodfeedback.dto.request.ComplaintRequest;
import com.hostelfoodfeedback.dto.response.ComplaintResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ComplaintMapper {

    Complaint toEntity(ComplaintRequest request);

    @Mapping(target = "studentId", source = "student.id")
    @Mapping(target = "studentName", source = "student.name")
    ComplaintResponse toResponse(Complaint complaint);
}
