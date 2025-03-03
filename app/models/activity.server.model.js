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

  const params = [...Object.values(workout), user_id];

  db.run(sql, params, function (err) {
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

/**
 * * Deletes a specified workout
 * @param {Number} workout_id id of workout
 * @param {Function} done callback function
 */
const deleteWorkout = (workout_id, done) => {
  const sql = "DELETE FROM workouts WHERE workout_id = ?";

  db.run(sql, workout_id, function (err) {
    if (err) return done(err);
    return done(null);
  });
};

/**
 * * Adds a new weight recording to the database
 * @param {Object} workout the weight data to add
 * @param {Number} user_id the user id of the person adding the weight
 * @param {Function} done callback function
 */
const addWeight = (weight_data, user_id, done) => {
  const sql =
    "INSERT INTO weight_history (weight, recorded_at, user_id) VALUES (?,?,?)";

  const params = [...Object.values(weight_data), user_id];

  db.run(sql, params, function (err) {
    if (err) return done(err);
    return done(null, this.lastID);
  });
};

/**
 * * Gets all of the users recorded weight
 * @param {Number} user_id the user id of the persons weight history
 * @param {Object} params query parameters
 * @param {Function} done callback function
 */
const getWeightHistory = (user_id, params, done) => {
  let sql =
    "SELECT w.weight_id, w.weight, w.recorded_at " +
    "FROM weight_history w " +
    "WHERE w.user_id = ? " +
    "ORDER BY w.recorded_at DESC ";

  if (params.limit && params.limit >= 1 && params.limit <= 30) {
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
 * * Gets a single weight record
 * @param {Number} weight_id id of the weight record
 * @param {Function} done callback function
 */
const getSingleWeight = (weight_id, done) => {
  const sql =
    "SELECT w.weight, w.recorded_at " +
    "FROM weight_history w " +
    "WHERE w.weight_id = ?";

  db.get(sql, weight_id, function (err, row) {
    if (err) return done(err);
    if (!row) return done(404);
    return done(null, row);
  });
};

/**
 * * Updates the specified weight record
 * @param {Number} weight_id id of the weight record to update
 * @param {Object} weight_data new weight data
 * @param {Function} done callback function
 */
const updateWeight = (weight_id, weight_data, done) => {
  const sql =
    "UPDATE weight_history " +
    "SET weight = ?, recorded_at = ? " +
    "WHERE weight_id = ?";

  const params = [...Object.values(weight_data), weight_id];

  db.run(sql, params, function (err) {
    return done(err);
  });
};

/**
 * * Deletes a weight record with the given id
 * @param {Number} weight_id id of the weight record
 * @param {Function} done callback function
 */
const deleteWeight = (weight_id, done) => {
  const sql = "DELETE FROM weight_history WHERE weight_id = ?";

  db.run(sql, weight_id, function (err) {
    if (err) return done(err);
    return done(null);
  });
};

/**
 * * Adds a new step count to the database
 * @param {Object} workout the step data to add
 * @param {Number} user_id the user id of the person adding the steps
 * @param {Function} done callback function
 */
const addSteps = (steps_data, user_id, done) => {
  const sql =
    "INSERT INTO steps_history (step_count, recorded_at, user_id) VALUES (?,?,?)";

  const params = [...Object.values(steps_data), user_id];

  db.run(sql, params, function (err) {
    if (err) return done(err);
    return done(null, this.lastID);
  });
};

/**
 * * Gets the user's step history
 * @param {Number} user_id the user id of the persons workouts
 * @param {Object} params query parameters
 * @param {Function} done callback function
 */
const getStepsHistory = (user_id, params, done) => {
  let sql =
    "SELECT s.steps_id, s.step_count, s.recorded_at " +
    "FROM steps_history s " +
    "WHERE s.user_id = ? " +
    "ORDER BY s.recorded_at DESC ";

  if (params.limit && params.limit >= 1 && params.limit <= 30) {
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
 * * Gets a single steps record
 * @param {Number} steps_id the id of the steps record
 * @param {Function} done callback function
 */
const getSingleSteps = (steps_id, done) => {
  const sql =
    "SELECT s.step_count, s.recorded_at " +
    "FROM steps_history s " +
    "WHERE s.steps_id = ?";

  db.get(sql, steps_id, function (err, row) {
    if (err) return done(err);
    if (!row) return done(404);
    return done(null, row);
  });
};

/**
 * * Updates the specified steps record
 * @param {Number} steps_id id of the steps data to update
 * @param {Object} steps_data new steps data
 * @param {Function} done callback function
 */
const updateSteps = (steps_id, steps_data, done) => {
  const sql =
    "UPDATE steps_history " +
    "SET step_count = ?, recorded_at = ? " +
    "WHERE steps_id = ?";

  const params = [...Object.values(steps_data), steps_id];

  db.run(sql, params, function (err) {
    return done(err);
  });
};

/**
 * * Deletes a steps record with the given id
 * @param {Number} steps_id the id of the steps record
 * @param {Function} done callback function
 */
const deleteSteps = (steps_id, done) => {
  const sql = "DELETE FROM steps_history WHERE steps_id = ?";

  db.run(sql, steps_id, function (err) {
    if (err) return done(err);
    return done(null);
  });
};

module.exports = {
  addWorkout: addWorkout,
  getAllWorkouts: getAllWorkouts,
  getSingleWorkout: getSingleWorkout,
  updateWorkout: updateWorkout,
  deleteWorkout: deleteWorkout,
  addWeight: addWeight,
  getWeightHistory: getWeightHistory,
  getSingleWeight: getSingleWeight,
  updateWeight: updateWeight,
  deleteWeight: deleteWeight,
  addSteps: addSteps,
  getStepsHistory: getStepsHistory,
  getSingleSteps: getSingleSteps,
  updateSteps: updateSteps,
  deleteSteps: deleteSteps,
};
