import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AllStudents() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [students, setStudents] = useState([]);
  const [filterDept, setFilterDept] = useState('');
  const [filterSection, setFilterSection] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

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
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/student-login');
      return;
    }
    setUser(JSON.parse(storedUser));

    // Mock student data
    const mockStudents = [
      { id: 1, fullName: 'John Doe', email: 'john@siet.edu', studentId: 'CS2021001', department: 'Computer Science', section: 'A', portfolio: { isPublic: true, profilePhoto: '', bio: 'Passionate about coding', skills: ['JavaScript', 'React', 'Node.js'] } },
      { id: 2, fullName: 'Jane Smith', email: 'jane@siet.edu', studentId: 'IT2021002', department: 'Information Technology', section: 'B', portfolio: { isPublic: true, profilePhoto: '', bio: 'UI/UX enthusiast', skills: ['Figma', 'HTML', 'CSS'] } },
      { id: 3, fullName: 'Mike Johnson', email: 'mike@siet.edu', studentId: 'EC2021003', department: 'Electronics & Communication', section: 'A', portfolio: { isPublic: false, profilePhoto: '', bio: '', skills: [] } },
      { id: 4, fullName: 'Sarah Williams', email: 'sarah@siet.edu', studentId: 'CS2021004', department: 'Computer Science', section: 'B', portfolio: { isPublic: true, profilePhoto: '', bio: 'Machine Learning enthusiast', skills: ['Python', 'TensorFlow'] } },
      { id: 5, fullName: 'David Brown', email: 'david@siet.edu', studentId: 'ME2021005', department: 'Mechanical Engineering', section: 'C', portfolio: { isPublic: true, profilePhoto: '', bio: 'CAD specialist', skills: ['AutoCAD', 'SolidWorks'] } },
    ];

    setStudents(mockStudents);
    setTimeout(() => setIsLoaded(true), 100);
  }, [navigate]);

  const filteredStudents = students.filter(s => {
    if (!s.portfolio?.isPublic) return false;
    if (filterDept && s.department !== filterDept) return false;
    if (filterSection && s.section !== filterSection) return false;
    if (searchQuery && !s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) && !s.studentId.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const styles = {
    container: { minHeight: '100vh', backgroundColor: '#f5f7fa', fontFamily: "'Inter', Arial, sans-serif" },
    header: { backgroundColor: '#0b4f00', color: '#ffe600', padding: '20px 50px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' },
    headerContent: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    title: { fontSize: '24px', fontWeight: 'bold' },
    navButtons: { display: 'flex', gap: '10px' },
    btnBack: { padding: '10px 20px', backgroundColor: '#ffe600', color: '#0b4f00', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
    main: { maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' },
    filters: { backgroundColor: 'white', padding: '20px', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)' },
    filterRow: { display: 'flex', gap: '15px', flexWrap: 'wrap', marginBottom: '15px' },
    input: { padding: '10px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px', flex: 1, minWidth: '200px' },
    select: { padding: '10px', border: '1px solid #ddd', borderRadius: '6px', fontSize: '14px', flex: 1, minWidth: '200px' },
    clearBtn: { padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' },
    card: { backgroundColor: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.08)', transition: 'all 0.3s', cursor: 'pointer', border: '2px solid transparent' },
    cardHover: { borderColor: '#0b4f00', transform: 'translateY(-5px)' },
    avatar: { width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#e9ecef', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 15px', fontSize: '32px', fontWeight: 'bold', color: '#0b4f00' },
    cardName: { fontSize: '18px', fontWeight: 'bold', textAlign: 'center', marginBottom: '5px', color: '#333' },
    cardInfo: { textAlign: 'center', fontSize: '13px', color: '#666', marginBottom: '10px' },
    cardBio: { fontSize: '14px', color: '#666', marginBottom: '10px', textAlign: 'center', minHeight: '40px' },
    skillsContainer: { display: 'flex', flexWrap: 'wrap', gap: '5px', justifyContent: 'center' },
    skillTag: { padding: '4px 10px', backgroundColor: '#0b4f00', color: '#ffe600', borderRadius: '12px', fontSize: '11px' },
    noResults: { textAlign: 'center', padding: '60px', color: '#999', fontSize: '18px' }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.title}>All Students Portfolio</h1>
          <div style={styles.navButtons}>
            <button style={styles.btnBack} onClick={() => navigate('/dashboard')}>← My Dashboard</button>
          </div>
        </div>
      </div>

      <div style={styles.main}>
        <div style={styles.filters}>
          <div style={styles.filterRow}>
            <input
              type="text"
              placeholder="Search by name or student ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={styles.input}
            />
            <select style={styles.select} value={filterDept} onChange={(e) => setFilterDept(e.target.value)}>
              <option value="">All Departments</option>
              {departments.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select style={styles.select} value={filterSection} onChange={(e) => setFilterSection(e.target.value)}>
              <option value="">All Sections</option>
              {sections.map(s => <option key={s} value={s}>Section {s}</option>)}
            </select>
            <button style={styles.clearBtn} onClick={() => { setFilterDept(''); setFilterSection(''); setSearchQuery(''); }}>Clear</button>
          </div>
          <p style={{ margin: 0, fontSize: '13px', color: '#666' }}>Showing {filteredStudents.length} public portfolios</p>
        </div>

        {filteredStudents.length === 0 ? (
          <div style={styles.noResults}>No public portfolios found</div>
        ) : (
          <div style={styles.grid}>
            {filteredStudents.map((student, index) => (
              <div
                key={student.id}
                style={{
                  ...styles.card,
                  animation: isLoaded ? `slideUp 0.5s ease-out ${index * 0.1}s forwards` : 'none',
                  opacity: 0
                }}
                onClick={() => navigate(`/portfolio/${student.studentId}`)}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#0b4f00';
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(11, 79, 0, 0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'transparent';
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 2px 10px rgba(0,0,0,0.08)';
                }}
              >
                <div style={styles.avatar}>
                  {student.portfolio?.profilePhoto ? (
                    <img src={student.portfolio.profilePhoto} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
                  ) : (
                    <span>{student.fullName?.charAt(0).toUpperCase() || '👤'}</span>
                  )}
                </div>
                <div style={styles.cardName}>{student.fullName}</div>
                <div style={styles.cardInfo}>
                  {student.department} | Section {student.section}<br />
                  {student.studentId}
                </div>
                <div style={styles.cardBio}>{student.portfolio?.bio || 'No bio available'}</div>
                {student.portfolio?.skills?.length > 0 && (
                  <div style={styles.skillsContainer}>
                    {student.portfolio.skills.slice(0, 3).map((skill, i) => (
                      <span key={i} style={styles.skillTag}>{skill}</span>
                    ))}
                    {student.portfolio.skills.length > 3 && (
                      <span style={styles.skillTag}>+{student.portfolio.skills.length - 3}</span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AllStudents;
