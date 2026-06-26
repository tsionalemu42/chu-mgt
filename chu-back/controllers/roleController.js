import Role from "../models/Role.js";

/* ===========================
   CREATE ROLE
=========================== */
export const createRole = async (req, res) => {
  try {
    const { roleName, description } = req.body;

    const existingRole = await Role.findOne({
      roleName,
    });

    if (existingRole) {
      return res.status(400).json({
        message: "Role already exists",
      });
    }

    const role = await Role.create({
      roleName,
      description,
    });

    res.status(201).json(role);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ===========================
   GET ALL ROLES
=========================== */
export const getRoles = async (req, res) => {
  try {

    const roles = await Role.find().sort({
      roleName: 1,
    });

    res.json(roles);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ===========================
   GET ROLE BY ID
=========================== */
export const getRoleById = async (req, res) => {
  try {

    const role = await Role.findById(
      req.params.id
    );

    if (!role) {
      return res.status(404).json({
        message: "Role not found",
      });
    }

    res.json(role);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ===========================
   UPDATE ROLE
=========================== */
export const updateRole = async (req, res) => {
  try {

    const role =
      await Role.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    if (!role) {
      return res.status(404).json({
        message: "Role not found",
      });
    }

    res.json(role);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ===========================
   DELETE ROLE
=========================== */
export const deleteRole = async (req, res) => {
  try {

    const role =
      await Role.findByIdAndDelete(
        req.params.id
      );

    if (!role) {
      return res.status(404).json({
        message: "Role not found",
      });
    }

    res.json({
      message: "Role deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/* ===========================
   ROLE COUNT
=========================== */
export const getRoleCount = async (req, res) => {
  try {

    const count =
      await Role.countDocuments();

    res.json({ count });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};