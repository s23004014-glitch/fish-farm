import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true, maxlength: 50 },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: { type: String, trim: true },
    // select:false means the password is NOT returned in normal queries
    password: { type: String, select: false },
    googleId: { type: String },
    // role is never taken from the request body. Register always makes a buyer.
    role: { type: String, enum: ["buyer", "admin"], default: "buyer" },
    address: { type: String, trim: true, maxlength: 200 },
  },
  { timestamps: true }
);

// Hash the password with bcrypt before saving (only if it changed)
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});

// Compare a typed password with the hashed one
userSchema.methods.matchPassword = function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);