const router = require('express').Router();

const verifyToken = require('../middleware/auth');
const Task = require('../models/task');



router.get('/', verifyToken, async (req, res) => {
  try {
    const 
    { category } = req.query;
    const filter = { userId: req.user.id }; 


    if (category) filter.category = category;

    const tasks = await Task.find(filter);
    res.status(200).json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ message: 'Server error' });
  }
});




router.post('/', verifyToken, async (req, res) => {
  try {
    const { title, description, category } = req.body;

    if (!title || !category) {
      return res.status(400).json({ message: 'Title and category are required' });
    }

    const task = new Task({
      title,
      description,
      category,
      isDone: false,
      userId: req.user.id 
    });

    await task.save();
    res.status(201).json(task);
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.patch('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { isDone } = req.body;

    const task = await Task.findOneAndUpdate(
      { _id: id, userId: req.user.id }, 
      { isDone },
      { new: true }
    );

    if (!task) return res.status(404).json({ message: 'Task not found or not yours' });

    res.status(200).json(task);
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ message: 'Server error' });
  }
});







router.delete('/:id', verifyToken, async (req, res) => {
  try 
  
  {
    const { id } = req.params;

    const task = await Task.findOneAndDelete({ _id: id, userId: req.user.id });

    if (!task) return res.status(404).json({ message: 'Task not found or not yours' });

    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;