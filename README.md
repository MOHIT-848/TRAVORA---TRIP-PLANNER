# 🌍 Travora – Your Virtual Travel Assistant

Travora is a virtual travel planning platform designed to make travel planning easier, smarter, and more organized. It helps users plan trips, manage travel budgets, organize packing lists, and explore destinations through an interactive map.

The platform also includes AVA, a virtual travel assistant that helps users with travel-related queries and planning.

## ✨ Features

### 1. User Authentication

- User registration and login.
- Individual user accounts.
- Personalized travel experience.

### 2. Dashboard

- View travel planning information.
- Access different travel management sections.
- Manage existing trips.

### 3. Create and Manage Trips

- Create new trips.
- Add destination and travel dates.
- Set estimated budgets.
- Add trip descriptions and notes.
- View and manage saved trips.

### 4. Budget Planner

- Plan estimated travel expenses.
- Organize trip budgets.
- Keep track of planned spending.

### 5. Packing Checklist

- Organize essential travel items.
- Maintain a packing checklist.
- Track packing progress.

### 6. Trip Timeline

- Organize travel plans by date.
- View trip-related activities and schedules.

### 7. Interactive Map

- Explore destinations through an interactive map.
- View map markers and destination locations.
- Discover geographical information.

### 8. AVA – Virtual Travel Assistant

- Interactive travel-related chatbot.
- Provides travel planning assistance.
- Helps users explore destinations and organize trips.

### 9. User Profile

- View and manage profile information.

## 🛠️ Tech Stack

| Category        | Technologies                    |
| --------------- | ------------------------------- |
| Frontend        | React.js, HTML, CSS, JavaScript |
| Backend         | Java, Spring Boot               |
| Database        | MySQL                           |
| Build Tool      | Gradle                          |
| Maps            | Leaflet, OpenStreetMap          |
| Version Control | Git, GitHub                     |

## 📁 Project Structure

```text
Travora/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── build.gradle
│   └── settings.gradle
│
├── travora_queries.sql
├── sample_data.sql
│
└── README.md
```

*Note: The structure above is an illustrative overview. Actual folders and filenames may differ in your repository.*

## 🗄️ Database Setup (MySQL)

Travora uses MySQL to store user account information and trip details.

### Prerequisites

- MySQL Server 8.0 or later.
- MySQL Workbench (recommended).
- Git.

### SQL Files

| File                  | Description                                       |
| --------------------- | ------------------------------------------------- |
| `travora_queries.sql` | Creates the Travora database and required tables. |
| `sample_data.sql`     | Inserts 25 sample users and 30 sample trips.      |

### Step 1: Clone the Repository

```bash
git clone https://github.com/MOHIT-848/TRAVORA---TRIP-PLANNER
cd Travora---TRIP_PLANNER
```

Replace the repository URL with your actual GitHub repository URL.

### Step 2: Create the Database

1. Open MySQL Workbench.
2. Connect to your local MySQL Server.
3. Open `travora_queries.sql`.
4. Execute the complete SQL script.

This creates the `travora` database along with the required tables:

- `users`
- `trips`

### Step 3: Insert Sample Data

1. Open `sample_data.sql` in MySQL Workbench.
2. Execute the SQL script.

The sample dataset contains:

- 25 sample users.
- 30 sample trips.
- Multiple Indian travel destinations.
- Different travel budgets and trip details.
- User-trip relationships through foreign keys.

**Important:** Run `sample_data.sql` only once on a fresh database. Running it again may cause duplicate email errors and insert duplicate trips.

### Step 4: Verify the Database

Execute the following queries in MySQL Workbench:

```sql
USE travora;

SELECT COUNT(*) AS total_users
FROM users;

SELECT COUNT(*) AS total_trips
FROM trips;

SELECT * FROM users;

SELECT * FROM trips;
```

Expected results:

- Total users: 25
- Total trips: 30

### Database Notes

- Sample password values are placeholders and cannot be used for login.
- Use the application's registration functionality to create accounts with valid password hashes.
- Each developer should configure their own local MySQL database connection.
- GitHub stores the SQL scripts but does not execute them automatically.

## 🚀 Running the Project Locally

### Prerequisites

Make sure you have installed:

- Node.js and npm.
- Java Development Kit (JDK).
- MySQL Server.
- Git.

### 1. Start the Backend

1. Open the backend folder in your IDE.
2. Configure your MySQL database connection in `application.properties`.
3. Use your own local database username and password.
4. Start the Spring Boot application.

Example database configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/travora
spring.datasource.username=YOUR_MYSQL_USERNAME
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

Do not upload real database passwords or secret keys to GitHub.

### 2. Start the Frontend

Open a terminal inside the frontend directory.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🔐 Security Notes

- Passwords should be stored as secure hashes, not plain text.
- Never commit database passwords, API secrets, or private credentials.
- Keep sensitive configuration in environment variables or local configuration files.
- Sample user records are intended for testing and demonstration only.

## 📌 Future Scope

Travora can be further improved with:

- More comprehensive travel recommendations.
- Enhanced trip management.
- Additional destination information.
- Improved travel planning assistance.

## 👩‍💻 Project Information

**Project Name:** Travora – Your Virtual Travel Assistant

**Project Type:** Web Application

**Purpose:** To simplify and organize the travel planning experience through a centralized platform.

**Technologies:** React.js, Java, Spring Boot, MySQL, Leaflet, OpenStreetMap.

##


⭐ If you like this project, consider giving the repository a star!
