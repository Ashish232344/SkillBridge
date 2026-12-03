import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

function Requests() {
    const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem('token');

  // Load received requests
  const fetchRequests = async () => {
    try {
      const response = await fetch(
        'http://localhost:5000/api/requests/received',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not load requests');
      }

      setRequests(data);

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Accept or reject a request
  const respondRequest = async (requestId, status) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/requests/${requestId}/respond`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not update request');
      }

      setMessage(`Request ${status} successfully!`);
      fetchRequests();

    } catch (error) {
      setMessage(error.message);
    }
  };

  if (loading) {
    return <h2>Loading requests...</h2>;
  }

  return (
    <div className="requests-page">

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
      <h1>Received Skill Requests</h1>
      <p>Manage requests from other students.</p>

      {message && <p>{message}</p>}

      {requests.length === 0 ? (
        <p>You have not received any requests yet.</p>
      ) : (
        <div className="category-grid">
          {requests.map((request) => (
            <div className="category-card" key={request._id}>
              <h3>
                {request.sender?.fullName || 'Unknown Student'}
              </h3>

              <p>
                College: {request.sender?.collegeName || 'Not available'}
              </p>

              <p>
                Wants to learn: <strong>{request.skill}</strong>
              </p>

              <p>Message: {request.message}</p>

              <p>
                Status: <strong>{request.status.toUpperCase()}</strong>
              </p>

              {request.status === 'pending' && (
                <>
                  <button
                    className="accept-btn"
                    onClick={() => respondRequest(request._id, 'accepted')}
                  >
                    Accept
                  </button>

                  <button
                    className="reject-btn"
                    onClick={() => respondRequest(request._id, 'rejected')}
                  >
                    Reject
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Requests;