// middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import env from "../config/env.js";

/**
 * Protect routes and authenticate users using JWT
 */
export const protect = async (req, res, next) => {
  let token;

  try {
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, env.JWT_SECRET);

      req.user = await User.findById(decoded.id).select("-password");

      return next();
    }

    return res.status(401).json({ message: "Not authorized, no token" });
  } catch (error) {
    console.error(error);
    return res.status(401).json({ message: "Not authorized, token failed" });
  }
};

/**
 * DEFAULT export (for routes importing authMiddleware)
 */
export default protect;
