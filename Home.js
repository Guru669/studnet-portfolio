import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const styles = {
    container: {
      minHeight: '100vh',
      background: '#ffffff',
      fontFamily: "'Inter', Arial, sans-serif",
      position: 'relative',
      overflow: 'hidden'
    },
    decorCircle1: {
      position: 'absolute',
      width: '400px',
      height: '400px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, rgba(11, 79, 0, 0.08) 0%, rgba(11, 79, 0, 0.03) 100%)',
      top: '-100px',
      right: '-100px',
      animation: 'float 8s ease-in-out infinite'
    },
    decorCircle2: {
      position: 'absolute',
      width: '300px',
      height: '300px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, rgba(11, 79, 0, 0.06) 0%, rgba(11, 79, 0, 0.02) 100%)',
      bottom: '-50px',
      left: '-50px',
      animation: 'float 6s ease-in-out infinite',
      animationDelay: '1s'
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
    nav: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px 50px',
      backgroundColor: '#0b4f00',
      backdropFilter: 'blur(10px)',
      position: 'relative',
      zIndex: 10,
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    logo: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: '#ffe600'
    },
    navButtons: {
      display: 'flex',
      gap: '15px'
    },
    btnLogin: {
      padding: '10px 25px',
      backgroundColor: 'transparent',
      color: '#ffe600',
      border: '2px solid #ffe600',
      borderRadius: '25px',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.3s',
      fontWeight: '500'
    },
    btnLoginHover: {
      backgroundColor: '#ffe600',
      color: '#0b4f00',
      transform: 'translateY(-2px)',
      boxShadow: '0 4px 15px rgba(255, 230, 0, 0.4)'
    },
    btnRegister: {
      padding: '10px 25px',
      backgroundColor: '#ffe600',
      color: '#0b4f00',
      border: 'none',
      borderRadius: '25px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: 'bold',
      transition: 'all 0.3s',
      boxShadow: '0 4px 15px rgba(255, 230, 0, 0.4)'
    },
    btnRegisterHover: {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 25px rgba(255, 230, 0, 0.6)'
    },
    ctaButton: {
      padding: '15px 40px',
      backgroundColor: '#0b4f00',
      color: '#ffe600',
      border: 'none',
      borderRadius: '30px',
      cursor: 'pointer',
      fontSize: '18px',
      fontWeight: 'bold',
      transition: 'all 0.3s',
      boxShadow: '0 8px 25px rgba(11, 79, 0, 0.3)'
    },
    ctaButtonHover: {
      transform: 'translateY(-3px)',
      boxShadow: '0 12px 35px rgba(11, 79, 0, 0.4)',
      backgroundColor: '#0a3d00'
    },
    hero: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '100px 20px',
      color: '#333',
      position: 'relative',
      zIndex: 5
    },
    heroTitle: {
      fontSize: '48px',
      marginBottom: '20px',
      fontWeight: 'bold',
      color: '#0b4f00'
    },
    heroSubtitle: {
      fontSize: '20px',
      marginBottom: '40px',
      maxWidth: '600px',
      lineHeight: '1.6',
      color: '#555'
    },
    features: {
      display: 'flex',
      justifyContent: 'center',
      gap: '40px',
      padding: '60px 20px',
      flexWrap: 'wrap'
    },
    featureCard: {
      backgroundColor: '#ffffff',
      backdropFilter: 'blur(10px)',
      padding: '30px',
      borderRadius: '15px',
      width: '280px',
      textAlign: 'center',
      color: '#0b4f00',
      transition: 'all 0.3s',
      border: '2px solid #0b4f00',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
    },
    featureCardHover: {
      transform: 'translateY(-5px)',
      boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
      backgroundColor: '#f8f9fa'
    },
    featureIcon: {
      fontSize: '40px',
      marginBottom: '15px'
    },
    featureTitle: {
      fontSize: '20px',
      marginBottom: '10px',
      fontWeight: 'bold'
    },
    featureDesc: {
      fontSize: '14px',
      lineHeight: '1.5'
    }
  };

  const [buttonStyles, setButtonStyles] = useState({
    staffLogin: {},
    studentLogin: {},
    register: {},
    cta: {}
  });

  const [cardStyles, setCardStyles] = useState({
    card1: {},
    card2: {},
    card3: {},
    card4: {}
  });

  const handleButtonHover = (buttonType) => {
    setButtonStyles({
      ...buttonStyles,
      [buttonType]: styles[`${buttonType}Hover`]
    });
  };

  const handleButtonLeave = (buttonType) => {
    setButtonStyles({
      ...buttonStyles,
      [buttonType]: {}
    });
  };

  const handleCardHover = (cardIndex) => {
    setCardStyles({
      ...cardStyles,
      [`card${cardIndex}`]: styles.featureCardHover
    });
  };

  const handleCardLeave = (cardIndex) => {
    setCardStyles({
      ...cardStyles,
      [`card${cardIndex}`]: {}
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.decorCircle1}></div>
      <div style={styles.decorCircle2}></div>
      <img src="/siet-logo.svg" alt="SIET" style={styles.watermark} />

      {/* Navigation */}
      <nav style={{
        ...styles.nav,
        animation: isLoaded ? 'slideDown 0.6s ease-out forwards' : 'none',
        opacity: isLoaded ? 1 : 0
      }}>
        <div style={styles.logo}>SIET Student Portfolio</div>
        <div style={styles.navButtons}>
          <button
            style={{ ...styles.btnLogin, ...buttonStyles.staffLogin }}
            onClick={() => navigate('/staff-login')}
            onMouseEnter={() => handleButtonHover('btnLogin')}
            onMouseLeave={() => handleButtonLeave('btnLogin')}
          >
            Staff Login
          </button>

          <button
            style={{ ...styles.btnLogin, ...buttonStyles.studentLogin }}
            onClick={() => navigate('/student-login')}
            onMouseEnter={() => handleButtonHover('btnLogin')}
            onMouseLeave={() => handleButtonLeave('btnLogin')}
          >
            Student Login
          </button>
          <button
            style={{ ...styles.btnRegister, ...buttonStyles.register }}
            onClick={() => navigate('/register')}
            onMouseEnter={() => handleButtonHover('btnRegister')}
            onMouseLeave={() => handleButtonLeave('btnRegister')}
          >
            Register
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div style={{
        ...styles.hero,
        animation: isLoaded ? 'slideUp 0.8s ease-out 0.2s forwards' : 'none',
        opacity: isLoaded ? 1 : 0
      }}>
        <div style={{
          backgroundColor: '#ffe600',
          padding: '15px 30px',
          borderRadius: '10px',
          marginBottom: '30px',
          boxShadow: '0 4px 20px rgba(255, 230, 0, 0.3)'
        }}>
          <h2 style={{ color: '#0b4f00', margin: 0, fontSize: '24px', fontWeight: 'bold' }}>SRI SHAKTHI INSTITUTE OF ENGINEERING AND TECHNOLOGY</h2>
        </div>
        <h1 style={styles.heroTitle}>Student Portfolio System</h1>
        <p style={styles.heroSubtitle}>
          Showcase your achievements, certificates, projects, and skills.
          Create a professional portfolio to share with recruiters and faculty.
        </p>
        <button
          style={{
            ...styles.ctaButton,
            ...buttonStyles.cta,
            animation: isLoaded ? 'pulse 2s ease-in-out infinite 1.5s' : 'none'
          }}
          onClick={() => navigate('/register')}
          onMouseEnter={() => handleButtonHover('ctaButton')}
          onMouseLeave={() => handleButtonLeave('ctaButton')}
        >
          Get Started Free
        </button>
      </div>

      {/* Features Section */}
      <div style={styles.features}>
        <div style={{
          ...styles.featureCard,
          animation: isLoaded ? 'slideUp 0.6s ease-out 0.4s forwards' : 'none',
          opacity: 0
        }}>
          <div style={styles.featureIcon}>🏆</div>
          <h3 style={styles.featureTitle}>Achievements</h3>
          <p style={styles.featureDesc}>
            Display your academic achievements, awards, and honors in one place.
          </p>
        </div>

        <div style={{
          ...styles.featureCard,
          animation: isLoaded ? 'slideUp 0.6s ease-out 0.5s forwards' : 'none',
          opacity: 0
        }}>
          <div style={styles.featureIcon}>📜</div>
          <h3 style={styles.featureTitle}>Certificates</h3>
          <p style={styles.featureDesc}>
            Upload and showcase your certificates and certifications.
          </p>
        </div>

        <div style={{
          ...styles.featureCard,
          animation: isLoaded ? 'slideUp 0.6s ease-out 0.6s forwards' : 'none',
          opacity: 0
        }}>
          <div style={styles.featureIcon}>💼</div>
          <h3 style={styles.featureTitle}>Projects</h3>
          <p style={styles.featureDesc}>
            Highlight your projects with descriptions and links.
          </p>
        </div>

        <div style={{
          ...styles.featureCard,
          animation: isLoaded ? 'slideUp 0.6s ease-out 0.7s forwards' : 'none',
          opacity: 0
        }}>
          <div style={styles.featureIcon}>🔗</div>
          <h3 style={styles.featureTitle}>Share</h3>
          <p style={styles.featureDesc}>
            Share your portfolio publicly or keep it private.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
