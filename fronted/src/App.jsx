
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import SentRequests from './pages/SentRequests';
import Requests from './pages/Requests';
import Profile from './pages/Profile';
import { useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate
} from 'react-router-dom';

import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';

function Home() {
  const navigate = useNavigate();

  const [searchSkill, setSearchSkill] = useState('');
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchMessage, setSearchMessage] = useState('');
  
  const [student, setStudent] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('student')) || null;
    } catch {
      return null;
    }
  });

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('student');
    setStudent(null);
    navigate('/');
  };

  // Search students by skill
  const handleSearch = async () => {
    const skill = searchSkill.trim();

    if (!skill) {
      setSearchMessage('Please enter a skill to search.');
      setStudents([]);
      return;
    }

    try {
      setLoading(true);
      setSearchMessage('');

      const response = await fetch(
        `http://localhost:5000/api/students?skill=${encodeURIComponent(skill)}`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch students');
      }

      const data = await response.json();

      const otherStudents = data.filter(
        item => item.email !== student?.email
      );

      setStudents(otherStudents);

      if (otherStudents.length === 0) {
        setSearchMessage(`No students found who can teach ${skill}.`);
      }

    } catch (error) {
      console.error('Search error:', error);
      setSearchMessage('Unable to search students. Please try again.');
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  // Send skill exchange request
  const sendRequest = async (receiverId) => {
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        alert('Please login first.');
        navigate('/login');
        return;
      }

      const skill = searchSkill.trim();

      const response = await fetch(
        'http://localhost:5000/api/requests',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            receiverId,
            skill,
            message: `Hi! I would like to learn ${skill} from you.`
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Request failed');
      }

      alert('Skill exchange request sent successfully!');

    } catch (error) {
      console.error('Request error:', error);
      alert(error.message);
    }
  };

  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <h2 className="logo">SkillBridge</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#explore">Explore Skills</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
  {student ? (
    <>
      <span>Welcome, {student.fullName}!</span>

      <Link to="/requests" className="profile-link">
        Received Requests
      </Link>

      <Link to="/sent-requests" className="profile-link">
        Sent Requests
      </Link>

      <Link to="/profile" className="profile-link">
        My Profile
      </Link>


      <Link to="/dashboard" className="profile-link">
       Dashboard
     </Link>

      <button
        className="login-btn"
        onClick={handleLogout}
      >
        Logout
      </button>
    </>
  ) : (
    <>
      <Link to="/login">Login</Link>
      <Link to="/register">Sign Up</Link>
    </>
  )}
</div>
      </nav>

      {/* Hero section */}
      <section className="hero" id="home">
        <div className="hero-content">

          <p className="tagline">
            LEARN TOGETHER. GROW TOGETHER.
          </p>

          <h1>
            Share Your Skills.<br />
            Learn Something New.
          </h1>

          <p className="hero-description">
            Connect with fellow students, exchange knowledge,
            and build new skills together.
          </p>

          {/* Search box */}
          <div className="search-box">
            <input
              type="text"
              placeholder="What skill do you want to learn?"
              value={searchSkill}
              onChange={(e) => setSearchSkill(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSearch();
              }}
            />

            <button
              onClick={handleSearch}
              disabled={loading}
            >
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>

          <p className="hero-note">
            Teach what you know. Learn what you love.
          </p>

        </div>
      </section>

      {/* Search messages */}
      {searchMessage && (
        <p className="search-message">{searchMessage}</p>
      )}

      {/* Search results */}
      {students.length > 0 && (
        <section className="search-results">
          <h2>Students Who Can Teach {searchSkill}</h2>

          <div className="category-grid">
            {students.map((item) => (
              <div className="category-card" key={item._id}>

                <h3>{item.fullName}</h3>
                <p>{item.collegeName}</p>
                <p>{item.department}</p>

                <strong>Skills They Can Teach:</strong>
                <p>{item.skillsToTeach?.join(', ')}</p>

                <strong>Skills They Want to Learn:</strong>
                <p>{item.skillsToLearn?.join(', ')}</p>

                <button
                  className="login-btn"
                  onClick={() => sendRequest(item._id)}
                >
                  Request to Learn
                </button>

              </div>
            ))}
          </div>
        </section>
      )}

      {/* Popular categories */}
      

      {/* About */}
      <section className="about" id="about">
        <h2>Why SkillBridge?</h2>
        <p>
          SkillBridge is a student community where everyone can
          become both a teacher and a learner. Share your knowledge
          and discover new opportunities through peer learning.
        </p>
      </section>

      <footer>
        <p>© 2026 SkillBridge. Learn, Share and Grow Together.</p>
      </footer>

    </div>
  );
}


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/requests"
          element={
            <ProtectedRoute>
              <Requests />
            </ProtectedRoute>
          }
        />

        <Route
          path="/sent-requests"
          element={
            <ProtectedRoute>
              <SentRequests />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
