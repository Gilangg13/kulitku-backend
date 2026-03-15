const con = require("../config/database");

exports.getAllTips = function (req, res) {
  con.query("SELECT * FROM tips", function (error, rows) {
    if (error) {
      console.error("Error fetching tips:", error);
      return res.status(500).json({
        success: false,
        message: "Failed to fetch tips",
        error: error.message,
      });
    }
    res.status(200).json({
      success: true,
      message: "Tips fetched successfully",
      data: rows,
    });
  });
};
