const db = require("../../database");

// Get user profile details
const getUserProfile = (user_id, done) => {
  const sql =
    "SELECT first_name, last_name, email, creation_date FROM users WHERE user_id = ?";
  db.get(sql, [user_id], (err, row) => {
    if (err) return done(err);
    if (!row) return done(404);
    return done(null, row);
  });
};

// Update user profile details
const updateUserProfile = (user_id, profileData, done) => {
  const sql =
    "UPDATE users SET first_name = ?, last_name = ?, email = ?, password = ? WHERE user_id = ?";
  const params = [
    profileData.first_name,
    profileData.last_name,
    profileData.email,
    profileData.password,
    user_id,
  ];

  db.run(sql, params, function (err) {
    if (err) return done(err);
    return done(null, { changes: this.changes });
  });
};

// Get user body metrics
const getUserMetrics = (user_id, done) => {
  const sql = "SELECT age, height FROM body_metrics WHERE user_id = ?";
  db.get(sql, [user_id], (err, row) => {
    if (err) return done(err);
    if (!row) return done(404);
    return done(null, row);
  });
};

// Update user body metrics
const updateUserMetrics = (user_id, metricsData, done) => {
  const sql =
    "UPDATE body_metrics SET age = ?, height = ?, last_updated = ? WHERE user_id = ?";
  const params = [metricsData.age, metricsData.height, Date.now(), user_id];

  db.run(sql, params, function (err) {
    if (err) return done(err);
    return done(null, { changes: this.changes });
  });
};

// Create user body metrics
const createUserMetrics = (user_id, metricsData, done) => {
  const sql =
    "INSERT INTO body_metrics (user_id, age, height) VALUES (?, ?, ?)";
  const params = [user_id, metricsData.age, metricsData.height];

  db.run(sql, params, function (err) {
    if (err) return done(err);
    return done(null, { user_id: this.lastID });
  });
};

module.exports = {
  getUserProfile,
  updateUserProfile,
  getUserMetrics,
  updateUserMetrics,
  createUserMetrics,
};
