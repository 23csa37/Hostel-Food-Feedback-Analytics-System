package com.hostelfoodfeedback.dto.response;

import java.util.Objects;

/**
 * Lightweight User summary returned by GET /api/admin/users.
 * Only exposes non-sensitive fields needed by the Admin "Add Student" dropdown.
 */
public class UserSummaryResponse {

    private Long id;
    private String username;
    private String email;

    public UserSummaryResponse() {
    }

    public UserSummaryResponse(Long id, String username, String email) {
        this.id = id;
        this.username = username;
        this.email = email;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        UserSummaryResponse that = (UserSummaryResponse) o;
        return Objects.equals(id, that.id) &&
                Objects.equals(username, that.username) &&
                Objects.equals(email, that.email);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, username, email);
    }

    @Override
    public String toString() {
        return "UserSummaryResponse{" +
                "id=" + id +
                ", username='" + username + '\'' +
                ", email='" + email + '\'' +
                '}';
    }
}
