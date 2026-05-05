// src/components/Header.js
import React ,{useState,useEffect} from 'react';
import '../assets/styles/Header.css'; // Import the CSS file
import Logo from '../assets/img/LOGO.png';
import { useNavigate } from 'react-router-dom';
// import { utilscustomAlert } from '../../utils/alertUtils'; // Adjust the import path as needed

function Header() {
  const [username, setUsername] = useState('');
  const navigate = useNavigate();
  useEffect(() => {
    // Retrieve the username from local storage
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) {
        setUsername(storedUsername);
    } 
  }, []);

  const handleLogout = () => {
    // Display a confirmation dialog
    const confirmLogout = window.confirm('ທ່ານຕ້ອງການອອກຈາກລະບົບແທ້ບໍ່?');

    if (confirmLogout) {
      // Remove token and username from local storage
      localStorage.removeItem('token');
      localStorage.removeItem('username');
      // Redirect to the login page
      navigate('/login');
    }
  };
  return (  
    <header className="header">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
      <div className="header-left">
        <img src={Logo} alt="Logo" className="logo" />
        <div className='web-page-detail'>
        <h1 className="webpage-name">GTB ASSISTANT</h1>
        <h4>By NILANDONE INTHONGSAI</h4>
        </div>
      </div>
      <div className="header-right">
      <div className='icon'><span class="material-symbols-outlined">person</span></div>
      <label className='user'>{username}</label>
      <button className="logout-button" onClick={handleLogout}>
       Logout
      <span class="material-symbols-outlined">logout</span>
      </button>
      </div>
    </header>
  );
}   

export default Header;
