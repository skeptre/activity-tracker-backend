const usersModel = require("../models/user.server.model");

const isAuthenticated = function (req, res, next) {
  // Try to get token from X-Authorization header (legacy)
  let token = req.get("X-Authorization");
  
  // If not found, try Authorization header with Bearer format
  if (!token) {
    const authHeader = req.get("Authorization");
    console.log("Authorization header:", authHeader);
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7); // Remove 'Bearer ' prefix
    }
  }

  console.log("Processed token:", token);

  if (!token) {
    return res.status(401).json({ 
      success: false,
      error: {
        code: "UNAUTHORIZED",
        message: "Authentication required"
      }
    });
  }

  usersModel.get_id_from_token(token, (err, id) => {
    if (err || id === null) {
      return res.status(401).json({ 
        success: false,
        error: {
          code: "INVALID_TOKEN",
          message: "Invalid or expired token"
        }
      });
    }
    req.user_id = id;
    next();
  });
};

module.exports = {
  isAuthenticated: isAuthenticated,
};
