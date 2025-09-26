// @desc    Get user's personalized dashboard data
// @route   GET /api/users/dashboard
exports.getDashboardData = async (req, res) => {
    // req.user is added by the authMiddleware
    const user = req.user;

    // Here you would fetch personalized data from the database
    // For this example, we'll just send back a welcome message
    res.json({
        message: `Welcome to your personalized dashboard, ${user.name}!`,
        farmData: {
            soilMoisture: "45%",
            weatherForecast: "Sunny with a high of 28°C",
            nextIrrigation: "Tomorrow, 8:00 AM"
        }
    });
};