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
  checkIfWorkoutExists(workout_id, (err, row) => {
    if (err) return done(err);
    if (!row) return done(404);

    const sql =
      "UPDATE workouts " +
      "SET workout_date = ?, type = ?, duration = ?, calories_burned = ?, intensity = ? " +
      "WHERE workout_id = ?";

    const params = [...Object.values(workout), workout_id];

    db.run(sql, params, function (err) {
      if (err) return done(err);
      return done(null, { changes: this.changes });
    });
  });
};

const checkIfWorkoutExists = (workout_id, done) => {
  const sql = "SELECT * FROM workouts WHERE workout_id = ?";

  db.get(sql, workout_id, function (err, row) {
    if (err) return done(err);
    return done(null, row);
  });
};

/**
 * * Deletes a specified workout
 * @param {Number} workout_id id of workout
 * @param {Function} done callback function
 */
const deleteWorkout = (workout_id, done) => {
  checkIfWorkoutExists(workout_id, (err, row) => {
    if (err) return done(err);
    if (!row) return done(404);

    const sql = "DELETE FROM workouts WHERE workout_id = ?";

    db.run(sql, workout_id, function (err) {
      if (err) return done(err);
      return done(null);
    });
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
  checkIfWeightExists(weight_id, (err, row) => {
    if (err) return done(err);
    if (!row) return done(404);

    const sql =
      "UPDATE weight_history " +
      "SET weight = ?, recorded_at = ? " +
      "WHERE weight_id = ?";

    const params = [...Object.values(weight_data), weight_id];

    db.run(sql, params, function (err) {
      if (err) return done(err);
      return done(null, { changes: this.changes });
    });
  });
};

const checkIfWeightExists = (weight_id, done) => {
  const sql = "SELECT * FROM weight_history WHERE weight_id = ?";

  db.get(sql, weight_id, function (err, row) {
    if (err) return done(err);
    return done(null, row);
  });
};

/**
 * * Deletes a weight record with the given id
 * @param {Number} weight_id id of the weight record
 * @param {Function} done callback function
 */
const deleteWeight = (weight_id, done) => {
  checkIfWeightExists(weight_id, (err, row) => {
    if (err) return done(err);
    if (!row) return done(404);
    const sql = "DELETE FROM weight_history WHERE weight_id = ?";

    db.run(sql, weight_id, function (err) {
      if (err) return done(err);
      return done(null);
    });
  });
};

/**
 * * Adds a new daily goal to the database
 * @param {Object} goal_data the step data to add
 * @param {Number} user_id the user id of the person adding the steps
 * @param {Function} done callback function
 */
const addDailyGoal = (goal_data, user_id, done) => {
  const sql =
    "INSERT INTO daily_goals (user_id, goal_type, target_value, recorded_at) VALUES (?,?,?,?)";

  const params = [user_id, ...Object.values(goal_data)];

  db.run(sql, params, function (err) {
    if (err) {
      console.log(err);
      return done(err);
    }
    return done(null, this.lastID);
  });
};

/**
 * * Gets all of the users daily goals
 * @param {Number} user_id the user id of the person requesting their daily goals
 * @param {Function} done callback function
 */
const getDailyGoals = (user_id, done) => {
  const sql =
    "SELECT goal_id, goal_type, target_value, recorded_at " +
    "FROM daily_goals WHERE user_id = ?";

  db.all(sql, user_id, function (err, rows) {
    if (err) return done(err);
    return done(null, rows);
  });
};

const getDailyGoalTargetValue = (goal_id, done) => {
  const sql = "SELECT target_value FROM daily_goals WHERE goal_id = ?";

  db.get(sql, goal_id, function (err, row) {
    if (err) return done(err);
    if (!row) return done(404);
    return done(null, row.target_value);
  });
};

/**
 * * Updates the specified daily goal
 * @param {Number} goal_id the id of the goal to update
 * @param {Object} goal_data the new goal data
 * @param {Function} done callback function
 */
const updateDailyGoal = (goal_id, goal_data, done) => {
  checkIfGoalExists(goal_id, (err, row) => {
    if (err) return done(err);
    if (!row) return done(404);

    const sql =
      "UPDATE daily_goals " +
      "SET target_value = ?, recorded_at = ? " +
      "WHERE goal_id = ?";

    const params = [...Object.values(goal_data), goal_id];

    db.run(sql, params, function (err) {
      return done(err);
    });
  });
};

const checkIfGoalExists = (goal_id, done) => {
  const sql = "SELECT * FROM daily_goals WHERE goal_id = ?";

  db.get(sql, goal_id, function (err, row) {
    if (err) return done(err);
    return done(null, row);
  });
};

/**
 * * Adds a new daily progress record to the database
 * @param {Object} progress_data the progress data to add
 * @param {Number} goal_id the id of the goal the progress is for
 * @param {Function} done callback function
 */
const addDailyProgress = (progress_data, goal_id, done) => {
  getDailyGoalTargetValue(goal_id, (err, target_value) => {
    if (err) return done(err);
    let status;
    if (progress_data.progress_value < target_value) {
      status = "incomplete";
    } else {
      status = "completed";
    }

    const sql =
      "INSERT INTO daily_progress (goal_id, progress_value, status, recorded_at) VALUES (?,?,?,?)";

    const params = [
      goal_id,
      progress_data.progress_value,
      status,
      progress_data.recorded_at,
    ];

    db.run(sql, params, function (err) {
      if (err) return done(err);
      return done(null, this.lastID);
    });
  });
};

/**
 * * Gets the daily progress for a user
 * @param {Number} user_id the id of the user to get the daily progress for
 * @param {Function} done callback function
 */
const getDailyProgress = (goal_id, user_id, dateParam, done) => {
  checkIfGoalExists(goal_id, (err, row) => {
    if (err) return done(err);
    if (!row) return done(404);

    const sql =
      "SELECT dp.progress_value, dp.status, dp.recorded_at, dg.target_value " +
      "FROM daily_goals dg " +
      "LEFT JOIN daily_progress dp ON dg.goal_id = dp.goal_id " +
      "WHERE dg.user_id = ? AND DATE(DATETIME(dp.recorded_at, 'unixepoch')) = ? " +
      "ORDER BY dp.recorded_at DESC";

    db.all(sql, [user_id, dateParam], function (err, rows) {
      if (err) return done(err);
      return done(null, rows);
    });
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
  addDailyGoal: addDailyGoal,
  getDailyGoals: getDailyGoals,
  updateDailyGoal: updateDailyGoal,
  addDailyProgress: addDailyProgress,
  getDailyProgress: getDailyProgress,
};
