package com.example.creditcard.repository;

import com.example.creditcard.entity.VirtualCard;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VirtualCardRepository extends JpaRepository<VirtualCard, Long> {

    boolean existsByCardNumber(String cardNumber);
}