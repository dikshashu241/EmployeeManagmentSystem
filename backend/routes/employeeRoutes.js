const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');

// Add employee
router.post('/add', async (req, res) => {
  try {
    console.log(req.body);

    const employee = new Employee(req.body);
    await employee.save();

    res.status(201).json({
      message: 'Employee added successfully'
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
      error: error
    });
  }
});

// Get all employees
router.get("/", async (req, res) => {
  const data = await Employee.find();
  res.json(data);
});
router.put("/:id", async (req, res) => {
  try {
    const updated = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;