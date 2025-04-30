/**
 * Script to create a random test user with complete metrics and activity data
 * 
 * Usage:
 *   - Create a single random user:
 *     node tests/create-test-user.js
 *   
 *   - Create multiple random users:
 *     node tests/create-test-user.js --count 5
 *   
 *   - Create a user with a specific email:
 *     node tests/create-test-user.js --email test@example.com
 */

const db = require('../database');
const crypto = require('crypto');

// Parse command line arguments
const args = process.argv.slice(2);
let userCount = 1;
let specificEmail = null;

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--count' && args[i + 1]) {
    userCount = parseInt(args[i + 1], 10);
    if (isNaN(userCount) || userCount < 1) {
      userCount = 1;
    }
    i++; // Skip the next argument which is the count value
  } else if (args[i] === '--email' && args[i + 1]) {
    specificEmail = args[i + 1];
    i++; // Skip the next argument which is the email value
  }
}

// Helper function to generate a random integer within a range
function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Helper function to generate a random date within the past days
function getRandomDate(daysAgo) {
  const date = new Date();
  date.setDate(date.getDate() - getRandomInt(0, daysAgo));
  return Math.floor(date.getTime() / 1000); // Convert to Unix timestamp in seconds
}

// Helper function to generate a random decimal number
function getRandomDecimal(min, max) {
  return (Math.random() * (max - min) + min).toFixed(1);
}

// Create salt and hash for password
function hashPassword(password) {
  const salt = crypto.randomBytes(64).toString('hex');
  const hash = crypto.createHash('sha512').update(password + salt).digest('hex');
  return { hash, salt };
}

// Generate a random session token
function generateToken() {
  return crypto.randomBytes(16).toString('hex');
}

