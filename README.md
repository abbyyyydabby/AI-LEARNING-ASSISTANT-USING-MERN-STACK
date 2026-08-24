📘 AI Learning Assistant (MERN Stack)

An AI-powered study platform built with the MERN Stack that helps students upload documents, generate summaries, create flashcards, take quizzes, and interact with an intelligent assistant using Google Gemini AI.

🚀 Project Overview

AI Learning Assistant transforms static study materials into an interactive learning experience.

Users can:

Upload PDFs

Chat with AI about their documents

Generate summaries

Create flashcards

Take quizzes

Track progress

Review favorites

All inside a modern, responsive web application.

🛠 Tech Stack
Frontend

React.js

Tailwind CSS v4

React Router

Axios

Lucide Icons

Backend

Node.js

Express.js

MongoDB (Mongoose)

JWT Authentication

Multer (File Upload)

AI Integration

Google Gemini API

✅ Functionalities Implemented
1️⃣ User Authentication

Secure signup & login

JWT-based authentication

Password hashing

Profile management

2️⃣ PDF Upload & Management

Upload study PDFs

File size tracking

Document listing

Delete documents

3️⃣ Embedded PDF Viewer

View PDFs directly inside the app

No external redirection

4️⃣ AI-Powered Chat

Ask questions about your uploaded documents

Context-aware AI responses

Chat history saved per document

5️⃣ AI Document Summary

One-click summary generation

Concise overview of entire document

6️⃣ AI Concept Explainer

Enter a topic name

Get detailed explanations from document content

7️⃣ Auto-Generated Flashcards

AI generates flashcards automatically

Flip animation viewer

Favorite (star) important cards

Review tracking

8️⃣ AI Quiz Generator

Generate multiple-choice quizzes

Configurable number of questions

AI-generated explanations

9️⃣ Quiz Results & Analytics

Detailed score breakdown

Correct answers highlighted

Explanation per question

🔟 Progress Tracking Dashboard

Total documents

Flashcards created

Quizzes taken

Recent activity feed

1️⃣1️⃣ Favorites System

Mark flashcards as important

Quick review access

1️⃣2️⃣ Responsive UI

Modern interface

Fully responsive design

Mobile-friendly layout

📂 Project Structure
AI-LEARNING-ASSISTANT
│
├── backend
│   ├── models
│   ├── routes
│   ├── controllers
│   ├── middleware
│   ├── config
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   ├── context
│   │   └── utils
│   └── vite.config.js
│
└── README.md
⚙️ How To Run The Application (Step-By-Step)
🔹 1. Clone Repository
git clone https://github.com/abbyyyydabby/AI-LEARNING-ASSISTANT-USING-MERN-STACK.git
cd AI-LEARNING-ASSISTANT-USING-MERN-STACK
🔹 2. Backend Setup
cd backend
npm install
Create .env file inside backend:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_google_gemini_api_key

Then run:

npm run dev

Backend runs at:

http://localhost:5000
🔹 3. Frontend Setup

Open new terminal:

cd frontend
npm install
npm run dev

Frontend runs at:

http://localhost:5173
🧠 How To Use The Application
Step 1: Register

Create a new account.

Step 2: Login

Login using your credentials.

Step 3: Upload Document

Go to Documents → Upload PDF.

Step 4: Open Document

Click on a document to access:

AI Chat

Summary

Explain Concept

Flashcards

Quizzes

Step 5: Generate Flashcards

Click “Generate Flashcards”.

Flip cards

Mark favorites

Track progress

Step 6: Generate Quiz

Choose number of questions.
Submit answers.
View detailed results.

Step 7: Monitor Dashboard

Track learning statistics and activity.

🔐 Environment Variables Required
Variable	Purpose
MONGO_URI	MongoDB database connection
JWT_SECRET	Authentication token signing
GEMINI_API_KEY	Google Gemini AI integration
PORT	Backend port
📸 Application Flow Overview

Frontend Setup

React + Tailwind

Routing setup

UI components

Backend Development

Authentication APIs

Document APIs

Flashcard APIs

AI APIs

Quiz APIs

Dashboard API

Frontend Pages

Login / Register

Dashboard

Document List

Document Details

AI Chat

Flashcards

Quiz Pages

Profile

🎯 Key Highlights

✔ Full MERN Stack Architecture
✔ AI Integration (Google Gemini)
✔ JWT Authentication
✔ Modular Clean Code Structure
✔ Responsive UI
✔ Production-Ready API Design

🔮 Future Improvements

Role-based access control

Dark mode

Performance optimization

Cloud storage for PDFs

Advanced analytics

Deployment (Render / Vercel)

👨‍💻 Author

Abhinav Sagar
MERN Stack Developer
