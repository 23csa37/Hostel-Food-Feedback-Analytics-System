package com.hostelfoodfeedback.dto.response;

import java.util.Objects;

public class HostelResponse {
    private Long id;
    private String hostelName;
    private String location;
    private String wardenName;

    public HostelResponse() {
    }

    public HostelResponse(Long id, String hostelName, String location, String wardenName) {
        this.id = id;
        this.hostelName = hostelName;
        this.location = location;
        this.wardenName = wardenName;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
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
        HostelResponse that = (HostelResponse) o;
        return Objects.equals(id, that.id) &&
                Objects.equals(hostelName, that.hostelName) &&
                Objects.equals(location, that.location) &&
                Objects.equals(wardenName, that.wardenName);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, hostelName, location, wardenName);
    }

    @Override
    public String toString() {
        return "HostelResponse{" +
                "id=" + id +
                ", hostelName='" + hostelName + '\'' +
                ", location='" + location + '\'' +
                ", wardenName='" + wardenName + '\'' +
                '}';
    }
}
