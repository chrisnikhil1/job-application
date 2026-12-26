# Job Application Portal

A full-stack web application for collecting and storing candidate job applications locally using Node.js, Express, and MongoDB.

## Features
- **Structured Application Form:** Collects personal details, educational background (10th, Inter, B.Tech), preferred coding language, and declaration.
- **Client-Side Validation:** Checks for required fields, 10-digit mobile numbers, valid email format, marks range (0–100), and 4-digit graduation year before submission.
- **REST API & Database Storage:** Saves form submissions to MongoDB (`jobApplicationDB`) via an Express backend and provides a `/applicants` endpoint to retrieve stored records in JSON format.

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (`fetch` API)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose

## How to Run Locally
1. Make sure MongoDB is installed and running locally on `mongodb://127.0.0.1:27017`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. Open `http://localhost:5000` in your browser to submit an application, and `http://localhost:5000/applicants` to view saved entries.
