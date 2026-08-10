import express from "express";
import authCheckDoctor from "../middlewares/authDoctor.middleware.js";
import { getMeDoctor } from "../controllers/user.controller.js";

const doctorRoute = express.Router()

doctorRoute.get("/me", authCheckDoctor, getMeDoctor);
// userRoute.put("/doctors/me");

export default doctorRoute;
