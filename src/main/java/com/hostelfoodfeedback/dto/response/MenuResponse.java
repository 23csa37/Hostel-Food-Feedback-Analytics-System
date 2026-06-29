package com.hostelfoodfeedback.dto.response;

import com.hostelfoodfeedback.enums.MealType;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Objects;

public class MenuResponse {
    private Long id;
    private LocalDate menuDate;
    private MealType mealType;
    private String foodItems;
    private LocalDateTime createdAt;

    public MenuResponse() {
    }

    public MenuResponse(Long id, LocalDate menuDate, MealType mealType, String foodItems, LocalDateTime createdAt) {
        this.id = id;
        this.menuDate = menuDate;
        this.mealType = mealType;
        this.foodItems = foodItems;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDate getMenuDate() {
        return menuDate;
    }

    public void setMenuDate(LocalDate menuDate) {
        this.menuDate = menuDate;
    }

    public MealType getMealType() {
        return mealType;
    }

    public void setMealType(MealType mealType) {
        this.mealType = mealType;
    }

    public String getFoodItems() {
        return foodItems;
    }

    public void setFoodItems(String foodItems) {
        this.foodItems = foodItems;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        MenuResponse that = (MenuResponse) o;
        return Objects.equals(id, that.id) &&
                Objects.equals(menuDate, that.menuDate) &&
                mealType == that.mealType &&
                Objects.equals(foodItems, that.foodItems) &&
                Objects.equals(createdAt, that.createdAt);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, menuDate, mealType, foodItems, createdAt);
    }

    @Override
    public String toString() {
        return "MenuResponse{" +
                "id=" + id +
                ", menuDate=" + menuDate +
                ", mealType=" + mealType +
                ", foodItems='" + foodItems + '\'' +
                '}';
    }
}
