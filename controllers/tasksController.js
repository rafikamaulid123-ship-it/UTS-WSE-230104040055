let tasks = require("../data/tasks");

// GET semua data
exports.getAllTasks = (req, res) => {
  res.status(200).json({ status: "success", data: tasks });
};

// GET berdasarkan id
exports.getTaskById = (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({ status: "fail", message: "Task not found" });
  }

  res.status(200).json({ status: "success", data: task });
};

// POST tambah data
exports.createTask = (req, res) => {
  const { title, deadline, status } = req.body;

  if (!title || !deadline || !status) {
    return res.status(400).json({
      status: "fail",
      message: "Field title, deadline, dan status wajib diisi"
    });
  }

  const newTask = { id: tasks.length + 1, title, deadline, status };
  tasks.push(newTask);

  res.status(201).json({ status: "success", data: newTask });
};

// PUT update data
exports.updateTask = (req, res) => {
  const id = parseInt(req.params.id);
  const { title, deadline, status } = req.body;
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ status: "fail", message: "Task not found" });
  }

  if (!title || !deadline || !status) {
    return res.status(400).json({ status: "fail", message: "Semua field wajib diisi" });
  }

  tasks[index] = { id, title, deadline, status };
  res.status(200).json({ status: "success", data: tasks[index] });
};

// DELETE hapus data
exports.deleteTask = (req, res) => {
  const id = parseInt(req.params.id);
  const index = tasks.findIndex(t => t.id === id);

  if (index === -1) {
    return res.status(404).json({ status: "fail", message: "Task not found" });
  }

  tasks.splice(index, 1);
  res.status(204).send();
};
