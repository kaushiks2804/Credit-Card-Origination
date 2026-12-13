package com.example.creditcard.service;

import com.example.creditcard.dto.ApplicationRequest;
import com.example.creditcard.dto.ApplicationResponse;
import com.example.creditcard.entity.Application;
import com.example.creditcard.entity.VirtualCard;
import com.example.creditcard.enums.ApplicationStatus;
import com.example.creditcard.enums.CardTier;
import com.example.creditcard.exception.DuplicateApplicationException;
import com.example.creditcard.repository.ApplicationRepository;
import com.example.creditcard.repository.VirtualCardRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;

@Service
public class ApplicationService {

    private static final int MIN_CREDIT_SCORE = 600;
    private static final BigDecimal MIN_ANNUAL_INCOME = new BigDecimal("20000");
    private static final BigDecimal PREMIUM_INCOME_THRESHOLD = new BigDecimal("80000");
    private static final BigDecimal PREMIUM_CREDIT_LIMIT = new BigDecimal("10000");
    private static final BigDecimal STANDARD_CREDIT_LIMIT = new BigDecimal("3000");

    private final ApplicationRepository applicationRepository;
    private final VirtualCardRepository virtualCardRepository;
    private final CardNumberGenerator cardNumberGenerator;

    public ApplicationService(ApplicationRepository applicationRepository,
                              VirtualCardRepository virtualCardRepository,
                              CardNumberGenerator cardNumberGenerator) {
        this.applicationRepository = applicationRepository;
        this.virtualCardRepository = virtualCardRepository;
        this.cardNumberGenerator = cardNumberGenerator;
    }

    @Transactional
    public ApplicationResponse submitApplication(ApplicationRequest request) {
        if (applicationRepository.existsByNationalIdAndStatus(request.getNationalId(), ApplicationStatus.APPROVED)) {
            throw new DuplicateApplicationException(
                    "An approved application already exists for this nationalId."
            );
        }

        Application application = new Application();
        application.setApplicantName(request.getApplicantName());
        application.setEmail(request.getEmail());
        application.setNationalId(request.getNationalId());
        application.setAnnualIncome(request.getAnnualIncome());
        application.setCreditScore(request.getCreditScore());

        if (request.getCreditScore() < MIN_CREDIT_SCORE) {
            application.setStatus(ApplicationStatus.REJECTED);
            application.setRejectionReason("Credit score is below the minimum requirement of 600.");
            Application savedRejected = applicationRepository.save(application);
            return ApplicationResponse.rejected(savedRejected.getId(), savedRejected.getRejectionReason());
        }

        if (request.getAnnualIncome().compareTo(MIN_ANNUAL_INCOME) < 0) {
            application.setStatus(ApplicationStatus.REJECTED);
            application.setRejectionReason("Annual income is below the minimum requirement of 20,000.");
            Application savedRejected = applicationRepository.save(application);
            return ApplicationResponse.rejected(savedRejected.getId(), savedRejected.getRejectionReason());
        }

        application.setStatus(ApplicationStatus.APPROVED);
        Application savedApproved = applicationRepository.save(application);

        CardTier allocatedTier;
        BigDecimal allocatedLimit;

        if (request.getAnnualIncome().compareTo(PREMIUM_INCOME_THRESHOLD) >= 0) {
            allocatedTier = CardTier.PREMIUM;
            allocatedLimit = PREMIUM_CREDIT_LIMIT;
        } else {
            allocatedTier = CardTier.STANDARD;
            allocatedLimit = STANDARD_CREDIT_LIMIT;
        }

        VirtualCard virtualCard = new VirtualCard();
        virtualCard.setApplication(savedApproved);
        virtualCard.setCardNumber(generateUniqueCardNumber());
        virtualCard.setExpiryDate(LocalDate.now().plusYears(3));
        virtualCard.setCvv(cardNumberGenerator.generateCvv());
        virtualCard.setCardTier(allocatedTier);
        virtualCard.setCreditLimit(allocatedLimit);
        virtualCard.setActive(false);

        VirtualCard savedCard = virtualCardRepository.save(virtualCard);
        savedApproved.setVirtualCard(savedCard);

        return ApplicationResponse.approved(
                savedApproved.getId(),
                savedCard.getId(),
                savedCard.getCardTier(),
                savedCard.getCreditLimit()
        );
    }

    private String generateUniqueCardNumber() {
        String cardNumber;
        do {
            cardNumber = cardNumberGenerator.generateCardNumber();
        } while (virtualCardRepository.existsByCardNumber(cardNumber));
        return cardNumber;
    }
}