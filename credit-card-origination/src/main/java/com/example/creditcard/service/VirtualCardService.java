package com.example.creditcard.service;

import com.example.creditcard.dto.ActivateCardRequest;
import com.example.creditcard.entity.VirtualCard;
import com.example.creditcard.exception.CardAlreadyActiveException;
import com.example.creditcard.exception.ResourceNotFoundException;
import com.example.creditcard.repository.VirtualCardRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class VirtualCardService {

    private final VirtualCardRepository virtualCardRepository;
    private final PasswordEncoder passwordEncoder;

    public VirtualCardService(VirtualCardRepository virtualCardRepository,
                              PasswordEncoder passwordEncoder) {
        this.virtualCardRepository = virtualCardRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public void activateCard(Long cardId, ActivateCardRequest request) {
        VirtualCard card = virtualCardRepository.findById(cardId)
                .orElseThrow(() -> new ResourceNotFoundException("Virtual card not found with id: " + cardId));

        if (card.isActive()) {
            throw new CardAlreadyActiveException("Virtual card is already active.");
        }

        String hashedPin = passwordEncoder.encode(request.getPin());
        card.setPinHash(hashedPin);
        card.setActive(true);

        virtualCardRepository.save(card);
    }
}