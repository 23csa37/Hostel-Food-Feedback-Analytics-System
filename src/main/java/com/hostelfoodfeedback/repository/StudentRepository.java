package com.hostelfoodfeedback.repository;

import com.hostelfoodfeedback.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findByUserId(Long userId);
    Optional<Student> findByRegisterNumber(String registerNumber);
    Optional<Student> findByEmail(String email);
    boolean existsByRegisterNumber(String registerNumber);
    boolean existsByEmail(String email);
}
