package com.wce.placementhub.common;

import com.wce.placementhub.common.response.ApiResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class HealthController {

    @GetMapping("/api/health")
    public ApiResponse<Map<String, String>> health() {

        Map<String, String> data = Map.of(
                "status", "UP",
                "application", "wce.live"
        );

        return new ApiResponse<>(
                true,
                "Backend is running",
                data
        );
    }
}