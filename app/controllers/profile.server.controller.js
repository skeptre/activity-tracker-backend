// profile.server.controller.js
const profileModel = require("../models/profile.server.model");
const Joi = require("joi");

const profileSchema = Joi.object({
  first_name: Joi.string().required().min(1).max(50),
  last_name: Joi.string().required().min(1).max(50),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).max(50).optional(),
});

const metricsSchema = Joi.object({
  age: Joi.number().integer().min(1).max(120).required(),
  height: Joi.number().min(50).max(250).required(),
});

const getProfile = (req, res) => {
  profileModel.getUserProfile(req.user_id, (err, profile) => {
    if (err === 404)
      return res.status(404).json({ error_message: "User not found" });
    if (err)
      return res.status(500).json({ error_message: "Something went wrong" });
    return res.status(200).json(profile);
  });
};

const updateProfile = (req, res) => {
  const { error } = profileSchema.validate(req.body);
  if (error)
    return res.status(400).json({ error_message: error.details[0].message });

  profileModel.updateUserProfile(req.user_id, req.body, (err, result) => {
    if (err) return res.status(500).json({ error_message: "Update failed" });
    return res.status(200).json({ message: "Profile updated successfully" });
  });
};

const getMetrics = (req, res) => {
  profileModel.getUserMetrics(req.user_id, (err, metrics) => {
    if (err === 404)
      return res.status(404).json({ error_message: "Metrics not found" });
    if (err)
      return res.status(500).json({ error_message: "Something went wrong" });
    return res.status(200).json(metrics);
  });
};

const updateMetrics = (req, res) => {
  const { error } = metricsSchema.validate(req.body);
  if (error)
    return res.status(400).json({ error_message: error.details[0].message });

  profileModel.getUserMetrics(req.user_id, (err, metrics) => {
    if (err && err !== 404)
      return res.status(500).json({ error_message: "Something went wrong" });
    if (metrics) {
      // Update existing metrics
      profileModel.updateUserMetrics(req.user_id, req.body, (err, result) => {
        if (err)
          return res.status(500).json({ error_message: "Update failed" });
        return res
          .status(200)
          .json({ message: "Metrics updated successfully" });
      });
    } else {
      // Create new metrics
      profileModel.createUserMetrics(req.user_id, req.body, (err, result) => {
        if (err)
          return res.status(500).json({ error_message: "Creation failed" });
        return res
          .status(200)
          .json({ message: "Metrics updated successfully" });
      });
    }
  });
};

module.exports = { getProfile, updateProfile, getMetrics, updateMetrics };
