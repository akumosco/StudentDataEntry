import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const AddStudent: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    phoneNumber: '',
    email: '',
    address: ''
  });
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5190/api/student', {
        ...formData,
        age: parseInt(formData.age, 10)
      });
      setMessage({ type: 'success', text: 'Student registered successfully!' });
      setFormData({ name: '', age: '', gender: 'Male', phoneNumber: '', email: '', address: '' });
      setTimeout(() => navigate('/'), 2000);
    } catch (err: any) {
      if (err.response?.data?.errors) {
        const firstError = Object.values(err.response.data.errors)[0] as string[];
        setMessage({ type: 'error', text: firstError[0] });
      } else {
        setMessage({ type: 'error', text: 'Failed to register student. Please check input.' });
      }
    }
  };

  return (
    <>
      <header className="app-header">
        <div className="app-title">StudentPortal</div>
        <div className="nav-links">
          <Link to="/" className="btn btn-secondary">Back to Dashboard</Link>
          <button onClick={handleLogout} className="btn btn-secondary">Logout</button>
        </div>
      </header>

      <main className="main-content">
        <div className="page-header">
          <h2>Register New Student</h2>
        </div>

        <div className="glass-container" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {message.text && (
            <div className={message.type === 'success' ? 'success-message' : 'error-message'}>
              {message.text}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
              </div>
              
              <div className="form-group">
                <label className="form-label">Age</label>
                <input type="number" name="age" className="form-control" value={formData.age} onChange={handleChange} min="1" max="120" required />
              </div>
              
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select name="gender" className="form-control" value={formData.gender} onChange={handleChange} required>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input type="tel" name="phoneNumber" className="form-control" value={formData.phoneNumber} onChange={handleChange} required pattern="[0-9]{10,15}" title="Please enter a valid phone number (10-15 digits)" />
              </div>
              
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Email Address</label>
                <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
              </div>
              
              <div className="form-group" style={{ gridColumn: 'span 2' }}>
                <label className="form-label">Address</label>
                <textarea name="address" className="form-control" value={formData.address} onChange={handleChange} required rows={3} style={{ resize: 'none' }}></textarea>
              </div>
            </div>
            
            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button type="submit" className="btn">Register Student</button>
            </div>
          </form>
        </div>
      </main>
    </>
  );
};

export default AddStudent;
