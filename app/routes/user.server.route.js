const users = require("../controllers/user.server.controller");
const auth = require("../lib/authentication");

module.exports = function (app) {
  /**
   * @openapi
   * /api/users:
   *   post:
   *     tags:
   *        - User management
   *     summary: Create a new user account
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               first_name:
   *                 type: string
   *                 example: Liam
   *               last_name:
   *                 type: string
   *                 example: Grey
   *               email:
   *                 type: string
   *                 example: liamgrey42@gmail.com
   *               password:
   *                 type: string
   *                 example: Password123!
   *     responses:
   *       201:
   *         description: User account created
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 user_id:
   *                   type: integer
   *                   example: 14
   *       400:
   *         description: Invalid request body
   *       500:
   *         description: Internal server error
   *   delete:
   *     tags:
   *        - User management
   *     summary: Delete a user account
   *     responses:
   *     200:
   *       description: User account deleted successfully
   *     401:
   *       description: Unauthorized, authentication required
   *     404:
   *       description: User not found
   *     500:
   *       description: Internal server error

   */
  app
    .route("/api/users")
    .post(users.create_account)
    .delete(auth.isAuthenticated, users.delete_account);

  /**
   * @openapi
   * /api/users/login:
   *   post:
   *     tags:
   *        - User management
   *     summary: User login
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               email:
   *                 type: string
   *                 example: liam
   *               password:
   *                 type: string
   *                 example: Password123!
   *     responses:
   *       200:
   *         description: Login successful
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 user_id:
   *                   type: integer
   *                   example: 1
   *                 session_token:
   *                   type: string
   *                   example: b5d9e7be6c97aa855f721b6e742120f2
   *       400:
   *         description: Invalid credentials
   */
  app.route("/api/users/login").post(users.login);

  /**
   * @openapi
   * /api/users/logout:
   *   post:
   *     tags:
   *       - User management
   *     summary: Logout a user
   *     responses:
   *       200:
   *         description: Successfully logged out
   *       400:
   *         description: Bad request, missing or invalid token
   *       401:
   *         description: Unauthorized, authentication required
   *       500:
   *         description: Internal server error
   */
  app.route("/api/users/logout").post(auth.isAuthenticated, users.logout);
};
