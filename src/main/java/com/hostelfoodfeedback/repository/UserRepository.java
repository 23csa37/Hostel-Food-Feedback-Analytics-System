package com.hostelfoodfeedback.repository;

import com.hostelfoodfeedback.entity.User;
import com.hostelfoodfeedback.enums.RoleName;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsername(String username);

    Optional<User> findByEmail(String email);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);

    /**
     * Returns only ROLE_STUDENT users who do not yet have a Student profile.
     */
    @Query("""
        SELECT DISTINCT u
        FROM User u
        JOIN u.roles r
        WHERE r.name = :roleName
        AND NOT EXISTS (
            SELECT s
            FROM Student s
            WHERE s.user.id = u.id
        )
    """)
    List<User> findUsersWithoutStudentProfile(@org.springframework.data.repository.query.Param("roleName") RoleName roleName);
}