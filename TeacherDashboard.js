import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function TeacherDashboard() {
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [filterDept, setFilterDept] = useState('');
  const [filterSection, setFilterSection] = useState('');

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
    const storedTeacher = localStorage.getItem('teacher');
    if (!storedTeacher) {
      navigate('/login');
      return;
    }
    setTeacher(JSON.parse(storedTeacher));

    // Load all students
    const mockStudents = [
      { id: 1, fullName: 'John Doe', email: 'john@siet.edu', studentId: 'CS2021001', department: 'Computer Science', section: 'A', portfolio: { isPublic: true, profilePhoto: '', bio: 'Passionate about coding', skills: ['JavaScript', 'React', 'Node.js'], achievements: [{ id: 1, title: 'Best Coder Award', description: 'Won coding competition', date: '2024-01-15' }], certificates: [{ id: 1, title: 'AWS Certified', issuer: 'Amazon', date: '2024-02-10' }], projects: [{ id: 1, title: 'E-commerce App', description: 'Full stack shopping app', technologies: 'React, Node.js, MongoDB' }] } },
      { id: 2, fullName: 'Jane Smith', email: 'jane@siet.edu', studentId: 'IT2021002', department: 'Information Technology', section: 'B', portfolio: { isPublic: true, profilePhoto: '', bio: 'UI/UX enthusiast', skills: ['Figma', 'HTML', 'CSS'], achievements: [], certificates: [], projects: [] } },
      { id: 3, fullName: 'Mike Johnson', email: 'mike@siet.edu', studentId: 'EC2021003', department: 'Electronics & Communication', section: 'A', portfolio: { isPublic: false, profilePhoto: '', bio: '', skills: ['VLSI', 'Embedded Systems'], achievements: [], certificates: [], projects: [] } },
      { id: 4, fullName: 'Sarah Williams', email: 'sarah@siet.edu', studentId: 'CS2021004', department: 'Computer Science', section: 'B', portfolio: { isPublic: true, profilePhoto: '', bio: 'Machine Learning enthusiast', skills: ['Python', 'TensorFlow', 'Data Science'], achievements: [{ id: 1, title: 'ML Hackathon Winner', description: 'First place in ML competition', date: '2024-03-20' }], certificates: [], projects: [] } },
      { id: 5, fullName: 'David Brown', email: 'david@siet.edu', studentId: 'ME2021005', department: 'Mechanical Engineering', section: 'C', portfolio: { isPublic: true, profilePhoto: '', bio: 'CAD specialist', skills: ['AutoCAD', 'SolidWorks', 'CATIA'], achievements: [], certificates: [{ id: 1, title: 'SolidWorks Certified', issuer: 'Dassault', date: '2024-01-05' }], projects: [] } },
    ];

    setStudents(mockStudents);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('teacher');
    navigate('/');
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
      fontFamily: 'Arial, sans-serif',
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
    sidebar: { width: '280px', backgroundColor: '#28a745', color: 'white', padding: '20px' },
    sidebarTitle: { fontSize: '18px', marginBottom: '10px', fontWeight: 'bold' },
    sidebarSubtitle: { fontSize: '11px', marginBottom: '30px', color: '#d4edda' },
    filterSection: { marginBottom: '20px' },
    filterLabel: { fontSize: '12px', marginBottom: '5px', display: 'block', color: '#d4edda' },
    select: { width: '100%', padding: '10px', borderRadius: '6px', border: 'none', marginBottom: '10px' },
    main: { flex: 1, backgroundColor: '#f5f7fa', padding: '30px', overflow: 'auto' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
    headerTitle: { fontSize: '24px', color: '#333' },
    logoutBtn: { padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' },
    statsRow: { display: 'flex', gap: '20px', marginBottom: '30px' },
    statCard: { flex: 1, backgroundColor: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', textAlign: 'center' },
    statNumber: { fontSize: '32px', fontWeight: 'bold', color: '#28a745' },
    statLabel: { color: '#666', fontSize: '14px' },
    table: { width: '100%', backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(0,0,0,0.08)' },
    th: { padding: '15px', textAlign: 'left', backgroundColor: '#28a745', color: 'white', fontSize: '14px' },
    td: { padding: '15px', borderBottom: '1px solid #eee', fontSize: '14px' },
    viewBtn: { padding: '6px 12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' },
    modal: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
    modalContent: { backgroundColor: 'white', padding: '30px', borderRadius: '15px', width: '600px', maxHeight: '80vh', overflow: 'auto' },
    closeBtn: { float: 'right', padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' },
    section: { marginBottom: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px' },
    sectionTitle: { fontSize: '16px', fontWeight: 'bold', marginBottom: '10px', color: '#28a745' },
    skillTag: { display: 'inline-block', padding: '4px 10px', backgroundColor: '#28a745', color: 'white', borderRadius: '12px', margin: '2px', fontSize: '12px' },
    badge: { display: 'inline-block', padding: '3px 8px', borderRadius: '10px', fontSize: '11px', marginLeft: '10px' },
    badgePublic: { backgroundColor: '#28a745', color: 'white' },
    badgePrivate: { backgroundColor: '#dc3545', color: 'white' }
  };

  if (!teacher) return null;

  return (
    <div style={styles.container}>
      <img src="/siet-logo.svg" alt="SIET" style={styles.watermark} />
      <div style={styles.sidebar}>
        <div style={styles.sidebarTitle}>👨‍🏫 Teacher Dashboard</div>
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

        <button onClick={() => { setFilterDept(''); setFilterSection(''); }} style={{ ...styles.select, backgroundColor: '#218838', color: 'white', cursor: 'pointer', border: 'none' }}>
          Clear Filters
        </button>
      </div>

      <div style={styles.main}>
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>Student Portfolios</h1>
          <button style={styles.logoutBtn} onClick={handleLogout}>Logout</button>
        </div>

        <div style={styles.statsRow}>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{students.length}</div>
            <div style={styles.statLabel}>Total Students</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{students.filter(s => s.portfolio?.isPublic).length}</div>
            <div style={styles.statLabel}>Public Portfolios</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statNumber}>{filteredStudents.length}</div>
            <div style={styles.statLabel}>Filtered Results</div>
          </div>
        </div>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Student ID</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Department</th>
              <th style={styles.th}>Section</th>
              <th style={styles.th}>Status</th>
              <th style={styles.th}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map(student => (
              <tr key={student.id}>
                <td style={styles.td}>{student.studentId}</td>
                <td style={styles.td}>{student.fullName}</td>
                <td style={styles.td}>{student.department}</td>
                <td style={styles.td}>{student.section}</td>
                <td style={styles.td}>
                  <span style={{ ...styles.badge, ...(student.portfolio?.isPublic ? styles.badgePublic : styles.badgePrivate) }}>
                    {student.portfolio?.isPublic ? 'Public' : 'Private'}
                  </span>
                </td>
                <td style={styles.td}>
                  <button style={styles.viewBtn} onClick={() => setSelectedStudent(student)}>View Portfolio</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Portfolio Modal */}
      {selectedStudent && (
        <div style={styles.modal} onClick={() => setSelectedStudent(null)}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <button style={styles.closeBtn} onClick={() => setSelectedStudent(null)}>×</button>

            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div style={{ width: '100px', height: '100px', borderRadius: '50%', overflow: 'hidden', backgroundColor: '#e9ecef', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', marginBottom: '15px' }}>
                {selectedStudent.portfolio?.profilePhoto ? (
                  <img src={selectedStudent.portfolio.profilePhoto} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span>{selectedStudent.fullName?.charAt(0).toUpperCase() || '👤'}</span>
                )}
              </div>
            </div>

            <h2>{selectedStudent.fullName}'s Portfolio</h2>
            <p style={{ color: '#666' }}>{selectedStudent.department} | Section {selectedStudent.section} | {selectedStudent.studentId}</p>

            {selectedStudent.portfolio?.bio && (
              <div style={styles.section}>
                <div style={styles.sectionTitle}>Bio</div>
                <p>{selectedStudent.portfolio.bio}</p>
              </div>
            )}

            {selectedStudent.portfolio?.skills?.length > 0 && (
              <div style={styles.section}>
                <div style={styles.sectionTitle}>Skills</div>
                {selectedStudent.portfolio.skills.map((skill, i) => (
                  <span key={i} style={styles.skillTag}>{skill}</span>
                ))}
              </div>
            )}

            {selectedStudent.portfolio?.achievements?.length > 0 && (
              <div style={styles.section}>
                <div style={styles.sectionTitle}>Achievements</div>
                {selectedStudent.portfolio.achievements.map(a => (
                  <div key={a.id} style={{ marginBottom: '10px' }}>
                    <strong>{a.title}</strong>
                    <p style={{ margin: '5px 0', color: '#666' }}>{a.description}</p>
                    <small style={{ color: '#999' }}>{a.date}</small>
                  </div>
                ))}
              </div>
            )}

            {selectedStudent.portfolio?.certificates?.length > 0 && (
              <div style={styles.section}>
                <div style={styles.sectionTitle}>Certificates</div>
                {selectedStudent.portfolio.certificates.map(c => (
                  <div key={c.id} style={{ marginBottom: '10px' }}>
                    <strong>{c.title}</strong>
                    <p style={{ margin: '5px 0', color: '#666' }}>Issued by: {c.issuer}</p>
                    <small style={{ color: '#999' }}>{c.date}</small>
                  </div>
                ))}
              </div>
            )}

            {selectedStudent.portfolio?.projects?.length > 0 && (
              <div style={styles.section}>
                <div style={styles.sectionTitle}>Projects</div>
                {selectedStudent.portfolio.projects.map(p => (
                  <div key={p.id} style={{ marginBottom: '10px' }}>
                    <strong>{p.title}</strong>
                    <p style={{ margin: '5px 0', color: '#666' }}>{p.description}</p>
                    <p style={{ color: '#28a745', fontSize: '12px' }}>Tech: {p.technologies}</p>
                  </div>
                ))}
              </div>
            )}

            {!selectedStudent.portfolio?.bio && !selectedStudent.portfolio?.skills?.length && !selectedStudent.portfolio?.achievements?.length && (
              <p style={{ textAlign: 'center', color: '#999', padding: '40px' }}>No portfolio data available</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default TeacherDashboard;
