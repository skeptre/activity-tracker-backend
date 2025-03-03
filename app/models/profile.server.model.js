const db = require("../../database");

const addStepGoal = (target_value, user_id, done) => {
  const sql = "INSERT INTO step_goal (user_id, target_value) VALUES (?,?)";

  console.log(user_id);
  console.log(target_value);

  db.run(sql, [user_id, target_value], function (err) {
    if (err) return done(err);
    return done(null, this.lastID);
  });
};

const getStepGoal = (user_id, done) => {
  const sql =
    "SELECT g.target_value " + "FROM step_goal g " + "WHERE g.user_id = ?";

  db.get(sql, user_id, function (err, row) {
    if (err) return done(err);
    if (!row) return done(404);
    return done(null, row);
  });
};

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
