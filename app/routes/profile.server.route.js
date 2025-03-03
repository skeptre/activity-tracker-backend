const profileController = require("../controllers/profile.server.controller");
const auth = require("../lib/authentication");

module.exports = function (app) {
  // add routes here
  // get profile - GET {name, email, creation_date}
  app.route("/api/profile").get(auth.isAuthenticated);
  // update profile - POST {name, email, password}
  // get metrics - GET {age, height}
  // update metrics - PATCH {age, height, last_updated}
  // get goals - GET {type, target_value, unit, achieved}
  // add goal - POST {user_id, type, target_value, unit, achieved}
  // update goal - PATCH {target_value, unit, achieved}
};
