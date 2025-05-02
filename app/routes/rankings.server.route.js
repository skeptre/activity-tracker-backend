const rankings = require('../controllers/rankings.server.controller');
const auth = require('../lib/authentication');

module.exports = (app) => {
    // Get today's global rankings with pagination (API spec compliant)
    app.get('/api/rankings', auth.isAuthenticated, rankings.getTodayRankings);
    
    // For backward compatibility with frontend
    app.get('/rankings', auth.isAuthenticated, rankings.getTodayRankings);
    
    // Get specific user's current ranking position
    app.get('/api/rankings/position/:userId', auth.isAuthenticated, rankings.getUserPosition);
    app.get('/rankings/position/:userId', auth.isAuthenticated, rankings.getUserPosition);

    // Update user's step count
    app.post('/api/rankings/steps', auth.isAuthenticated, rankings.updateSteps);
    app.post('/rankings/steps', auth.isAuthenticated, rankings.updateSteps);
}; 