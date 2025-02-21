const activityController = require("../controllers/activity.server.controller");
const auth = require("../lib/authentication");

module.exports = function (app) {
  // add routes here

  // * get workout history - GET
  // * add workout - POST
  app
    .route("/api/activity/workouts")
    .post(auth.isAuthenticated, activityController.add_new_workout) // * add isAuthenticated when user auth is set up
    .get(auth.isAuthenticated, activityController.get_all_workouts);

  // * get a single workout - GET
  // * update a workout - PUT
  app
    .route("/api/activity/workouts/:workoutID")
    .get(auth.isAuthenticated, activityController.get_workout)
    .put(activityController.update_workout);

  // todo get step history - GET {step_count, recorded_at}
  // todo add steps - POST {step_count, recorded_at}
  // todo get weight history - GET {weight, recorded_at}
  // todo add weight - POST {weight, recorded_at, user_id}
};
