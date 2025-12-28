import { useNavigate } from "react-router-dom";

function StudentDashboard() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Student Dashboard</h1>
      <h2>Welcome to your dashboard!</h2>
      
      <div style={{ margin: '20px 0' }}>
        <h3>Your Courses</h3>
        <ul>
          <li>Mathematics 101</li>
          <li>Physics 201</li>
          <li>Computer Science 301</li>
        </ul>
      </div>
      
      <div style={{ margin: '20px 0' }}>
        <h3>Upcoming Assignments</h3>
        <ul>
          <li>Math Assignment - Due: Tomorrow</li>
          <li>Physics Lab Report - Due: Next Week</li>
        </ul>
      </div>
      
      <div style={{ margin: '20px 0' }}>
        <button 
          onClick={() => navigate("/student-edit")}
          style={{ 
            padding: '10px 15px', 
            marginRight: '10px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Edit Profile
        </button>
        <button 
          onClick={() => navigate("/")}
          style={{ 
            padding: '10px 15px', 
            backgroundColor: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default StudentDashboard;