const profileController = require("../controllers/profile.server.controller");
const auth = require("../lib/authentication");

module.exports = function (app) {
  // add routes here

  // * create step goal - POST
  // * get step goal - GET
  // * update step goal - PUT
  app
    .route("/api/profile/goals/step")
    .post(auth.isAuthenticated, profileController.create_step_goal)
    .get(auth.isAuthenticated, profileController.get_goal)
    .put(auth.isAuthenticated, profileController.update_goal);

  // todo get profile - GET {name, email, creation_date}
  // todo update profile - POST {name, email, password}
  // todo get metrics - GET {age, height}
  // todo update metrics - PATCH {age, height, last_updated}
};
