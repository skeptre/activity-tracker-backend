const sqlite3 = require("sqlite3").verbose();

const DBSOURCE = "db.sqlite";

let db = new sqlite3.Database(DBSOURCE, (err) => {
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
            first_name TEXT,
            last_name TEXT,
            email TEXT UNIQUE,
            password TEXT,
            salt TEXT,
            session_token TEXT,
            last_active DATE,
            creation_DATE DATE
        )`,
      (err) => {
        if (err) {
          console.log("Users table already created");
        } else {
          console.log("Users table created");
        }
      }
    );

    // activities table for step tracking
    db.run(
      `CREATE TABLE activities (
            activity_id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            steps INTEGER NOT NULL DEFAULT 0,
            date DATE NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(user_id),
            UNIQUE(user_id, date)
        )`,
      (err) => {
        if (err) {
          console.log("Activities table already created");
        } else {
          console.log("Activities table created");
          
          // Create indexes for better performance
          db.run(`CREATE INDEX idx_activities_user_date ON activities(user_id, date)`);
          db.run(`CREATE INDEX idx_activities_date_steps ON activities(date, steps DESC)`);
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
            last_upDATEd DATE,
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
            goal_type TEXT,
            target_value INTEGER,
            recorded_at DATE,
            FOREIGN KEY (user_id) REFERENCES users(user_id)
        )`,
      (err) => {
        if (err) {
          console.log("Step goal table already created");
        } else {
          console.log("Step goal table created");
        }
      }
    );

    // daily progress
    db.run(
      `CREATE TABLE daily_progress (
            progress_id INTEGER PRIMARY KEY AUTOINCREMENT,
            goal_id INTEGER,
            progress_value INTEGER,
            status TEXT,
            recorded_at DATE,
            FOREIGN KEY (goal_id) REFERENCES daily_goals(goal_id)
        )`,
      (err) => {
        if (err) {
          console.log("Step goal table already created");
        } else {
          console.log("Step goal table created");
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

    // workouts
    db.run(
      `CREATE TABLE workouts (
            workout_id INTEGER PRIMARY KEY AUTOINCREMENT,
            workout_DATE DATE,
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
