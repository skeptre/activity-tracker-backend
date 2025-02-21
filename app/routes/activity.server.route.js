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
    .put(auth.isAuthenticated, activityController.update_workout);

  // todo get step history - GET {step_count, recorded_at}
  // todo add steps - POST {step_count, recorded_at}

  // * get weight history - GET {weight, recorded_at}
  // * add weight - POST {weight, recorded_at, user_id}
  app
    .route("/api/activity/weight")
    .post(auth.isAuthenticated, activityController.add_new_weight)
    .get(auth.isAuthenticated, activityController.get_weight_history);

  // * get one weight - GET
  // * delete weight - DELETE
  app
    .route("/api/activity/weight/:weightID")
    .get(auth.isAuthenticated, activityController.get_one_weight)
    .delete(auth.isAuthenticated, activityController.delete_weight);
};
