import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
//import asyncHandler from "express-async-handler";

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

// Helper to set the token cookie
const setTokenCookie = (res, token) => {
  res.cookie('jwt', token, {
    httpOnly: true, // Makes the cookie inaccessible to client-side JavaScript
    secure: process.env.NODE_ENV === 'production', // Send cookie only over HTTPS in production
    sameSite: 'strict', // Protects against cross-site request forgery attacks
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds, matches JWT expiry
  });
};

// Register
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const user = await User.create({ name, email, password });

  if (user) {
    const token = generateToken(user.id);
    setTokenCookie(res, token); // Set the JWT in an HTTP-only cookie

    res.status(201).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      // The token is now in the cookie, you can choose to remove it from the JSON response body if desired
    });
  } else {
    res.status(400).json({ message: "Invalid user data" });
  }
};

// Login
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user.id,
      name: user.name,
      email: user.email, // The token is now in the cookie, you can choose to remove it from the JSON response body if desired
    });
    const token = generateToken(user.id);
    setTokenCookie(res, token); // Set the JWT in an HTTP-only cookie
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
};

// Logout
export const logoutUser = (req, res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0), // Set the expiry date to a past time to clear the cookie
  });
  res.status(200).json({ message: 'Logged out successfully' });
};
