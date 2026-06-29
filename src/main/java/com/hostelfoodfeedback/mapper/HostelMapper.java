package com.hostelfoodfeedback.mapper;

import com.hostelfoodfeedback.entity.Hostel;
import com.hostelfoodfeedback.dto.request.HostelRequest;
import com.hostelfoodfeedback.dto.response.HostelResponse;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface HostelMapper {
    Hostel toEntity(HostelRequest request);
    HostelResponse toResponse(Hostel hostel);
    void updateEntity(HostelRequest request, @MappingTarget Hostel hostel);
}
