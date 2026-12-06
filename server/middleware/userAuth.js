// RECONSTRUCTED (not in the project report)
// Reads the JWT from the "token" cookie (or an Authorization: Bearer header)
// and puts the decoded payload ({ id, email, ... }) on req.user.
import jwt from "jsonwebtoken";

const userAuth = (req, res, next) => {
  const header = req.headers.authorization;
  const token = req.cookies?.token || (header?.startsWith("Bearer ") ? header.slice(7) : null);

  if (!token) {
    return res.status(401).json({ success: false, message: "Not authorized. Please log in again." });
  }
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Token invalid or expired" });
  }
};

export default userAuth;
