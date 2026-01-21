const express = require('express');
const router = express.Router();
const Error = require('../models/Error');

// 获取所有错题
router.get('/', async (req, res) => {
  try {
    const errors = await Error.find();
    res.json(errors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 创建新错题
router.post('/', async (req, res) => {
  const error = new Error({
    chapter: req.body.chapter,
    content: req.body.content
  });

  try {
    const savedError = await error.save();
    res.status(201).json(savedError);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 获取单个错题
router.get('/:id', async (req, res) => {
  try {
    const error = await Error.findById(req.params.id);
    if (!error) return res.status(404).json({ message: 'Error not found' });
    res.json(error);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 更新错题
router.put('/:id', async (req, res) => {
  try {
    const error = await Error.findById(req.params.id);
    if (!error) return res.status(404).json({ message: 'Error not found' });

    error.chapter = req.body.chapter || error.chapter;
    error.content = req.body.content || error.content;

    const updatedError = await error.save();
    res.json(updatedError);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 删除错题
router.delete('/:id', async (req, res) => {
  try {
    const error = await Error.findById(req.params.id);
    if (!error) return res.status(404).json({ message: 'Error not found' });

    await error.remove();
    res.json({ message: 'Error deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;