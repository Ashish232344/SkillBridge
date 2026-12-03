
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';


function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [received, setReceived] = useState([]);
  const [sent, setSent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  // Load dashboard information
  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const token = localStorage.getItem('token');

        if (!token) {
          throw new Error('Please login first.');
        }

        const headers = {
          Authorization: `Bearer ${token}`
        };

        const [profileRes, receivedRes, sentRes] = await Promise.all([
          fetch('http://localhost:5000/api/profile/me', { headers }),
          fetch('http://localhost:5000/api/requests/received', { headers }),
          fetch('http://localhost:5000/api/requests/sent', { headers })
        ]);

        if (!profileRes.ok || !receivedRes.ok || !sentRes.ok) {
          throw new Error('Could not load dashboard information.');
        }

        const profileData = await profileRes.json();
        const receivedData = await receivedRes.json();
        const sentData = await sentRes.json();

        setProfile(profileData);
        setReceived(receivedData);
        setSent(sentData);
        setError('');

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    // Load immediately
    loadDashboard();

    // Check for new requests every 10 seconds
    const interval = setInterval(loadDashboard, 10000);

    return () => clearInterval(interval);
  }, []);

  if (loading) return <h2>Loading Dashboard...</h2>;
  if (error) return <p>{error}</p>;
  if (!profile) return <p>Profile not available.</p>;

  // Count requests
  const pending = received.filter(r => r.status === 'pending').length;
  const accepted = sent.filter(r => r.status === 'accepted').length;

  // Profile completion calculation
  const completionItems = [
    Boolean(profile.fullName),
    Boolean(profile.collegeName),
    Boolean(profile.department),
    Boolean(profile.bio?.trim()),
    Boolean(
      profile.skillsToTeach?.length > 0 &&
      profile.skillsToLearn?.length > 0
    )
  ];

  const completedItems = completionItems.filter(Boolean).length;
  const completionPercentage = Math.round(
    (completedItems / completionItems.length) * 100
  );

  // Recent activity
  const recentRequests = [...received, ...sent]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  // Pending notifications
  const notifications = received
    .filter(request => request.status === 'pending')
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <div className="dashboard-page">

      {/* Dashboard heading and notifications */}
      <div className="dashboard-header">
        <div>
          <h1>Welcome, {profile.fullName}!</h1>
          <p>Your SkillBridge Student Dashboard</p>
        </div>

        <div className="notification-wrapper">
          <button
            className="notification-button"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            🔔 Notifications
            {pending > 0 && (
              <span className="notification-count">{pending}</span>
            )}
          </button>

          {showNotifications && (
            <div className="notification-panel">
              <h3>New Skill Requests</h3>

              {notifications.length === 0 ? (
                <p>No new requests.</p>
              ) : (
                notifications.map(request => (
                  <div className="notification-item" key={request._id}>
                    <strong>
                      {request.sender?.fullName ||
                        request.senderName ||
                        'A student'}
                    </strong>
                    <p>
                      Wants to learn {request.skill} from you.
                    </p>
                    <span>Pending</span>
                  </div>
                ))
              )}

              <Link
                to="/requests"
                onClick={() => setShowNotifications(false)}
              >
                View All Requests
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Profile completion */}
      <div className="dashboard-card completion-card">
        <h2>Profile Completion</h2>

        <div className="completion-info">
          <span>Your profile is {completionPercentage}% complete</span>
          <strong>{completionPercentage}%</strong>
        </div>

        <div className="progress-background">
          <div
            className="progress-fill"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>

        <p>
          {completionPercentage === 100
            ? 'Excellent! Your profile is complete.'
            : 'Complete your profile to help other students know you better.'}
        </p>

        <Link to="/profile">Complete / Update Profile</Link>
      </div>

      {/* Statistics */}
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2>{profile.skillsToTeach?.length || 0}</h2>
          <p>Skills to Teach</p>
        </div>

        <div className="dashboard-card">
          <h2>{profile.skillsToLearn?.length || 0}</h2>
          <p>Skills to Learn</p>
        </div>

        <div className="dashboard-card">
          <h2>{received.length}</h2>
          <p>Requests Received</p>
        </div>

        <div className="dashboard-card">
          <h2>{sent.length}</h2>
          <p>Requests Sent</p>
        </div>
      </div>

      {/* Request overview */}
      <div className="dashboard-card">
        <h2>Request Overview</h2>
        <p>Pending received requests: {pending}</p>
        <p>Accepted sent requests: {accepted}</p>
      </div>

      {/* Recent activity */}
      <div className="dashboard-card">
        <h2>Recent Activity</h2>

        {recentRequests.length === 0 ? (
          <p>No recent requests.</p>
        ) : (
          recentRequests.map(request => (
            <div key={request._id}>
              <p>
                {request.skill} — {request.status.toUpperCase()}
              </p>
            </div>
          ))
        )}
      </div>

      {/* Navigation */}
      <div className="dashboard-links">
        <Link to="/">Home / Explore Skills</Link>
        <Link to="/profile">My Profile</Link>
        <Link to="/requests">Received Requests</Link>
        <Link to="/sent-requests">Sent Requests</Link>
      </div>

    </div>
  );
}

export default Dashboard;