const activityController = require("../controller/activity.server.controller");

module.exports = function (app) {
  // add routes here
  // get step history - GET {step_count, recorded_at}
  // add steps - POST {step_count, recorded_at}
  // get workout history - GET {workout_date, type, duration, calories_burned, intensity}
  // add workout - POST {workout_date, type, duration, calories_burned, intensity, user_id}
  // get weight history - GET {weight, recorded_at}
  // add weight - POST {weight, recorded_at, user_id}
};
