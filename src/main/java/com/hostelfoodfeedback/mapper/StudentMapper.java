package com.hostelfoodfeedback.mapper;

import com.hostelfoodfeedback.dto.request.StudentRequest;
import com.hostelfoodfeedback.dto.response.StudentResponse;
import com.hostelfoodfeedback.entity.Student;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface StudentMapper {

    // Convert Request -> Entity
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "hostel.id", source = "hostelId")
    @Mapping(target = "user", ignore = true)   // User will be set in StudentServiceImpl
    Student toEntity(StudentRequest request);

    // Convert Entity -> Response
    @Mapping(target = "hostelId", source = "hostel.id")
    @Mapping(target = "hostelName", source = "hostel.hostelName")
    @Mapping(target = "username", source = "user.username")
    StudentResponse toResponse(Student student);

    // Update existing Student
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "hostel.id", source = "hostelId")
    @Mapping(target = "user", ignore = true)   // Don't modify linked user
    void updateEntity(StudentRequest request, @MappingTarget Student student);
}