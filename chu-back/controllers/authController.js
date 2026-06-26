import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Role from "../models/Role.js";

/* ===========================
   REGISTER USER
=========================== */
export const registerUser = async (req, res) => {
  try {
    const {
      username,
      password,
      email,
      phone,
      role,
    } = req.body;

    const existingUser = await User.findOne({
      username,
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Username already exists",
      });
    }

    if (email) {
      const existingEmail = await User.findOne({
        email,
      });

      if (existingEmail) {
        return res.status(400).json({
          success: false,
          message: "Email already exists",
        });
      }
    }

    if (phone) {
      const existingPhone = await User.findOne({
        phone,
      });

      if (existingPhone) {
        return res.status(400).json({
          success: false,
          message: "Phone already exists",
        });
      }
    }

    const roleExists = await Role.findById(role);

    if (!roleExists) {
      return res.status(400).json({
        success: false,
        message: "Invalid role selected",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await User.create({
      username,
      password: hashedPassword,
      email,
      phone,
      role,
    });

    const populatedUser =
      await User.findById(user._id)
        .populate("role");

    res.status(201).json({
      success: true,
      data: populatedUser,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===========================
   LOGIN USER
=========================== */
export const loginUser = async (req, res) => {
  try {

    const { username, password } = req.body;

    const user = await User.findOne({
      username,
    }).populate("role");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role?.roleName,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.status(200).json({
      success: true,
      token,
      data: user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===========================
   LOGOUT USER
=========================== */
export const logoutUser = async (
  req,
  res
) => {
  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

/* ===========================
   GET PROFILE
=========================== */
export const getProfile = async (
  req,
  res
) => {
  try {

    const user =
      await User.findById(
        req.user.id
      ).populate("role");

    res.status(200).json({
      success: true,
      data: user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===========================
   GET ALL USERS
=========================== */
export const getUsers = async (
  req,
  res
) => {
  try {

    const users = await User.find()
      .populate("role")
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      data: users,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===========================
   GET USER BY ID
=========================== */
export const getUserById = async (
  req,
  res
) => {
  try {

    const user =
      await User.findById(
        req.params.id
      ).populate("role");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===========================
   UPDATE USER
=========================== */
export const updateUser = async (
  req,
  res
) => {
  try {

    const {
      username,
      email,
      phone,
      password,
      role,
      isActive,
    } = req.body;

    if (role) {

      const roleExists =
        await Role.findById(role);

      if (!roleExists) {
        return res.status(400).json({
          success: false,
          message:
            "Invalid role selected",
        });
      }
    }

    const updateData = {
      username,
      email,
      phone,
      role,
      isActive,
    };

    if (password) {

      updateData.password =
        await bcrypt.hash(
          password,
          10
        );
    }

    const user =
      await User.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
          new: true,
          runValidators: true,
        }
      ).populate("role");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===========================
   DELETE USER
=========================== */
export const deleteUser = async (
  req,
  res
) => {
  try {

    const user =
      await User.findByIdAndDelete(
        req.params.id
      );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "User deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ===========================
   USER COUNT
=========================== */
export const getUserCount = async (
  req,
  res
) => {
  try {

    const count =
      await User.countDocuments();

    res.status(200).json({
      success: true,
      count,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};