const express = require("express");
const cors = require("cors");
const jobs = require("./jobsData.json"); // Mock job data

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// Endpoint to fetch jobs based on type
app.get("/jobs", (req, res) => {
  const { type } = req.query;
  if (!type) return res.status(400).send({ error: "Job type is required!" });

  const filteredJobs = jobs.filter((job) =>
    job.type.toLowerCase().includes(type.toLowerCase())
  );
  res.send(filteredJobs);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
