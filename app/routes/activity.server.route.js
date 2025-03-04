const activityController = require("../controllers/activity.server.controller");
const auth = require("../lib/authentication");

module.exports = function (app) {
  // * get workout history - GET
  // * add workout - POST
  app
    .route("/api/activity/workouts")
    .post(auth.isAuthenticated, activityController.add_new_workout)
    .get(auth.isAuthenticated, activityController.get_all_workouts);

  // * get a single workout - GET
  // * update a workout - PUT
  app
    .route("/api/activity/workouts/:workoutID")
    .get(auth.isAuthenticated, activityController.get_workout)
    .put(auth.isAuthenticated, activityController.update_workout)
    .delete(auth.isAuthenticated, activityController.delete_workout);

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

  // * get daily goals - GET
  app
    .route("/api/activity/goals")
    .get(auth.isAuthenticated, activityController.get_daily_goals);

  // * update daily goal - PUT
  app
    .route("/api/activity/goals/:goalID")
    .put(auth.isAuthenticated, activityController.update_daily_goal);

  // * add daily progress - POST
  // * get daily progress - GET
  app
    .route("/api/activity/goals/:goalID/progress")
    .post(auth.isAuthenticated, activityController.add_new_daily_progress)
    .get(auth.isAuthenticated, activityController.get_daily_progress);
};
