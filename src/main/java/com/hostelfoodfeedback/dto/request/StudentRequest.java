package com.hostelfoodfeedback.dto.request;

import jakarta.validation.constraints.*;
import java.util.Objects;

public class StudentRequest {

    @NotBlank(message = "Register number cannot be blank")
    @Size(max = 50, message = "Register number cannot exceed 50 characters")
    private String registerNumber;

    @NotBlank(message = "Name cannot be blank")
    @Size(max = 100, message = "Name cannot exceed 100 characters")
    private String name;

    @NotBlank(message = "Email cannot be blank")
    @Email(message = "Invalid email format")
    @Size(max = 150, message = "Email cannot exceed 150 characters")
    private String email;

    @NotBlank(message = "Phone number cannot be blank")
    @Pattern(regexp = "^\\+?[0-9]{10,15}$", message = "Invalid phone number format")
    private String phone;

    @NotBlank(message = "Room number cannot be blank")
    @Size(max = 20, message = "Room number cannot exceed 20 characters")
    private String roomNumber;

    @NotNull(message = "Year of study cannot be null")
    @Min(value = 1, message = "Year of study must be at least 1")
    @Max(value = 5, message = "Year of study cannot exceed 5")
    private Integer yearOfStudy;

    @NotBlank(message = "Department cannot be blank")
    @Size(max = 100, message = "Department cannot exceed 100 characters")
    private String department;

    @NotNull(message = "Hostel ID cannot be null")
    private Long hostelId;

    @NotNull(message = "User ID cannot be null")
    private Long userId;

    public StudentRequest() {
    }

    public StudentRequest(String registerNumber, String name, String email, String phone,
                          String roomNumber, Integer yearOfStudy, String department,
                          Long hostelId, Long userId) {
        this.registerNumber = registerNumber;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.roomNumber = roomNumber;
        this.yearOfStudy = yearOfStudy;
        this.department = department;
        this.hostelId = hostelId;
        this.userId = userId;
    }

    public String getRegisterNumber() {
        return registerNumber;
    }

    public void setRegisterNumber(String registerNumber) {
        this.registerNumber = registerNumber;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getRoomNumber() {
        return roomNumber;
    }

    public void setRoomNumber(String roomNumber) {
        this.roomNumber = roomNumber;
    }

    public Integer getYearOfStudy() {
        return yearOfStudy;
    }

    public void setYearOfStudy(Integer yearOfStudy) {
        this.yearOfStudy = yearOfStudy;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public Long getHostelId() {
        return hostelId;
    }

    public void setHostelId(Long hostelId) {
        this.hostelId = hostelId;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof StudentRequest)) return false;
        StudentRequest that = (StudentRequest) o;
        return Objects.equals(registerNumber, that.registerNumber) &&
                Objects.equals(name, that.name) &&
                Objects.equals(email, that.email) &&
                Objects.equals(phone, that.phone) &&
                Objects.equals(roomNumber, that.roomNumber) &&
                Objects.equals(yearOfStudy, that.yearOfStudy) &&
                Objects.equals(department, that.department) &&
                Objects.equals(hostelId, that.hostelId) &&
                Objects.equals(userId, that.userId);
    }

    @Override
    public int hashCode() {
        return Objects.hash(registerNumber, name, email, phone, roomNumber,
                yearOfStudy, department, hostelId, userId);
    }

    @Override
    public String toString() {
        return "StudentRequest{" +
                "registerNumber='" + registerNumber + '\'' +
                ", name='" + name + '\'' +
                ", email='" + email + '\'' +
                ", hostelId=" + hostelId +
                ", userId=" + userId +
                '}';
    }
}