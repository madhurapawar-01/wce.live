
package com.wce.placementhub.companies.controller;

import com.wce.placementhub.companies.entity.Company;
import com.wce.placementhub.companies.service.CompanyService;
import com.wce.placementhub.common.response.ApiResponse;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/companies")
public class CompanyController {

    private final CompanyService companyService;

    public CompanyController(CompanyService companyService) {
        this.companyService = companyService;
    }

    @GetMapping
    public ApiResponse<List<Company>> getAllCompanies() {
        return new ApiResponse<>(
                true,
                "Companies fetched successfully",
                companyService.getAllCompanies()
        );
    }

    @GetMapping("/{id}")
    public ApiResponse<Company> getCompanyById(@PathVariable UUID id) {
        return new ApiResponse<>(
                true,
                "Company fetched successfully",
                companyService.getCompanyById(id)
        );
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<Company> createCompany(
            @RequestBody Company company) {
        return new ApiResponse<>(
                true,
                "Company created successfully",
                companyService.createCompany(company)
        );
    }

    @PutMapping("/{id}")
public ApiResponse<Company> updateCompany(
        @PathVariable UUID id,
        @RequestBody Company company) {

    return new ApiResponse<>(
            true,
            "Company updated successfully",
            companyService.updateCompany(id, company)
    );
}
}
