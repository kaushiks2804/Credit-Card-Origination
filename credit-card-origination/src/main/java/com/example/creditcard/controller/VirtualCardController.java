package com.example.creditcard.controller;

import com.example.creditcard.dto.ActivateCardRequest;
import com.example.creditcard.dto.ApiErrorResponse;
import com.example.creditcard.service.VirtualCardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Collections;

@RestController
@RequestMapping("/api/cards")
@Tag(name = "Virtual Cards", description = "Endpoints for virtual card activation")
public class VirtualCardController {

    private final VirtualCardService virtualCardService;

    public VirtualCardController(VirtualCardService virtualCardService) {
        this.virtualCardService = virtualCardService;
    }

    @Operation(
        summary = "Activate a virtual card",
        description = "Validates a 4-digit PIN, hashes it using BCrypt, stores the hash, and marks the virtual card as active."
    )
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Card activated successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid PIN format",
            content = @Content(schema = @Schema(implementation = ApiErrorResponse.class))),
        @ApiResponse(responseCode = "404", description = "Virtual card not found",
            content = @Content(schema = @Schema(implementation = ApiErrorResponse.class))),
        @ApiResponse(responseCode = "409", description = "Virtual card is already active",
            content = @Content(schema = @Schema(implementation = ApiErrorResponse.class)))
    })
    @PostMapping("/{cardId}/activate")
    public ResponseEntity<?> activateCard(
            @PathVariable("cardId") Long cardId,
            @Valid @RequestBody ActivateCardRequest request) {
        virtualCardService.activateCard(cardId, request);
        return ResponseEntity.ok(Collections.singletonMap("message", "Card activated successfully"));
    }
}