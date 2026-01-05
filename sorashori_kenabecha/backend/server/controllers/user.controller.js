import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import generateTokenAndSetCookie from "../utils/generateToken.js";
import mongoose from "mongoose";


export const registerAdmin = async (req, res) => {
  const { name,
    phone,
    instituteName,
    businessType,
    address,
    tradeLicense,
    password,
    } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ phone });

    if (existingUser) {
      return res.status(400).send("User Already Exit")
    }


    const user = new User({
      name,
      phone,
      instituteName,
      businessType,
      address,
      tradeLicense,
      password:hashedPassword,
      role:"admin",
    });

    // Save user to the database
    await user.save();

    generateTokenAndSetCookie(user._id, res);

    res.status(201).json({
      message: 'User registered',
      userId: user._id
    });
  } catch (error) {
    if (error instanceof mongoose.Error && error.code === 11000) {
      // Handle duplicate key error
      return res.status(400).json({ message: 'Mobile number already exists' });
    }
    console.error('Error in registerUser:', error);
    res.status(500).json({ message: 'Error registering user', error: error.message });
  }
};

export const registerUser = async (req, res) => {
  const {
    name,
    phone,
    instituteName,
    businessType,
    address,
    tradeLicense,
    password,
    image,
  } = req.body;

console.log(req.body);

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    // Check duplicate phone
    const existingUser = await User.findOne({ phone });
    if (existingUser) {
      return res.status(400).send("User Already Exists");
    }

    // Create user
    const user = new User({
      name,
      phone,
      instituteName,
      businessType,
      address,
      tradeLicense,
      image,
      password: hashedPassword,
    });

    await user.save();

    // Generate cookie token
    generateTokenAndSetCookie(user._id, res);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      userId: user._id,
    });

  } catch (error) {
    if (error instanceof mongoose.Error && error.code === 11000) {
      return res.status(400).json({ message: "Mobile number already exists" });
    }

    console.error("Error in registerUser:", error);
    res.status(500).json({
      message: "Error registering user",
      error: error.message,
    });
  }
};

export const loginAdmin = async (req, res) => {
  const { phone, password } = req.body;

  try {
    // Find user by email
    const user = await User.findOne({ phone: phone });

    if (!user) {
      return res.status(400).json({ message: 'User not found' });
    }


    // Check if the user has the admin role
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Unauthorized: Admins and accountant only' });
    }

    // Check if the password matches
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    // Generate JWT token and set cookie
    generateTokenAndSetCookie(user._id, res);

    // Successful login
    res.status(200).json({ message: 'Login successful', userId: user._id });
  } catch (error) {
    console.error('Error in loginAdmin:', error);
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
};

export const loginShopkeeper = async (req, res) => {
  const { phone, password, tradeLicense } = req.body;

  console.log(req.body);
  

  try {
    // Find user by email
    const user = await User.findOne({ phone: phone, tradeLicense });

    if (!user) {
      return res.status(400).json({ message: 'User not found' });
    }


    // Check if the user has the admin role
    if (user.role !== 'shopkeeper') {
      return res.status(403).json({ message: 'Unauthorized: Admins and accountant only' });
    }

    // Check if the password matches
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid password' });
    }

    // Generate JWT token and set cookie
    generateTokenAndSetCookie(user._id, res);

    // Successful login
    res.status(200).json({ message: 'Login successful', userId: user._id });
  } catch (error) {
    console.error('Error in loginAdmin:', error);
    res.status(500).json({ message: 'Error logging in', error: error.message });
  }
};

export const findUserById = async (req, res) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    console.log("Error in findUserById controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};



export const updateProfile = async (req, res) => {
  try {
    const { userId } = req.params;
    const { fullName, gender } = req.body;

    // Find the user by userId
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Update user's profile
    user.fullName = fullName;
    user.gender = gender;
    await user.save();

    res.status(200).json({ message: "Profile updated successfully", user });
  } catch (error) {
    console.log("Error in updateProfile controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};



// controllers/user.controller.js

export const updatePassword = async (req, res) => {
  try {
    const userId = req.user._id;
    const { oldPassword, newPassword } = req.body;

    // Find the user by userId
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isPasswordCorrect = await bcrypt.compare(oldPassword, user?.password || "");
    // Check if the old password matches
    if (!isPasswordCorrect) {
      return res.status(400).json({ message: "Invalid  password" });
    }
    // HASH PASSWORD HERE
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);
    // Update user's password
    user.password = hashedPassword;
    await user.save();

    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    console.log("Error in updatePassword controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};


// controllers/user.controller.js





export const deleteUserById = async (req, res) => {
  try {
    const userId = req.params.userId;

    // Delete the user by userId
    const result = await User.deleteOne({ _id: userId });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.log("Error in deleteUserById controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const getUsers = async (req, res) => {
  const role = 'User';
  try {
    const users = await User.find({ role }).select("-password");
    if (!users || users.length === 0) {
      return res.status(404).json({ message: "Users not found for this role" });
    }
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const logout = (req, res) => {
  try {
    console.log('call');
    
    res.cookie("jwt", "", { maxAge: 0 });
    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    console.log("Error in logout controller", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};


