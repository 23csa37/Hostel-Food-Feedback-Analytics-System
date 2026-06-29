package com.hostelfoodfeedback.service;

import com.hostelfoodfeedback.dto.request.MenuRequest;
import com.hostelfoodfeedback.dto.response.MenuResponse;

import java.time.LocalDate;
import java.util.List;

public interface MenuService {
    MenuResponse createMenu(MenuRequest request);
    MenuResponse getMenuById(Long id);
    List<MenuResponse> getAllMenus();
    List<MenuResponse> getMenusByDate(LocalDate date);
    MenuResponse updateMenu(Long id, MenuRequest request);
    void deleteMenu(Long id);
}
