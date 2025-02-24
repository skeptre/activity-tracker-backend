const activityController = require("../controllers/activity.server.controller");
const auth = require("../lib/authentication");

module.exports = function (app) {
  // add routes here

  // hacldkfd
  // fdaklhas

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
    .put(auth.isAuthenticated, activityController.update_workout)
    .delete(auth.isAuthenticated, activityController.delete_workout);

  // * get step history - GET {step_count, recorded_at}
  // * add steps - POST
  app
    .route("/api/activity/steps")
    .get(auth.isAuthenticated, activityController.get_steps_history)
    .post(auth.isAuthenticated, activityController.add_new_steps);

  // * get single steps - GET
  // * update steps - PUT
  // * delete steps data - DELETE
  app
    .route("/api/activity/steps/:stepsID")
    .get(activityController.get_one_steps)
    .put(auth.isAuthenticated, activityController.update_steps)
    .delete(auth.isAuthenticated, activityController.delete_steps);

  // * get weight history - GET {weight, recorded_at}
  // * add weight - POST {weight, recorded_at, user_id}
  app
    .route("/api/activity/weight")
    .post(auth.isAuthenticated, activityController.add_new_weight)
    .get(auth.isAuthenticated, activityController.get_weight_history);

  // * get one weight - GET
  // * update weight - PUT
  // * delete weight - DELETE
  app
    .route("/api/activity/weight/:weightID")
    .get(auth.isAuthenticated, activityController.get_one_weight)
    .put(auth.isAuthenticated, activityController.update_weight)
    .delete(auth.isAuthenticated, activityController.delete_weight);
};
