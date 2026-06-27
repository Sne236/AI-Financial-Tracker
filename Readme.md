🧠 AI Finance Manager

An AI-powered personal finance management platform built with the MERN stack that helps users track income, expenses, financial goals, subscriptions, and spending habits while providing intelligent financial insights through Google Gemini AI.

📌 Project Overview

Managing personal finances often requires multiple applications for budgeting, expense tracking, bill management, and financial planning. AI Finance Manager brings these capabilities together in a single platform enhanced with artificial intelligence.

The application allows users to securely manage their financial data, monitor spending trends, receive AI-powered financial recommendations, and interact with an AI financial assistant for personalized guidance.

✨ Features
🔐 User Authentication
Secure user registration and login
JWT-based authentication
Protected routes
Persistent login sessions


💰 Transaction Management
Add income and expense transactions
Edit and delete transactions
Monthly transaction filtering
Complete transaction history


📂 Category Management
Create custom categories
Edit categories
Delete categories
Categorize every transaction


🎯 Financial Goals
Create multiple savings goals
Track goal progress
View completion percentage
Monitor saved amount against target amount


🔔 Bills & Subscription Reminder
Add monthly bills and subscriptions
Upcoming bills dashboard
Due Today reminders
Due Tomorrow reminders
Overdue bill alerts
Mark bills as paid


📊 Analytics Dashboard
Weekly expense analysis
Expense distribution by category
Savings rate calculation
Financial health score
Remaining budget overview
Interactive charts using Chart.js


🤖 AI Financial Insights

Automatically analyzes financial data and generates personalized insights including:

Highest spending category
Savings rate analysis
Goal progress tracking
Personalized spending recommendations


💬 AI Financial Assistant

Integrated Google Gemini AI assistant capable of answering questions such as:

How much did I spend this month?
Which category has the highest expense?
Suggest ways to save money.
Analyze my spending habits.
Give budgeting advice.


📄 Report Export
Export financial reports as PDF
Export financial reports as CSV


🛠 Tech Stack
Frontend
React.js
Vite
Tailwind CSS
DaisyUI
Zustand
Axios
React Router DOM
Chart.js
React ChartJS 2
Lucide React
Backend
Node.js
Express.js
MongoDB
Mongoose
JWT Authentication
bcrypt
Cookie Parser
CORS
AI Integration
Google Gemini API



🏗 System Architecture
                React + Zustand
                       │
                       ▼
               Express REST API
                       │
                       ▼
                  MongoDB Atlas
                       │
          ┌────────────┴────────────┐
          ▼                         ▼
 Transaction Management      Google Gemini AI
          │                         │
          └────────────┬────────────┘
                       ▼
          AI Insights & Financial Chat



📂 Folder Structure
AI-Finance-Manager
│
├── frontend
│   ├── components
│   ├── pages
│   ├── store
│   ├── utils
│   ├── lib
│   └── assets
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── config
│   └── utils
│
└── README.md



⚙ Installation
Clone Repository
git clone https://github.com/YOUR_GITHUB_USERNAME/AI-Finance-Manager.git
Install Backend
cd backend
npm install
npm run dev
Install Frontend
cd frontend
npm install
npm run dev


🔑 Environment Variables

Create a .env file inside the backend directory.

PORT=5000

MONGODB_URI=YOUR_MONGODB_URI

JWT_SECRET=YOUR_SECRET_KEY

GEMINI_API_KEY=YOUR_GEMINI_API_KEY

📚 What I Learned

Through this project I gained hands-on experience with:

Full Stack MERN Development
REST API Design
JWT Authentication
MongoDB Data Modeling
Zustand State Management
AI Integration using Google Gemini
Financial Data Visualization
Component-based React Architecture
Production-level Project Structure


👩‍💻 Author

Sneha Purankar

GitHub: https://github.com/Sne236

LinkedIn: https://www.linkedin.com/in/sneha-purankar-8197aa316

⭐ If you found this project useful, consider giving it a star.