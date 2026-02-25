const user = require("../model/user");
const nodemailer = require("nodemailer");
const jwt = require("jsonwebtoken");

exports.create = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    console.log("req.body", req.body);
    const response = await user.create({ name, email, password });
    console.log("response", response);
    res.status(200).json({
      message: "user craeted successfully",
      success: true,
      data: response,
    });
  } catch (err) {
    console.error(err.message);
    res
      .status(200)
      .json({ message: "error while creating the user", error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const existUser = await user.findOne({ email, password });
    if (!existUser) {
      return res.status(400).json({ message: "invalid user" });
    }
    const token = jwt.sign({ id: existUser._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false, // ✅ change this
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({ message: "user login successfully", success: true });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "", error: err.message });
  }
};

exports.getUser = async (req, res) => {
  try {
    const response = await user.find();
    res.status(200).json({
      message: "user fetched successfully",
      success: true,
      data: response,
    });
  } catch (err) {
    console.error(err.message);
    res
      .status(500)
      .json({ message: "error while fetching user", error: err.message });
  }
};

exports.sendOtp = async (req, res) => {
  try {
    const { email } = req.body;
    const existUser = await user.findOne({ email });
    if (!existUser) {
      return res.status(400).json({ message: "email does not exist" });
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    existUser.otp = otp;
    await existUser.save();

    const tarnsport = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "nikitayugeshwar01@gmail.com",
        pass: "hffm dqxs kczw ylfg",
      },
    });

    await tarnsport.sendMail({
      to: email,
      subject: "Your reset password otp is",
      html: `Your otp is ${otp}`,
    });
    res.status(200).json({ message: "otp sent successfully", success: true });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "error while sending otp", error: err.message });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { email, password, otp } = req.body;
    const existUser = await user.findOne({ email, otp });
    if (!existUser) {
      return res.status(400).json({ message: "invalid otp" });
    }
    existUser.password = password;
    existUser.otp = undefined;
    await existUser.save();
    res
      .status(200)
      .json({ message: "password rest successfully", success: true });
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ message: "error while reset password", error: err.message });
  }
};

exports.getUserById = async (req, res) => {
  try {
    const { id } = req.user;
    const response = await user.findById(id);
    res.status(200).json({
      message: "user by id fetched successfully",
      success: true,
      data: response,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({
      message: "error while getting the user by id",
      error: err.message,
    });
  }
};
