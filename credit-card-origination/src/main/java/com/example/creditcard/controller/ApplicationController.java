package com.example.creditcard.controller;

import com.example.creditcard.dto.ApiErrorResponse;
import com.example.creditcard.dto.ApplicationRequest;
import com.example.creditcard.dto.ApplicationResponse;
import com.example.creditcard.service.ApplicationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/applications")
@Tag(name = "Credit Card Applications", description = "Endpoints for submitting and evaluating credit card applications")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @Operation(
        summary = "Submit a credit card application",
        description = "Validates applicant details, prevents duplicate approved applications for the same nationalId, evaluates eligibility, and issues a virtual card if approved."
    )
    @ApiResponses(value = {
        @ApiResponse(responseCode = "201", description = "Application processed and stored (APPROVED or REJECTED)",
            content = @Content(schema = @Schema(implementation = ApplicationResponse.class))),
        @ApiResponse(responseCode = "400", description = "Validation failed for one or more request fields",
            content = @Content(schema = @Schema(implementation = ApiErrorResponse.class))),
        @ApiResponse(responseCode = "409", description = "An approved application already exists for this nationalId",
            content = @Content(schema = @Schema(implementation = ApiErrorResponse.class)))
    })
    @PostMapping
    public ResponseEntity<ApplicationResponse> submitApplication(@Valid @RequestBody ApplicationRequest request) {
        ApplicationResponse response = applicationService.submitApplication(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}