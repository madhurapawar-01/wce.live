
CREATE TABLE placements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    company_id UUID NOT NULL REFERENCES companies(id),

    title VARCHAR(150) NOT NULL,
    description TEXT,
    eligibility_criteria TEXT,
    job_role VARCHAR(150),
    package_details VARCHAR(150),

    placement_year INTEGER NOT NULL,

    status VARCHAR(20) NOT NULL DEFAULT 'UPCOMING',

    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);
