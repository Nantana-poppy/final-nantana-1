import express from "express";
import authCheckDoctor from "../middlewares/authDoctor.middleware.js";
import { editMeDoctor, getMeDoctor } from "../controllers/user.controller.js";

const doctorRoute = express.Router()

doctorRoute.get("/me", authCheckDoctor, getMeDoctor);
doctorRoute.put("/me", authCheckDoctor, editMeDoctor);

export default doctorRoute;
