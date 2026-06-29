package com.hostelfoodfeedback.dto.request;

import com.hostelfoodfeedback.enums.MealType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;
import java.util.Objects;

public class MenuRequest {

    @NotNull(message = "Menu date cannot be null")
    private LocalDate menuDate;

    @NotNull(message = "Meal type cannot be null")
    private MealType mealType;

    @NotBlank(message = "Food items cannot be blank")
    private String foodItems;

    public MenuRequest() {
    }

    public MenuRequest(LocalDate menuDate, MealType mealType, String foodItems) {
        this.menuDate = menuDate;
        this.mealType = mealType;
        this.foodItems = foodItems;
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

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        MenuRequest that = (MenuRequest) o;
        return Objects.equals(menuDate, that.menuDate) &&
                mealType == that.mealType &&
                Objects.equals(foodItems, that.foodItems);
    }

    @Override
    public int hashCode() {
        return Objects.hash(menuDate, mealType, foodItems);
    }

    @Override
    public String toString() {
        return "MenuRequest{" +
                "menuDate=" + menuDate +
                ", mealType=" + mealType +
                ", foodItems='" + foodItems + '\'' +
                '}';
    }
}
