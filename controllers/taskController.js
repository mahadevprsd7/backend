const Task = require('../models/Task');

const getTasks = async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
};

const createTask = async (req, res) => {
    const {title} = req.body;
    const task = new Task({title});
    await task.save();
    res.status(201).json(task);
};

const deleteTask = async (req, res) => {
    await Task.findByIdAndDelete(req.params.id);
    res.json({message: 'Task Deleted!!'});
};

module.exports = {
    getTasks,
    createTask,
    deleteTask
};