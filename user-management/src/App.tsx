import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import './App.css';
 
// Interface ข้อมูล
interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: { city: string; zipcode: string; };
  company: { name: string; catchPhrase: string; };
}
 
// --- หน้า 1: รายละเอียด (Detail Page) ---
function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    // ใส่ console.log เพื่อเช็คว่า ID เข้ามาไหม
    console.log("Fetching user ID:", id);
   
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(res => {
        if (!res.ok) throw new Error("หาไม่เจอ");
        return res.json();
      })
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);
 
  if (loading) return <div style={{textAlign: 'center', marginTop: '50px', fontSize: '20px'}}>⏳ กำลังโหลดข้อมูล...</div>;
 
  if (!user) return (
    <div style={{textAlign: 'center', marginTop: '50px'}}>
        <h2>❌ ไม่พบข้อมูลผู้ใช้</h2>
        <button onClick={() => navigate('/')}>กลับหน้าแรก</button>
    </div>
  );
 
  return (
    <div className="page-container fade-in">
      <button onClick={() => navigate(-1)} className="btn-back">
        ⬅ กลับหน้ารายชื่อ
      </button>
 
      <div className="single-card-container">
        <div className="card-header-bg">
           <div className="big-avatar">{user.name.charAt(0)}</div>
        </div>
 
        <div className="card-body-content">
          <h1 className="detail-name">{user.name}</h1>
          <p className="detail-username">@{user.username}</p>
          <span className="status-tag">Active User</span>
 
          <div className="divider"></div>
 
          <div className="detail-grid">
            <div className="detail-column">
              <h3>ข้อมูลติดต่อ</h3>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Web:</strong> {user.website}</p>
            </div>
           
            <div className="detail-column">
              <h3>บริษัท & ที่อยู่</h3>
              <p><strong>Company:</strong> {user.company.name}</p>
              <p><strong>Slogan:</strong> "{user.company.catchPhrase}"</p>
              <p><strong>City:</strong> {user.address.city}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 
// --- หน้า 2: รายชื่อ (List Page) ---
function UserList() {
  const [users, setUsers] = useState<User[]>([]);
  const navigate = useNavigate();
 
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);
 
  return (
    <div className="page-container fade-in">
      <div className="header-section">
        <h2>Users Management</h2>
        <p className="subtitle">รายชื่อผู้ใช้งานทั้งหมด {users.length} คน</p>
      </div>
 
      <div className="user-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card-horizontal" onClick={() => {
             console.log("Clicked User:", user.id); // เช็คว่ากดติดไหม
             navigate(`/user/${user.id}`);
          }}>
            <div className="accent-bar"></div>
            <div className="card-content-row">
               <div className="row-left">
                  <div className="avatar-small">{user.name.charAt(0)}</div>
                  <div>
                    <h3>{user.name}</h3>
                    <span className="username-small">@{user.username}</span>
                  </div>
               </div>
               <div className="row-middle">
                  <p>📧 {user.email}</p>
                  <p>🏢 {user.company.name}</p>
               </div>
               <div className="row-right">
                  <span className="view-btn">ดูรายละเอียด ➡</span>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
 
// --- Main App ---
function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">✨ MyWebsite</Link>
          </div>
        </nav>
 
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/user/:id" element={<UserDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
 
export default App;