package com.hostelfoodfeedback.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.Objects;

public class HostelRequest {

    @NotBlank(message = "Hostel name cannot be blank")
    @Size(max = 100, message = "Hostel name cannot exceed 100 characters")
    private String hostelName;

    @NotBlank(message = "Location cannot be blank")
    @Size(max = 150, message = "Location cannot exceed 150 characters")
    private String location;

    @NotBlank(message = "Warden name cannot be blank")
    @Size(max = 100, message = "Warden name cannot exceed 100 characters")
    private String wardenName;

    public HostelRequest() {
    }

    public HostelRequest(String hostelName, String location, String wardenName) {
        this.hostelName = hostelName;
        this.location = location;
        this.wardenName = wardenName;
    }

    public String getHostelName() {
        return hostelName;
    }

    public void setHostelName(String hostelName) {
        this.hostelName = hostelName;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getWardenName() {
        return wardenName;
    }

    public void setWardenName(String wardenName) {
        this.wardenName = wardenName;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        HostelRequest that = (HostelRequest) o;
        return Objects.equals(hostelName, that.hostelName) &&
                Objects.equals(location, that.location) &&
                Objects.equals(wardenName, that.wardenName);
    }

    @Override
    public int hashCode() {
        return Objects.hash(hostelName, location, wardenName);
    }

    @Override
    public String toString() {
        return "HostelRequest{" +
                "hostelName='" + hostelName + '\'' +
                ", location='" + location + '\'' +
                ", wardenName='" + wardenName + '\'' +
                '}';
    }
}
