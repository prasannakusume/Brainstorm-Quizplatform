// server.js
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json()); // Middleware to parse JSON request bodies

// NEW API: Fetch all available quizzes for the dropdown menu
app.get('/api/quizzes', (req, res) => {
    const query = `SELECT id, title, description FROM quizzes`;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results); // Sends back an array of all quizzes
    });
});


// 1. Establish MySQL Database Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'quiz_platform'
});

db.connect((err) => {
    if (err) {
        console.error('Database connection failed: ' + err.stack);
        return;
    }
    console.log('Connected to MySQL Database.');
});


// 2. API Route: Fetch all questions for a specific quiz
app.get('/api/quiz/:id', (req, res) => {
    const quizId = req.params.id;
    
    // We select options but NOT the correct_option to prevent front-end cheating
    const query = `SELECT id, question_text, option_a, option_b, option_c, option_d FROM questions WHERE quiz_id = ?`;
    
    db.query(query, [quizId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// 3. API Route: Submit answers, calculate score securely, and update leaderboard
app.post('/api/quiz/submit', (req, res) => {
    const { quizId, username, answers, timeTaken } = req.body; 
    // 'answers' format expected: { "questionId": "A", "questionId2": "C" }

    // Fetch the true correct answers from the database
    const query = `SELECT id, correct_option FROM questions WHERE quiz_id = ?`;

    db.query(query, [quizId], (err, questions) => {
        if (err) return res.status(500).json({ error: err.message });

        let score = 0;
        
        // Loop through database questions and compare with user submitted answers
        questions.forEach(q => {
            const userAnswer = answers[q.id];
            if (userAnswer === q.correct_option) {
                score += 10; // Give 10 points per right answer
            }
        });

        // Insert the calculated score directly into the leaderboard table
        const insertQuery = `INSERT INTO leaderboard (quiz_id, username, score, time_taken) VALUES (?, ?, ?, ?)`;
        db.query(insertQuery, [quizId, username, score, timeTaken], (insertErr) => {
            if (insertErr) return res.status(500).json({ error: insertErr.message });
            
            // Send back the calculated score safely to the user
            res.json({ success: true, score: score });
        });
    });
});

// 4. API Route: Fetch Top 10 Leaderboard standings ordered by highest score
app.get('/api/leaderboard/:quizId', (req, res) => {
    const quizId = req.params.quizId;
    // Order by score DESC (highest first), then by time_taken ASC (fastest first)
    const query = `SELECT username, score, time_taken FROM leaderboard WHERE quiz_id = ? ORDER BY score DESC, time_taken ASC LIMIT 10`;

    db.query(query, [quizId], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// API Route: Create a complete new quiz (SECURED WITH ACCESS CODE)
app.post('/api/admin/create-quiz', (req, res) => {
    // 1. Extract the accessCode along with the quiz data from the request body
    const { title, description, questions, accessCode } = req.body;

    // 2. Define your secret master password here
    const SECRET_ADMIN_PASSWORD = "admin@2026"; 

    // 3. Reject the request immediately if the password doesn't match
    if (accessCode !== SECRET_ADMIN_PASSWORD) {
        return res.status(401).json({ error: 'Access Denied: Invalid Admin Security Code.' });
    }

    // --- Validation Checks ---
    if (!title || !questions || questions.length === 0) {
        return res.status(400).json({ error: 'Missing quiz title or questions data.' });
    }

    // 4. Insert the parent Quiz entry (Rest of your existing code remains exactly the same)
    const quizQuery = `INSERT INTO quizzes (title, description) VALUES (?, ?)`;
    db.query(quizQuery, [title, description], (err, quizResult) => {
        if (err) return res.status(500).json({ error: err.message });

        const newQuizId = quizResult.insertId;
        const questionQuery = `
            INSERT INTO questions (quiz_id, question_text, option_a, option_b, option_c, option_d, correct_option) 
            VALUES ?
        `;

        const questionValues = questions.map(q => [
            newQuizId,
            q.question_text,
            q.option_a,
            q.option_b,
            q.option_c,
            q.option_d,
            q.correct_option.toUpperCase()
        ]);

        db.query(questionQuery, [questionValues], (bulkErr) => {
            if (bulkErr) return res.status(500).json({ error: bulkErr.message });
            res.json({ success: true, message: 'New quiz deployed successfully!', quizId: newQuizId });
        });
    });
});

// Serve static files from the 'public' directory automatically
app.use(express.static('public'));

// Start Server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));