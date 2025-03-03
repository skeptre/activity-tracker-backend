const db = require("../../database");

/**
 * * Creates a step goal
 * @param {Number} target_value the target step value
 * @param {Number} user_id the id of the user
 * @param {Function} done callback function
 */
const addStepGoal = (target_value, user_id, done) => {
  const sql = "INSERT INTO step_goal (user_id, target_value) VALUES (?,?)";

  console.log(user_id);
  console.log(target_value);

  db.run(sql, [user_id, target_value], function (err) {
    if (err) return done(err);
    return done(null, this.lastID);
  });
};

/**
 * * Gets the user's step goal
 * @param {Number} user_id the id of the user
 * @param {Function} done callback function
 */
const getStepGoal = (user_id, done) => {
  const sql =
    "SELECT g.target_value " + "FROM step_goal g " + "WHERE g.user_id = ?";

  db.get(sql, user_id, function (err, row) {
    if (err) return done(err);
    if (!row) return done(404);
    return done(null, row);
  });
};

/**
 * * Updates the user's step goal
 * @param {Number} steps_id the id of the user
 * @param {Function} done callback function
 */
const updateStepGoal = (target_value, user_id, done) => {
  const sql =
    "UPDATE step_goal " + "SET target_value = ? " + "WHERE goal_id = ?";

  db.run(sql, [target_value, user_id], function (err) {
    return done(err);
  });
};

module.exports = {
  addStepGoal: addStepGoal,
  getStepGoal: getStepGoal,
  updateStepGoal: updateStepGoal,
};
