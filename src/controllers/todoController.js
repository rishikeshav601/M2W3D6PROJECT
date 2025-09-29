let todos = [];

const addTask = (req, res) => {
  const { id, task, status } = req.body;
  todos.push({ id, task, status });
  res.status(201).json({ message: 'Task added', todo: { id, task, status } });
};

const getAllTasks = (req, res) => {
  res.json(todos);
};

const getTaskById = (req, res) => {
  const { id } = req.params;
  const todo = todos.find(t => t.id === id);
  if (todo) {
    res.json(todo);
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
};

const updateTask = (req, res) => {
  const { id } = req.params;
  const { task, status } = req.body;
  const todo = todos.find(t => t.id === id);
  if (todo) {
    if (task) todo.task = task;
    if (status) todo.status = status;
    res.json({ message: 'Task updated', todo });
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
};

const deleteTask = (req, res) => {
  const { id } = req.params;
  const index = todos.findIndex(t => t.id === id);
  if (index !== -1) {
    todos.splice(index, 1);
    res.json({ message: 'Task deleted' });
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
};

const filterByStatus = (req, res) => {
  const { status } = req.params;
  const filtered = todos.filter(t => t.status === status);
  res.json(filtered);
};

const clearAllTasks = (req, res) => {
  todos = [];
  res.json({ message: 'All tasks cleared' });
};

module.exports = { addTask,  getAllTasks,  getTaskById,  updateTask,  deleteTask,  filterByStatus,  clearAllTasks};
