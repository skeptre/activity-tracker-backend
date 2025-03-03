const users = require("../controllers/user.server.controller");
const auth = require("../lib/authentication");

module.exports = function (app) {
  app
    .route("/api/users")
    .post(users.create_account)
    .delete(auth.isAuthenticated, users.delete_account);

  app.route("/api/users/login").post(users.login);

  app.route("/api/users/logout").post(auth.isAuthenticated, users.logout);
};
