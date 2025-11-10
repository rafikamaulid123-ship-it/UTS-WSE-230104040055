const express = require("express");
const app = express();
const tasksRoutes = require("./routes/tasks");

// agar bisa baca data JSON dari body request
app.use(express.json());

// routing utama untuk resource "tasks"
app.use("/api/tasks", tasksRoutes);

// endpoint info
app.get("/api/info", (req, res) => {
  res.json({
    author: "Febi Novia Putri",
    nim: "230104040022",
    resource: "tasks",
    message: "RESTful API for tasks - UTS Web Service Engineering 2025"
  });
});

// port default
app.listen(3000, () => console.log("✅ Server running on port 3000"));
