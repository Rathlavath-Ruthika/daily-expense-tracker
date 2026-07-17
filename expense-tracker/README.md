# Daily Expense Tracker - Full Stack Project

A full-stack CRUD application to track daily expenses, built with:
- **Backend**: Spring Boot 3 + Spring Data JPA + H2 (in-memory database, no setup needed)
- **Frontend**: React 18 + Axios

## Features
- Create, Read, Update, Delete expenses
- Category tagging with color badges
- Total expense summary
- Form validation (both frontend and backend)
- Clean, responsive UI

---

## Project Structure
```
expense-tracker/
├── backend/     -> Spring Boot REST API
└── frontend/    -> React UI
```

---

## How to Run

### 1) Backend (Spring Boot)

Requirements: Java 17+ and Maven (or use an IDE like IntelliJ/Eclipse/VS Code with Spring Boot support)

```bash
cd backend
mvn spring-boot:run
```

The backend will start at: **http://localhost:8080**

- No database installation needed — it uses an in-memory H2 database that resets each restart.
- You can view the database directly in your browser at: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:expensedb`
  - Username: `sa`
  - Password: (leave blank)

**If using an IDE instead of Maven command line:** just import the `backend` folder as a Maven project and run `ExpenseTrackerApplication.java`.

### 2) Frontend (React)

Requirements: Node.js 16+ and npm

```bash
cd frontend
npm install
npm start
```

The frontend will start at: **http://localhost:3000** and will automatically open in your browser.

> Make sure the backend is running FIRST (on port 8080), then start the frontend.

---

## API Endpoints (Backend)

| Method | Endpoint                | Description                |
|--------|--------------------------|-----------------------------|
| GET    | /api/expenses            | Get all expenses            |
| GET    | /api/expenses/{id}       | Get a single expense by ID  |
| POST   | /api/expenses            | Create a new expense        |
| PUT    | /api/expenses/{id}       | Update an existing expense  |
| DELETE | /api/expenses/{id}       | Delete an expense           |
| GET    | /api/expenses/total      | Get total of all expenses   |

### Sample POST body
```json
{
  "title": "Grocery Shopping",
  "category": "Food",
  "amount": 450.50,
  "date": "2026-07-17",
  "description": "Weekly groceries"
}
```

---

## Troubleshooting

**"Could not connect to backend" error on the React page**
→ The Spring Boot server isn't running, or isn't on port 8080. Start it first with `mvn spring-boot:run`.

**CORS errors in browser console**
→ Make sure the frontend is running on `http://localhost:3000` exactly (already configured in `CorsConfig.java`). If you run frontend on a different port, update `allowedOrigins` in `backend/src/main/java/com/expensetracker/config/CorsConfig.java`.

**Port 8080 already in use**
→ Change `server.port` in `backend/src/main/resources/application.properties`, and update `BASE_URL` in `frontend/src/services/ExpenseService.js` accordingly.

**`mvn` command not found**
→ Install Maven, or simply open the `backend` folder in IntelliJ IDEA / Spring Tool Suite / VS Code (with Java extensions) and run the app from there — Maven comes bundled with most IDEs.

---

## For Your Internship Demo

1. Start backend → confirm you see "Started ExpenseTrackerApplication" in the console
2. Start frontend → browser opens automatically to localhost:3000
3. Add a couple of expenses live to show CREATE
4. Click Edit on one to show UPDATE
5. Click Delete on one to show DELETE
6. Point out the total summary card updating in real time

Good luck with your presentation! 🚀
