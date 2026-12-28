import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";

// GET /api/users/profile
export const getProfile = asyncHandler(async (req, res) => {
  const { _id, name, email, phone, address, role } = req.user;
  res.json({ _id, name, email, phone, address, role });
});

// PUT /api/users/profile   (email and role cannot be changed here)
export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  ["name", "phone", "address"].forEach((field) => {
    if (req.body[field] !== undefined) user[field] = req.body[field];
  });
  await user.save();
  res.json({ _id: user._id, name: user.name, email: user.email, phone: user.phone, address: user.address, role: user.role });
});

// PUT /api/users/change-password
export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select("+password");

  // If the user has a password, the current one must be correct
  if (user.password) {
    if (!currentPassword || !(await user.matchPassword(currentPassword))) {
      res.status(400);
      throw new Error("Current password is wrong");
    }
  }

  user.password = newPassword; // the model hashes it before saving
  await user.save();
  res.json({ message: "Password changed" });
});