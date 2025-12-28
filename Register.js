import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    studentId: '',
    department: '',
    section: '',
    role: 'student'
  });

  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isButtonHovered, setIsButtonHovered] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const departments = [
    'Computer Science',
    'Information Technology',
    'Electronics & Communication',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Civil Engineering',
    'Chemical Engineering',
    'Biotechnology'
  ];

  const sections = ['A', 'B', 'C', 'D', 'E'];
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      if (formData.role === 'teacher') {
        localStorage.setItem('teacher', JSON.stringify({
          email: formData.email,
          fullName: formData.fullName,
          department: formData.department,
          role: 'teacher'
        }));
        navigate('/teacher-dashboard');
      } else {
        localStorage.setItem('user', JSON.stringify({
          email: formData.email,
          fullName: formData.fullName,
          studentId: formData.studentId,
          department: formData.department,
          section: formData.section
        }));
        navigate('/dashboard');
      }
    }, 500);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: '#ffffff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Inter', Arial, sans-serif",
      padding: '20px',
      position: 'relative',
      overflow: 'hidden'
    },
    decorCircle: {
      position: 'absolute',
      width: '500px',
      height: '500px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, rgba(11, 79, 0, 0.08) 0%, rgba(11, 79, 0, 0.02) 100%)',
      bottom: '-200px',
      left: '-200px',
      animation: 'float 8s ease-in-out infinite'
    },
    watermark: {
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '400px',
      height: '400px',
      opacity: 0.05,
      zIndex: 1,
      pointerEvents: 'none',
      userSelect: 'none'
    },
    card: {
      backgroundColor: 'white',
      padding: '50px',
      borderRadius: '20px',
      width: '480px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
      position: 'relative',
      zIndex: 10,
      border: '2px solid #0b4f00'
    },
    title: {
      textAlign: 'center',
      marginBottom: '30px',
      color: '#0b4f00'
    },
    input: {
      width: '100%',
      padding: '12px',
      marginBottom: '15px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      fontSize: '14px',
      boxSizing: 'border-box'
    },
    button: {
      width: '100%',
      padding: '14px',
      backgroundColor: '#0b4f00',
      color: '#ffe600',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      cursor: 'pointer',
      marginTop: '10px',
      fontWeight: 'bold',
      transition: 'all 0.3s',
      boxShadow: '0 4px 15px rgba(11, 79, 0, 0.3)'
    },
    error: {
      color: 'red',
      textAlign: 'center',
      marginBottom: '15px'
    },
    link: {
      textAlign: 'center',
      marginTop: '20px'
    },
    linkText: {
      color: '#0b4f00',
      cursor: 'pointer',
      textDecoration: 'underline'
    },
    backLink: {
      textAlign: 'center',
      marginTop: '15px',
      color: '#666',
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.decorCircle}></div>
      <img src="/siet-logo.svg" alt="SIET" style={styles.watermark} />
      <div style={{
        ...styles.card,
        animation: isLoaded ? 'slideUp 0.6s ease-out forwards' : 'none',
        opacity: isLoaded ? 1 : 0
      }}>
        <h2 style={styles.title}>Create Account</h2>
        <p style={{ textAlign: 'center', color: '#0b4f00', fontWeight: 'bold', marginBottom: '20px', fontSize: '12px' }}>SRI SHAKTHI INSTITUTE OF ENGINEERING AND TECHNOLOGY</p>

        {error && <p style={{ ...styles.error, animation: 'shake 0.5s ease-in-out' }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Register as:</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              style={{ ...styles.input, marginBottom: '15px' }}
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
            required
          />
          {formData.role === 'student' && (
            <input
              type="text"
              name="studentId"
              placeholder="Student ID"
              value={formData.studentId}
              onChange={handleChange}
              style={styles.input}
              required
            />
          )}
          <select
            name="department"
            value={formData.department}
            onChange={handleChange}
            style={styles.input}
            required
          >
            <option value="">Select Department</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
          {formData.role === 'student' && (
            <select
              name="section"
              value={formData.section}
              onChange={handleChange}
              style={styles.input}
              required
            >
              <option value="">Select Section</option>
              {sections.map((sec) => (
                <option key={sec} value={sec}>Section {sec}</option>
              ))}
            </select>
          )}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <button
            type="submit"
            style={{
              ...styles.button,
              transform: isButtonHovered ? 'translateY(-2px)' : 'translateY(0)',
              boxShadow: isButtonHovered ? '0 6px 20px rgba(11, 79, 0, 0.5)' : '0 4px 15px rgba(11, 79, 0, 0.3)'
            }}
            onMouseEnter={() => setIsButtonHovered(true)}
            onMouseLeave={() => setIsButtonHovered(false)}
            disabled={isLoading}
          >
            {isLoading ? (
              <><span className="spinner"></span>Creating Account...</>
            ) : (
              'Register'
            )}
          </button>
        </form>

        <p style={styles.link}>
          Already have an account?{' '}
          <span style={styles.linkText} onClick={() => navigate('/login')}>
            Login
          </span>
        </p>

        <p style={styles.backLink} onClick={() => navigate('/')}>
          ← Back to Home
        </p>
      </div>
    </div>
  );
}

export default Register;
