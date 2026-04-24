const mongoose = require('mongoose');

const qualificationSchema = new mongoose.Schema({
  degree: String,
  university: String,
  fromYear: Date,
  toYear: Date,
  specialization: String,
  percentage: String
});

const experienceSchema = new mongoose.Schema({
  company: String,
  role: String,
  years: Number,
  salary: Number
});

const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  registrationNo: String,
  fatherName: String,

  department: {
    type: String,
    required: true
  },

  designation: {
    type: String,
    required: true
  },

  employeeId: {
    type: String,
    required: true,
    unique: true
  },

  doj: Date,
  dob: Date,
  bloodGroup: String,
  contact: String,
 email: {
    type: String,
    unique: true
  },

  address: String,
  panNo: String,
  aadharNo: String,

  qualifications: [qualificationSchema],

  experiences: [experienceSchema],

  remark: String
}, { timestamps: true });

module.exports = mongoose.model('Employee', employeeSchema);