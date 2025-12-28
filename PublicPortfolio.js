import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function PublicPortfolio() {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const [portfolio, setPortfolio] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // In real app, fetch from API using studentId
    const storedPortfolio = localStorage.getItem('portfolio');
    const storedUser = localStorage.getItem('user');
    
    if (storedPortfolio && storedUser) {
      const p = JSON.parse(storedPortfolio);
      const u = JSON.parse(storedUser);
      
      if (p.isPublic) {
        setPortfolio(p);
        setUser(u);
      }
    }
  }, [studentId]);

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f5f7fa',
      fontFamily: 'Arial, sans-serif'
    },
    header: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '60px 20px',
      textAlign: 'center'
    },
    avatar: {
      width: '120px',
      height: '120px',
      backgroundColor: 'white',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '48px',
      margin: '0 auto 20px'
    },
    name: {
      fontSize: '32px',
      marginBottom: '10px'
    },
    info: {
      opacity: '0.9'
    },
    content: {
      maxWidth: '900px',
      margin: '0 auto',
      padding: '40px 20px'
    },
    section: {
      backgroundColor: 'white',
      padding: '25px',
      borderRadius: '12px',
      marginBottom: '20px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.08)'
    },
    sectionTitle: {
      fontSize: '20px',
      color: '#667eea',
      marginBottom: '20px',
      borderBottom: '2px solid #667eea',
      paddingBottom: '10px'
    },
    skillTag: {
      display: 'inline-block',
      padding: '6px 14px',
      backgroundColor: '#667eea',
      color: 'white',
      borderRadius: '20px',
      margin: '4px',
      fontSize: '14px'
    },
    item: {
      padding: '15px',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px',
      marginBottom: '12px'
    },
    itemTitle: {
      fontWeight: 'bold',
      fontSize: '16px',
      marginBottom: '5px'
    },
    itemDesc: {
      color: '#666',
      marginBottom: '5px'
    },
    itemMeta: {
      color: '#999',
      fontSize: '13px'
    },
    backBtn: {
      position: 'fixed',
      top: '20px',
      left: '20px',
      padding: '10px 20px',
      backgroundColor: 'rgba(255,255,255,0.2)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer'
    },
    notFound: {
      textAlign: 'center',
      padding: '100px 20px'
    }
  };

  if (!portfolio || !user) {
    return (
      <div style={styles.container}>
        <div style={styles.notFound}>
          <h1>Portfolio Not Found</h1>
          <p>This portfolio is either private or doesn't exist.</p>
          <button 
            style={{ ...styles.backBtn, position: 'static', backgroundColor: '#667eea', marginTop: '20px' }}
            onClick={() => navigate('/')}
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={() => navigate(-1)}>← Back</button>
        <div style={styles.avatar}>
          {portfolio.profilePhoto ? (
            <img src={portfolio.profilePhoto} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
          ) : (
            user.fullName ? user.fullName.charAt(0).toUpperCase() : '👤'
          )}
        </div>
        <h1 style={styles.name}>{user.fullName || 'Student'}</h1>
        <p style={styles.info}>{user.department} | Section {user.section} | {user.studentId}</p>
      </div>

      <div style={styles.content}>
        {portfolio.bio && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>About Me</h2>
            <p>{portfolio.bio}</p>
          </div>
        )}

        {portfolio.skills.length > 0 && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Skills</h2>
            {portfolio.skills.map((skill, i) => (
              <span key={i} style={styles.skillTag}>{skill}</span>
            ))}
          </div>
        )}

        {portfolio.achievements.length > 0 && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Achievements</h2>
            {portfolio.achievements.map((item) => (
              <div key={item.id} style={styles.item}>
                <div style={styles.itemTitle}>{item.title}</div>
                <div style={styles.itemDesc}>{item.description}</div>
                <div style={styles.itemMeta}>{item.date}</div>
              </div>
            ))}
          </div>
        )}

        {portfolio.certificates.length > 0 && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Certificates</h2>
            {portfolio.certificates.map((item) => (
              <div key={item.id} style={styles.item}>
                <div style={styles.itemTitle}>{item.title}</div>
                <div style={styles.itemDesc}>Issued by: {item.issuer}</div>
                <div style={styles.itemMeta}>{item.date}</div>
                {item.link && <a href={item.link} target="_blank" rel="noreferrer">View Certificate</a>}
              </div>
            ))}
          </div>
        )}

        {portfolio.projects.length > 0 && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Projects</h2>
            {portfolio.projects.map((item) => (
              <div key={item.id} style={styles.item}>
                <div style={styles.itemTitle}>{item.title}</div>
                <div style={styles.itemDesc}>{item.description}</div>
                <div style={{ color: '#667eea', fontSize: '13px', marginBottom: '5px' }}>
                  Tech: {item.technologies}
                </div>
                {item.link && <a href={item.link} target="_blank" rel="noreferrer">View Project</a>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PublicPortfolio;
