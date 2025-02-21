const activityController = require("../controllers/activity.server.controller");
const auth = require("../lib/authentication");

module.exports = function (app) {
  // add routes here
  // get step history - GET {step_count, recorded_at}
  // add steps - POST {step_count, recorded_at}
  // get workout history - GET {workout_date, type, duration, calories_burned, intensity}
  // add workout - POST {workout_date, type, duration, calories_burned, intensity, user_id}
  app
    .route("/api/activity/workouts")
    .post(auth.isAuthenticated, activityController.add_new_workout) // * add isAuthenticated when user auth is set up
    .get(auth.isAuthenticated, activityController.get_all_workouts);

  app
    .route("/api/activity/workouts/:workoutID")
    .get(auth.isAuthenticated, activityController.get_workout);
  // get weight history - GET {weight, recorded_at}
  // add weight - POST {weight, recorded_at, user_id}
};
