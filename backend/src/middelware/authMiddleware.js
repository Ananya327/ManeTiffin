import jwt from "jsonwebtoken";
import { RESPONSE } from "../config/global.js";
import { send, setErrmsg } from "../helper/responseHelper.js";

// ✅ Middleware to verify admin token
export const verifyAdmin = (req, res, next) => {
  try {
    const token = req.header("Authorization")?.split(" ")[1];

    if (!token) {
      return send(
        res,
        setErrmsg(
          req,
          RESPONSE.UNAUTHORIZED,
          "Access denied. No token provided."
        )
      );
    }

    const verified = jwt.verify(token, process.env.JWT_KEY);
    req.admin = verified;

    next();
  } catch (error) {
    return send(
      res,
      setErrmsg(req, RESPONSE.INVALID, "Invalid or expired token")
    );
  }
};
