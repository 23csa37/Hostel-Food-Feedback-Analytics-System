package com.hostelfoodfeedback.entity;

import com.hostelfoodfeedback.enums.MealType;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Objects;

@Entity
@Table(name = "menus")
public class Menu {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "menu_date", nullable = false)
    private LocalDate menuDate;

    @Enumerated(EnumType.STRING)
    @Column(name = "meal_type", nullable = false, length = 20)
    private MealType mealType;

    @Column(name = "food_items", nullable = false, columnDefinition = "TEXT")
    private String foodItems;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    public Menu() {
    }

    public Menu(Long id, LocalDate menuDate, MealType mealType, String foodItems, LocalDateTime createdAt) {
        this.id = id;
        this.menuDate = menuDate;
        this.mealType = mealType;
        this.foodItems = foodItems;
        this.createdAt = createdAt;
    }

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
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
        Menu menu = (Menu) o;
        return Objects.equals(id, menu.id) &&
                Objects.equals(menuDate, menu.menuDate) &&
                mealType == menu.mealType &&
                Objects.equals(foodItems, menu.foodItems) &&
                Objects.equals(createdAt, menu.createdAt);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, menuDate, mealType, foodItems, createdAt);
    }

    @Override
    public String toString() {
        return "Menu{" +
                "id=" + id +
                ", menuDate=" + menuDate +
                ", mealType=" + mealType +
                ", foodItems='" + foodItems + '\'' +
                ", createdAt=" + createdAt +
                '}';
    }
}
