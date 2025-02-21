const userModel = require("../models/user.server.model");

const isAuthenticated = function (req, res, next) {
  // implement
  req.user_id = 1;
  next();
};

module.exports = {
  isAuthenticated: isAuthenticated,
};
