# Backend for Activity Tracker

**Backend for our year 2 thematic project implemented with express.js and sqlite3.**

Steps to run:

1. navigate to relevant directory
2. run `git clone https://github.com/LG-04/activity-tracker-backend.git`
3. run `npm install` to install dependencies
4. run the server using `npm run dev`

Other information:

1. `npm run wipe` will reset the database
2. `npm run clear` will drop all tables for a new database
3. `/docs` will take you to the API specification

## Test Scripts

The project includes scripts for generating test data:

### Create Test Users

Use the following script to generate random test users with complete test data including body metrics, weight history, goals, progress, and workout data:

```bash
# Create a single random test user
node tests/create-test-user.js

# Create multiple random test users
node tests/create-test-user.js --count 5

# Create a test user with a specific email
node tests/create-test-user.js --email test@example.com
```

All test users are created with the password: `Password123!`

Each test user includes:
- Random user profile data
- Body metrics (age, height)
- 30-day weight history with realistic trends
- Daily activity goals (steps and calories)
- Progress data for all goals
- Workout history with various exercise types
