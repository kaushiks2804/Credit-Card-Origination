package com.example.creditcard.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI creditCardOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Automated Credit Card Origination API")
                        .description("REST API for submitting credit card applications, automated eligibility decisioning, tier-based virtual card issuance, and secure PIN-based card activation.")
                        .version("1.0.0"));
    }
}