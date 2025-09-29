const express = require('express');
const router = express.Router();
const { addTask, getAllTasks, getTaskById, updateTask, deleteTask, filterByStatus, clearAllTasks } = require('../controllers/todoController');


router.post('/todos', addTask);

router.get('/todos', getAllTasks);

router.get('/todos/:id', getTaskById);

router.put('/todos/:id', updateTask);

router.delete('/todos/:id', deleteTask);

router.get('/todos/status/:status', filterByStatus);

router.delete('/todos', clearAllTasks);

module.exports = router;
