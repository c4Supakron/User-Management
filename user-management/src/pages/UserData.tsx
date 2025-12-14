import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom'; // ใช้ useParams เพื่อดึง id จาก URL
import './UserData.css';

// Interface สำหรับข้อมูล User แบบละเอียด
interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
    catchPhrase: string;
  };
}

const UserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>(); // รับค่า id ที่ส่งมาจาก URL
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSingleUser = async () => {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!response.ok) throw new Error('User not found');
        const data = await response.json();
        setUser(data);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSingleUser();
  }, [id]);

  if (isLoading) return <div className="loading-screen">⏳ กำลังโหลดข้อมูล...</div>;
  if (!user) return <div className="error-screen">❌ ไม่พบข้อมูลผู้ใช้งาน</div>;

  return (
    <div className="detail-container fade-in">
      <Link to="/" className="btn-back">⬅ Back to Home</Link>
      
      <div className="profile-header">
        <div className={`avatar-large avatar-color-${user.id % 5}`}>
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h1>{user.name}</h1>
          <p className="username-large">@{user.username}</p>
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-section">
          <h3>📌 Contact Info</h3>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Website:</strong> <a href={`http://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a></p>
        </div>

        <div className="detail-section">
          <h3>📍 Address</h3>
          <p>{user.address.street}, {user.address.suite}</p>
          <p>{user.address.city}, {user.address.zipcode}</p>
        </div>

        <div className="detail-section">
          <h3>🏢 Company</h3>
          <p><strong>Name:</strong> {user.company.name}</p>
          <p><strong>Slogan:</strong> "{user.company.catchPhrase}"</p>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;