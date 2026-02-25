const express = require("express");
const {
  create,
  getUser,
  getUserById,
  login,
  sendOtp,
  resetPassword,
} = require("../controllers/user");
const { authMiddleware } = require("../middleware/authMiddleware");
const router = express.Router();

router.post("/create", create);
router.post("/login", login);
router.post("/sendOtp", sendOtp);
router.post("/resetPassword", resetPassword);
router.get("/getUser", getUser);
router.get("/getUserById", authMiddleware, getUserById);
module.exports = router;
