-- up
CREATE TABLE share (
    id UUID PRIMARY KEY,
    entry_id UUID NOT NULL,
    user_id UUID,
    platform VARCHAR(255) NOT NULL,
    clicks INTEGER DEFAULT 0,
    created_at BIGINT,
    updated_at BIGINT,
    CONSTRAINT fk_share_entry FOREIGN KEY (entry_id) REFERENCES entry(id) ON DELETE CASCADE,
    CONSTRAINT fk_share_user FOREIGN KEY (user_id) REFERENCES "user"(id) ON DELETE SET NULL
);

-- Create enum type for platform if it doesn't exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'shareplatformenumerator') THEN
        CREATE TYPE shareplatformenumerator AS ENUM ('X', 'FACEBOOK', 'LINKEDIN', 'WHATSAPP', 'REDDIT', 'GMAIL');
    END IF;
END$$;

-- Alter the platform column to use the enum type
ALTER TABLE share ALTER COLUMN platform TYPE shareplatformenumerator USING platform::shareplatformenumerator;

-- down
DROP TABLE IF EXISTS share;
DROP TYPE IF EXISTS shareplatformenumerator;