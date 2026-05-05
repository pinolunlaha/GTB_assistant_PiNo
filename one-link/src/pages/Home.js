import React, { useState,useEffect }  from 'react';
import '../assets/styles/Home.css'; // Optional: Create this CSS file for styling
import Logo from '../assets/img/LOGO-haft-blue.png';
function Home() {
  const [username, setUsername] = useState('');

  useEffect(() => {
      const storedUsername = localStorage.getItem('username');
      if (storedUsername) {
          setUsername(storedUsername);
      }
  }, []);
  return (
    <div className='home-container'>
      <div className='welcome-container'>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
        <div className='welcome-text'>
        <h1> WELCOME </h1>
        <p>to GTB ASSISTANT</p>
        </div>
        <img src={Logo} alt="Logo" className="logo" />
        <div className='login-user'>
        <div className='icon'><i class="material-symbols-outlined">person</i></div>
        <label className='user'>User :&nbsp;</label>
        <label className='user'>{username}</label>
        </div>
      </div>
    </div>
  );
}

export default Home; 