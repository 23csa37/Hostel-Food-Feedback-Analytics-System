package com.hostelfoodfeedback.entity;

import jakarta.persistence.*;
import java.util.Objects;

@Entity
@Table(name = "hostels")
public class Hostel {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "hostel_name", nullable = false, length = 100)
    private String hostelName;

    @Column(nullable = false, length = 150)
    private String location;

    @Column(name = "warden_name", nullable = false, length = 100)
    private String wardenName;

    public Hostel() {
    }

    public Hostel(Long id, String hostelName, String location, String wardenName) {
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
        Hostel hostel = (Hostel) o;
        return Objects.equals(id, hostel.id) &&
                Objects.equals(hostelName, hostel.hostelName) &&
                Objects.equals(location, hostel.location) &&
                Objects.equals(wardenName, hostel.wardenName);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, hostelName, location, wardenName);
    }

    @Override
    public String toString() {
        return "Hostel{" +
                "id=" + id +
                ", hostelName='" + hostelName + '\'' +
                ", location='" + location + '\'' +
                ", wardenName='" + wardenName + '\'' +
                '}';
    }
}
