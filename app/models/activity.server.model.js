const db = require("../../database");

/**
 * * Adds a new workout to the database
 * @param {Object} workout the workout data to add
 * @param {Number} user_id the user id of the person adding the workout
 * @param {Function} done callback function
 */
const addWorkout = (workout, user_id, done) => {
  const sql =
    "INSERT INTO workouts (workout_date, type, duration, calories_burned, intensity, user_id) VALUES (?,?,?,?,?,?)";

  const values = [
    workout.workout_date,
    workout.type,
    workout.duration,
    workout.calories_burned,
    workout.intensity,
    user_id,
  ];

  db.run(sql, values, function (err) {
    if (err) return done(err);
    return done(null, this.lastID);
  });
};

/**
 * * Gets all of the users workouts
 * @param {Number} user_id the user id of the persons workouts
 * @param {Object} params query parameters
 * @param {Function} done callback function
 */
const getAllWorkouts = (user_id, params, done) => {
  let sql =
    "SELECT w.workout_id, w.workout_date, w.type, w.duration, w.calories_burned, w.intensity " +
    "FROM workouts w " +
    "WHERE w.user_id = ? " +
    "ORDER BY w.workout_date DESC ";

  if (params.limit && params.limit >= 1 && params.limit <= 40) {
    sql += "LIMIT " + params.limit;
  } else {
    sql += "LIMIT 10";
  }

  if (params.offset && params.offset > 0) {
    sql += " OFFSET " + params.offset;
  } else {
    sql += " OFFSET 0";
  }

  db.all(sql, user_id, function (err, rows) {
    if (err) return done(err);
    return done(null, rows);
  });
};

/**
 * * Gets a single workout
 * @param {Number} workout_id the id of the workout
 * @param {Function} done callback function
 */
const getSingleWorkout = (workout_id, done) => {
  const sql =
    "SELECT w.workout_date, w.type, w.duration, w.calories_burned, w.intensity " +
    "FROM workouts w " +
    "WHERE w.workout_id = ?";

  db.get(sql, workout_id, function (err, row) {
    if (err) return done(err);
    if (!row) return done(404);
    return done(null, row);
  });
};

/**
 * * Updates a specified workout
 * @param {Number} workout_id id of workout to be updated
 * @param {Object} workout new workout data
 * @param {Function} done callback function
 */
const updateWorkout = (workout_id, workout, done) => {
  const sql =
    "UPDATE workouts " +
    "SET workout_date = ?, type = ?, duration = ?, calories_burned = ?, intensity = ? " +
    "WHERE workout_id = ?";

  const params = [...Object.values(workout), workout_id];

  db.run(sql, params, function (err) {
    return done(err);
  });
};

module.exports = {
  addWorkout: addWorkout,
  getAllWorkouts: getAllWorkouts,
  getSingleWorkout: getSingleWorkout,
  updateWorkout: updateWorkout,
};
