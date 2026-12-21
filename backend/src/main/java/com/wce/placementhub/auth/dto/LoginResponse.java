
package com.wce.placementhub.auth.dto;

import java.time.Instant;
import java.util.UUID;

public record LoginResponse(
        String token,
        UUID id,
        String name,
        String email,
        String role,
        String status,
        Instant createdAt
) {}
