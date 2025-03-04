const activityController = require("../controllers/activity.server.controller");
const auth = require("../lib/authentication");

module.exports = function (app) {
  /**
   * @openapi
   * /api/activity/workouts:
   *   post:
   *     tags:
   *        - Activity management/Workouts
   *     summary: Add a new workout
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               workout_date:
   *                 type: integer
   *                 example: 1709164800
   *                 description: Unix timestamp (seconds) of the workout date
   *               type:
   *                 type: string
   *                 example: "Running"
   *                 maxLength: 100
   *                 description: Type of workout.
   *               duration:
   *                 type: integer
   *                 example: 45
   *                 description: Duration of the workout in minutes
   *               calories_burned:
   *                 type: integer
   *                 example: 300
   *                 description: integer of calories burned
   *               intensity:
   *                 type: integer
   *                 minimum: 0
   *                 maximum: 3
   *                 example: 2
   *                 description: Intensity level (0-3)
   *     responses:
   *       201:
   *         description: Workout added successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 message:
   *                   type: string
   *                   example: "success"
   *                 workout_id:
   *                   type: integer
   *                   example: 42
   *       400:
   *         description: Invalid request body
   *       500:
   *         description: Server error.
   *
   *   get:
   *     tags:
   *       - Activity management/Workouts
   *     summary: Retrieve all workouts for the user
   *     responses:
   *       200:
   *         description: List of workouts retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 type: object
   *                 properties:
   *                   workout_id:
   *                     type: integer
   *                     example: 42
   *                   workout_date:
   *                     type: integer
   *                     example: 1709164800
   *                   type:
   *                     type: string
   *                     example: "Running"
   *                   duration:
   *                     type: integer
   *                     example: 45
   *                   calories_burned:
   *                     type: integer
   *                     example: 300
   *                   intensity:
   *                     type: integer
   *                     example: 2
   *       401:
   *         description: Unauthorized, authentication required
   *       500:
   *         description: Internal server error
   */
  app
    .route("/api/activity/workouts")
    .post(auth.isAuthenticated, activityController.add_new_workout)
    .get(auth.isAuthenticated, activityController.get_all_workouts);

  /**
   * @openapi
   * /api/activity/workouts/{workoutID}:
   *   get:
   *     tags:
   *        - Activity management/Workouts
   *     summary: Get details of a specific workout
   *     parameters:
   *       - name: workoutID
   *         in: path
   *         required: true
   *         schema:
   *           type: integer
   *         description: The ID of the workout to retrieve
   *     responses:
   *       200:
   *         description: Workout details retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 workout_id:
   *                   type: integer
   *                   example: 42
   *                 workout_date:
   *                   type: integer
   *                   example: 1709164800
   *                 type:
   *                   type: string
   *                   example: "Running"
   *                 duration:
   *                   type: integer
   *                   example: 45
   *                 calories_burned:
   *                   type: integer
   *                   example: 300
   *                 intensity:
   *                   type: integer
   *                   example: 2
   *       404:
   *         description: Invalid workout ID
   *       401:
   *         description: Unauthorized, authentication required
   *       500:
   *         description: Internal server error
   *   put:
   *     tags:
   *       - Activity management/Workouts
   *     summary: Update a specific workout
   *     parameters:
   *       - name: workoutID
   *         in: path
   *         required: true
   *         schema:
   *           type: integer
   *         description: The ID of the workout to update
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               workout_date:
   *                 type: integer
   *                 example: 1709164800
   *                 description: Unix timestamp (seconds) of the workout date
   *               type:
   *                 type: string
   *                 example: "Running"
   *                 maxLength: 100
   *                 description: Type of workout
   *               duration:
   *                 type: integer
   *                 example: 45
   *                 description: Duration of the workout in minutes
   *               calories_burned:
   *                 type: integer
   *                 example: 300
   *                 description: integer of calories burned
   *               intensity:
   *                 type: integer
   *                 minimum: 0
   *                 maximum: 3
   *                 example: 2
   *                 description: Intensity level (0-3)
   *     responses:
   *       200:
   *         description: Workout updated successfully
   *       400:
   *         description: Invalid request body
   *       404:
   *         description: Invalid workout ID
   *       401:
   *         description: Unauthorized, authentication required
   *       500:
   *         description: Internal server error
   *   delete:
   *     tags:
   *      - Activity management/Workouts
   *     summary: Delete a specific workout
   *     parameters:
   *       - name: workoutID
   *         in: path
   *         required: true
   *         schema:
   *           type: integer
   *         description: The ID of the workout to delete
   *     responses:
   *       200:
   *         description: Workout deleted successfully
   *       404:
   *         description: Invalid workout ID
   *       401:
   *         description: Unauthorized, authentication required
   *       500:
   *         description: Internal server error
   */

  app
    .route("/api/activity/workouts/:workoutID")
    .get(auth.isAuthenticated, activityController.get_workout)
    .put(auth.isAuthenticated, activityController.update_workout)
    .delete(auth.isAuthenticated, activityController.delete_workout);

  /**
   * @openapi
   * /api/activity/weight:
   *   post:
   *     tags:
   *       - Activity management/Weight
   *     summary: Add a new weight record
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               weight:
   *                 type: number
   *                 example: 75.5
   *                 description: The weight of the user in kilograms
   *               recorded_at:
   *                 type: integer
   *                 example: 1709164800
   *                 description: Unix timestamp (seconds) when the weight was recorded
   *     responses:
   *       201:
   *         description: Weight record added successfully
   *       400:
   *         description: Invalid request body
   *       401:
   *         description: Unauthorized authentication required
   *       500:
   *         description: Internal server error
   *   get:
   *     tags:
   *      - Activity management/Weight
   *     summary: Get the user's weight history
   *     parameters:
   *       - name: limit
   *         in: query
   *         schema:
   *           type: integer
   *           minimum: 0
   *           maximum: 100
   *           default: 10
   *       - name: offset
   *         in: query
   *         schema:
   *           type: integer
   *           minimum: 0
   *           default: 0
   *     responses:
   *       200:
   *         description: Weight history retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 type: object
   *                 properties:
   *                   weight_id:
   *                     type: integer
   *                     example: 1
   *                   weight:
   *                     type: number
   *                     example: 75.5
   *                   recorded_at:
   *                     type: integer
   *                     example: 1709164800
   *       400:
   *         description: Invalid parameters
   *       401:
   *         description: Unauthorized authentication required
   *       500:
   *         description: Internal server error
   */
  // todo fds
  app
    .route("/api/activity/weight")
    .post(auth.isAuthenticated, activityController.add_new_weight)
    .get(auth.isAuthenticated, activityController.get_weight_history);

  /**
   * @openapi
   * /api/activity/weight/{weightID}:
   *   get:
   *     summary: Get a specific weight record by ID
   *     tags:
   *       - Activity management/Weight
   *     parameters:
   *       - name: weightID
   *         in: path
   *         required: true
   *         description: The ID of the weight record to retrieve
   *         schema:
   *           type: integer
   *           example: 1
   *     responses:
   *       200:
   *         description: Weight record retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 weight:
   *                   type: number
   *                   example: 75.5
   *                 recorded_at:
   *                   type: integer
   *                   example: 1709164800
   *       400:
   *         description: Invalid weight ID
   *       401:
   *         description: Unauthorized authentication required
   *       500:
   *         description: Internal server error
   *   put:
   *     summary: Update a weight record by ID
   *     tags:
   *       - Activity management/Weight
   *     parameters:
   *       - name: weightID
   *         in: path
   *         required: true
   *         description: The ID of the weight record to update
   *         schema:
   *           type: integer
   *           example: 1
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               weight:
   *                 type: integer
   *                 example: 75.5
   *               recorded_at:
   *                 type: integer
   *                 example: 1709164800
   *     responses:
   *       200:
   *         description: Weight record updated successfully
   *       400:
   *         description: Invalid request body
   *       404:
   *         description: Weight record not found
   *       401:
   *         description: Unauthorized authentication required
   *       500:
   *         description: Internal server error
   *   delete:
   *     summary: Delete a weight record by ID
   *     tags:
   *       - Activity management/Weight
   *     parameters:
   *       - name: weightID
   *         in: path
   *         required: true
   *         description: The ID of the weight record to delete
   *         schema:
   *           type: integer
   *           example: 1
   *     responses:
   *       200:
   *         description: Weight record deleted successfully
   *       400:
   *         description: Invalid weight ID
   *       404:
   *         description: Weight record not found
   *       401:
   *         description: Unauthorized authentication required
   *       500:
   *         description: Internal server error
   */

  app
    .route("/api/activity/weight/:weightID")
    .get(auth.isAuthenticated, activityController.get_one_weight)
    .put(auth.isAuthenticated, activityController.update_weight)
    .delete(auth.isAuthenticated, activityController.delete_weight);

  /**
   * @openapi
   * /api/activity/goals:
   *   get:
   *     summary: Get daily activity goals
   *     tags:
   *       - Activity management/Goals
   *     responses:
   *       200:
   *         description: Daily goals retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 type: object
   *                 properties:
   *                   goal_id:
   *                     type: integer
   *                     example: 1
   *                   goal_type:
   *                     type: string
   *                     example: "step"
   *                   target_value:
   *                     type: integer
   *                     example: 5000
   *                   recorded_at:
   *                     type: integer
   *                     example: 1709164800
   *       401:
   *         description: Unauthorized authentication required
   *       500:
   *         description: Internal server error
   */

  app
    .route("/api/activity/goals")
    .get(auth.isAuthenticated, activityController.get_daily_goals);

  /**
   * @openapi
   * /api/activity/goals/{goalID}:
   *   put:
   *     summary: Update daily activity goal
   *     tags:
   *       - Activity management/Goals
   *     parameters:
   *       - name: goalID
   *         in: path
   *         description: ID of the goal to update
   *         required: true
   *         schema:
   *           type: integer
   *           example: 1
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               target_value:
   *                 type: integer
   *                 example: 6000
   *               recorded_at:
   *                 type: integer
   *                 example: 1709164800
   *     responses:
   *       200:
   *         description: Goal updated successfully
   *       400:
   *         description: Request body is invalid
   *       404:
   *         description: Invalid goal ID
   *       401:
   *         description: Unauthorized authentication required
   *       500:
   *         description: Internal server error
   */

  app
    .route("/api/activity/goals/:goalID")
    .put(auth.isAuthenticated, activityController.update_daily_goal);

  /**
   * @openapi
   * /api/activity/goals/{goalID}/progress:
   *   post:
   *     summary: Add new progress for a daily goal
   *     tags:
   *       - Activity management/Goals
   *     parameters:
   *       - name: goalID
   *         in: path
   *         description: ID of the goal to add progress for
   *         required: true
   *         schema:
   *           type: integer
   *           example: 1
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               progress_value:
   *                 type: integer
   *                 example: 1500
   *               recorded_at:
   *                 type: integer
   *                 example: 1709164800
   *     responses:
   *       201:
   *         description: Progress added successfully
   *       400:
   *         description: Request body is invalid
   *       404:
   *         description: Invalid goal ID
   *       401:
   *         description: Unauthorized authentication required
   *       500:
   *         description: Invalid server error
   *
   *   get:
   *     summary: Get daily progress for a goal
   *     tags:
   *       - Activity management/Goals
   *     parameters:
   *       - name: goalID
   *         in: path
   *         description: ID of the goal to retrieve progress for
   *         required: true
   *         schema:
   *           type: integer
   *           example: 1
   *       - name: date
   *         in: query
   *         description: Date for progress data (unix timestamp)
   *         required: false
   *         schema:
   *           type: integer
   *           example: 1709164800
   *     responses:
   *       200:
   *         description: Progress data retrieved successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 type: object
   *                 properties:
   *                   progress_value:
   *                     type: number
   *                     example: 80
   *                     description: The progress made towards the goal (e.g., percentage)
   *                   status:
   *                     type: string
   *                     example: "Completed"
   *                     description: The current status of the progress (e.g., "Completed", "In Progress")
   *                   recorded_at:
   *                     type: integer
   *                     example: 1709164800
   *                     description: Unix timestamp (seconds) of the workout date
   *                   target_value:
   *                     type: number
   *                     example: 100
   *                     description: The target value for the progress (e.g., target steps or calories)
   *       400:
   *         description: Invalid parameters
   *       401:
   *         description: Unauthorized authentication required
   *       404:
   *         description: Invalid goal ID
   *       500:
   *         description: Internal server error
   */

  app
    .route("/api/activity/goals/:goalID/progress")
    .post(auth.isAuthenticated, activityController.add_new_daily_progress)
    .get(auth.isAuthenticated, activityController.get_daily_progress);
};
