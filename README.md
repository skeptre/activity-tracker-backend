# Activity Tracker API

The backend for [Activity Tracker](https://github.com/skeptre/activity-tracker-frontend), a cross-platform step tracker built as a Year 2 team project at Manchester Metropolitan University. It is a REST API in **Express** with a **SQLite** database, request validation with **Joi** and interactive docs with **Swagger**.

The mobile app uses it for accounts, workouts, weight history and daily goals. The web demo of the app runs without it, using local sample data.

## Run it locally

```bash
npm install
npm run dev        # starts the API on http://localhost:3333 with nodemon
```

Then open **http://localhost:3333/docs** for the Swagger UI.

Database helpers:

```bash
npm run wipe       # delete all rows, keep the tables
npm run clear      # drop all tables
```

## Endpoints

All routes sit under `/api`. Routes marked 🔒 need the token returned by login, sent in the `X-Authorization` header.

| Area | Method and path |
|---|---|
| Accounts | `POST /api/users` (sign up) · `DELETE /api/users` 🔒 · `POST /api/users/login` · `POST /api/users/logout` 🔒 |
| Profile | `GET` / `POST /api/profile` 🔒 · `GET` / `PATCH /api/profile/metrics` 🔒 |
| Workouts | `GET` / `POST /api/activity/workouts` 🔒 · `GET` / `PUT` / `DELETE /api/activity/workouts/:workoutID` 🔒 |
| Weight | `GET` / `POST /api/activity/weight` 🔒 · `GET` / `PUT` / `DELETE /api/activity/weight/:weightID` 🔒 |
| Daily goals | `GET /api/activity/goals` 🔒 · `PUT /api/activity/goals/:goalID` 🔒 · `GET` / `POST /api/activity/goals/:goalID/progress` 🔒 |

Full request and response shapes are in [`api-spec.md`](api-spec.md) and in the Swagger docs.

## Data model

SQLite tables: `users`, `body_metrics`, `daily_goals`, `daily_progress`, `weight_history` and `workouts`, created in [`database.js`](database.js).

## Project layout

```
server.js            Express app, middleware, Swagger at /docs
database.js          SQLite connection and table set-up
app/routes/          route definitions (users, profile, activity)
app/controllers/     request handling and Joi validation
app/models/          SQL queries
app/lib/             token authentication middleware
tests/               database reset and clear scripts
```

## Team project

Built by a student team for the Year 2 thematic project. This copy is maintained on my GitHub alongside the [redesigned frontend](https://github.com/skeptre/activity-tracker-frontend).
