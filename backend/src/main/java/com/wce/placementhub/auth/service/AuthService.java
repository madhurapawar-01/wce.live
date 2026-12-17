package com.wce.placementhub.auth.service;
import com.wce.placementhub.auth.dto.AuthResponse;

import com.wce.placementhub.auth.dto.AuthResponse;
import com.wce.placementhub.auth.dto.RegisterRequest;
import com.wce.placementhub.users.entity.User;
import com.wce.placementhub.users.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import static org.springframework.http.HttpStatus.CONFLICT;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public AuthResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.email())) {
            throw new ResponseStatusException(
                    CONFLICT, "Email is already registered");
        }

        User user = new User(
                request.name(),
                request.email(),
                passwordEncoder.encode(request.password())
        );

        User savedUser = userRepository.save(user);

return new AuthResponse(
        savedUser.getId(),
        savedUser.getName(),
        savedUser.getEmail(),
        savedUser.getRole(),
        savedUser.getStatus(),
        savedUser.getCreatedAt()
);
    }
}