const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db');
const app = express();
app.use(cors());
app.use(bodyParser.json());

db.query(`
  CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    regno VARCHAR(50) UNIQUE,
    email VARCHAR(100),
    dob DATE,
    password VARCHAR(100)
  )
`);
app.post('/signup', (req, res) => {
  const { name, regno, email, dob, password } = req.body;
  const sql = 'INSERT INTO students (name, regno, email, dob, password) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [name, regno, email, dob, password], (err) => {
    if (err) {
      res.status(400).json({ message: 'Registration failed reson for ', error: err });
    } else {
      res.json({ message: 'Signup Successful You Data Stored In Data Base' });
    }
  });
});

app.post('/signin', (req, res) => {
  const { regno, password } = req.body;
  const sql = 'SELECT * FROM students WHERE regno = ? AND password = ?';
  db.query(sql, [regno, password], (err, result) => {
    if (err) return res.status(500).json({ message: 'Error', error: err });
    if (result.length > 0) {
      res.json({ message: 'Login successful ', students: result[0] });
    } else {
      res.status(401).json({ message: 'Invalid User' });
    }
  });
});

app.listen(5000, () => console.log('Server Run'));






