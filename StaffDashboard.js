import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function StaffDashboard() {
  const navigate = useNavigate();
  const [staff, setStaff] = useState(null);
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [filterDept, setFilterDept] = useState('');
  const [filterSection, setFilterSection] = useState('');
  const [showProfile, setShowProfile] = useState(false);
  const [staffProfile, setStaffProfile] = useState({
    fullName: '',
    email: '',
    department: '',
    profilePhoto: ''
  });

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

  useEffect(() => {
    const storedStaff = localStorage.getItem('staff');
    if (!storedStaff) {
      navigate('/staff-login');
      return;
    }
    const parsedStaff = JSON.parse(storedStaff);
    setStaff(parsedStaff);

    // Load staff profile
    const storedProfile = localStorage.getItem('staffProfile');
    if (storedProfile) {
      setStaffProfile(JSON.parse(storedProfile));
    } else {
      setStaffProfile({
        fullName: 'Staff Member',
        email: parsedStaff.email || '',
        department: 'Computer Science',
        profilePhoto: ''
      });
    }

    // Load all students (mock data + any registered users)
    const mockStudents = [
      { id: 1, fullName: 'John Doe', email: 'john@siet.edu', studentId: 'CS2021001', department: 'Computer Science', section: 'A', portfolio: { isPublic: true, profilePhoto: '', bio: 'Passionate about coding', skills: ['JavaScript', 'React', 'Node.js'], achievements: [{ id: 1, title: 'Best Coder Award', description: 'Won coding competition', date: '2024-01-15' }], certificates: [{ id: 1, title: 'AWS Certified', issuer: 'Amazon', date: '2024-02-10' }], projects: [{ id: 1, title: 'E-commerce App', description: 'Full stack shopping app', technologies: 'React, Node.js, MongoDB' }] } },
      { id: 2, fullName: 'Jane Smith', email: 'jane@siet.edu', studentId: 'IT2021002', department: 'Information Technology', section: 'B', portfolio: { isPublic: true, profilePhoto: '', bio: 'UI/UX enthusiast', skills: ['Figma', 'HTML', 'CSS'], achievements: [], certificates: [], projects: [] } },
      { id: 3, fullName: 'Mike Johnson', email: 'mike@siet.edu', studentId: 'EC2021003', department: 'Electronics & Communication', section: 'A', portfolio: { isPublic: false, profilePhoto: '', bio: '', skills: ['VLSI', 'Embedded Systems'], achievements: [], certificates: [], projects: [] } },
      { id: 4, fullName: 'Sarah Williams', email: 'sarah@siet.edu', studentId: 'CS2021004', department: 'Computer Science', section: 'B', portfolio: { isPublic: true, profilePhoto: '', bio: 'Machine Learning enthusiast', skills: ['Python', 'TensorFlow'], achievements: [{ id: 1, title: 'ML Hackathon Winner', description: 'First place in ML competition', date: '2024-03-20' }], certificates: [], projects: [] } },
      { id: 5, fullName: 'David Brown', email: 'david@siet.edu', studentId: 'ME2021005', department: 'Mechanical Engineering', section: 'C', portfolio: { isPublic: true, profilePhoto: '', bio: 'CAD specialist', skills: ['AutoCAD', 'SolidWorks', 'CATIA'], achievements: [], certificates: [{ id: 1, title: 'SolidWorks Certified', issuer: 'Dassault', date: '2024-01-05' }], projects: [] } },
    ];

    setStudents(mockStudents);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('staff');
    navigate('/');
  };

  const handleProfilePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const updatedProfile = { ...staffProfile, profilePhoto: reader.result };
        setStaffProfile(updatedProfile);
        localStorage.setItem('staffProfile', JSON.stringify(updatedProfile));
      };
      reader.readAsDataURL(file);
    }
  };

  const saveStaffProfile = () => {
    localStorage.setItem('staffProfile', JSON.stringify(staffProfile));
    setShowProfile(false);
  };

  const filteredStudents = students.filter(s => {
    if (filterDept && s.department !== filterDept) return false;
    if (filterSection && s.section !== filterSection) return false;
    return true;
  });

  const styles = {
    container: {
      display: 'flex',
      minHeight: '100vh',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%)',
      position: 'relative'
    },
    watermark: {
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: '400px',
      height: '400px',
      opacity: 0.05,
      zIndex: 0,
      pointerEvents: 'none',
      userSelect: 'none'
    },
    sidebar: {
      width: '280px',
      background: 'linear-gradient(180deg, #1e5631 0%, #2e7d32 100%)',
      color: 'white',
      padding: '25px',
      boxShadow: '4px 0 20px rgba(0,0,0,0.15)'
    },
    sidebarHeader: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      marginBottom: '10px'
    },
    staffPhoto: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      overflow: 'hidden',
      backgroundColor: '#ffc107',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '22px',
      fontWeight: 'bold',
      color: '#1e5631',
      cursor: 'pointer',
      border: '3px solid #ffc107',
      transition: 'transform 0.3s ease'
    },
    sidebarTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      gap: '10px'
    },
    sidebarSubtitle: {
      fontSize: '11px',
      marginBottom: '30px',
      color: 'rgba(255,255,255,0.7)',
      lineHeight: '1.4'
    },
    filterSection: { marginBottom: '20px' },
    filterLabel: {
      fontSize: '12px',
      marginBottom: '8px',
      display: 'block',
      color: 'rgba(255,255,255,0.8)',
      fontWeight: '500'
    },
    select: {
      width: '100%',
      padding: '12px 15px',
      borderRadius: '8px',
      border: 'none',
      marginBottom: '12px',
      fontSize: '14px',
      cursor: 'pointer',
      outline: 'none'
    },
    clearBtn: {
      width: '100%',
      padding: '12px 15px',
      borderRadius: '8px',
      border: 'none',
      background: 'linear-gradient(135deg, #ffc107 0%, #ffca28 100%)',
      color: '#000',
      fontWeight: 'bold',
      cursor: 'pointer',
      fontSize: '14px',
      transition: 'all 0.3s ease',
      marginTop: '10px'
    },
    main: {
      flex: 1,
      padding: '30px 40px',
      overflow: 'auto'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '30px'
    },
    headerTitle: {
      fontSize: '28px',
      color: '#1e5631',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      gap: '12px'
    },
    logoutBtn: {
      padding: '12px 24px',
      background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '25px',
      cursor: 'pointer',
      fontWeight: 'bold',
      fontSize: '14px',
      boxShadow: '0 4px 15px rgba(220, 53, 69, 0.3)',
      transition: 'all 0.3s ease'
    },
    statsRow: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: '25px',
      marginBottom: '30px'
    },
    statCard: {
      background: 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
      padding: '25px',
      borderRadius: '16px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      textAlign: 'center',
      border: '1px solid #e0e0e0',
      transition: 'all 0.3s ease'
    },
    statNumber: {
      fontSize: '42px',
      fontWeight: 'bold',
      background: 'linear-gradient(135deg, #1e5631 0%, #2e7d32 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text'
    },
    statLabel: {
      color: '#666',
      fontSize: '14px',
      fontWeight: '500',
      marginTop: '5px'
    },
    table: {
      width: '100%',
      backgroundColor: 'white',
      borderRadius: '16px',
      overflow: 'hidden',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      border: '1px solid #e0e0e0'
    },
    th: {
      padding: '18px 20px',
      textAlign: 'left',
      background: 'linear-gradient(135deg, #1e5631 0%, #2e7d32 100%)',
      color: 'white',
      fontSize: '14px',
      fontWeight: '600'
    },
    td: {
      padding: '16px 20px',
      borderBottom: '1px solid #f0f0f0',
      fontSize: '14px',
      color: '#333'
    },
    viewBtn: {
      padding: '8px 16px',
      background: 'linear-gradient(135deg, #1e5631 0%, #2e7d32 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '13px',
      fontWeight: '500',
      transition: 'all 0.3s ease',
      boxShadow: '0 2px 8px rgba(30, 86, 49, 0.3)'
    },
    modal: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.6)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      backdropFilter: 'blur(5px)'
    },
    modalContent: {
      backgroundColor: 'white',
      padding: '35px',
      borderRadius: '20px',
      width: '550px',
      maxHeight: '85vh',
      overflow: 'auto',
      boxShadow: '0 25px 60px rgba(0,0,0,0.3)'
    },
    closeBtn: {
      float: 'right',
      padding: '8px 14px',
      background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '16px',
      fontWeight: 'bold'
    },
    section: {
      marginBottom: '20px',
      padding: '20px',
      background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)',
      borderRadius: '12px',
      border: '1px solid #e9ecef'
    },
    sectionTitle: {
      fontSize: '16px',
      fontWeight: 'bold',
      marginBottom: '12px',
      color: '#1e5631',
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    skillTag: {
      display: 'inline-block',
      padding: '6px 14px',
      background: 'linear-gradient(135deg, #1e5631 0%, #2e7d32 100%)',
      color: 'white',
      borderRadius: '20px',
      margin: '4px',
      fontSize: '12px',
      fontWeight: '500'
    },
    badge: {
      display: 'inline-block',
      padding: '5px 12px',
      borderRadius: '15px',
      fontSize: '12px',
      fontWeight: '600'
    },
    badgePublic: {
      background: 'linear-gradient(135deg, #28a745 0%, #218838 100%)',
      color: 'white'
    },
    badgePrivate: {
      background: 'linear-gradient(135deg, #dc3545 0%, #c82333 100%)',
      color: 'white'
    },
    profileModal: {
      backgroundColor: 'white',
      padding: '35px',
      borderRadius: '20px',
      width: '450px',
      boxShadow: '0 25px 60px rgba(0,0,0,0.3)'
    },
    profilePhoto: {
      width: '120px',
      height: '120px',
      borderRadius: '50%',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #1e5631 0%, #2e7d32 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '48px',
      color: 'white',
      fontWeight: 'bold',
      margin: '0 auto 20px',
      border: '4px solid #ffc107'
    },
    input: {
      width: '100%',
      padding: '12px 15px',
      marginBottom: '15px',
      border: '2px solid #e0e0e0',
      borderRadius: '8px',
      fontSize: '14px',
      boxSizing: 'border-box',
      outline: 'none',
      transition: 'border-color 0.3s ease'
    },
    saveBtn: {
      width: '100%',
      padding: '14px',
      background: 'linear-gradient(135deg, #1e5631 0%, #2e7d32 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '10px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginTop: '10px',
      boxShadow: '0 4px 15px rgba(30, 86, 49, 0.3)'
    }
  };

  if (!staff) return null;

  return (
    <div style={styles.container}>
      <img src="/siet-logo.svg" alt="SIET" style={styles.watermark} />
      <div style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <div
            style={styles.staffPhoto}
            onClick={() => setShowProfile(true)}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            {staffProfile.profilePhoto ? (
              <img src={staffProfile.profilePhoto} alt="Staff" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            ) : (
              staffProfile.fullName?.charAt(0).toUpperCase() || '👤'
            )}
          </div>
          <div style={styles.sidebarTitle}>
            📋 Staff Dashboard
          </div>
        </div>
        <div style={styles.sidebarSubtitle}>SRI SHAKTHI INSTITUTE OF ENGINEERING AND TECHNOLOGY</div>

        <div style={styles.filterSection}>
          <label style={styles.filterLabel}>Filter by Department</label>
          <select style={styles.select} value={filterDept} onChange={(e) => setFilterDept(e.target.value)}>
            <option value="">All Departments</option>
            {departments.map(d => <option key={d} value={d}>{d}</option>)}
          </select>

          <label style={styles.filterLabel}>Filter by Section</label>
          <select style={styles.select} value={filterSection} onChange={(e) => setFilterSection(e.target.value)}>
            <option value="">All Sections</option>
            {sections.map(s => <option key={s} value={s}>Section {s}</option>)}
          </select>
        </div>

        <button
          onClick={() => { setFilterDept(''); setFilterSection(''); }}
          style={styles.clearBtn}
          onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
          onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
        >
          🔄 Clear Filters
        </button>

        <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
          <button
            onClick={() => setShowProfile(true)}
            style={{ ...styles.clearBtn, background: 'rgba(255,255,255,0.15)', color: 'white' }}
          >
            👤 My Profile
          </button>
        </div>
      </div>

      <div style={styles.main}>
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>📚 Student Portfolios</h1>
          <button
            style={styles.logoutBtn}
            onClick={handleLogout}
            onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 6px 20px rgba(220, 53, 69, 0.4)' }}
            onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 4px 15px rgba(220, 53, 69, 0.3)' }}
          >
            Logout
          </button>
        </div>

        <div style={styles.statsRow}>
          <div
            style={styles.statCard}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(30, 86, 49, 0.15)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)' }}
          >
            <div style={{ fontSize: '28px', marginBottom: '10px' }}>👥</div>
            <div style={styles.statNumber}>{students.length}</div>
            <div style={styles.statLabel}>Total Students</div>
          </div>
          <div
            style={styles.statCard}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(30, 86, 49, 0.15)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)' }}
          >
            <div style={{ fontSize: '28px', marginBottom: '10px' }}>🌐</div>
            <div style={{ ...styles.statNumber, background: 'linear-gradient(135deg, #28a745 0%, #218838 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>{students.filter(s => s.portfolio?.isPublic).length}</div>
            <div style={styles.statLabel}>Public Portfolios</div>
          </div>
          <div
            style={styles.statCard}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 8px 30px rgba(30, 86, 49, 0.15)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)' }}
          >
            <div style={{ fontSize: '28px', marginBottom: '10px' }}>🔍</div>
            <div style={{ ...styles.statNumber, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text' }}>{filteredStudents.length}</div>
            <div style={styles.statLabel}>Filtered Results</div>
          </div>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Student ID</th>
              <th style={styles.th}>Student</th>
              <th style={styles.th}>Department</th>
              <th style={styles.th}>Section</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student, index) => (
              <tr
                key={student.id}
                style={{ backgroundColor: index % 2 === 0 ? '#fff' : '#fafafa' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f0fff4'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? '#fff' : '#fafafa'}
              >
                <td style={styles.td}><strong>{student.studentId}</strong></td>
                <td style={styles.td}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      overflow: 'hidden',
                      background: 'linear-gradient(135deg, #1e5631 0%, #2e7d32 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '16px',
                      color: 'white',
                      fontWeight: 'bold',
                      border: '2px solid #ffc107',
                      flexShrink: 0
                    }}>
                      {student.portfolio?.profilePhoto ? (
                        <img src={student.portfolio.profilePhoto} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      ) : (
                        <span>{student.fullName?.charAt(0).toUpperCase() || '👤'}</span>
                      )}
                    </div>
                    <span>{student.fullName}</span>
                  </div>
                </td>
                <td style={styles.td}>{student.department}</td>
                <td style={{ ...styles.td, textAlign: 'center' }}>{student.section}</td>
                <td style={styles.td}>
                  <span style={{ ...styles.badge, ...(student.portfolio?.isPublic ? styles.badgePublic : styles.badgePrivate) }}>
                    {student.portfolio?.isPublic ? '🟢 Public' : '🔒 Private'}
                  </span>
                </td>
                <td style={styles.td}>
                  <button
                    style={styles.viewBtn}
                    onClick={() => setSelectedStudent(student)}
                    onMouseEnter={(e) => { e.target.style.transform = 'translateY(-2px)'; e.target.style.boxShadow = '0 4px 12px rgba(30, 86, 49, 0.4)' }}
                    onMouseLeave={(e) => { e.target.style.transform = 'translateY(0)'; e.target.style.boxShadow = '0 2px 8px rgba(30, 86, 49, 0.3)' }}
                  >
                    👁️ View Portfolio
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Staff Profile Modal */}
      {showProfile && (
        <div style={styles.modal} onClick={() => setShowProfile(false)}>
          <div style={styles.profileModal} onClick={(e) => e.stopPropagation()}>
            <button style={styles.closeBtn} onClick={() => setShowProfile(false)}>×</button>
            <h2 style={{ textAlign: 'center', color: '#1e5631', marginBottom: '25px' }}>👤 My Profile</h2>

            <div style={styles.profilePhoto}>
              {staffProfile.profilePhoto ? (
                <img src={staffProfile.profilePhoto} alt="Staff" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                staffProfile.fullName?.charAt(0).toUpperCase() || '👤'
              )}
            </div>

            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <input
                type="file"
                accept="image/*"
                onChange={handleProfilePhotoUpload}
                style={{ marginBottom: '10px' }}
              />
              {staffProfile.profilePhoto && (
                <button
                  onClick={() => {
                    const updated = { ...staffProfile, profilePhoto: '' };
                    setStaffProfile(updated);
                    localStorage.setItem('staffProfile', JSON.stringify(updated));
                  }}
                  style={{ ...styles.closeBtn, padding: '6px 12px', fontSize: '12px', float: 'none' }}
                >
                  Remove Photo
                </button>
              )}
            </div>

            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#1e5631' }}>Full Name:</label>
            <input
              style={styles.input}
              value={staffProfile.fullName}
              onChange={(e) => setStaffProfile({ ...staffProfile, fullName: e.target.value })}
              placeholder="Enter your name"
            />

            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#1e5631' }}>Email:</label>
            <input
              style={styles.input}
              value={staffProfile.email}
              onChange={(e) => setStaffProfile({ ...staffProfile, email: e.target.value })}
              placeholder="Enter your email"
            />

            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#1e5631' }}>Department:</label>
            <select
              style={styles.input}
              value={staffProfile.department}
              onChange={(e) => setStaffProfile({ ...staffProfile, department: e.target.value })}
            >
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>

            <button style={styles.saveBtn} onClick={saveStaffProfile}>
              ✓ Save Profile
            </button>
          </div>
        </div>
      )}

      {/* Student Portfolio Modal */}
      {selectedStudent && (
        <div style={styles.modal} onClick={() => setSelectedStudent(null)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button style={styles.closeBtn} onClick={() => setSelectedStudent(null)}>×</button>

            <div style={{ textAlign: 'center', marginBottom: '25px' }}>
              <div style={{
                width: '100px',
                height: '100px',
                borderRadius: '50%',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #1e5631 0%, #2e7d32 100%)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '40px',
                marginBottom: '15px',
                color: 'white',
                fontWeight: 'bold',
                border: '4px solid #ffc107'
              }}>
                {selectedStudent.portfolio?.profilePhoto ? (
                  <img src={selectedStudent.portfolio.profilePhoto} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span>{selectedStudent.fullName?.charAt(0).toUpperCase() || '👤'}</span>
                )}
              </div>
            </div>

            <h2 style={{ textAlign: 'center', color: '#1e5631', marginBottom: '5px' }}>{selectedStudent.fullName}'s Portfolio</h2>
            <p style={{ color: '#666', textAlign: 'center', marginBottom: '25px' }}>{selectedStudent.department} | Section {selectedStudent.section} | {selectedStudent.studentId}</p>

            {selectedStudent.portfolio?.bio && (
              <div style={styles.section}>
                <div style={styles.sectionTitle}>✍️ Bio</div>
                <p style={{ color: '#555', lineHeight: '1.6' }}>{selectedStudent.portfolio.bio}</p>
              </div>
            )}

            {selectedStudent.portfolio?.skills?.length > 0 && (
              <div style={styles.section}>
                <div style={styles.sectionTitle}>🎯 Skills</div>
                {selectedStudent.portfolio.skills.map((skill, i) => (
                  <span key={i} style={styles.skillTag}>{skill}</span>
                ))}
              </div>
            )}

            {selectedStudent.portfolio?.achievements?.length > 0 && (
              <div style={styles.section}>
                <div style={styles.sectionTitle}>🏆 Achievements</div>
                {selectedStudent.portfolio.achievements.map(a => (
                  <div key={a.id} style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #eee' }}>
                    <strong style={{ color: '#1e5631' }}>{a.title}</strong>
                    <p style={{ margin: '5px 0', color: '#666' }}>{a.description}</p>
                    <small style={{ color: '#999' }}>📅 {a.date}</small>
                  </div>
                ))}
              </div>
            )}

            {selectedStudent.portfolio?.certificates?.length > 0 && (
              <div style={styles.section}>
                <div style={styles.sectionTitle}>📜 Certificates</div>
                {selectedStudent.portfolio.certificates.map(c => (
                  <div key={c.id} style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #eee' }}>
                    <strong style={{ color: '#1e5631' }}>{c.title}</strong>
                    <p style={{ margin: '5px 0', color: '#666' }}>🏢 Issued by: {c.issuer}</p>
                    <small style={{ color: '#999' }}>📅 {c.date}</small>
                  </div>
                ))}
              </div>
            )}

            {selectedStudent.portfolio?.projects?.length > 0 && (
              <div style={styles.section}>
                <div style={styles.sectionTitle}>💻 Projects</div>
                {selectedStudent.portfolio.projects.map(p => (
                  <div key={p.id} style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #eee' }}>
                    <strong style={{ color: '#1e5631' }}>{p.title}</strong>
                    <p style={{ margin: '5px 0', color: '#666' }}>{p.description}</p>
                    <p style={{ color: '#1e5631', fontSize: '13px', fontWeight: '500' }}>🛠️ Tech: {p.technologies}</p>
                  </div>
                ))}
              </div>
            )}

            {!selectedStudent.portfolio?.bio && !selectedStudent.portfolio?.skills?.length && !selectedStudent.portfolio?.achievements?.length && (
              <p style={{ textAlign: 'center', color: '#999', padding: '40px' }}>📭 No portfolio data available</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default StaffDashboard;
