const sqlite3 = require("sqlite3").verbose();

const DBSOURCE = "db.sqlite";

// ! Change `:memory:` to DBSOURCE for production
let db = new sqlite3.Database(":memory:", (err) => {
  if (err) {
    console.log(err.message);
    throw err;
  } else {
    console.log("Connected to database");

    // create database table here

    // users table
    db.run(
      `CREATE TABLE users (
            user_id INTEGER PRIMARY KEY AUTOINCREMENT,
            first_name text,
            last_name text,
            email text UNIQUE,
            password text,
            salt text,
            session_token text,
            last_active date,
            creation_date date
        )`,
      (err) => {
        if (err) {
          console.log("Users table already created");
        } else {
          console.log("Users table created");
        }
      }
    );

    // body metrics
    db.run(
      `CREATE TABLE body_metrics (
            data_id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            age INTEGER,
            height DECIMAL(5, 2),
            last_updated DATE,
            FOREIGN KEY (user_id) REFERENCES users(user_id)
        )`,
      (err) => {
        if (err) {
          console.log("Body metrics table already created");
        } else {
          console.log("Body metrics table created");
        }
      }
    );

    // daily goals
    db.run(
      `CREATE TABLE daily_goals (
            goal_id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            type TEXT,
            target_value INTEGER,
            unit TEXT,
            achieved INTEGER,
            FOREIGN KEY (user_id) REFERENCES users(user_id)
        )`,
      (err) => {
        if (err) {
          console.log("Daily goals table already created");
        } else {
          console.log("Daily goals table created");
        }
      }
    );

    // weight history
    db.run(
      `CREATE TABLE weight_history (
            weight_id INTEGER PRIMARY KEY AUTOINCREMENT,
            weight DECIMAL(5, 2),
            recorded_at DATE,
            user_id INTEGER,
            FOREIGN KEY (user_id) REFERENCES users(user_id)
        )`,
      (err) => {
        if (err) {
          console.log("Weight history table already created");
        } else {
          console.log("Weight history table created");
        }
      }
    );

    // steps history
    db.run(
      `CREATE TABLE steps_history (
            steps_id INTEGER PRIMARY KEY AUTOINCREMENT,
            step_count INTEGER,
            recorded_at DATE,
            user_id INTEGER,
            FOREIGN KEY (user_id) REFERENCES users(user_id)
        )`,
      (err) => {
        if (err) {
          console.log("step history table already created");
        } else {
          console.log("step history table created");
        }
      }
    );

    // workouts
    db.run(
      `CREATE TABLE workouts (
            workout_id INTEGER PRIMARY KEY AUTOINCREMENT,
            workout_date DATE,
            type TEXT,
            duration INTEGER,
            calories_burned INTEGER,
            intensity INTEGER,
            user_id INTEGER,
            FOREIGN KEY (user_id) REFERENCES users(user_id)
        )`,
      (err) => {
        if (err) {
          console.log("workouts table already created");
        } else {
          console.log("workouts history table created");
        }
      }
    );
  }
});

module.exports = db;
