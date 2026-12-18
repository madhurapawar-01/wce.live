CREATE TABLE experiences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    placement_id UUID NOT NULL
        REFERENCES placements(id),

    user_id UUID NOT NULL
        REFERENCES users(id),

    round_name VARCHAR(100) NOT NULL,

    round_number INTEGER,

    experience_text TEXT NOT NULL,

    outcome VARCHAR(20) NOT NULL,

    display_anonymously BOOLEAN NOT NULL DEFAULT FALSE,

    moderation_status VARCHAR(20) NOT NULL DEFAULT 'PENDING',

    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT valid_experience_outcome
        CHECK (outcome IN ('SELECTED', 'REJECTED', 'IN_PROGRESS', 'WITHDREW')),

    CONSTRAINT valid_moderation_status
        CHECK (moderation_status IN ('PENDING', 'APPROVED', 'REJECTED'))
);

CREATE INDEX idx_experiences_placement_id
ON experiences(placement_id);

CREATE INDEX idx_experiences_user_id
ON experiences(user_id);

CREATE INDEX idx_experiences_moderation_status
ON experiences(moderation_status);