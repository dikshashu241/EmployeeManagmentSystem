const express = require('express');
const router = express.Router();

const Department = require('../models/Department');
const Designation = require('../models/Designation');
const Degree = require('../models/Degree');
const University = require('../models/University');
const Specialization = require('../models/Specialization');

router.get('/departments', async (req, res) => {
  try {
    const departments = await Department.find();
    res.json(departments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/designations', async (req, res) => {
  try {
    const designations = await Designation.find();
    res.json(designations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.get('/degrees', async (req, res) => {
  try {
    const degrees = await Degree.find();
    res.json(degrees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.get('/universities', async (req, res) => {
  try {
    const universities = await University.find();
    res.json(universities);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
router.get('/specializations', async (req, res) => {
  try {
    const specializations = await Specialization.find();
    res.json(specializations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
module.exports = router;