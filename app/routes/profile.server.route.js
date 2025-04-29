// profile.server.route.js
const profileController = require("../controllers/profile.server.controller");
const auth = require("../lib/authentication");

module.exports = function (app) {
  /**
   * @openapi
   * /api/profile:
   *   get:
   *     tags:
   *       - Profile management
   *     summary: Get user profile information
   *     responses:
   *       200:
   *         description: User profile information retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 first_name:
   *                   type: string
   *                   example: Liam
   *                 last_name:
   *                   type: string
   *                   example: Grey
   *                 email:
   *                   type: string
   *                   example: liamgrey42@gmail.com
   *                 creation_date:
   *                   type: integer
   *                   example: 1223124431331
   *       401:
   *         description: Unauthorized, authentication required
   *       404:
   *         description: User not found
   *       500:
   *         description: Internal server error
   *
   *   put:
   *     tags:
   *       - Profile management
   *     summary: Update user profile information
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
   *                 example: newpassword123
   *     responses:
   *       200:
   *         description: User profile updated successfully
   *       400:
   *         description: Bad request
   *       401:
   *         description: Unauthorized, authentication required
   *       500:
   *         description: Internal server error
   */

  app
    .route("/api/profile")
    .get(auth.isAuthenticated, profileController.getProfile)
    .put(auth.isAuthenticated, profileController.updateProfile);

  /**
   * @openapi
   * /api/profile/metrics:
   *   get:
   *     tags:
   *       - Profile management
   *     summary: Get user profile metrics
   *     responses:
   *       200:
   *         description: User metrics retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 age:
   *                   type: integer
   *                   example: 28
   *                 height:
   *                   type: number
   *                   format: float
   *                   example: 175.5
   *       401:
   *         description: Unauthorized, authentication required
   *       404:
   *         description: Metrics not found
   *       500:
   *         description: Internal server error
   *
   *   put:
   *     tags:
   *       - Profile management
   *     summary: Update user profile metrics
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               age:
   *                 type: integer
   *                 example: 29
   *               height:
   *                 type: number
   *                 format: float
   *                 example: 178.2
   *               last_updated:
   *                 type: string
   *                 format: date-time
   *                 example: 2025-04-25T14:30:00Z
   *     responses:
   *       200:
   *         description: User metrics updated successfully
   *       400:
   *         description: Bad request
   *       401:
   *         description: Unauthorized, authentication required
   *       500:
   *         description: Internal server error
   */

  app
    .route("/api/profile/metrics")
    .get(auth.isAuthenticated, profileController.getMetrics)
    .put(auth.isAuthenticated, profileController.updateMetrics);
};
