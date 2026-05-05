import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const Register = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const onSubmit = async e => {
        e.preventDefault();
        try {
            const res = await axios.post('/assistant/register',{
                username,
                password
            });
            if (res.data.message === 'User registered successfully') {
                // Redirect to the home page upon successful login
                navigate('/assistant/login');
            }
            // Handle success (e.g., redirect to login page)
        } catch (err) {
           alert('register not successful');
            // Handle error (e.g., display error message)
        }
    };

    return (
        <div>
            <h1>Register</h1>
            <form onSubmit={onSubmit}>
                <div>
                    <label>Username</label>
                    <input type="text" name="username" value={username} onChange={e => setUsername(e.target.value)} required />
                </div>
                
                <div>
                    <label>Password</label>
                    <input type="password" name="password" value={password} onChange={e => setPassword(e.target.value)} required  />
                </div>
                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Register;
