const activityModel = require("../models/activity.server.model");
const Joi = require("joi");

const workout_schema = Joi.object({
  type: Joi.string().max(100).required(),
  duration: Joi.number().min(0).required(), // minutes
  calories_burned: Joi.number().min(0).required(),
  intensity: Joi.number().min(0).max(3).required(),
});

const add_new_workout = (req, res) => {
  const { error } = workout_schema.validate(req.body);
  if (error)
    return res.status(400).json({ error_message: error.details[0].message });

  activityModel.addWorkout(req.body, req.user_id, (err) => {
    if (err) return res.status(500).json({ error_message: err });
    return res.status(201).json({ message: "success" });
  });
};

const get_all_workouts = (req, res) => {
  activityModel.getAllWorkouts(req.user_id, (err, results) => {
    if (err) return res.status(500).json({ error_message: err });
    return res.status(200).json(results);
  });
};

const get_workout = (req, res) => {
  const workoutID = parseInt(req.params.workoutID);

  activityModel.getSingleWorkout(workoutID, (err, result) => {
    if (err == 404)
      return res.status(404).json({ error_message: "Workout not found" });
    if (err) return res.status(500).json({ error_message: err });
    return res.status(200).json(result);
  });
};

module.exports = {
  add_new_workout: add_new_workout,
  get_all_workouts: get_all_workouts,
  get_workout: get_workout,
};
