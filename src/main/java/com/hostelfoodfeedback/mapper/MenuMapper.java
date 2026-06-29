package com.hostelfoodfeedback.mapper;

import com.hostelfoodfeedback.entity.Menu;
import com.hostelfoodfeedback.dto.request.MenuRequest;
import com.hostelfoodfeedback.dto.response.MenuResponse;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface MenuMapper {
    Menu toEntity(MenuRequest request);
    MenuResponse toResponse(Menu menu);
    void updateEntity(MenuRequest request, @MappingTarget Menu menu);
}
