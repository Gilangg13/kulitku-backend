const express = require("express");
const router = express.Router();
var myjson = require("../controllers/usersController");

router.route("/").get(myjson.index);

router.route("/user/:id").get(myjson.getUserProfile);

router.route("/user/update/").put(myjson.editUserProfile);

router.route("/user/delete/").delete(myjson.deleteUserbyId);

module.exports = router;
