import express from "express";
import authCheck from "../middlewares/auth.middleware.js";
import { getMe, getMeDoctor } from "../controllers/user.controller.js";
import authCheckDoctor from "../middlewares/authDoctor.middleware.js";
const userRoute = express.Router();

userRoute.get("/me", authCheck, getMe);
// userRoute.put("/users/me");
userRoute.get("/doctors/me",authCheckDoctor, getMeDoctor);
// userRoute.put("/doctors/me");

export default userRoute;
