
package org.example.controller;

import org.example.entity.User;
import org.example.repository.UserRepository;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final UserRepository userRepository;

    public DashboardController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping
    public Map<String, Object> getDashboard(Authentication authentication) {

        User user = userRepository.findByEmail(authentication.getName())
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND, "User not found"
                        )
                );

        if (user.getBankAccount() == null) {
    System.out.println("ERROR: Bank account is missing for " + user.getEmail());

    throw new ResponseStatusException(
            HttpStatus.NOT_FOUND, "Bank account not found"
    );
}

        return Map.of(
                "name", user.getName(),
                "email", user.getEmail(),
                "accountId", user.getBankAccount().getId(),
                "accountNumber", user.getBankAccount().getAccountNumber(),
                "balance", user.getBankAccount().getBalance()
        );
    }
}
