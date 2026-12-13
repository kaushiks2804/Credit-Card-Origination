package com.example.creditcard.exception;

public class CardAlreadyActiveException extends RuntimeException {

    public CardAlreadyActiveException(String message) {
        super(message);
    }
}