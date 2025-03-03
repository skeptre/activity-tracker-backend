const profileModel = require("../models/profile.server.model");
const Joi = require("joi");

const goal_schema = Joi.object({
  target_value: Joi.number().min(0).required(),
});

/**
 * * Creates a step goal for the user
 * @param {Object} req request
 * @param {Object} res response
 * @returns 400 if the body is invalid
 * @returns 409 if the account already has a step goal made
 * @returns 500 if an unexpected error occurs
 * @returns 201 if the goal was created
 */
const create_step_goal = (req, res) => {
  const { error } = goal_schema.validate(req.body);
  if (error)
    return res.status(400).json({ error_message: error.details[0].message });

  profileModel.getStepGoal(req.user_id, (err, result) => {
    if (err) return res.status(500).json({ error_message: err });
    if (result)
      return res.status(409).json({
        error_message:
          "Step goal already exists for this account, try updating it instead.",
      });

    profileModel.addStepGoal(req.body.target_value, req.user_id, (err, id) => {
      if (err) return res.status(500).json({ error_message: err });
      return res.status(201).json({ message: "success", goal_id: id });
    });
  });
};

/**
 * * Gets the user's step goal
 * @param {Object} req request
 * @param {Object} res response
 * @returns 404 if the goal wasn't found
 * @returns 500 if an unexpected error occurs
 * @returns 200 and the result if successful
 */
const get_goal = (req, res) => {
  profileModel.getStepGoal(req.user_id, (err, result) => {
    if (err == 404)
      return res.status(404).json({ error_message: "Step goal not found" });
    if (err) return res.status(500).json({ error_message: err });
    return res.status(200).json(result);
  });
};

/**
 * * Updates the user's step goal
 * @param {Object} req request
 * @param {Object} res response
 * @returns 400 if the body is invalid
 * @returns 404 if the goal wasn't found
 * @returns 500 if an unexpected error occurs
 * @returns 200 if successfully updated
 */
const update_goal = (req, res) => {
  const { error } = goal_schema.validate(req.body);
  if (error)
    return res.status(400).json({ error_message: error.details[0].message });

  profileModel.getStepGoal(req.user_id, (err, result) => {
    if (err == 404)
      return res.status(404).json({ error_message: "Step goal not found" });
    if (err) return res.status(500).json({ error_message: err });

    profileModel.updateStepGoal(req.body.target_value, req.user_id, (err) => {
      if (err) return res.status(500).json({ error_message: err });
      return res.status(200).json({ message: "step goal updated" });
    });
  });
};

module.exports = {
  create_step_goal: create_step_goal,
  get_goal: get_goal,
  update_goal: update_goal,
};
