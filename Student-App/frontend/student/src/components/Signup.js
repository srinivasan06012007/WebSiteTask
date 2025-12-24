import React, { useState } from 'react';
import axios from 'axios';
import './Signup.css';
export default function Signup() {
  const [form, setForm] = useState({
    name: '', regno: '', email: '', dob: '', password: '', recheck: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.recheck) {
      setMessage('❌Passwords do not match!');
      return;
    }
    try {
      const res = await axios.post('http://localhost:5000/signup', form);
      setMessage('✅ ' + res.data.message);
    } catch (err) {
      setMessage('❌ Error: ' + err.response.data.message);
    }
  };

  return (
    <div className="signup">
      <h2>Signup Form</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="regno" placeholder="Register No" onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input name="dob" type="date" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <input name="recheck" type="password" placeholder="Re-enter Password" onChange={handleChange} required />
        <button type="submit">Signup</button>
      </form>
      <p>{message}</p>
    </div>
  );
}