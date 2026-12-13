package com.example.creditcard.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.creditcard.entity.Application;
import com.example.creditcard.enums.ApplicationStatus;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {

    boolean existsByNationalIdAndStatus(String nationalId, ApplicationStatus status);
}