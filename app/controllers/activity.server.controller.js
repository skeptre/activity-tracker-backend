const activityModel = require("../models/activity.server.model");
const Joi = require("joi");

const workout_schema = Joi.object({
  workout_date: Joi.number().min(0).required(),
  type: Joi.string().max(100).required(),
  duration: Joi.number().min(0).required(), // minutes
  calories_burned: Joi.number().min(0).required(),
  intensity: Joi.number().min(0).max(3).required(),
});

const weight_schema = Joi.object({
  weight: Joi.number().min(0).required(), // stored in pounds
  recorded_at: Joi.number().min(0).required(),
});

const daily_goal_schema = Joi.object({
  target_value: Joi.number().min(0).required(),
  recorded_at: Joi.date().required(),
});

const daily_progress_schema = Joi.object({
  progress_value: Joi.number().min(0).required(),
  recorded_at: Joi.date().required(),
});

/**
 * * Creates a new workout with the user's id
 * @param {Object} req request
 * @param {Object} res response
 * @returns 400 if the body is invalid
 * @returns 500 if an unexpected error occurs
 * @returns 201 if the workout was added successfully
 */
const add_new_workout = (req, res) => {
  const { error } = workout_schema.validate(req.body);
  if (error)
    return res.status(400).json({ error_message: error.details[0].message });

  activityModel.addWorkout(req.body, req.user_id, (err, id) => {
    if (err) return res.status(500).json({ error_message: err });
    return res.status(201).json({
      message: "success",
      workout_id: id,
    });
  });
};

/**
 * * Retrieves all the user's workouts
 * @param {Object} req request
 * @param {Object} res response
 * @returns 500 if an unexpected error occurs
 * @returns 200 and the results if successful
 */
const get_all_workouts = (req, res) => {
  if (!validateQueryParams(req))
    return res.status(400).json({ error_message: "parameters are not valid" });

  activityModel.getAllWorkouts(req.user_id, req.query, (err, results) => {
    if (err) return res.status(500).json({ error_message: err });
    return res.status(200).json(results);
  });
};

/**
 * * Retrieves a single workout
 * @param {Object} req request
 * @param {Object} res response
 * @returns 500 if an unexpected error occurs
 * @returns 404 if the workout wasn't found
 * @returns 200 and the result if successful
 */
const get_workout = (req, res) => {
  const workoutID = parseInt(req.params.workoutID);

  activityModel.getSingleWorkout(workoutID, (err, result) => {
    if (err == 404)
      return res.status(404).json({ error_message: "Workout not found" });
    if (err) return res.status(500).json({ error_message: err });
    return res.status(200).json(result);
  });
};

/**
 * * Updates a workout
 * @param {Object} req request
 * @param {Object} res response
 * @returns 400 if the body is invalid
 * @returns 404 if the workout wasn't found
 * @returns 500 if an unexpected error occurs
 * @returns 200 if the workout was updated
 */
const update_workout = (req, res) => {
  const { error } = workout_schema.validate(req.body);
  if (error)
    return res.status(400).json({ error_message: error.details[0].message });

  const workoutID = parseInt(req.params.workoutID);

  activityModel.updateWorkout(workoutID, req.body, (err) => {
    if (err === 404)
      return res.status(404).json({ error_message: "workout not found" });
    if (err) return res.status(500).json({ error_message: err });
    return res.status(200).json({ message: "workout updated" });
  });
};

/**
 * * Deletes a workout
 * @param {Object} req request
 * @param {Object} res response
 * @returns 404 if the record was not found
 * @returns 500 if an unexpected error occurs
 * @returns 200 if the record was deleted
 */
const delete_workout = (req, res) => {
  const workoutID = parseInt(req.params.workoutID);

  activityModel.getSingleWorkout(workoutID, (err, result) => {
    if (err == 404)
      return res.status(404).json({ error_message: "workout not found" });
    if (err) return res.status(500).json({ error_message: err });

    activityModel.deleteWorkout(workoutID, (err) => {
      if (err) return res.status(500).json({ error_message: err });
      return res.status(200).json({ message: "workout deleted" });
    });
  });
};

/**
 * * Creates a new weight record with the user's id
 * @param {Object} req request
 * @param {Object} res response
 * @returns 400 if invalid body was sent
 * @returns 500 if an unexpected error occurs
 * @returns 201 if the workout was added successfully
 */
const add_new_weight = (req, res) => {
  const { error } = weight_schema.validate(req.body);
  if (error)
    return res.status(400).json({ error_message: error.details[0].message });

  activityModel.addWeight(req.body, req.user_id, (err, id) => {
    if (err) return res.status(500).json({ error_message: err });
    return res.status(201).json({ message: "success", weight_id: id });
  });
};

/**
 * * Retrieves all recorded user weight's
 * @param {Object} req request
 * @param {Object} res response
 * @returns 400 if query params are invalid
 * @returns 500 if an unexpected error occurs
 * @returns 200 and the results if successful
 */
const get_weight_history = (req, res) => {
  if (!validateQueryParams(req))
    return res.status(400).json({ error_message: "parameters are not valid" });

  activityModel.getWeightHistory(req.user_id, req.query, (err, results) => {
    if (err) return res.status(500).json({ error_message: err });
    return res.status(200).json(results);
  });
};

/**
 * * Retrieves one user recorded weight
 * @param {Object} req request
 * @param {Object} res response
 * @returns 404 if the record was not found
 * @returns 500 if an unexpected error occurs
 * @returns 200 and the result if successful
 */
