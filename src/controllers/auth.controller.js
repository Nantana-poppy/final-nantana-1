import {
  createUserDoctor,
  findDoctorByUsername,
  findUserByUsername,
  createUser,
} from "../services/user.service.js";
import { loginSchema, registerSchema } from "../validations/schema.js";
import createError from "http-errors";
import bcrypt from "bcrypt";
import { createToken, createTokenUser } from "../utilities/jwt.js";

export async function register(req, res, next) {
  const { id, username, password, specialization } = req.body;
  const result = registerSchema.parse(req.body);
  console.log(result);

  const user = await findDoctorByUsername(username);
  console.log(user);
  if (user) {
    return next(createError(400, "Resgiter alredy exxist"));
  }
  const hashPassword = await bcrypt.hash(password, 10);
  const newUser = await createUserDoctor(
    username,
    hashPassword,
    specialization,
  );

  res.status(201).json({
    message: "Register Doctor Successfully",
    user: newUser,
  });
}

export async function registerUser(req, res, next) {
  const { username, password } = req.body;
  const result = registerSchema.parse(req.body);
  console.log(result);

  const user = await findUserByUsername(username);
  console.log(user);
  if (user) {
    return next(createError(400, "Register alredy exxist"));
  }
  const hashPassword = await bcrypt.hash(password, 10);
  const newUser = await createUser(username, hashPassword);

  res.status(201).json({
    message: "Register User Successfully",
    user: newUser,
  });
}

export async function loginDoctor(req, res, next) {
  const { username, password } = req.body;
    // const result = loginSchema.parse(req.body);
  const doctor = await findDoctorByUsername(username);
  const isMatch = await bcrypt.compare(password, doctor.password);
  if (!doctor || !isMatch) {
    next(createError(401, "Invalid credentials"));
  }
  const token = await createToken(doctor);
  res.status(200).json({
    message: "Doctor Login successfully",
    token: token,
    doctor: {
      id: doctor.id,
      username: doctor.username,
      role: doctor.role,
    },
  });
}

export async function loginUser(req, res, next) {
  const { username, password } = req.body;
  //   const result = loginSchema.parse(req.body);
  const user = await findUserByUsername(username);
  const isMatch = await bcrypt.compare(password, user.password);
  if (!user || !isMatch) {
    next(createError(401, "Invalid credentials"));
  }
  const token = await createTokenUser(user);
  res.status(200).json({
    message: "User Login successfully",
    token: token,
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
    },
  });
}
