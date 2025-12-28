import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function StudentEditProfile() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    studentId: '',
    department: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setFormData({
        fullName: user.fullName || '',
        email: user.email || '',
        studentId: user.studentId || '',
        department: user.department || ''
      });
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      const updatedUser = { ...user, ...formData };
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setMessage('Profile updated successfully!');
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif',
      position: 'relative',
      overflow: 'hidden'
    },
    decorCircle: {
      position: 'absolute',
      width: '600px',
      height: '600px',
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.1)',
      top: '-200px',
      right: '-200px',
      animation: 'float 6s ease-in-out infinite'
    },
    decorCircle2: {
      position: 'absolute',
      width: '400px',
      height: '400px',
      borderRadius: '50%',
      background: 'rgba(255,255,255,0.05)',
      bottom: '-100px',
      left: '-100px',
      animation: 'float 8s ease-in-out infinite reverse'
    },
    card: {
      maxWidth: '500px',
      margin: '0 auto',
      background: 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '40px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      border: '1px solid rgba(255,255,255,0.2)',
      position: 'relative',
      zIndex: 10,
      transform: 'translateY(0)',
      transition: 'all 0.3s ease'
    },
    title: {
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#333',
      marginBottom: '30px',
      textAlign: 'center',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    message: {
      padding: '15px',
      marginBottom: '25px',
      backgroundColor: '#d4edda',
      color: '#155724',
      border: '1px solid #c3e6cb',
      borderRadius: '10px',
      textAlign: 'center',
      fontWeight: '500',
      animation: 'slideIn 0.3s ease'
    },
    formGroup: {
      marginBottom: '25px'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      fontWeight: '600',
      color: '#555',
      fontSize: '14px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    input: {
      width: '100%',
      padding: '15px',
      border: '2px solid #e1e5e9',
      borderRadius: '12px',
      fontSize: '16px',
      transition: 'all 0.3s ease',
      backgroundColor: 'rgba(255,255,255,0.8)',
      boxSizing: 'border-box'
    },
    inputFocus: {
      borderColor: '#667eea',
      boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)',
      transform: 'translateY(-2px)'
    },
    inputHover: {
      borderColor: '#764ba2',
      transform: 'translateY(-1px)'
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      marginTop: '35px'
    },
    button: {
      flex: 1,
      padding: '15px 30px',
      border: 'none',
      borderRadius: '12px',
      fontSize: '16px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      position: 'relative',
      overflow: 'hidden'
    },
    buttonSave: {
      background: 'linear-gradient(135deg, #28a745, #20c997)',
      color: 'white',
      boxShadow: '0 4px 15px rgba(40, 167, 69, 0.4)'
    },
    buttonSaveHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(40, 167, 69, 0.5)'
    },
    buttonCancel: {
      background: 'linear-gradient(135deg, #6c757d, #5a6268)',
      color: 'white',
      boxShadow: '0 4px 15px rgba(108, 117, 125, 0.3)'
    },
    buttonCancelHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(108, 117, 125, 0.4)'
    }
  };

  const [inputStyles, setInputStyles] = useState({
    fullName: styles.input,
    email: styles.input,
    studentId: styles.input,
    department: styles.input
  });

  const [buttonStyles, setButtonStyles] = useState({
    save: { ...styles.button, ...styles.buttonSave },
    cancel: { ...styles.button, ...styles.buttonCancel }
  });

  const handleInputFocus = (fieldName) => {
    setInputStyles({ ...inputStyles, [fieldName]: { ...styles.input, ...styles.inputFocus } });
  };

  const handleInputBlur = (fieldName) => {
    setInputStyles({ ...inputStyles, [fieldName]: styles.input });
  };

  const handleInputHover = (fieldName) => {
    setInputStyles({ ...inputStyles, [fieldName]: { ...styles.input, ...styles.inputHover } });
  };

  return (
    <div style={styles.container}>
      <div style={styles.decorCircle}></div>
      <div style={styles.decorCircle2}></div>
      
      <div style={styles.card}>
        <h1 style={styles.title}>Edit Profile</h1>
        
        {message && <div style={styles.message}>{message}</div>}
        
        <form style={{ maxWidth: '400px', margin: '20px 0' }} onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Full Name:</label>
            <input 
              type="text" 
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              onFocus={() => handleInputFocus('fullName')}
              onBlur={() => handleInputBlur('fullName')}
              onMouseEnter={() => handleInputHover('fullName')}
              onMouseLeave={() => handleInputBlur('fullName')}
              style={inputStyles.fullName}
              placeholder="Enter your full name"
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Email:</label>
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              onFocus={() => handleInputFocus('email')}
              onBlur={() => handleInputBlur('email')}
              onMouseEnter={() => handleInputHover('email')}
              onMouseLeave={() => handleInputBlur('email')}
              style={inputStyles.email}
              placeholder="Enter your email"
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Student ID:</label>
            <input 
              type="text" 
              name="studentId"
              value={formData.studentId}
              onChange={handleChange}
              onFocus={() => handleInputFocus('studentId')}
              onBlur={() => handleInputBlur('studentId')}
              onMouseEnter={() => handleInputHover('studentId')}
              onMouseLeave={() => handleInputBlur('studentId')}
              style={inputStyles.studentId}
              placeholder="Enter your student ID"
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Department:</label>
            <input 
              type="text" 
              name="department"
              value={formData.department}
              onChange={handleChange}
              onFocus={() => handleInputFocus('department')}
              onBlur={() => handleInputBlur('department')}
              onMouseEnter={() => handleInputHover('department')}
              onMouseLeave={() => handleInputBlur('department')}
              style={inputStyles.department}
              placeholder="Enter your department"
            />
          </div>
          
          <div style={styles.buttonGroup}>
            <button 
              type="submit"
              style={buttonStyles.save}
              onMouseEnter={() => setButtonStyles({ ...buttonStyles, save: { ...styles.button, ...styles.buttonSave, ...styles.buttonSaveHover } })}
              onMouseLeave={() => setButtonStyles({ ...buttonStyles, save: { ...styles.button, ...styles.buttonSave } })}
            >
              Save Changes
            </button>
            <button 
              type="button"
              onClick={() => navigate("/dashboard")}
              style={buttonStyles.cancel}
              onMouseEnter={() => setButtonStyles({ ...buttonStyles, cancel: { ...styles.button, ...styles.buttonCancel, ...styles.buttonCancelHover } })}
              onMouseLeave={() => setButtonStyles({ ...buttonStyles, cancel: { ...styles.button, ...styles.buttonCancel } })}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default StudentEditProfile;