import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editedUser, setEditedUser] = useState({});
  const [hoveredTab, setHoveredTab] = useState('');
  const [hoveredCard, setHoveredCard] = useState('');
  const [portfolio, setPortfolio] = useState({
    isPublic: false,
    bio: '',
    profilePhoto: '',
    skills: [],
    achievements: [],
    certificates: [],
    projects: [],
    extracurricular: []
  });

  const [newAchievement, setNewAchievement] = useState({ title: '', description: '', date: '', file: '' });
  const [newCertificate, setNewCertificate] = useState({ title: '', issuer: '', date: '', link: '', file: '' });
  const [newProject, setNewProject] = useState({ title: '', description: '', technologies: '', link: '' });

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
      return;
    }
    setUser(JSON.parse(storedUser));

    const storedPortfolio = localStorage.getItem('portfolio');
    if (storedPortfolio) {
      setPortfolio(JSON.parse(storedPortfolio));
    }
  }, [navigate]);

  const savePortfolio = (newPortfolio) => {
    setPortfolio(newPortfolio);
    try {
      localStorage.setItem('portfolio', JSON.stringify(newPortfolio));
    } catch (e) {
      if (e.name === 'QuotaExceededError' || e.code === 22) {
        alert('Storage quota exceeded! Image is too large.');
        const storedPortfolio = localStorage.getItem('portfolio');
        if (storedPortfolio) {
          setPortfolio(JSON.parse(storedPortfolio));
        }
      }
    }
  };

  const compressImage = (file, maxWidth = 400, quality = 0.7) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  };

  const handleEditProfile = () => {
    setIsEditingProfile(true);
    setEditedUser({
      fullName: user?.fullName || '',
      email: user?.email || '',
      studentId: user?.studentId || '',
      department: user?.department || '',
      section: user?.section || ''
    });
  };

  const handleSaveProfile = () => {
    const updatedUser = { ...user, ...editedUser };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    setIsEditingProfile(false);
  };

  const handleCancelEdit = () => {
    setIsEditingProfile(false);
    setEditedUser({});
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const compressedImage = await compressImage(file);
      savePortfolio({ ...portfolio, profilePhoto: compressedImage });
    }
  };

  const handleAchievementFile = async (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        const result = await compressImage(file, 600, 0.7);
        setNewAchievement({ ...newAchievement, file: result });
      } else {
        const reader = new FileReader();
        reader.onloadend = () => setNewAchievement({ ...newAchievement, file: reader.result });
        reader.readAsDataURL(file);
      }
    }
  };

  const handleCertificateFile = async (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        const result = await compressImage(file, 600, 0.7);
        setNewCertificate({ ...newCertificate, file: result });
      } else {
        const reader = new FileReader();
        reader.onloadend = () => setNewCertificate({ ...newCertificate, file: reader.result });
        reader.readAsDataURL(file);
      }
    }
  };

  const addAchievement = () => {
    if (newAchievement.title) {
      savePortfolio({ ...portfolio, achievements: [...portfolio.achievements, { ...newAchievement, id: Date.now() }] });
      setNewAchievement({ title: '', description: '', date: '', file: '' });
    }
  };

  const addCertificate = () => {
    if (newCertificate.title) {
      savePortfolio({ ...portfolio, certificates: [...portfolio.certificates, { ...newCertificate, id: Date.now() }] });
      setNewCertificate({ title: '', issuer: '', date: '', link: '', file: '' });
    }
  };

  const addProject = () => {
    if (newProject.title) {
      savePortfolio({ ...portfolio, projects: [...portfolio.projects, { ...newProject, id: Date.now() }] });
      setNewProject({ title: '', description: '', technologies: '', link: '' });
    }
  };

  if (!user) return null;

  const tabIcons = { profile: '👤', achievements: '🏆', certificates: '📜', projects: '💻', settings: '⚙️' };
  const tabs = ['profile', 'achievements', 'certificates', 'projects', 'settings'];

  const styles = {
    container: { minHeight: '100vh', fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif", backgroundColor: '#f5f7fa', position: 'relative' },
    watermark: { position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '400px', height: '400px', opacity: 0.05, zIndex: 0, pointerEvents: 'none', userSelect: 'none' },
    header: { background: 'linear-gradient(135deg, #1e5631 0%, #2e7d32 100%)', color: 'white', padding: '25px 50px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 20px rgba(30, 86, 49, 0.3)', position: 'relative', zIndex: 1 },
    headerTitle: { fontSize: '28px', fontWeight: 'bold', margin: 0, display: 'flex', alignItems: 'center', gap: '15px' },
    welcomeText: { fontSize: '16px', opacity: 0.9, margin: '5px 0 0 0' },
    headerRight: { display: 'flex', alignItems: 'center', gap: '15px' },
    btn: { padding: '12px 24px', background: 'linear-gradient(135deg, #ffc107 0%, #ffca28 100%)', color: '#000', border: 'none', borderRadius: '25px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', transition: 'all 0.3s ease', boxShadow: '0 4px 15px rgba(255, 193, 7, 0.3)' },
    logoutBtn: { padding: '12px 24px', background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)', color: 'white', border: 'none', borderRadius: '25px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', boxShadow: '0 4px 15px rgba(220, 53, 69, 0.3)' },
    nav: { backgroundColor: '#1a4d2e', padding: '0 50px', display: 'flex', gap: '5px', borderBottom: '4px solid #ffc107', position: 'relative', zIndex: 1 },
    navItem: { padding: '18px 30px', cursor: 'pointer', transition: 'all 0.3s ease', fontSize: '15px', color: 'rgba(255,255,255,0.85)', backgroundColor: 'transparent', border: 'none', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '10px' },
    navItemActive: { backgroundColor: '#ffc107', color: '#000', fontWeight: 'bold' },
    main: { padding: '40px 50px', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 },
    card: { background: 'white', padding: '30px', borderRadius: '16px', marginBottom: '25px', boxShadow: '0 4px 25px rgba(0,0,0,0.08)', border: '1px solid #e8e8e8' },
    cardTitle: { fontSize: '20px', marginBottom: '20px', color: '#1e5631', borderBottom: '3px solid #ffc107', paddingBottom: '12px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '10px' },
    profilePhoto: { width: '150px', height: '150px', borderRadius: '50%', backgroundColor: '#ffc107', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '60px', color: '#1e5631', fontWeight: 'bold', margin: '0 auto 20px', border: '5px solid #fff', boxShadow: '0 8px 25px rgba(0,0,0,0.15)', overflow: 'hidden' },
    input: { width: '100%', padding: '14px 18px', marginBottom: '15px', border: '2px solid #e0e0e0', borderRadius: '10px', fontSize: '15px', boxSizing: 'border-box' },
    textarea: { width: '100%', padding: '14px 18px', marginBottom: '15px', border: '2px solid #e0e0e0', borderRadius: '10px', minHeight: '120px', boxSizing: 'border-box', fontSize: '15px' },
    listItem: { padding: '20px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    deleteBtn: { padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: 'bold' },
    statsRow: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' },
    statCard: { background: 'white', padding: '25px', borderRadius: '16px', textAlign: 'center', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #e0e0e0' },
    statNumber: { fontSize: '32px', fontWeight: 'bold', color: '#1e5631' },
    label: { fontWeight: 'bold', marginBottom: '8px', display: 'block', color: '#333' },
    infoField: { marginBottom: '15px' },
    infoValue: { margin: '5px 0', fontSize: '16px', color: '#444' }
  };

  return (
    <div style={styles.container}>
      <img src="/siet-logo.svg" alt="SIET" style={styles.watermark} />

      <div style={styles.header}>
        <div>
          <h1 style={styles.headerTitle}>My Portfolio Dashboard</h1>
          <p style={styles.welcomeText}>Welcome back, {user.fullName}!</p>
        </div>
        <div style={styles.headerRight}>
          <button style={styles.btn} onClick={() => navigate('/all-students')}>👥 All Students</button>
          <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div style={styles.nav}>
        {tabs.map(tab => (
          <button
            key={tab}
            style={{ ...styles.navItem, ...(activeTab === tab ? styles.navItemActive : {}) }}
            onClick={() => setActiveTab(tab)}
          >
            {tabIcons[tab]} {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div style={styles.main}>
        {activeTab === 'profile' && (
          <div>
            <div style={styles.statsRow}>
              <div style={styles.statCard}><div style={styles.statNumber}>{portfolio.achievements.length}</div><div>Achievements</div></div>
              <div style={styles.statCard}><div style={styles.statNumber}>{portfolio.certificates.length}</div><div>Certificates</div></div>
              <div style={styles.statCard}><div style={styles.statNumber}>{portfolio.projects.length}</div><div>Projects</div></div>
              <div style={styles.statCard}><div style={styles.statNumber}>{portfolio.skills.length}</div><div>Skills</div></div>
            </div>

            <div style={styles.card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '3px solid #ffc107', paddingBottom: '12px' }}>
                <h3 style={{ ...styles.cardTitle, borderBottom: 'none', marginBottom: 0, paddingBottom: 0 }}>👤 Personal Information</h3>
                {!isEditingProfile ? (
                  <button style={{ ...styles.btn, padding: '8px 20px', fontSize: '13px' }} onClick={handleEditProfile}>✏️ Edit Info</button>
                ) : (
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button style={{ ...styles.btn, backgroundColor: '#28a745', padding: '8px 20px', fontSize: '13px' }} onClick={handleSaveProfile}>✓ Save</button>
                    <button style={{ ...styles.btn, backgroundColor: '#6c757d', padding: '8px 20px', fontSize: '13px' }} onClick={handleCancelEdit}>✕ Cancel</button>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                  <div style={styles.profilePhoto}>
                    {portfolio.profilePhoto ? (
                      <img src={portfolio.profilePhoto} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      user.fullName?.charAt(0) || '👤'
                    )}
                  </div>
                  <input type="file" id="photoInput" style={{ display: 'none' }} onChange={handlePhotoUpload} />
                  <button style={{ ...styles.btn, padding: '10px 25px', fontSize: '13px' }} onClick={() => document.getElementById('photoInput').click()}>📷 Update Profile Photo</button>
                </div>

                <div style={{ width: '100%', backgroundColor: '#f8f9fa', padding: '30px', borderRadius: '12px', border: '1px solid #eef0f2' }}>
                  {isEditingProfile ? (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                      <div style={styles.infoField}>
                        <label style={styles.label}>Full Name</label>
                        <input style={styles.input} value={editedUser.fullName} onChange={(e) => setEditedUser({ ...editedUser, fullName: e.target.value })} />
                      </div>
                      <div style={styles.infoField}>
                        <label style={styles.label}>Email Address</label>
                        <input style={styles.input} value={editedUser.email} onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })} />
                      </div>
                      <div style={styles.infoField}>
                        <label style={styles.label}>Student ID</label>
                        <input style={styles.input} value={editedUser.studentId} onChange={(e) => setEditedUser({ ...editedUser, studentId: e.target.value })} />
                      </div>
                      <div style={styles.infoField}>
                        <label style={styles.label}>Department</label>
                        <input style={styles.input} value={editedUser.department} onChange={(e) => setEditedUser({ ...editedUser, department: e.target.value })} />
                      </div>
                      <div style={styles.infoField}>
                        <label style={styles.label}>Section</label>
                        <input style={styles.input} value={editedUser.section} onChange={(e) => setEditedUser({ ...editedUser, section: e.target.value })} />
                      </div>
                    </div>
                  ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                      <div style={styles.infoField}><label style={styles.label}>Full Name</label><p style={{ ...styles.infoValue, fontSize: '18px', fontWeight: '600', color: '#1e5631' }}>{user.fullName || 'Not set'}</p></div>
                      <div style={styles.infoField}><label style={styles.label}>Email Address</label><p style={styles.infoValue}>{user.email || 'Not set'}</p></div>
                      <div style={styles.infoField}><label style={styles.label}>Student ID</label><p style={styles.infoValue}>{user.studentId || 'Not set'}</p></div>
                      <div style={styles.infoField}><label style={styles.label}>Department</label><p style={styles.infoValue}>{user.department || 'Not set'}</p></div>
                      <div style={styles.infoField}><label style={styles.label}>Section</label><p style={styles.infoValue}>{user.section || 'Not assigned'}</p></div>
                    </div>
                  )}
                </div>
              </div>

              <div style={{ marginTop: '30px' }}>
                <label style={styles.label}>About Me</label>
                <textarea style={styles.textarea} value={portfolio.bio} onChange={(e) => savePortfolio({ ...portfolio, bio: e.target.value })} placeholder="Write about yourself..." />

                <label style={styles.label}>Skills</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '15px' }}>
                  {portfolio.skills.map((s, i) => (
                    <span key={i} style={{ background: '#e8f5e9', padding: '8px 15px', borderRadius: '20px', color: '#1e5631', fontWeight: 'bold' }}>
                      {s} <span style={{ cursor: 'pointer', color: '#dc3545', marginLeft: '5px' }} onClick={() => savePortfolio({ ...portfolio, skills: portfolio.skills.filter((_, idx) => idx !== i) })}>×</span>
                    </span>
                  ))}
                </div>
                <input style={styles.input} placeholder="Add a skill and press Enter" onKeyPress={(e) => {
                  if (e.key === 'Enter' && e.target.value.trim()) {
                    savePortfolio({ ...portfolio, skills: [...portfolio.skills, e.target.value.trim()] });
                    e.target.value = '';
                  }
                }} />
              </div>
            </div>
          </div>
        )}

        {(activeTab === 'achievements' || activeTab === 'certificates' || activeTab === 'projects') && (
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>{tabIcons[activeTab]} My {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h3>

            <div style={{ marginBottom: '30px', padding: '20px', background: '#f8f9fa', borderRadius: '12px' }}>
              <h4 style={{ color: '#1e5631', marginBottom: '15px' }}>➕ Add New</h4>
              {activeTab === 'achievements' && (
                <>
                  <input style={styles.input} placeholder="Title" value={newAchievement.title} onChange={(e) => setNewAchievement({ ...newAchievement, title: e.target.value })} />
                  <textarea style={styles.textarea} placeholder="Description" value={newAchievement.description} onChange={(e) => setNewAchievement({ ...newAchievement, description: e.target.value })} />
                  <button style={styles.btn} onClick={addAchievement}>Add Achievement</button>
                </>
              )}
              {activeTab === 'certificates' && (
                <>
                  <input style={styles.input} placeholder="Name" value={newCertificate.title} onChange={(e) => setNewCertificate({ ...newCertificate, title: e.target.value })} />
                  <input style={styles.input} placeholder="Issuer" value={newCertificate.issuer} onChange={(e) => setNewCertificate({ ...newCertificate, issuer: e.target.value })} />
                  <button style={styles.btn} onClick={addCertificate}>Add Certificate</button>
                </>
              )}
              {activeTab === 'projects' && (
                <>
                  <input style={styles.input} placeholder="Title" value={newProject.title} onChange={(e) => setNewProject({ ...newProject, title: e.target.value })} />
                  <textarea style={styles.textarea} placeholder="Description" value={newProject.description} onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} />
                  <button style={styles.btn} onClick={addProject}>Add Project</button>
                </>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {activeTab === 'achievements' && portfolio.achievements.map(a => (
                <div key={a.id} style={styles.listItem}>
                  <div><strong>{a.title}</strong><p style={{ margin: '5px 0', color: '#666' }}>{a.description}</p></div>
                  <button style={styles.deleteBtn} onClick={() => savePortfolio({ ...portfolio, achievements: portfolio.achievements.filter(i => i.id !== a.id) })}>Delete</button>
                </div>
              ))}
              {activeTab === 'certificates' && portfolio.certificates.map(c => (
                <div key={c.id} style={styles.listItem}>
                  <div><strong>{c.title}</strong><p style={{ margin: '5px 0', color: '#666' }}>Issued by: {c.issuer}</p></div>
                  <button style={styles.deleteBtn} onClick={() => savePortfolio({ ...portfolio, certificates: portfolio.certificates.filter(i => i.id !== c.id) })}>Delete</button>
                </div>
              ))}
              {activeTab === 'projects' && portfolio.projects.map(p => (
                <div key={p.id} style={styles.listItem}>
                  <div><strong>{p.title}</strong><p style={{ margin: '5px 0', color: '#666' }}>{p.description}</p></div>
                  <button style={styles.deleteBtn} onClick={() => savePortfolio({ ...portfolio, projects: portfolio.projects.filter(i => i.id !== p.id) })}>Delete</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>⚙️ Portfolio Settings</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <span style={{ fontWeight: 'bold' }}>🌐 Public Profile:</span>
              <div
                style={{ ...styles.toggle, ...(portfolio.isPublic ? styles.toggleActive : {}) }}
                onClick={() => savePortfolio({ ...portfolio, isPublic: !portfolio.isPublic })}
              >
                <div style={{ ...styles.toggleSlider, ...(portfolio.isPublic ? styles.toggleSliderActive : {}) }} />
              </div>
              <span style={{ color: portfolio.isPublic ? '#28a745' : '#666', fontWeight: 'bold' }}>{portfolio.isPublic ? 'Public' : 'Private'}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
