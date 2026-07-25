# Expense Tracker Application

An AI-powered Expense Tracker web application that helps users manage their daily expenses, analyse spending habits, and securely download expense reports.

## 🚀 Features

### 👤 Normal User

* User authentication (Sign Up / Login)
* Add expenses
* Delete expenses
* AI-powered expense category suggestion based on the expense description
* Upgrade to Premium

### 👑 Premium User

* All Premium User features
* View Leaderboard
* Download expense reports
* Reports are securely stored on Amazon S3, and downloadable through generated pre-signed URLs
* AI-generated expense analysis report, including:

  * Overall spending summary
  * Highest expense category
  * Spending insights and recommendations

## 🛠️ Tech Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MySQL
* Sequelize ORM

### Cloud Services

* Amazon S3 (for storing downloadable expense reports)

### AI Features

* Automatic expense category suggestion from user-entered descriptions
* AI-generated spending analysis and reports

## 📂 Project Structure

```
Expense-tracker-application/
├── frontend/
├── backend/
├── routes/
├── controllers/
├── models/
├── middleware/
├── services/
├── public/
├── package.json
└── README.md
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/Satvant-Singh0002/Expense-tracker-application.git
```

Navigate to the project folder:

```bash
cd Expense-tracker-application
```

Install dependencies:

```bash
npm install
```

Configure your environment variables (`.env`) with your database credentials, AWS S3 configuration, and API keys.

Run the application:

```bash
npm start
```

## 📸 Features Overview

* Secure Authentication
* Expense Management
* Premium Membership
* Leaderboard
* Expense Report Downloads
* Amazon S3 File Storage
* AI Expense Category Suggestions
* AI Spending Analysis Reports

## 🔮 Future Improvements

* Budget planning
* Charts and visual dashboards
* Email expense reports
* Mobile responsive UI
* Dark mode

## 👨‍💻 Author

**Satvant Singh**