const get_one_weight = (req, res) => {
  const weightID = parseInt(req.params.weightID);

  activityModel.getSingleWeight(weightID, (err, result) => {
    if (err == 404)
      return res.status(404).json({ error_message: "Weight record not found" });
    if (err) return res.status(500).json({ error_message: err });
    return res.status(200).json(result);
  });
};

/**
 * * Deletes a weight record
 * @param {Object} req request
 * @param {Object} res response
 * @returns 404 if the record was not found
 * @returns 500 if an unexpected error occurs
 * @returns 200 if the record was deleted
 */
const delete_weight = (req, res) => {
  const weightID = parseInt(req.params.weightID);

  activityModel.getSingleWeight(weightID, (err, result) => {
    if (err == 404)
      return res.status(404).json({ error_message: "weight record not found" });
    if (err) return res.status(500).json({ error_message: err });

    activityModel.deleteWeight(weightID, (err) => {
      if (err) return res.status(500).json({ error_message: err });
      return res.status(200).json({ message: "weight record deleted" });
    });
  });
};

/**
 * * Updates a weight
 * @param {Object} req request
 * @param {Object} res response
 * @returns 404 if the workout wasn't found
 * @returns 500 if an unexpected error occurs
 * @returns 200 if the workout was updated
 */
const update_weight = (req, res) => {
  const { error } = weight_schema.validate(req.body);
  if (error)
    return res.status(400).json({ error_message: error.details[0].message });

  const weightID = parseInt(req.params.weightID);

  activityModel.updateWeight(weightID, req.body, (err) => {
    if (err === 404)
      return res.status(404).json({ error_message: "weight not found" });
    if (err) return res.status(500).json({ error_message: err });
    return res.status(200).json({ message: "weight record updated" });
  });
};

/**
 * * Retrieves all recorded user daily goals
 * @param {Object} req request
 * @param {Object} res response
 * @returns 500 if an unexpected error occurs
 * @returns 200 and the results if successful
 */
const get_daily_goals = (req, res) => {
  activityModel.getDailyGoals(req.user_id, (err, results) => {
    if (err) return res.status(500).json({ error_message: err });
    return res.status(200).json(results);
  });
};

/**
 * * Updates a daily goal
 * @param {Object} req request
 * @param {Object} res response
 * @returns 500 if an unexpected error occurs
 * @returns 200 if the workout was updated
 */
const update_daily_goal = (req, res) => {
  const { error } = daily_goal_schema.validate(req.body);
  if (error)
    return res.status(400).json({ error_message: error.details[0].message });

  const goalID = parseInt(req.params.goalID);

  activityModel.updateDailyGoal(goalID, req.body, (err) => {
    if (err === 404)
      return res.status(404).json({ error_message: "goal not found" });
    if (err) return res.status(500).json({ error_message: err });
    return res.status(200).json({ message: "goal updated" });
  });
};

/**
 * * Creates a new progress record
 * @param {Object} req request
 * @param {Object} res response
 * @returns 400 if invalid body was sent
 * @returns 500 if an unexpected error occurs
 * @returns 201 if the workout was added successfully
 */
const add_new_daily_progress = (req, res) => {
  const { error } = daily_progress_schema.validate(req.body);
  if (error)
    return res.status(400).json({ error_message: error.details[0].message });

  const goalID = parseInt(req.params.goalID);

  activityModel.addDailyProgress(req.body, goalID, (err, id) => {
    if (err === 404)
      return res.status(404).json({ error_message: "goal not found" });
    if (err) return res.status(500).json({ error_message: err });
    return res.status(201).json({ message: "success", progress_id: id });
  });
};

/**
 * * Retrieves daily progress for a user
 * @param {Object} req request
 * @param {Object} res response
 * @returns 400 if the date query param is missing
 * @returns 500 if an unexpected error occurs
 * @returns 200 and the result if successful
 */
const get_daily_progress = (req, res) => {
  const dateParam = req.query.date ? parseInt(req.query.date) : null;

  if (!dateParam)
    return res.status(400).json({ error_message: "date is required" });

  const date = new Date(dateParam * 1000);
  const formattedDate = date.toISOString().split("T")[0];

  console.log(formattedDate);

  activityModel.getDailyProgress(req.user_id, formattedDate, (err, result) => {
    if (err) return res.status(500).json({ error_message: err });
    return res.status(200).json(result);
  });
};

/**
 * * Validates query parameters
 * @param {Object} req request
 * @returns true if the query params are valid
 */
const validateQueryParams = (req) => {
  let valid = true;

  if (req.query.limit) {
    if (
      typeof req.query.limit != "number" &&
      (req.query.limit < 0 || req.query.limit > 100)
    ) {
      valid = false;
    }
  }

  if (req.query.offset) {
    if (typeof req.query.offset != "number" && req.query.limit < 0) {
      valid = false;
    }
  }

  return valid;
};

module.exports = {
  add_new_workout: add_new_workout,
  get_all_workouts: get_all_workouts,
  get_workout: get_workout,
  update_workout: update_workout,
  delete_workout: delete_workout,
  add_new_weight: add_new_weight,
  get_weight_history: get_weight_history,
  get_one_weight: get_one_weight,
  delete_weight: delete_weight,
  update_weight: update_weight,
  get_daily_goals: get_daily_goals,
  update_daily_goal: update_daily_goal,
  add_new_daily_progress: add_new_daily_progress,
  get_daily_progress: get_daily_progress,
};
