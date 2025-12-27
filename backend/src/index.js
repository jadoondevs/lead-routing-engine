import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import leadsRoute from "./routes/leads.js";
import dashboardRoutes from "./routes/dashboard.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/leads", leadsRoute);

app.use("/api", dashboardRoutes);

app.post("/api/allocate", async (req, res) => {
  const response = await fetch("http://localhost:5678/webhook/allocate-next", {
    method: "POST",
  });

  const data = await response.json();
  res.json(data);
});

app.listen(process.env.PORT, () => {
  console.log(`API running on port ${process.env.PORT}`);
});
