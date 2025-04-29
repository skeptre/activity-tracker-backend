const users = require("../models/user.server.model");
const activityModel = require("../models/activity.server.model");
const Joi = require("joi");

//CREATE ACCOUNT
const create_account = (req, res) => {
  const schema = Joi.object({
    first_name: Joi.string().required().min(1).max(50),
    last_name: Joi.string().required().min(1).max(50),
    email: Joi.string().email().required(),
    password: Joi.string()
      .required()
      .pattern(
        new RegExp(
          "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,30}$"
        )
      ),
  });

  const { error } = schema.validate(req.body);

  if (error) {
    return res.status(400).json({ error_message: error.details[0].message });
  }

  const user = Object.assign({}, req.body);

  users.addUser(user, (err, id) => {
    if (err) {
      if (err.code) {
        // Check specifically for database constraint error
        return res.status(400).json({ error_message: "Email already in use" });
      } else {
        console.log(err);
        return res.status(500).json({ error_message: "something went wrong" }); // General server error for other issues
      }
    } else {
      const step_goal_data = {
        goal_type: "step",
        target_value: 5000,
        recorded_at: Date.now(),
      };

      const calorie_goal_data = {
        goal_type: "calories burned",
        target_value: 1800,
        recorded_at: Date.now(),
      };

      activityModel.addDailyGoal(step_goal_data, id, (err, goal_id) => {
        if (err) return res.status(500).json({ error_message: err });

        activityModel.addDailyGoal(calorie_goal_data, id, (err, goal_id) => {
          if (err) return res.status(500).json({ error_message: err });
          return res.status(201).json({ user_id: id });
        });
      });
    }
  });
};

//LOGIN
const login = (req, res) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string()
      .required()
      .pattern(
        new RegExp(
          "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,30}$"
        )
      ),
  });

  const { error } = schema.validate(req.body);
  if (error)
    return res.status(400).send({ error_message: error.details[0].message });

  users.authenticateUser(req.body.email, req.body.password, (err, id) => {
    if (err && err === 404) {
      return res
        .status(401)
        .json({ error_message: "Invalid email/password supplied" });
    } else if (err) {
      console.log("Here" + err);
      return res.sendStatus(500);
    }

    users.get_token(id, (err, token) => {
      console.log(err);
      if (err) return res.sendStatus(500);
      console.log(token);

      if (token) {
        return res.status(200).json({ user_id: id, session_token: token });
      } else {
        users.set_token(id, (err, token) => {
          console.log("set token: " + err);
          if (err) return sendStatus(500);
          return res.status(200).json({ user_id: id, session_token: token });
        });
      }
    });
  });
};

//LOGOUT
const logout = (req, res) => {
  const token = req.get("X-Authorization");
  if (!token) return res.status(400).send("No token provided");

  users.removetoken(token, (err) => {
    if (err) return res.sendStatus(500);
    return res.sendStatus(200);
  });
};

//DELETE ACCOUNT
const delete_account = (req, res) => {
  const token = req.get("X-Authorization");

  if (!token) return res.status(401).json({ error_message: "Unauthorized" });

  users.get_id_from_token(token, (err, user_id) => {
    if (err || !user_id)
      return res.status(401).json({ error_message: "Invalid token" });

    users.deleteUser(user_id, (err) => {
      if (err && err.code === 404)
        return res.status(404).json({ error_message: "User not found" });
      if (err) return res.sendStatus(500);

      return res.sendStatus(200);
    });
  });
};

module.exports = {
  create_account: create_account,
  login: login,
  logout: logout,
  delete_account: delete_account,
};
