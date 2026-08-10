import createError from "http-errors";
import bcrypt from "bcrypt";

export function getMe(req, res) {
  const { username, password } = req.user;
  res.status(200).json({ username, password});
}

export function getMeDoctor(req, res) {
  const { username, password } = req.user;
  res.status(200).json({ username, password});
}