const userModel = require("../models/user.server.model");

const isAuthenticated = function (req, res, next) {
  // implement
  next();
};

module.exports = {
  isAuthenticated: isAuthenticated,
};
