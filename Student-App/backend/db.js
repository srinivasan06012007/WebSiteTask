const mysql = require('mysql2');
const db = mysql.createConnection({
  host: 'localhost',
  user: 'admin',
  password: 'StrongPass123', 
  database: 'studentdb'
});
db.connect(err => {
  if (err) throw err;
  console.log('MySQL Connected Successfully..........');
});
module.exports = db;

