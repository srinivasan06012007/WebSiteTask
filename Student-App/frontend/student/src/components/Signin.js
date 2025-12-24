import React, { useState } from 'react';
import axios from 'axios';
import './Signin.css';

export default function Signin() {
  const [regno, setRegno] = useState('');
  const [password, setPassword] = useState('');
  const [student, setStudent] = useState(null);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/signin', { regno, password });
      setStudent(res.data.students);
      setMessage('✅Login Successful!');
    } catch (err) {
      setMessage('❌ Invalid User');
    }
  };

  return (
    <div className="signin">
      {!student ? (
        <>
          <h2>Signin Form</h2>
          <form onSubmit={handleSubmit}>
            <input placeholder="Register No" value={regno} onChange={e => setRegno(e.target.value)} required />
            <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            <button type="submit">Signin</button>
          </form>
          <p>{message}</p>
        </>
      ) : (
        <div className="student-details">
          <h3>Welcome, {student.name}</h3>
          <p>Reg No: {student.regno}</p>
          <p>Email: {student.email}</p>
          <p>Date of Birth: {student.dob}</p>
        </div>
      )}
    </div>
  );
}