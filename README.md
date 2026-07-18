# 🧠 BrainStorm Arena

## Internship Submission

 - **Intern ID:** CITS1788
 - **Full Name:** KUSUME LAKSHMI PRASANNA
 - **No. of Weeks:** 8 Weeks 
 - **Project Name:** BrainStorm Arena – Multi-Subject Full-Stack Quiz Platform
 - **Domain**: Full Stack Web Development

## Project Scope

A high-performance, secure, full-stack quiz web application that enables users to test their knowledge across multiple subjects dynamically. The platform features an automated leader board sorted by score and completion speed, alongside an authenticated Creator Dashboard allowing administrators to safely deploy new quiz sets directly from the portal interface.

## 🚀 Features

### Authentication & Access Control
- Enter customized Moniker/Username to start challenges
- Secure Admin Authentication Gate via local Master Key
- Client-side session isolation per quiz run
- Automatic session credential flushing on dashboard exit

### Portal and Authentication Pages
<p align="center">
  <img src="screenshots/main.png" width="45%" alt="Player Portal Screen">
  <img src="screenshots/verify.png" width="45%" alt="Admin Password Modal">
</p>

### Dynamic Quiz Engine
- Runtime asynchronous topic rendering via RESTful API
- Fluid Tailwind CSS question progress tracking bar
- Automatic navigation flow management (Zero page reloads)
- Full interactive multiple-choice selection inputs (A, B, C, D)
- Built-in countdown calculation engine measuring elapsed time in seconds

### Active Quiz View
<p align="center">
  <img src="screenshots/questions.png" width="800" alt="Active Quiz Window Screen">
</p>

### Analytics & Leader Board
- Secure Server-Side Evaluation Engine to prevent client side parameter tampering
- Dynamic target scoreboard filtering per active subject selection
- Auto-sorting rankings prioritizing highest score first
- Complete metric breakdown displaying `Score`, `Time Elapsed`, and `Rank`
- Multi-user ranking listing history mapped directly from relational entries

### Standings & Leader Board
<p align="center">
  <img src="screenshots/lead.png" width="800" alt="Leaderboard Standings Screen">
</p>

### Creator CMS Dashboard
- Multi-field custom quiz metadata builder
- Dynamic DOM input row generation ("+ Add Next Question")
- Real-time question mapping configuration with specific drop-down answer tags
- Bulk multi-row atomic payload validation and server publishing logic

### Creator Dashboard
<p align="center">
  <img src="screenshots/admin.png" width="800" alt="Admin Creator Panel Screen">
</p>


## 📄 Documentation

Project Documentation:

[BrainStorm Arena Complete Documentation](documentation/BrainStormArena.docx)

## 🛠️ Tech Stack

### Frontend
- HTML5 (Semantic Layout Structure)
- Native JavaScript (ES6+ Asynchronous Fetch / State Management)
- Tailwind CSS (Via Content Delivery Network integration)
- React Icons & Font Vectors

### Backend
- Node.js
- Express.js (REST API Architecture)
- CORS Middleware Utilities
- JSON Payload Parsing Handlers

### Database
- MySQL (Relational Model Mapping)

## 📂 Project Structure

```text
quiz-platform/
│
├── public/                 # Static asset server directory
│   ├── screenshots/        # Application interface image assets
│   └── index.html          # Core frontend application UI layout
│
├── .env                    # Hidden hardware configuration variables
├── package.json            # Node backend metadata and package manifest
├── server.js               # Entry point; core Express pipeline routes
└── README.md               # Extensive project documentation
```

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone <repository-url>
cd quiz-platform
```

### 2. Backend Setup

```bash
npm init -y
npm install express mysql2 dotenv cors
```

Create a `.env` file:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=quiz_platform
```

Start backend:

```bash
node server.js
```

### 3. Frontend 

Frontend runs at:

```text
http://localhost:5000
```

## 🗄️ Database

Create a MySQL database:

```sql
CREATE DATABASE quiz_platform;
```

Import your project tables and start the application.

## 🔒 Security & Administrative Details

- Default Admin Portal Master Access Key: admin@2026

- To test the creator administration block features without modifying the system code structure, click on the reference indicator positioned at the top-right corner of the player setup panel, provide the master validation sequence, and use the dynamic dashboard menu interface.

## 📈 Future Enhancements

- JSON Web Token (JWT) Persistent Session Management for Admins

- Export Performance Scoreboards directly to CSV/PDF Reports

- AI Quiz Insights (Automated explanation generation for wrong answers)

- Negative Marking configuration toggle flags for competitive modules

- Support for media-based question extensions (Images/Audio attachments)



## 🎓 Resume Highlights

This project demonstrates:

- Full Stack Web Architecture & Decoupled Design

- Secure Server-Side Calculation (Anti-Cheat Mechanism)

- Relational Database Normalization & Cascade Integrity Rules

- Dynamic UI Rendering & Asynchronous DOM State Manipulation

- Content Management System (CMS) Form Data Scrape Handling

- Error Catching and Validation Flow controls in Node.js

## 👩‍💻 Author

KUSUME LAKSHMI PRASANNA

Computer Science & Systems Engineering Student

## License

This project is intended for educational and academic purposes.
