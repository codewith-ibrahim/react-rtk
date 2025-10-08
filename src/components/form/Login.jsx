import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { loginUser, clearError, selectAuthLoading, selectAuthError, selectIsAuthenticated } from '../../Redux/slice/authSlice'
import "../../styles/css/form.css"

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Redux state using selectors
  const loading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  
  // Local form state
  const [formData, setFormData] = useState({
    companyId: '',
    email: ''
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Dispatch async thunk
    const result = await dispatch(loginUser({
      companyId: formData.companyId,
      email: formData.email
    }));
    
    // Check if login was successful
    if (loginUser.fulfilled.match(result)) {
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
        <h3 className="heading">Login</h3>

        {error && (
          <div style={{ 
            color: 'red', 
            marginBottom: '10px', 
            padding: '10px', 
            backgroundColor: '#ffe6e6',
            borderRadius: '5px' 
          }}>
            {error}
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

        <div className="btnWraper">
          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </div>
        
        <p className="form-link">
          Don't have an account? <a href="/signup">Signup</a>
        </p>
      </form>
    </div>
  )
}

export default Login