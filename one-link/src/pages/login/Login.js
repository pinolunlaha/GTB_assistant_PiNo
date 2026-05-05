import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../../assets/styles/Login.css';
import Logo from '../../assets/img/LOGO.png';
import { utilscustomAlert } from '../../utils/alertUtils'; // Adjust the import path as needed

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('/login', {
                username,
                password
            });
            if (response.data.message === 'Login successful') {
                // Redirect to the home page upon successful login
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('username', username); // Store the username in local storage
                navigate('/assistant/home');
            }
        } catch (error) {
            utilscustomAlert('User & Password ບໍ່ຖືກຕ້ອງ!', 'error', 'custom-alert', 'close-alert-btn');
        }
    };

    return (
        <div className="login-container">
              <div id="custom-alert" className="custom-alert hidden">
                            <div className="custom-alert-box">
                            <div id="alert-icon"></div>
                            <div id="alert-message"></div>
                            <button id="close-alert-btn">Close</button>
                            </div>
                </div>
               <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
               <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons"></link>
            <div className="side-container">
                 <img src={Logo} alt="Logo" className="logo" />
                 <div className='web-page-title'>
                    <h1>GTB ASSISTANT</h1>
                    <label>Developed By NILANDONE INTHONGSAI.</label>
                </div>
                
            </div>
            <div className="side-wing">
        
            </div>
            <div className="login-main">
               
            <form onSubmit={handleLogin} className='login-form'>
                 <h2>Login</h2>
                 <label>Please Log In To Your Assistant</label>
                <div className='form-input'>
                <span id="login-icon" class="material-symbols-outlined">person</span>
                    <input
                        className='login-input'
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        placeholder='Username'
                    />
                </div>
                <div className='form-input'>
                <span id="login-icon" class="material-symbols-outlined">key</span>
                    <input className='login-input'
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        placeholder='Password'
                    />
                </div>
                <button className='login-button' type="submit">ເຂົ້າສູ່ລະບົບ</button>
            </form>
            </div>
        </div>
    );
}

export default Login;