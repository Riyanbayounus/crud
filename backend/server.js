const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// import model
const Employee = require('./models/Employee');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/employeeDB')
  .then(() => console.log('MongoDB Connected...'))
  .catch(err => console.log(err));

// GET all employees
app.get('/api/employees', async (req, res) => {
  const emps = await Employee.find();
  res.json(emps);
});

// CREATE employee
app.post('/api/employees', async (req, res) => {
  
    const newEmp = await Employee.create(req.body);
    res.json(newEmp);
  
});


// UPDATE employee
app.put('/api/employees/:id', async (req, res) => {
  const updated = await Employee.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE employee
app.delete('/api/employees/:id', async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
