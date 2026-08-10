import jwt from "jsonwebtoken";
import "dotenv/config";

export const createToken = async (user) => {
  const payload = {
    id: user.id,
    username: user.username,
    role: user.role,
  };
  const token = jwt.sign(payload, process.env.JWT_SECRET_DOCTOR, {
    algorithm: "HS256",
    expiresIn: "1d",
  });
  return token;
};

export const verifyToken = async (token) => {
  const payload = jwt.verify(token, process.env.JWT_SECRET_DOCTOR, {
    algorithms: ["HS256"],
  });
  return payload;
};

export const createTokenUser = async (user) => {
  const payload = {
    id: user.id,
    username: user.username,
    role: user.role,
  };
  const token = jwt.sign(payload, process.env.JWT_SECRET_USER, {
    algorithm: "HS256",
    expiresIn: "1d",
  });
  return token;
};

export const verifyTokenUser = async (token) => {
  const payload = jwt.verify(token, process.env.JWT_SECRET_USER, {
    algorithms: ["HS256"],
  });
  return payload;
};
