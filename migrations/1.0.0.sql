-- up
CREATE UNIQUE INDEX unique_pending_or_approved_entry_per_user
    ON entry (user_id)
    WHERE status IN ('PENDING', 'APPROVED');

-- down
DROP INDEX IF EXISTS unique_pending_or_approved_entry_per_user;
