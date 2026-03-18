import jwt from "jsonwebtoken";
import "dotenv/config";

export const generateToken = (userId, res) => {
  // this function will create the jwt token and it's going
  // to store a part of the user in that token in order to
  // identify the logged in user
  // this part is the user's id
  // then this function will sign that jwt with the server's secret key

  const payload = { id: userId };
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

  res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 1000 * 60 * 60 * 24 * 7,
  });
  return token;
};
