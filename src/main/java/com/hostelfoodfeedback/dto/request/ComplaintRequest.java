package com.hostelfoodfeedback.dto.request;

import com.hostelfoodfeedback.enums.Priority;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.util.Objects;

public class ComplaintRequest {

    @NotBlank(message = "Title cannot be blank")
    private String title;

    @NotBlank(message = "Description cannot be blank")
    private String description;

    @NotNull(message = "Priority cannot be null")
    private Priority priority;

    public ComplaintRequest() {
    }

    public ComplaintRequest(String title, String description, Priority priority) {
        this.title = title;
        this.description = description;
        this.priority = priority;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public Priority getPriority() {
        return priority;
    }

    public void setPriority(Priority priority) {
        this.priority = priority;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        ComplaintRequest that = (ComplaintRequest) o;
        return Objects.equals(title, that.title) &&
                Objects.equals(description, that.description) &&
                priority == that.priority;
    }

    @Override
    public int hashCode() {
        return Objects.hash(title, description, priority);
    }

    @Override
    public String toString() {
        return "ComplaintRequest{" +
                "title='" + title + '\'' +
                ", priority=" + priority +
                '}';
    }
}
