# 🌍 TRAVORA — Smart Travel Planner

**Travora** is a smart travel planning web application designed to make organizing trips easier and more convenient. It brings travel planning, destination exploration, interactive maps, budget planning, packing organization, and AI-powered travel assistance together in one platform.

Travora aims to provide users with a convenient way to plan, organize, and manage their travel experiences.

## ✨ Features

- **User Authentication:** User registration and login.
- **Travel Planning:** Create and manage personalized trips.
- **Trip Management:** View, update, and delete planned trips.
- **Destination Exploration:** Explore travel destinations and attractions.
- **Interactive Maps:** View destinations and locations using interactive maps.
- **AI Travel Assistant:** Get travel-related assistance and recommendations through TraviAI.
- **Budget Planner:** Organize and manage estimated trip budgets.
- **Packing Checklist:** Keep track of essential travel items.
- **User Profile:** Manage personal profile information.
- **Trip Timeline:** Organize travel activities and schedules.

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- JWT Authentication

### Database
- Supabase (PostgreSQL)

### Maps and Other Tools
- Leaflet
- OpenStreetMap
- Express.js
- Git and GitHub

## 📂 Project Structure

```text
TRAVORA---TRIP-PLANNER/
│
├── demo/
│   └── demo/
│       ├── gradle/
│       ├── src/
│       ├── gradlew
│       ├── gradlew.bat
│       ├── build.gradle
│       └── settings.gradle
│
├── new trip advisor (2)/
│   │
│   ├── index (1).html
│   ├── index (2).html
│   ├── index (3).html
│   ├── planner-preview.html
│   ├── preview.html
│   │
│   ├── trip_advisor/
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── assets/
│   │   │   ├── map-api/
│   │   │   ├── api.js
│   │   │   ├── App.jsx
│   │   │   ├── App.css
│   │   │   ├── Map.jsx
│   │   │   ├── Map.css
│   │   │   ├── TraviAI.js
│   │   │   ├── Travora.jsx
│   │   │   ├── TransportAnimation.jsx
│   │   │   └── main.jsx
│   │   └── package.json
│   │
│   └── Trip advisor/
│       ├── login.html
│       ├── register.html
│       ├── profile.html
│       ├── trips.html
│       ├── packing.html
│       ├── Travi.js
│       └── CSS files
│
├── travora-java-backend/
│   ├── bin/
│   └── src/
│       └── main/
│           └── java/
│               └── com/
│                   └── travora/
│                       ├── config/
│                       ├── controller/
│                       ├── model/
│                       ├── repository/
│                       └── security/
│
├── travora_queries.sql
├── .gitignore
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate into the project:

```bash
cd TRAVORA---TRIP-PLANNER
```

### 2. Run the Frontend

Navigate to the React application:

```bash
cd "new trip advisor (2)/trip_advisor"
```

Install the required dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

### 3. Run the Java Backend

Navigate to:

```bash
cd travora-java-backend
```

Configure the database connection and application properties before running the backend.

Start the Spring Boot application:

```bash
gradle bootRun
```

The backend is configured to use port `8080`.

### 4. Database Setup

Travora uses PostgreSQL through Supabase for its database setup.

1. Create a Supabase project.
2. Open the Supabase SQL Editor.
3. Execute the SQL queries from `travora_queries.sql`.
4. Configure the database connection in the Java backend.
5. Keep database credentials and secrets private.

## 🔐 Backend Architecture

The Java Spring Boot backend is organized into separate packages:

| Package | Responsibility |
|---|---|
| config | Application and security configuration |
| controller | REST API endpoints |
| model | Database entity classes |
| repository | Database access using Spring Data JPA |
| security | JWT authentication and security handling |

The existing backend includes user authentication and trip management functionality.

## 🗄️ Database Design

The initial database design contains two main entities:

**Users**
- User ID
- Name
- Email
- Password hash

**Trips**
- Trip ID
- Title
- Destination
- Start date
- End date
- Budget
- Notes
- User ID

Each trip is associated with its respective user through a foreign key relationship.

## 🎯 Project Objective

The objective of Travora is to simplify travel planning by bringing important travel-related activities into a single platform.

Instead of managing trip details across multiple applications, users can organize their travel plans, explore destinations, manage budgets, and prepare for their journeys through Travora.

## 🚀 Future Improvements

- Complete cloud database integration.
- Further improve AI-powered travel assistance.
- Enhance destination recommendations.
- Improve application performance and responsiveness.
- Deploy the complete application for public access.

## 👩‍💻 Project

**Travora — Smart Travel Planner**

Built to make travel planning smarter, simpler, and more organized.

---

⭐ If you like this project, consider giving the repository a star!
