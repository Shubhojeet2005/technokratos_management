import { useState } from 'react';
import { db } from './firebase-config';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import './EventForm.css';

const BugBusters = () => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    email: '',
    collegeId: '',
    eventName: 'Bug Busters' // Hardcoded for this event
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      // Add document to Firestore
      await addDoc(collection(db, 'event_registrations'), {
        ...formData,
        timestamp: serverTimestamp()
      });
      
      setSuccess(true);
      // Reset form after successful submission
      setFormData({
        name: '',
        age: '',
        gender: '',
        email: '',
        collegeId: '',
        eventName: 'Bug Busters'
      });
    } catch (error) {
      console.error('Error adding document: ', error);
      alert('Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="event-form-container">
      <h1>Bug Busters Registration</h1>
      
      {success ? (
        <div className="success-message">
          <h2>Registration Successful!</h2>
          <p>We've received your details for Bug Busters.</p>
          <button onClick={() => setSuccess(false)}>Register Another</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Age</label>
            <input 
              type="number" 
              name="age" 
              value={formData.age} 
              onChange={handleChange} 
              required 
              min="16"
              max="30"
            />
          </div>

          <div className="form-group">
            <label>Gender</label>
            <select name="gender" value={formData.gender} onChange={handleChange} required>
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
              <option value="prefer-not-to-say">Prefer not to say</option>
            </select>
          </div>

          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>College ID</label>
            <input 
              type="text" 
              name="collegeId" 
              value={formData.collegeId} 
              onChange={handleChange} 
              required 
              pattern="[A-Za-z0-9]+"
              title="Alphanumeric characters only"
            />
          </div>

          <button 
            type="submit" 
            className="submit-btn"
            disabled={submitting}
          >
            {submitting ? 'Submitting...' : 'Register for Bug Busters'}
          </button>
        </form>
      )}
    </div>
  );
};

export default BugBusters;