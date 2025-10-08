import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout, selectUser, selectIsAuthenticated } from '../Redux/slice/authSlice'
import { fetchUserProfile, fetchUserPosts, selectUserProfile, selectUserPosts, selectUserLoading } from '../Redux/slice/userSlice'
import '../styles/css/dashboard.css'

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Auth state
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  
  // User state (from userSlice)
  const userProfile = useSelector(selectUserProfile);
  const userPosts = useSelector(selectUserPosts);
  const userLoading = useSelector(selectUserLoading);

  // Fetch user data on component mount
  useEffect(() => {
    if (isAuthenticated && user) {
      dispatch(fetchUserProfile(user.id));
      dispatch(fetchUserPosts(user.id));
    }
  }, [dispatch, isAuthenticated, user]);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  // Handle logout
  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  if (!isAuthenticated || !user) {
    return null; // or a loading spinner
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Welcome, {user.name}!</h1>
        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </header>

      <div className="dashboard-content">
        <div className="user-info-section">
          <h2>User Information</h2>
          <div className="info-card">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Company ID:</strong> {user.companyId}</p>
            <p><strong>User ID:</strong> {user.id}</p>
          </div>
        </div>

        {userLoading ? (
          <div className="loading">Loading user data...</div>
        ) : (
          <>
            {userProfile && (
              <div className="profile-section">
                <h2>Extended Profile</h2>
                <div className="info-card">
                  <p><strong>Username:</strong> {userProfile.username}</p>
                  <p><strong>Phone:</strong> {userProfile.phone}</p>
                  <p><strong>Website:</strong> {userProfile.website}</p>
                  {userProfile.address && (
                    <p><strong>City:</strong> {userProfile.address.city}</p>
                  )}
                  {userProfile.company && (
                    <p><strong>Company:</strong> {userProfile.company.name}</p>
                  )}
                </div>
              </div>
            )}

            {userPosts && userPosts.length > 0 && (
              <div className="posts-section">
                <h2>Your Posts ({userPosts.length})</h2>
                <div className="posts-grid">
                  {userPosts.slice(0, 6).map(post => (
                    <div key={post.id} className="post-card">
                      <h3>{post.title}</h3>
                      <p>{post.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Dashboard