// Create a random user
function createRandomUser(customEmail = null) {
  // Generate random user data
  const firstName = `User${getRandomInt(1000, 9999)}`;
  const lastName = `Test${getRandomInt(100, 999)}`;
  const email = customEmail || `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`;
  const { hash, salt } = hashPassword('Password123!');
  const sessionToken = generateToken();
  const now = Math.floor(Date.now() / 1000); // Current Unix timestamp in seconds

  // Insert user into database
  return new Promise((resolve, reject) => {
    const sql = `INSERT INTO users (first_name, last_name, email, password, salt, session_token, last_active, creation_DATE)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    
    db.run(sql, [firstName, lastName, email, hash, salt, sessionToken, now, now], function(err) {
      if (err) {
        console.error('Error creating user:', err);
        reject(err);
        return;
      }
      
      const userId = this.lastID;
      console.log(`Created user: ${firstName} ${lastName} (${email}) with ID: ${userId}`);
      resolve(userId);
    });
  });
}

// Add body metrics for a user
function addBodyMetrics(userId) {
  const age = getRandomInt(18, 65);
  const height = getRandomDecimal(150, 195); // in cm
  const now = Math.floor(Date.now() / 1000);

  return new Promise((resolve, reject) => {
    const sql = `INSERT INTO body_metrics (user_id, age, height, last_upDATEd) VALUES (?, ?, ?, ?)`;
    
    db.run(sql, [userId, age, height, now], function(err) {
      if (err) {
        console.error('Error adding body metrics:', err);
        reject(err);
        return;
      }
      
      console.log(`Added body metrics for user ${userId}: age ${age}, height ${height}cm`);
      resolve();
    });
  });
}

// Add weight history for a user
function addWeightHistory(userId) {
  const startWeight = getRandomDecimal(60, 100); // in kg
  const entries = [];
  
  // Create weight entries for the past 30 days with slight variations
  let currentWeight = parseFloat(startWeight);
  
  for (let daysAgo = 30; daysAgo >= 0; daysAgo -= 5) {
    // Random weight change between -0.5 and +0.2 kg
    currentWeight += parseFloat(getRandomDecimal(-0.5, 0.2));
    currentWeight = Math.max(50, currentWeight); // Ensure weight doesn't go too low
    
    entries.push({
      weight: currentWeight.toFixed(1),
      recorded_at: getRandomDate(daysAgo)
    });
  }

  // Insert all weight entries
  return Promise.all(entries.map(entry => {
    return new Promise((resolve, reject) => {
      const sql = `INSERT INTO weight_history (weight, recorded_at, user_id) VALUES (?, ?, ?)`;
      
      db.run(sql, [entry.weight, entry.recorded_at, userId], function(err) {
        if (err) {
          console.error('Error adding weight entry:', err);
          reject(err);
          return;
        }
        resolve();
      });
    });
  })).then(() => {
    console.log(`Added ${entries.length} weight entries for user ${userId}`);
  });
}

// Create goals for a user
function createGoals(userId) {
  const now = Math.floor(Date.now() / 1000);
  const goals = [
    { goal_type: "step", target_value: getRandomInt(5000, 10000) },
    { goal_type: "calories burned", target_value: getRandomInt(1500, 2500) }
  ];

  return Promise.all(goals.map(goal => {
    return new Promise((resolve, reject) => {
      const sql = `INSERT INTO daily_goals (user_id, goal_type, target_value, recorded_at) VALUES (?, ?, ?, ?)`;
      
      db.run(sql, [userId, goal.goal_type, goal.target_value, now], function(err) {
        if (err) {
          console.error('Error creating goal:', err);
          reject(err);
          return;
        }
        
        const goalId = this.lastID;
        console.log(`Created ${goal.goal_type} goal for user ${userId}: ${goal.target_value}`);
        
        // Return goal ID for adding progress
        resolve({
          goalId,
          goalType: goal.goal_type,
          targetValue: goal.target_value
        });
      });
    });
  }));
}

// Add daily progress for goals
function addGoalProgress(goals) {
  const progressPromises = [];

  // For each goal, add progress for the past 7 days
  goals.forEach(goal => {
    for (let daysAgo = 7; daysAgo >= 0; daysAgo--) {
      // For a realistic curve, have some days with good progress and some with less
      let progressPercentage;
      if (daysAgo % 3 === 0) {
        // Excellent day - 90-110% of target
        progressPercentage = getRandomInt(90, 110) / 100;
      } else if (daysAgo % 3 === 1) {
        // Good day - 70-90% of target
        progressPercentage = getRandomInt(70, 90) / 100;
      } else {
        // Average day - 40-70% of target
        progressPercentage = getRandomInt(40, 70) / 100;
      }

      const progressValue = Math.floor(goal.targetValue * progressPercentage);
      const status = progressValue >= goal.targetValue ? 'Completed' : 'In Progress';
      const recorded_at = getRandomDate(daysAgo);

      progressPromises.push(
        new Promise((resolve, reject) => {
          const sql = `INSERT INTO daily_progress (goal_id, progress_value, status, recorded_at) VALUES (?, ?, ?, ?)`;
          
          db.run(sql, [goal.goalId, progressValue, status, recorded_at], function(err) {
            if (err) {
              console.error('Error adding progress:', err);
              reject(err);
              return;
            }
            resolve();
          });
        })
      );
    }
  });

  return Promise.all(progressPromises).then(() => {
    console.log(`Added progress data for ${goals.length} goals`);
  });
}

// Add workout history for a user
function addWorkouts(userId) {
  const workoutTypes = [
    'Running', 'Cycling', 'Swimming', 'Weight Training', 'Yoga', 'HIIT', 
    'Pilates', 'Hiking', 'Dancing', 'Basketball'
  ];
  
  const workouts = [];
  
  // Create workout entries for the past 30 days
  for (let daysAgo = 30; daysAgo >= 0; daysAgo -= getRandomInt(2, 5)) { // Create workout every 2-5 days
    workouts.push({
      workout_date: getRandomDate(daysAgo),
      type: workoutTypes[getRandomInt(0, workoutTypes.length - 1)],
      duration: getRandomInt(15, 90), // Duration in minutes
      calories_burned: getRandomInt(100, 600),
      intensity: getRandomInt(1, 3)
    });
  }

  // Insert all workout entries
  return Promise.all(workouts.map(workout => {
    return new Promise((resolve, reject) => {
      const sql = `INSERT INTO workouts (workout_DATE, type, duration, calories_burned, intensity, user_id) 
                  VALUES (?, ?, ?, ?, ?, ?)`;
      
      db.run(sql, [
        workout.workout_date, 
        workout.type, 
        workout.duration, 
        workout.calories_burned, 
        workout.intensity, 
        userId
      ], function(err) {
        if (err) {
          console.error('Error adding workout entry:', err);
          reject(err);
          return;
        }
        resolve();
      });
    });
  })).then(() => {
    console.log(`Added ${workouts.length} workout entries for user ${userId}`);
  });
}

// Create a complete test user with all data
async function createCompleteTestUser(customEmail = null) {
  try {
    // Create a random user
    const userId = await createRandomUser(customEmail);
    
    // Add body metrics
    await addBodyMetrics(userId);
    
    // Add weight history
    await addWeightHistory(userId);
    
    // Create goals
    const goals = await createGoals(userId);
    
    // Add goal progress
    await addGoalProgress(goals);
    
    // Add workouts
    await addWorkouts(userId);
    
    console.log(`\nTest user #${userId} creation complete!\n`);
    
    return userId;
  } catch (err) {
    console.error('Error creating test user:', err);
    throw err;
  }
}

// Main function to create test users
async function createTestUsers() {
  try {
    console.log(`\nCreating ${userCount} test user(s)...`);
    
    if (specificEmail) {
      console.log(`Using specific email: ${specificEmail}`);
      await createCompleteTestUser(specificEmail);
    } else {
      // Create multiple users if requested
      for (let i = 0; i < userCount; i++) {
        await createCompleteTestUser();
      }
    }
    
    console.log('All test users created successfully!');
    console.log('Login credentials for all users: Password123!');
    
    // Close the database connection
    db.close();
    
  } catch (err) {
    console.error('Error in test user creation process:', err);
    process.exit(1);
  }
}

// Run the script
createTestUsers(); 