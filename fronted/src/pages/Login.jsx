
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Login() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await axios.post(
        'http://localhost:5000/api/auth/login',
        formData
      )

      // Save authentication details
      localStorage.setItem('token', response.data.token)
      localStorage.setItem(
        'student',
        JSON.stringify(response.data.student)
      )

      setMessage('Login successful!')

    setTimeout(() => {
    navigate('/dashboard')
  }, 1000)
  
    } catch (error) {
  console.error('LOGIN ERROR:', error);

  console.error('SERVER RESPONSE:', error.response?.data);

  setMessage(
    error.response?.data?.message ||
    error.message ||
    'Login failed. Please try again.'
  );
} finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Welcome Back!</h1>
        <p>Login to your SkillBridge account</p>

        {message && <p role="alert">{message}</p>}

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <p className="auth-switch">
          Don't have an account? <Link to="/register">Sign Up</Link>
        </p>

        <Link to="/">Back to Home</Link>
      </form>
    </div>
  )
}

export default Login