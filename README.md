# Semora - School Management SaaS

A comprehensive MERN stack school management system with 12 integrated departments, inspired by enterprise solutions like Anushtech.

## Tech Stack

- **Frontend**: React, Tailwind CSS
- **Backend**: Node.js, Express
- **Database**: MongoDB

## Departments (12 Modules)

| # | Department | Description |
|---|------------|-------------|
| 1 | Admin | System administration, user roles, settings |
| 2 | Students | Student records, progress tracking, academic history |
| 3 | Faculty | Teacher & staff management, timetables, payroll |
| 4 | Admissions | Digital admission forms, document uploads, application tracking |
| 5 | Attendance | Biometric/app-based attendance for students & staff |
| 6 | Finance | Fee automation, payment processing, reminders |
| 7 | Exams | Exam conduction, result management, report cards |
| 8 | Academics | Curriculum, timetables, syllabus management |
| 9 | Library | Book inventory, issue/return, fines |
| 10 | Hostel | Hostel allocation, room management |
| 11 | Transport | Route management, vehicle tracking |
| 12 | Reports | Analytics, dashboards, performance reports |

## Project Structure

```
├── client/          # React frontend
├── server/          # Node/Express backend
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB
- npm or yarn

### Installation

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client && npm install

# Install server dependencies
cd server && npm install
```

### Development

```bash
# Run backend (from root)
npm run server

# Run frontend (from root)
npm run client

# Run both concurrently
npm run dev
```

### Environment Setup

Create `.env` in the server folder:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/semora
JWT_SECRET=your-secret-key
```

## License

MIT
