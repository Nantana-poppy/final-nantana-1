import express from "express";
import authRoute from "./routes/auth.route.js";
import userRoute from "./routes/user.route.js";
import healthRecordRoute from "./routes/healthRecord.route.js";
import doctorNoteRoute from "./routes/doctorNote.route.js";
import doctorRoute from "./routes/doctor.route.js";


const app = express();
app.use(express.json());

app.get("/check", (req, res) => {
  res.send("Hello from server");
});

app.use("/auth", authRoute);
app.use("/users", userRoute);
app.use("/doctors", doctorRoute);
app.use("/doctornote", doctorNoteRoute);
app.use("/healthrecord", healthRecordRoute);

export default app;
