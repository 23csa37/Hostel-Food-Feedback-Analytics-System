package com.hostelfoodfeedback.dto.response;

import java.util.Objects;

public class StudentResponse {
    private Long id;
    private String registerNumber;
    private String name;
    private String email;
    private String phone;
    private String roomNumber;
    private Integer yearOfStudy;
    private String department;
    private Long hostelId;
    private String hostelName;
    private String username;

    public StudentResponse() {
    }

    public StudentResponse(Long id, String registerNumber, String name, String email, String phone, String roomNumber, Integer yearOfStudy, String department, Long hostelId, String hostelName, String username) {
        this.id = id;
        this.registerNumber = registerNumber;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.roomNumber = roomNumber;
        this.yearOfStudy = yearOfStudy;
        this.department = department;
        this.hostelId = hostelId;
        this.hostelName = hostelName;
        this.username = username;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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

    public String getHostelName() {
        return hostelName;
    }

    public void setHostelName(String hostelName) {
        this.hostelName = hostelName;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        StudentResponse that = (StudentResponse) o;
        return Objects.equals(id, that.id) &&
                Objects.equals(registerNumber, that.registerNumber) &&
                Objects.equals(name, that.name) &&
                Objects.equals(email, that.email) &&
                Objects.equals(phone, that.phone) &&
                Objects.equals(roomNumber, that.roomNumber) &&
                Objects.equals(yearOfStudy, that.yearOfStudy) &&
                Objects.equals(department, that.department) &&
                Objects.equals(hostelId, that.hostelId) &&
                Objects.equals(hostelName, that.hostelName) &&
                Objects.equals(username, that.username);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, registerNumber, name, email, phone, roomNumber, yearOfStudy, department, hostelId, hostelName, username);
    }

    @Override
    public String toString() {
        return "StudentResponse{" +
                "id=" + id +
                ", registerNumber='" + registerNumber + '\'' +
                ", name='" + name + '\'' +
                ", hostelName='" + hostelName + '\'' +
                '}';
    }
}
