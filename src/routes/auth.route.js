import express from "express";
import { loginDoctor, loginUser, register, registerUser } from "../controllers/auth.controller.js";

const authRoute = express.Router();

authRoute.post("/register/doctor",register);
authRoute.post("/register/user", registerUser);
authRoute.post("/login/doctor",loginDoctor);
authRoute.post("/login/user", loginUser);

export default authRoute;
