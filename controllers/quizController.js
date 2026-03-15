const con = require("../config/database");

exports.getAllQuiz = function (req, res) {
  con.query("SELECT * FROM quiz", function (error, rows) {
    if (error) {
      console.error("Error fetching quiz:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch quiz",
        error: error.message,
      });
    }
    res.status(200).json({
      success: true,
      message: "Quiz fetched successfully",
      data: rows,
    });
  });
};
