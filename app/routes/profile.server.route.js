// profile.server.route.js
const profileController = require("../controllers/profile.server.controller");
const auth = require("../lib/authentication");

module.exports = function (app) {
    app.route("/api/profile")
        .get(auth.isAuthenticated, profileController.getProfile)
        .post(auth.isAuthenticated, profileController.updateProfile);

    app.route("/api/profile/metrics")
        .get(auth.isAuthenticated, profileController.getMetrics)
        .patch(auth.isAuthenticated, profileController.updateMetrics);
};
