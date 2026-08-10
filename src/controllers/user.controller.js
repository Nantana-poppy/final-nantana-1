import createError from "http-errors";
import bcrypt from "bcrypt";
import { editUser } from "../services/user.service.js";

export function getMe(req, res) {
  const { username, password } = req.user;
  res.status(200).json({ username, password });
}

export function getMeDoctor(req, res) {
  const { username, password } = req.user;
  res.status(200).json({ username, password });
}

export async function editMeUser(req, res, next) {
  console.log(editMeUser);
  const { id } = req.user;
  const { username, password } = req.body ?? {};
  if (!username || !password) {
    return next(createError(400, "username and password are requires"));
  }
  const hashPassword = await bcrypt.hash(password, 10);
  const user = await editUser(id, username, hashPassword);
  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    user: {
      id: user.id,
      username: user.username,
    },
  });
}
