const con = require("../config/database");

exports.getAllArticles = function (req, res) {
  con.query("SELECT * FROM articles", function (error, rows) {
    if (error) {
      console.error("Error fetching articles:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch articles",
        error: error.message,
      });
    }
    res.status(200).json({
      success: true,
      message: "Articles fetched successfully",
      data: rows,
    });
  });
};
