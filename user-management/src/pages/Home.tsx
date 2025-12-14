import React, { useState, useEffect } from 'react'; // 1. เพิ่ม useEffect
import './Home.css';
 
interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: { city: string };
  company: { name: string };
}
 
const Home: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]); // 2. เริ่มต้นด้วยอาเรย์ว่าง
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '', username: '', email: '', phone: '', website: '', city: '', company: ''
  });
 
  // 3. ฟังก์ชันดึงข้อมูลจาก API (GET Request)
  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching data:', error);
      alert('เกิดข้อผิดพลาดในการดึงข้อมูล');
    } finally {
      setIsLoading(false);
    }
  };
 
  // 4. สั่งให้ดึงข้อมูลทันทีเมื่อเปิดหน้าเว็บ
  useEffect(() => {
    fetchUsers();
  }, []);
 
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
 
  // ฟังก์ชันเพิ่มข้อมูล (จำลองการยิง API POST)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // สร้าง Object ข้อมูลที่จะส่งไป
    const newUserPayload = {
      name: formData.name,
      username: formData.username,
      email: formData.email,
      phone: formData.phone,
      website: formData.website,
      address: { city: formData.city },
      company: { name: formData.company }
    };
 
    try {
      // ยิง API แบบ POST (เพื่อจำลองการบันทึก)
      const response = await fetch('https://jsonplaceholder.typicode.com/users', {
        method: 'POST',
        body: JSON.stringify(newUserPayload),
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        },
      });
      const data = await response.json();
      // เนื่องจากเป็น Fake API ข้อมูล ID จะซ้ำหรือเป็น 11 เสมอ 
      // เราเลยต้องแก้ ID ให้ไม่ซ้ำเพื่อให้ React Render ได้ถูกต้องในหน้าจอของเรา
      const userWithUniqueId = { ...data, id: Date.now() };
 
      setUsers([userWithUniqueId, ...users]); // อัปเดตหน้าจอทันที
      // รีเซ็ตฟอร์ม
      setFormData({ name: '', username: '', email: '', phone: '', website: '', city: '', company: '' });
      setShowForm(false);
      alert('✅ บันทึกข้อมูลไปยัง Server เรียบร้อย (Simulation)');
    } catch (error) {
      console.error('Error adding user:', error);
      alert('ไม่สามารถบันทึกข้อมูลได้');
    }
  };
 
  return (
<div className="main-content">
<div className="header-section">
<div>
<h2>Users Management</h2>
<p className="subtitle">เชื่อมต่อข้อมูล Real-time จาก API</p>
</div>
<div className="action-buttons">
<button onClick={() => setShowForm(!showForm)} className="btn-primary">
            {showForm ? '❌ Cancel' : '➕ Create User'}
</button>
          {/* ปุ่ม Refresh เรียกใช้ฟังก์ชัน fetchUsers จริงๆ */}
<button 
            onClick={fetchUsers} 
            className={`btn-secondary ${isLoading ? 'loading' : ''}`}
            disabled={isLoading}
>
            {isLoading ? '⏳ Loading...' : '🔄 Refresh Data'}
</button>
</div>
</div>
 
      {showForm && (
<div className="form-container fade-in">
<h3>📝 New User Information</h3>
<form onSubmit={handleSubmit} className="user-form">
<div className="form-row">
<div className="form-group"><label>Full Name</label><input required name="name" value={formData.name} onChange={handleInputChange} placeholder="John Doe" /></div>
<div className="form-group"><label>Username</label><input required name="username" value={formData.username} onChange={handleInputChange} placeholder="johnd" /></div>
</div>
<div className="form-row">
<div className="form-group"><label>Email</label><input required type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="email@example.com" /></div>
<div className="form-group"><label>Phone</label><input name="phone" value={formData.phone} onChange={handleInputChange} /></div>
</div>
<div className="form-row">
<div className="form-group"><label>Website</label><input name="website" value={formData.website} onChange={handleInputChange} /></div>
<div className="form-group"><label>City</label><input name="city" value={formData.city} onChange={handleInputChange} /></div>
</div>
<div className="form-group"><label>Company</label><input name="company" value={formData.company} onChange={handleInputChange} /></div>
<button type="submit" className="btn-submit">☁️ Save to Cloud</button>
</form>
</div>
      )}
 
      {/* เพิ่ม Loading State ตรงกลางจอถ้ากำลังโหลดครั้งแรกและยังไม่มีข้อมูล */}
      {isLoading && users.length === 0 ? (
<div style={{textAlign: 'center', marginTop: '50px', color: '#64748b'}}>
            กำลังเชื่อมต่อ API...
</div>
      ) : (
<div className="user-grid">
          {users.map((user) => (
<div key={user.id} className="user-card fade-in">
<div className="card-header">
                {/* เช็คป้องกัน Error กรณี id เป็น null */}
<div className={`avatar avatar-color-${(user.id || 0) % 5}`}>
                  {user.name ? user.name.charAt(0).toUpperCase() : '?'}
</div>
<div className="user-title">
<h3>{user.name}</h3>
<span className="username">@{user.username}</span>
</div>
</div>
<div className="card-body">
<p>📧 {user.email}</p>
<p>📱 {user.phone}</p>
<p>🌐 {user.website}</p>
                {/* เช็ค address/company ก่อนใช้เพื่อกัน Error */}
<p>📍 {user.address?.city || 'N/A'}</p>
<div className="company-badge">🏢 {user.company?.name || 'Freelance'}</div>
</div>
</div>
          ))}
</div>
      )}
</div>
  );
}
 
export default Home;