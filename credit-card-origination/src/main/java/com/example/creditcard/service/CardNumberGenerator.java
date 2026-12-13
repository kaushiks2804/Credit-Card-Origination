package com.example.creditcard.service;

import org.springframework.stereotype.Component;
import java.security.SecureRandom;

@Component
public class CardNumberGenerator {

    private final SecureRandom secureRandom = new SecureRandom();

    public String generateCardNumber() {
        StringBuilder sb = new StringBuilder(16);
        sb.append(4);
        for (int i = 1; i < 16; i++) {
            sb.append(secureRandom.nextInt(10));
        }
        return sb.toString();
    }

    public String generateCvv() {
        int cvvNumber = secureRandom.nextInt(1000);
        return String.format("%03d", cvvNumber);
    }
}