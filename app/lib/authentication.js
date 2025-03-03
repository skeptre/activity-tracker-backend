const usersModel = require("../models/user.server.model");

const isAuthenticated = function (req, res, next) {
  let token = req.get("X-Authorization");

  console.log("Received token:", token);

  usersModel.get_id_from_token(token, (err, id) => {
    if (err || id === null) {
      return res.status(401).json({ error_message: "Unauthorized" });
    }
    req.user_id = id;
    next();
  });
};

module.exports = {
  isAuthenticated: isAuthenticated,
};
