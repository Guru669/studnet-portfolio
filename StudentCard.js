function StudentCard({ student, onClick }) {
  const styles = {
    card: {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
      transition: 'all 0.3s',
      cursor: 'pointer',
      border: '2px solid transparent'
    },
    avatar: {
      width: '80px',
      height: '80px',
      borderRadius: '50%',
      backgroundColor: '#e9ecef',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 15px',
      fontSize: '32px',
      fontWeight: 'bold',
      color: '#0b4f00',
      overflow: 'hidden'
    },
    image: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    },
    name: {
      fontSize: '18px',
      fontWeight: 'bold',
      textAlign: 'center',
      marginBottom: '5px',
      color: '#333'
    },
    info: {
      textAlign: 'center',
      fontSize: '13px',
      color: '#666',
      marginBottom: '10px'
    },
    bio: {
      fontSize: '14px',
      color: '#666',
      marginBottom: '10px',
      textAlign: 'center',
      minHeight: '40px'
    },
    skillsContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '5px',
      justifyContent: 'center'
    },
    skillTag: {
      padding: '4px 10px',
      backgroundColor: '#0b4f00',
      color: '#ffe600',
      borderRadius: '12px',
      fontSize: '11px'
    }
  };

  return (
    <div
      style={styles.card}
      onClick={onClick}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = '#0b4f00';
        e.currentTarget.style.transform = 'translateY(-5px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'transparent';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      <div style={styles.avatar}>
        {student.portfolio?.profilePhoto ? (
          <img src={student.portfolio.profilePhoto} alt="Profile" style={styles.image} />
        ) : (
          <span>{student.fullName.charAt(0).toUpperCase()}</span>
        )}
      </div>
      <div style={styles.name}>{student.fullName}</div>
      <div style={styles.info}>
        {student.department} | Section {student.section}<br />
        {student.studentId}
      </div>
      <div style={styles.bio}>{student.portfolio?.bio || 'No bio available'}</div>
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
  );
}

export default StudentCard;
