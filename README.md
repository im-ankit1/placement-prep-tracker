# Placement Prep Tracker

A small full-stack web application for organising campus placement preparation tasks.

## Features
- Add tasks and choose a subject category.
- View all tasks.
- Mark tasks completed or pending.
- Filter all, pending and completed tasks.
- Delete tasks.
- Dashboard shows total, completed, pending and progress percentage.
- Tasks are stored by the backend in a JSON file.

## Technologies
- HTML and CSS: frontend page and design.
- Browser JavaScript: handles user actions and sends HTTP requests.
- Node.js: runs the backend.
- Express.js: creates REST API routes.
- JSON file: simple server-side data storage.

## Run on your computer
1. Install Node.js (LTS version).
2. Extract this folder.
3. Open this folder in VS Code.
4. Open Terminal > New Terminal.
5. Run `npm install`.
6. Run `npm start`.
7. Open `http://localhost:3000` in Chrome.

Do not open `public/index.html` directly. Start the server and use the localhost address.

## API routes
- `GET /api/tasks` - get all tasks.
- `POST /api/tasks` - add a task.
- `PATCH /api/tasks/:id` - update completion status.
- `DELETE /api/tasks/:id` - delete a task.

## How it works
The browser JavaScript uses `fetch()` to send requests to the Express backend. The backend reads and writes `data/tasks.json`. The page refreshes its task list after each operation.

## Limitations
This is a beginner learning project. It has no login, user accounts, or hosted database. The JSON file is suitable for a small local demonstration, not a production multi-user application. Data is stored on the computer running the server.
