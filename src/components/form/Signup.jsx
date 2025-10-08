import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { signupUser, clearError, selectAuthLoading, selectAuthError, selectIsAuthenticated } from '../../Redux/slice/authSlice'
import "../../styles/css/form.css"

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Redux state
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  
  // Local form state
  const [formData, setFormData] = useState({
    companyId: '',
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [validationError, setValidationError] = useState('');

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setValidationError(''); // Clear validation error on change
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (formData.password !== formData.confirmPassword) {
      setValidationError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setValidationError('Password must be at least 6 characters');
      return;
    }
    
    // Dispatch async thunk
    const result = await dispatch(signupUser({
      companyId: formData.companyId,
      name: formData.name,
      email: formData.email,
      password: formData.password
    }));
    
    // Check if signup was successful
    if (signupUser.fulfilled.match(result)) {
      navigate('/dashboard');
    }
  };

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  // Clear error on unmount
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);

  return (
    <div className="wrapper">
      <form className="form" onSubmit={handleSubmit}>
        <h3 className="heading">Sign Up</h3>

        {(error || validationError) && (
          <div style={{ 
            color: 'red', 
            marginBottom: '10px', 
            padding: '10px', 
            backgroundColor: '#ffe6e6',
            borderRadius: '5px' 
          }}>
            {validationError || error}
          </div>
        )}

        <label htmlFor="cmpID">Company ID</label>
        <input
          type="number"
          id="cmpID"
          name="companyId"
          value={formData.companyId}
          onChange={handleChange}
          placeholder="Enter your company ID"
          required
          disabled={loading}
        />

        <label htmlFor="name">Full Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          required
          disabled={loading}
        />

        <label htmlFor="cmpEmail">Email</label>
        <input
          type="email"
          id="cmpEmail"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
          disabled={loading}
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          required
          disabled={loading}
          minLength={6}
        />

        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm your password"
          required
          disabled={loading}
          minLength={6}
        />

        <div className="btnWraper">
          <button type="submit" disabled={loading}>
            {loading ? 'Signing up...' : 'Sign Up'}
          </button>
        </div>
        
        <p className="form-link">
          Already have an account? <a href="/login">Login</a>
        </p>
      </form>
    </div>
  )
}

export default Signup