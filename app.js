import express from "express";
import "dotenv/config";
import { fileURLToPath } from "url";
import path from "path";
import cors from "cors";

import errorHandler from "./Auth_System/middleware/errorHandler.js";
import authRoutes from "./adapter_layer/routes/authRoutes.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const corsOptions = {
  origin: process.env.ORIGIN || "*",
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  console.log("METHOD:", req.method);
  console.log("PATH:", req.path);
  console.log("CONTENT-TYPE:", req.headers["content-type"]);
  next();
});

// Main auth flow now goes through the adapter layer:
// App -> Routes -> Controller -> Service -> Adapter -> Legacy System
app.use("/user", authRoutes);
app.use("/product/thumbnails", express.static(path.join(__dirname, "thumbnails")));

app.get("/", (req, res) => {
  res.send("AIS Integrated System is running...");
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "No such endpoint exists",
  });
});

app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}...`);
});
