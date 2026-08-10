import createError from "http-errors";
import { findDoctorByUsername } from "../services/user.service.js";
import { verifyToken } from "../utilities/jwt.js";

async function authCheckDoctor(req, res, next) {
  const authorization = req.headers.authorization;
  if (!authorization) {
    return next(createError(401, "Unauthorizad"));
  }
  const token = authorization.split(" ")[1];
  console.log(token)
  const payload = await verifyToken(token);
  const user = await findDoctorByUsername(payload.username);
  if (!user) {
    return next(createError(401, "Unauthorizad"));
  }
  req.user = user;
  next();
}

export default authCheckDoctor;