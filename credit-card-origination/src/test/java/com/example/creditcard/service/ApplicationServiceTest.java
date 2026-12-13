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
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ApplicationServiceTest {

    @Mock
    private ApplicationRepository applicationRepository;

    @Mock
    private VirtualCardRepository virtualCardRepository;

    private ApplicationService applicationService;

    private ApplicationRequest validRequest;

    @BeforeEach
    void setUp() {
        applicationService = new ApplicationService(
                applicationRepository,
                virtualCardRepository,
                new CardNumberGenerator()
        );

        validRequest = new ApplicationRequest();
        validRequest.setApplicantName("John Doe");
        validRequest.setEmail("john@example.com");
        validRequest.setNationalId("AB123456");
        validRequest.setAnnualIncome(new BigDecimal("90000"));
        validRequest.setCreditScore(750);
    }

    @Test
    void submitApplication_DuplicateApprovedNationalId_ThrowsDuplicateException() {
        when(applicationRepository.existsByNationalIdAndStatus("AB123456", ApplicationStatus.APPROVED))
                .thenReturn(true);

        assertThrows(DuplicateApplicationException.class,
                () -> applicationService.submitApplication(validRequest));

        verify(applicationRepository, never()).save(any(Application.class));
        verify(virtualCardRepository, never()).save(any(VirtualCard.class));
    }

    @Test
    void submitApplication_CreditScoreBelow600_ReturnsRejected() {
        validRequest.setCreditScore(580);
        when(applicationRepository.existsByNationalIdAndStatus("AB123456", ApplicationStatus.APPROVED))
                .thenReturn(false);
        when(applicationRepository.save(any(Application.class))).thenAnswer(invocation -> {
            Application app = invocation.getArgument(0);
            app.setId(1L);
            return app;
        });

        ApplicationResponse response = applicationService.submitApplication(validRequest);

        assertEquals(ApplicationStatus.REJECTED, response.getStatus());
        assertNotNull(response.getRejectionReason());
        verify(virtualCardRepository, never()).save(any(VirtualCard.class));
    }

    @Test
    void submitApplication_IncomeBelow20000_ReturnsRejected() {
        validRequest.setAnnualIncome(new BigDecimal("15000"));
        when(applicationRepository.existsByNationalIdAndStatus("AB123456", ApplicationStatus.APPROVED))
                .thenReturn(false);
        when(applicationRepository.save(any(Application.class))).thenAnswer(invocation -> {
            Application app = invocation.getArgument(0);
            app.setId(2L);
            return app;
        });

        ApplicationResponse response = applicationService.submitApplication(validRequest);

        assertEquals(ApplicationStatus.REJECTED, response.getStatus());
        assertNotNull(response.getRejectionReason());
        verify(virtualCardRepository, never()).save(any(VirtualCard.class));
    }

    @Test
    void submitApplication_IncomeAtLeast80000_ApprovesWithPremiumTier() {
        validRequest.setAnnualIncome(new BigDecimal("80000"));
        validRequest.setCreditScore(700);

        when(applicationRepository.existsByNationalIdAndStatus("AB123456", ApplicationStatus.APPROVED))
                .thenReturn(false);
        when(applicationRepository.save(any(Application.class))).thenAnswer(invocation -> {
            Application app = invocation.getArgument(0);
            app.setId(3L);
            return app;
        });
        when(virtualCardRepository.existsByCardNumber(anyString())).thenReturn(false);
        when(virtualCardRepository.save(any(VirtualCard.class))).thenAnswer(invocation -> {
            VirtualCard card = invocation.getArgument(0);
            card.setId(101L);
            return card;
        });

        ApplicationResponse response = applicationService.submitApplication(validRequest);

        assertEquals(ApplicationStatus.APPROVED, response.getStatus());
        assertEquals(CardTier.PREMIUM, response.getCardTier());
        assertEquals(new BigDecimal("10000"), response.getCreditLimit());
        assertEquals(101L, response.getCardId());
    }

    @Test
    void submitApplication_IncomeBelow80000AndEligible_ApprovesWithStandardTier() {
        validRequest.setAnnualIncome(new BigDecimal("50000"));
        validRequest.setCreditScore(680);

        when(applicationRepository.existsByNationalIdAndStatus("AB123456", ApplicationStatus.APPROVED))
                .thenReturn(false);
        when(applicationRepository.save(any(Application.class))).thenAnswer(invocation -> {
            Application app = invocation.getArgument(0);
            app.setId(4L);
            return app;
        });
        when(virtualCardRepository.existsByCardNumber(anyString())).thenReturn(false);
        when(virtualCardRepository.save(any(VirtualCard.class))).thenAnswer(invocation -> {
            VirtualCard card = invocation.getArgument(0);
            card.setId(102L);
            return card;
        });

        ApplicationResponse response = applicationService.submitApplication(validRequest);

        assertEquals(ApplicationStatus.APPROVED, response.getStatus());
        assertEquals(CardTier.STANDARD, response.getCardTier());
        assertEquals(new BigDecimal("3000"), response.getCreditLimit());
        assertEquals(102L, response.getCardId());
    }
}