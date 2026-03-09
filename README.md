# Job Board — Full Stack (React + Node.js)

A full-stack job board where employers can post jobs and job seekers can browse and apply.

## Features
- JWT-based authentication with role system (employer / jobseeker)
- Employers: post, edit, delete jobs — view applications per job
- Job seekers: browse/search/filter jobs, apply with cover letter, track application status
- Filter jobs by type and search by title
- Protected routes based on user role

## Tech Stack
- **Frontend:** React.js, React Router, Axios, Context API
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs

## Project Structure
```
job-board/
├── backend/
│   ├── src/
│   │   ├── index.js
│   │   ├── models/       User, Job, Application
│   │   ├── routes/       auth, jobs, applications
│   │   └── middleware/   auth (JWT)
│   └── .env.example
└── frontend/
    └── src/
        ├── App.js
        ├── context/      AuthContext
        └── pages/        JobList, JobDetail, Login, Register, PostJob, MyApplications
```

## Setup
```bash
# Backend
cd backend && npm install
cp .env.example .env   # fill in your values
npm run dev

# Frontend
cd frontend && npm install
npm start
```
