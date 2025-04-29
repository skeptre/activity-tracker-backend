const users = require("../models/user.server.model");
const activityModel = require("../models/activity.server.model");
const Joi = require("joi");

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,30}$/;

const validateUserData = (req) => {
  const schema = Joi.object({
    first_name: Joi.string().min(1).max(50).required(),
    last_name: Joi.string().min(1).max(50).required(),
    email: Joi.string().email().required(),
    password: Joi.string().pattern(passwordRegex).required().messages({
      "string.pattern.base":
        "Password must be 8-30 characters long and include at least one lowercase, one uppercase, one number, and one special character.",
    }),
  });
  return schema.validate(req.body);
};

const handleGoalCreation = (userId, res) => {
  const goals = [
    { goal_type: "step", target_value: 5000, recorded_at: Date.now() },
    { goal_type: "calories burned", target_value: 1800, recorded_at: Date.now() },
  ];

  activityModel.addDailyGoal(goals[0], userId, (err) => {
    if (err) return res.status(500).json({ error_message: err });

    activityModel.addDailyGoal(goals[1], userId, (err) => {
      if (err) return res.status(500).json({ error_message: err });

      return res.status(201).json({ user_id: userId });
    });
  });
};

const validateLoginData = (req) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().pattern(passwordRegex).required(),
  });
  return schema.validate(req.body);
};

const handleToken = (userId, res) => {
  users.get_token(userId, (err, token) => {
    if (err) {
      console.error("Get token error:", err);
      return res.sendStatus(500);
    }

    if (token) {
      return res.status(200).json({ user_id: userId, session_token: token });
    }

    users.set_token(userId, (err, newToken) => {
      if (err) {
        console.error("Set token error:", err);
        return res.sendStatus(500);
      }

      return res.status(200).json({ user_id: userId, session_token: newToken });
    });
  });
};

const getTokenFromHeader = (req) => req.get("X-Authorization");

const removeTokenAndRespond = (token, res) => {
  if (!token) return res.status(400).json({ error_message: "No token provided" });

  users.removetoken(token, (err) => {
    if (err) return res.sendStatus(500);
    return res.sendStatus(200);
  });
};

const getUserIdFromToken = (token, res, callback) => {
  if (!token) return res.status(401).json({ error_message: "Unauthorized" });

  users.get_id_from_token(token, (err, userId) => {
    if (err || !userId) {
      return res.status(401).json({ error_message: "Invalid token" });
    }
    callback(userId);
  });
};

const deleteUserAndRespond = (userId, res) => {
  users.deleteUser(userId, (err) => {
    if (err && err.code === 404) {
      return res.status(404).json({ error_message: "User not found" });
    }
    if (err) return res.sendStatus(500);

    return res.sendStatus(200);
  });
};

// CREATE ACCOUNT
const create_account = (req, res) => {
  const { error } = validateUserData(req);
  if (error) {
    return res.status(400).json({ error_message: error.details[0].message });
  }

  const user = { ...req.body };

  users.addUser(user, (err, userId) => {
    if (err) {
      const message =
        err.code === "SQLITE_CONSTRAINT"
          ? "Email already in use"
          : "Something went wrong";
      return res.status(400).json({ error_message: message });
    }

    handleGoalCreation(userId, res);
  });
};

// LOGIN
const login = (req, res) => {
  const { error } = validateLoginData(req);
  if (error) {
    return res.status(400).json({ error_message: error.details[0].message });
  }

  users.authenticateUser(req.body.email, req.body.password, (err, userId) => {
    if (err && err.code === 404) {
      return res.status(401).json({ error_message: "Invalid email/password" });
    }
    if (err) {
      console.error("Authentication error:", err);
      return res.sendStatus(500);
    }

    handleToken(userId, res);
  });
};

// LOGOUT
const logout = (req, res) => {
  const token = getTokenFromHeader(req);
  removeTokenAndRespond(token, res);
};

// DELETE ACCOUNT
const delete_account = (req, res) => {
  const token = getTokenFromHeader(req);
  getUserIdFromToken(token, res, (userId) => {
    deleteUserAndRespond(userId, res);
  });
};

module.exports = {
  create_account,
  login,
  logout,
  delete_account,
};