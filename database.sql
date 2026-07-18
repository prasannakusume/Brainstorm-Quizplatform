--create these tables in your mysql 

CREATE DATABASE quiz_platform;
USE quiz_platform;

-- 1. Parent table storing individual quiz subjects metadata
CREATE TABLE quizzes (id INT AUTO_INCREMENT PRIMARY KEY,title VARCHAR(255) NOT NULL,description TEXT,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);

-- 2. Child table linked via Foreign Key; maintains solution strings securely
CREATE TABLE questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    quiz_id INT,
    question_text TEXT NOT NULL,
    option_a VARCHAR(255) NOT NULL,
    option_b VARCHAR(255) NOT NULL,
    option_c VARCHAR(255) NOT NULL,
    option_d VARCHAR(255) NOT NULL,
    correct_option CHAR(1) NOT NULL,
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE
);

-- 3. Analytics table tracking user performance timelines
CREATE TABLE leaderboard (
    id INT AUTO_INCREMENT PRIMARY KEY,
    quiz_id INT,
    username VARCHAR(100) NOT NULL,
    score INT NOT NULL,
    time_taken INT NOT NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE
);

-- OPTIONAL: Initial Seed Content for manual deployment validation
INSERT INTO quizzes (id, title, description) VALUES (1, 'Blockchain Fundamentals', 'Test your core knowledge on cryptography and consensus mechanisms.');

INSERT INTO questions (quiz_id, question_text, option_a, option_b, option_c, option_d, correct_option) VALUES (1, 'What block in a blockchain has no previous block hash?', 'Genesis block', 'Terminal block', 'Orphan block', 'Uncle block', 'A');