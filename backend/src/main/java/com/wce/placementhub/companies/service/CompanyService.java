
package com.wce.placementhub.companies.service;

import com.wce.placementhub.companies.entity.Company;
import com.wce.placementhub.companies.repository.CompanyRepository;

import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

import static org.springframework.http.HttpStatus.CONFLICT;
import static org.springframework.http.HttpStatus.NOT_FOUND;

@Service
public class CompanyService {

    private final CompanyRepository companyRepository;

    public CompanyService(CompanyRepository companyRepository) {
        this.companyRepository = companyRepository;
    }

    public List<Company> getAllCompanies() {
        return companyRepository.findAll(
                Sort.by(Sort.Direction.ASC, "name")
        );
    }

    public Company getCompanyById(UUID id) {
        return companyRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        NOT_FOUND, "Company not found"
                ));
    }

    public Company createCompany(Company company) {
        if (companyRepository.existsByNameIgnoreCase(company.getName())) {
            throw new ResponseStatusException(
                    CONFLICT, "Company already exists"
            );
        }

        return companyRepository.save(company);
    }

    public Company updateCompany(UUID id, Company updatedCompany) {

    Company existingCompany = getCompanyById(id);

    boolean duplicate = companyRepository.findAll().stream()
            .anyMatch(company ->
                    !company.getId().equals(id)
                    && company.getName().equalsIgnoreCase(
                            updatedCompany.getName()
                    )
            );

    if (duplicate) {
        throw new ResponseStatusException(
                CONFLICT, "Company already exists"
        );
    }

    if (updatedCompany.getName() == null
            || updatedCompany.getName().isBlank()) {
        throw new ResponseStatusException(
                org.springframework.http.HttpStatus.BAD_REQUEST,
                "Company name is required"
        );
    }

    existingCompany.setName(updatedCompany.getName().trim());
    existingCompany.setDescription(updatedCompany.getDescription());
    existingCompany.setWebsite(updatedCompany.getWebsite());
    existingCompany.setIndustry(updatedCompany.getIndustry());

    return companyRepository.save(existingCompany);
}
}
