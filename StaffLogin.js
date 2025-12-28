import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function StaffLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isButtonHovered, setIsButtonHovered] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.email && formData.password) {
      setIsLoading(true);
      setTimeout(() => {
        localStorage.setItem('staff', JSON.stringify({ email: formData.email, role: 'staff' }));
        navigate('/staff-dashboard');
      }, 500);
    } else {
      setError('Please fill all fields');
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: '#ffffff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Inter', Arial, sans-serif",
      position: 'relative',
      overflow: 'hidden'
    },
    decorCircle: {
      position: 'absolute',
      width: '500px',
      height: '500px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, rgba(45, 52, 54, 0.08) 0%, rgba(45, 52, 54, 0.02) 100%)',
      top: '-200px',
      right: '-200px',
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
      width: '420px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
      position: 'relative',
      zIndex: 10,
      border: '2px solid #2d3436'
    },
    title: {
      textAlign: 'center',
      marginBottom: '10px',
      color: '#2d3436'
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
      padding: '12px',
      backgroundColor: '#2d3436',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      cursor: 'pointer',
      marginTop: '10px'
    },
    error: {
      color: 'red',
      textAlign: 'center',
      marginBottom: '15px'
    },
    backLink: {
      textAlign: 'center',
      marginTop: '20px',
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
        <h2 style={styles.title}>Staff Login</h2>
        <p style={{ textAlign: 'center', color: '#2d3436', fontWeight: 'bold', marginBottom: '20px', fontSize: '12px' }}>SRI SHAKTHI INSTITUTE OF ENGINEERING AND TECHNOLOGY</p>

        {error && <p style={{ ...styles.error, animation: 'shake 0.5s ease-in-out' }}>{error}</p>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Staff Email"
            value={formData.email}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            style={styles.input}
            required
          />
          <button
            type="submit"
            style={{
              ...styles.button,
              transform: isButtonHovered ? 'translateY(-2px)' : 'translateY(0)',
              boxShadow: isButtonHovered ? '0 6px 20px rgba(0,0,0,0.25)' : 'none'
            }}
            onMouseEnter={() => setIsButtonHovered(true)}
            onMouseLeave={() => setIsButtonHovered(false)}
            disabled={isLoading}
          >
            {isLoading ? (
              <><span className="spinner"></span>Logging in...</>
            ) : (
              'Login as Staff'
            )}
          </button>
        </form>

        <p style={styles.backLink} onClick={() => navigate('/')}>
          ← Back to Home
        </p>
      </div>
    </div>
  );
}

export default StaffLogin;
