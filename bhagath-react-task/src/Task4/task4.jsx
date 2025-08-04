import React from 'react'
import { useState } from 'react';


export default function task4() {
    
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    age: '',
    state: 'TG',
    gender: '',
    accepted: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.accepted) {
      alert('You must accept the contract to register.');
      return;
    }
    console.log('Form Submitted:', formData);
    alert('Registration Successful!');
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: '20px', maxWidth: '400px' }}>
      <h2>User Registration</h2>

      <div>
        <label>Username:</label><br />
        <input type="text" name="username" value={formData.username} onChange={handleChange} required />
      </div>

      <div>
        <label>Password:</label><br />
        <input type="password" name="password" value={formData.password} onChange={handleChange} required />
      </div>

      <div>
        <label>Age:</label><br />
        <input type="number" name="age" value={formData.age} onChange={handleChange} required />
      </div>

      <div>
        <label>State:</label><br />
        <select name="state" value={formData.state} onChange={handleChange}>
          <option value="TG">Telangana</option>
          <option value="AP">Andhra Pradesh</option>
          <option value="TN">Tamil Nadu</option>
        </select>
      </div>

      <div>
        <label>Gender:</label><br />
        <label><input type="radio" name="gender" value="M" onChange={handleChange} checked={formData.gender === 'M'} /> Male</label><br />
        <label><input type="radio" name="gender" value="F" onChange={handleChange} checked={formData.gender === 'F'} /> Female</label>
      </div>

      <div>
        <label>
          <input type="checkbox" name="accepted" checked={formData.accepted} onChange={handleChange} />
          I accept the contract
        </label>
      </div>

      <div>
        <button type="submit">Register</button>
      </div>
    </form>
  );
}