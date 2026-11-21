-- Add database indexes for performance optimization

-- Users table indexes
ALTER TABLE users ADD INDEX idx_email (email);
ALTER TABLE users ADD INDEX idx_role (role);
ALTER TABLE users ADD INDEX idx_company_id (company_id);

-- Companies table indexes
ALTER TABLE companies ADD INDEX idx_user_id (user_id);
ALTER TABLE companies ADD INDEX idx_industry (industry);
ALTER TABLE companies ADD INDEX idx_title (title);
ALTER TABLE companies ADD INDEX idx_created_at (created_at);

-- Board Jobs table indexes
ALTER TABLE board_jobs ADD INDEX idx_user_id (user_id);
ALTER TABLE board_jobs ADD INDEX idx_company_id (company_id);
ALTER TABLE board_jobs ADD INDEX idx_status (status);
ALTER TABLE board_jobs ADD INDEX idx_location (location);
ALTER TABLE board_jobs ADD INDEX idx_type (type);
ALTER TABLE board_jobs ADD INDEX idx_title (title);
ALTER TABLE board_jobs ADD INDEX idx_salary (salary);
ALTER TABLE board_jobs ADD INDEX idx_created_at (created_at);

-- Full-text search for job titles and descriptions
ALTER TABLE board_jobs ADD FULLTEXT INDEX ft_search (title, description, location);

-- Submissions table indexes
ALTER TABLE submissions ADD INDEX idx_user_id (user_id);
ALTER TABLE submissions ADD INDEX idx_board_job_id (board_job_id);
ALTER TABLE submissions ADD INDEX idx_company_id (company_id);
ALTER TABLE submissions ADD INDEX idx_email (email);
ALTER TABLE submissions ADD INDEX idx_accept_candidate (accept_candidate);
ALTER TABLE submissions ADD INDEX idx_created_at (created_at);

-- Composite indexes for common queries
ALTER TABLE submissions ADD INDEX idx_user_job_unique (user_id, board_job_id);
ALTER TABLE submissions ADD INDEX idx_company_status (company_id, accept_candidate);

-- Add timestamps to _BoardJobToSkill table if it doesn't exist
ALTER TABLE _BoardJobToSkill ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE _BoardJobToSkill ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;