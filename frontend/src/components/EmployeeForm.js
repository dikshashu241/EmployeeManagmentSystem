import React, { useState ,useEffect} from 'react';
import axios from 'axios';

function EmployeeForm() {
  const [departments, setDepartments] = useState([]);
const [designations, setDesignations] = useState([]);
const [degrees, setDegrees] = useState([]);
const [universities, setUniversities] = useState([]);
const [specializations, setSpecializations] = useState([]);
const [showQualificationTable, setShowQualificationTable] = useState(false);
const [showExperienceTable, setShowExperienceTable] = useState(false);

useEffect(() => {
  fetchDepartments();
  fetchDesignations();
  fetchDegrees();
  fetchUniversities();
  fetchSpecializations();
}, []);

const fetchDepartments = async () => {
  const res = await axios.get('http://localhost:5000/api/master/departments');
  setDepartments(res.data);
};

const fetchDesignations = async () => {
  const res = await axios.get('http://localhost:5000/api/master/designations');
  setDesignations(res.data);
};

const fetchDegrees = async () => {
  const res = await axios.get('http://localhost:5000/api/master/degrees');
  setDegrees(res.data);
};

const fetchUniversities = async () => {
  const res = await axios.get('http://localhost:5000/api/master/universities');
  setUniversities(res.data);
};

const fetchSpecializations = async () => {
  const res = await axios.get('http://localhost:5000/api/master/specializations');
  setSpecializations(res.data);
};
 const [qualification, setQualification] = useState({
  degree: '',
  university: '',
  fromYear: '',
  toYear: '',
  specialization: '',
  percentage: ''
});

const [qualifications, setQualifications] = useState([]);
const [experience, setExperience] = useState({
  company: '',
  department: '',
  designation: '',
  years: '',
  salary: ''
});

const [experiences, setExperiences] = useState([]);
const addExperience = () => {
  if (
    experience.company === '' ||
    experience.department === '' ||
    experience.designation === '' ||
    experience.years === '' ||
    experience.salary === ''
  ) {
    alert('Please fill all experience details ❗');
    return;
  }

  setExperiences([...experiences, experience]);
  setShowExperienceTable(true); // 👈 show table

  setExperience({
    company: '',
    department: '',
    designation: '',
    years: '',
    salary: ''
  });
};
  const [formData, setFormData] = useState({
    name: '',
    registrationNo: '',
    fatherName: '',
    department: 'HR',
    designation: 'Manager',
    employeeId: '',
    doj: '',
    dob: '',
    bloodGroup: 'A+',
    contact: '',
    email: '',
    address: '',
    panNo: '',
    aadharNo: '',
    degree: '',
    university: '',
    fromYear: '',
    toYear: '',
    specialization: '',
     percentage: '',
    experience: '',
    salary: '',
    remark: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
const addQualification = () => {
  if (
    qualification.degree === '' ||
    qualification.university === '' ||
    qualification.fromYear === '' ||
    qualification.toYear === '' ||
    qualification.specialization === '' ||
    qualification.percentage === ''
  ) {
    alert('Please fill all qualification fields ❗');
    return;
  }

  setQualifications([...qualifications, qualification]);
  setShowQualificationTable(true); // 👈 show table

  setQualification({
    degree: '',
    university: '',
    fromYear: '',
    toYear: '',
    specialization: '',
    percentage: ''
  });
};
  const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.name === '') {
    alert('Name is required');
    return;
  }

  if (formData.contact === '') {
    alert('Contact is required');
    return;
  }

  if (formData.email === '') {
    alert('Email is required');
    return;
  }

  try {
    await axios.post('http://localhost:5000/api/employees/add', {
      ...formData,
      qualification: qualifications,
      experience: experiences
    });

    alert('Employee Registered Successfully ✅');

  } catch (error) {
    if (error.response?.data?.message) {
      alert(error.response.data.message);
    } else {
      alert('Something went wrong ❌');
    }
  }
};
   return (
    <div className="container mt-5 mb-5">
      <div className="card shadow p-4">
        <h2 className="text-center mb-4">Employee Registration Form</h2>

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Registration No.</label>
              <input
                type="text"
                name="registrationNo"
                 className="form-control"
                value={formData.registrationNo}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Father's Name</label>
              <input
                type="text"
                name="fatherName"
                className="form-control"
                value={formData.fatherName}
                onChange={handleChange}
              />
            </div>

             <div className="col-md-6 mb-3">
              <label className="form-label">Department</label>
              <select
  name="department"
  className="form-select"
  value={formData.department}
  onChange={handleChange}
>


  {departments.map((dept) => (
    <option key={dept._id} value={dept.name}>
      {dept.name}
    </option>
  ))}
</select>
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Designation</label>
             <select
  name="designation"
  className="form-select"
  value={formData.designation}
  onChange={handleChange}
>
  

  {designations.map((item) => (
    <option key={item._id} value={item.name}>
      {item.name}
    </option>
  ))}
</select>
            </div>

             <div className="col-md-6 mb-3">
              <label className="form-label">Employee ID</label>
              <input
                type="text"
                name="employeeId"
                className="form-control"
                value={formData.employeeId}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Date of Joining</label>
              <input
                type="date"
                name="doj"
                className="form-control"
                value={formData.doj}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Date of Birth</label>
               <input
                type="date"
                name="dob"
                className="form-control"
                value={formData.dob}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Blood Group</label>
              <select
                name="bloodGroup"
                className="form-select"
                value={formData.bloodGroup}
                onChange={handleChange}
              >
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>O+</option>
                <option>O-</option>
                <option>AB+</option>
                <option>AB-</option>
              </select>
            </div>
             <div className="col-md-6 mb-3">
              <label className="form-label">Contact No.</label>
              <input
                type="text"
                name="contact"
                className="form-control"
                value={formData.contact}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
              <div className="col-md-12 mb-3">
              <label className="form-label">Address</label>
              <textarea
                name="address"
                className="form-control"
                rows="3"
                value={formData.address}
                onChange={handleChange}
              ></textarea>
            </div>

            <div className="col-md-6 mb-3">
              <label className="form-label">PAN No.</label>
              <input
                type="text"
                name="panNo"
                className="form-control"
                value={formData.panNo}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Aadhar No.</label>
              <input
                type="text"
                name="aadharNo"
                className="form-control"
                value={formData.aadharNo}
                onChange={handleChange}
              />
            </div>
          </div>

          <hr />
          <h4>Qualification Details</h4>

          <div className="row">
             <div className="col-md-4 mb-3">
  <label className="form-label">Degree</label>
<select
  name="degree"
  className="form-select"
  value={qualification.degree}
  onChange={(e) =>
    setQualification({
      ...qualification,
      degree: e.target.value
    })
  }
>
  <option value="">Select Degree</option>

  {degrees.map((item) => (
    <option key={item._id} value={item.name}>
      {item.name}
    </option>
  ))}
</select>
</div>

                  <div className="col-md-4 mb-3">
  <label className="form-label">University</label>
  <select
  className="form-select"
  value={qualification.university}
  onChange={(e) =>
    setQualification({
      ...qualification,
      university: e.target.value
    })
  }
>
  <option value="">Select University</option>
  {universities.map((item) => (
    <option key={item._id} value={item.name}>
      {item.name}
    </option>
  ))}
</select>
</div>

            <div className="col-md-2 mb-3">
              <label className="form-label">From</label>
              <input
  type="date"
  className="form-control"
  value={qualification.fromYear}
  onChange={(e) =>
    setQualification({
      ...qualification,
      fromYear: e.target.value
    })
  }
/>
            </div>
            <div className="col-md-2 mb-3">
              <label className="form-label">To</label>
<input
  type="date"
  className="form-control"
  value={qualification.toYear}
  onChange={(e) =>
    setQualification({
      ...qualification,
      toYear: e.target.value
    })
  }
/>
            </div>

             <div className="col-md-6 mb-3">
  <label className="form-label">Specialization</label>
 <select
  className="form-select"
  value={qualification.specialization}
  onChange={(e) =>
    setQualification({
      ...qualification,
      specialization: e.target.value
    })
  }
>
  <option value="">Select Specialization</option>
  {specializations.map((item) => (
    <option key={item._id} value={item.name}>
      {item.name}
    </option>
  ))}
</select>
</div>
             <div className="col-md-6 mb-3">
              <label className="form-label">Percentage</label>
            <input
  type="text"
  className="form-control"
  value={qualification.percentage}
  onChange={(e) =>
    setQualification({
      ...qualification,
      percentage: e.target.value
    })
  }
/>
            </div>
          </div>
          <div className="col-md-12 mb-3">
  <button
    type="button"
    className="btn btn-success"
    onClick={addQualification}
  >
    Add Qualification
  </button>
</div>
{showQualificationTable && (
<div className="col-md-12">
  <table className="table table-bordered mt-3">
    <thead>
      <tr>
        <th>Degree</th>
        <th>University</th>
        <th>From</th>
        <th>To</th>
        <th>Specialization</th>
        <th>Percentage</th>
      </tr>
    </thead>
    <tbody>
      {qualifications.map((item, index) => (
        <tr key={index}>
          <td>{item.degree}</td>
          <td>{item.university}</td>
          <td>{item.fromYear}</td>
          <td>{item.toYear}</td>
          <td>{item.specialization}</td>
          <td>{item.percentage}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>)}
          <hr />

         <hr />
<h4>Experience Details</h4>

<div className="row">
  <div className="col-md-4 mb-3">
    <label className="form-label">Company</label>
    <input
      type="text"
      className="form-control"
      value={experience.company}
      onChange={(e) =>
        setExperience({
          ...experience,
          company: e.target.value
        })
      }
    />
  </div>

  <div className="col-md-4 mb-3">
    <label className="form-label">Department</label>
    <select
      className="form-select"
      value={experience.department}
      onChange={(e) =>
        setExperience({
          ...experience,
          department: e.target.value
        })
      }
    >
      <option value="">Select Department</option>
      {departments.map((dept) => (
        <option key={dept._id} value={dept.name}>
          {dept.name}
        </option>
      ))}
    </select>
  </div>

  <div className="col-md-4 mb-3">
    <label className="form-label">Designation</label>
    <select
      className="form-select"
      value={experience.designation}
      onChange={(e) =>
        setExperience({
          ...experience,
          designation: e.target.value
        })
      }
    >
      <option value="">Select Designation</option>
      {designations.map((item) => (
        <option key={item._id} value={item.name}>
          {item.name}
        </option>
      ))}
    </select>
  </div>

  <div className="col-md-4 mb-3">
    <label className="form-label">Years</label>
    <input
      type="number"
      className="form-control"
      value={experience.years}
      onChange={(e) =>
        setExperience({
          ...experience,
          years: e.target.value
        })
      }
    />
  </div>

  <div className="col-md-4 mb-3">
    <label className="form-label">Salary</label>
    <input
      type="number"
      className="form-control"
      value={experience.salary}
      onChange={(e) =>
        setExperience({
          ...experience,
          salary: e.target.value
        })
      }
    />
  </div>

  <div className="col-md-12 mb-3">
    <button
      type="button"
      className="btn btn-success"
      onClick={addExperience}
    >
      Add Experience
    </button>
  </div>
{showExperienceTable && (
  <div className="col-md-12">
    <table className="table table-bordered">
      <thead>
        <tr>
          <th>Company</th>
          <th>Department</th>
          <th>Designation</th>
          <th>Years</th>
          <th>Salary</th>
        </tr>
      </thead>
      <tbody>
        {experiences.map((item, index) => (
          <tr key={index}>
            <td>{item.company}</td>
            <td>{item.department}</td>
            <td>{item.designation}</td>
            <td>{item.years}</td>
            <td>{item.salary}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
  )}
</div>
           <div className="text-center mt-4">
            <button type="submit" className="btn btn-primary px-5 me-3">
              Submit
            </button>
            <button type="reset" className="btn btn-secondary px-5">
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeForm;
