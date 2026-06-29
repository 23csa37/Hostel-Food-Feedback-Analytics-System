package com.hostelfoodfeedback.repository;

import com.hostelfoodfeedback.entity.Menu;
import com.hostelfoodfeedback.enums.MealType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface MenuRepository extends JpaRepository<Menu, Long> {
    Optional<Menu> findByMenuDateAndMealType(LocalDate menuDate, MealType mealType);
    List<Menu> findByMenuDate(LocalDate menuDate);
    List<Menu> findByMenuDateBetween(LocalDate startDate, LocalDate endDate);
}
