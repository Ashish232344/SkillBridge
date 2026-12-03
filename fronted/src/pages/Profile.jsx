import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';


function Profile() {
     const navigate = useNavigate();
  const [teachInput, setTeachInput] = useState('');
  const [learnInput, setLearnInput] = useState('');
  const [skillsToTeach, setSkillsToTeach] = useState([]);
  const [skillsToLearn, setSkillsToLearn] = useState([]);
  const [bio, setBio] = useState('');
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');
  const API = 'http://localhost:5000/api/profile/me';

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await axios.get(API, {
          headers: { Authorization: `Bearer ${token}` }
        });

        const student = response.data;
        setSkillsToTeach(student.skillsToTeach || []);
        setSkillsToLearn(student.skillsToLearn || []);
        setBio(student.bio || '');
      } catch (error) {
        console.error('Profile loading error:', error);
      }
    };

    if (token) loadProfile();
  }, []);

  const addSkill = (skill, setter, inputSetter) => {
  const value = skill.trim();

  if (value) {
    setter(current =>
      current.includes(value) ? current : [...current, value]
    );

    inputSetter('');
  }
};

  const saveProfile = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        API,
        { skillsToTeach, skillsToLearn, bio },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage('Profile saved successfully!');
    } catch (error) {
      console.error('Save profile error:', error);
      setMessage(error.response?.data?.message || 'Could not save profile');
    }
  };

  const removeSkill = (skill, setter, current) => {
    setter(current.filter(item => item !== skill));
  };

  return (
    <div className="profile-page">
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
      <h1>My SkillBridge Profile</h1>
      <p>Share your knowledge and discover what you can learn.</p>

      <form onSubmit={saveProfile}>
        <h3>Skills I Can Teach</h3>
        <input
          value={teachInput}
          onChange={e => setTeachInput(e.target.value)}
          placeholder="Example: Java, Python, React"
        />
        <button type="button" onClick={() =>
          addSkill(teachInput, setSkillsToTeach, setTeachInput)
        }>Add Skill</button>

        <div>
          {skillsToTeach.map(skill => (
            <span key={skill}>
              {skill}{' '}
              <button type="button" onClick={() =>
                removeSkill(skill, setSkillsToTeach, skillsToTeach)
              }>×</button>
            </span>
          ))}
        </div>

        <h3>Skills I Want to Learn</h3>
        <input
          value={learnInput}
          onChange={e => setLearnInput(e.target.value)}
          placeholder="Example: Data Science, UI Design"
        />
        <button type="button" onClick={() =>
          addSkill(learnInput, setSkillsToLearn, setLearnInput)
        }>Add Skill</button>

        <div>
          {skillsToLearn.map(skill => (
            <span key={skill}>
              {skill}{' '}
              <button type="button" onClick={() =>
                removeSkill(skill, setSkillsToLearn, skillsToLearn)
              }>×</button>
            </span>
          ))}
        </div>

        <h3>About Me</h3>
        <textarea
          value={bio}
          onChange={e => setBio(e.target.value)}
          placeholder="Tell other students about yourself..."
        />

        <button type="submit">Save Profile</button>
        {message && <p>{message}</p>}
      </form>
    </div>
  );
}

export default Profile;