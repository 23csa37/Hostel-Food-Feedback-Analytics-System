package com.hostelfoodfeedback.service.impl;

import com.hostelfoodfeedback.entity.Menu;
import com.hostelfoodfeedback.dto.request.MenuRequest;
import com.hostelfoodfeedback.dto.response.MenuResponse;
import com.hostelfoodfeedback.exception.DuplicateResourceException;
import com.hostelfoodfeedback.exception.ResourceNotFoundException;
import com.hostelfoodfeedback.mapper.MenuMapper;
import com.hostelfoodfeedback.repository.MenuRepository;
import com.hostelfoodfeedback.service.MenuService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class MenuServiceImpl implements MenuService {

    private final MenuRepository menuRepository;
    private final MenuMapper menuMapper;

    public MenuServiceImpl(MenuRepository menuRepository, MenuMapper menuMapper) {
        this.menuRepository = menuRepository;
        this.menuMapper = menuMapper;
    }

    @Override
    @Transactional
    public MenuResponse createMenu(MenuRequest request) {
        if (menuRepository.findByMenuDateAndMealType(request.getMenuDate(), request.getMealType()).isPresent()) {
            throw new DuplicateResourceException("Menu item for date " + request.getMenuDate() + " and meal " + request.getMealType() + " already exists!");
        }
        Menu menu = menuMapper.toEntity(request);
        Menu saved = menuRepository.save(menu);
        return menuMapper.toResponse(saved);
    }

    @Override
    public MenuResponse getMenuById(Long id) {
        Menu menu = menuRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Menu not found with id: " + id));
        return menuMapper.toResponse(menu);
    }

    @Override
    public List<MenuResponse> getAllMenus() {
        return menuRepository.findAll().stream()
                .map(menuMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<MenuResponse> getMenusByDate(LocalDate date) {
        return menuRepository.findByMenuDate(date).stream()
                .map(menuMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public MenuResponse updateMenu(Long id, MenuRequest request) {
        Menu menu = menuRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Menu not found with id: " + id));

        // Check if updating date or meal type to something that exists on another record
        menuRepository.findByMenuDateAndMealType(request.getMenuDate(), request.getMealType())
                .ifPresent(existing -> {
                    if (!existing.getId().equals(id)) {
                        throw new DuplicateResourceException("Menu item for date " + request.getMenuDate() + " and meal " + request.getMealType() + " already exists!");
                    }
                });

        menuMapper.updateEntity(request, menu);
        Menu updated = menuRepository.save(menu);
        return menuMapper.toResponse(updated);
    }

    @Override
    @Transactional
    public void deleteMenu(Long id) {
        if (!menuRepository.existsById(id)) {
            throw new ResourceNotFoundException("Menu not found with id: " + id);
        }
        menuRepository.deleteById(id);
    }
}
