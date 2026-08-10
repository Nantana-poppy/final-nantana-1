import createError from "http-errors";
import {verifyToken, verifyTokenUser} from "../utilities/jwt.js"
import { findUserByUsername } from "../services/user.service.js";

async function authCheck(req, res, next) {
  const authorization = req.headers.authorization;
  if (!authorization) {
    return next(createError(401, "Unauthorizad"));
  }
  const token = authorization.split(" ")[1];
  console.log(token)
  const payload = await verifyTokenUser(token);
  const user = await findUserByUsername(payload.username);
  if (!user) {
    return next(createError(401, "Unauthorizad"));
  }
  req.user = user;
  next();
}

export default authCheck;
