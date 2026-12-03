import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

function SentRequests() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchSentRequests = async () => {
      try {
        const token = localStorage.getItem('token');

        const response = await fetch(
          'http://localhost:5000/api/requests/sent',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Unable to fetch requests');
        }

        setRequests(data);
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSentRequests();
  }, []);

  if (loading) {
    return <h2>Loading sent requests...</h2>;
  }

  return (
    <div className="sent-requests-page">
        <div className="page-navigation">
  <button
    className="back-button"
    onClick={() => navigate('/dashboard')}
  >
    ← Back to Dashboard
  </button>

  <div className="page-nav-links">
    <Link to="/">Home</Link>
    <Link to="/dashboard">Dashboard</Link>
    <Link to="/profile">My Profile</Link>
    <Link to="/requests">Received Requests</Link>
    <Link to="/sent-requests">Sent Requests</Link>
  </div>
</div>

      <h1>Sent Skill Requests</h1>
      <p>Track the requests you have sent to other students.</p>

      {message && <p>{message}</p>}

      {requests.length === 0 ? (
        <p>You have not sent any requests yet.</p>
      ) : (
        <div className="request-grid">
          {requests.map((request) => (
            <div className="request-card" key={request._id}>
              <h2>{request.receiver?.fullName || request.receiverName}</h2>

              <p>
                <strong>College:</strong>{' '}
                {request.receiver?.collegeName || 'Not available'}
              </p>

              <p>
                <strong>Skill Requested:</strong> {request.skill}
              </p>

              <p>
                <strong>Message:</strong> {request.message}
              </p>

              <p>
                <strong>Status:</strong>{' '}
                <span className={`status-${request.status}`}>
                  {request.status.toUpperCase()}
                </span>
              </p>

              <p>
                <strong>Sent On:</strong>{' '}
                {new Date(request.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SentRequests;