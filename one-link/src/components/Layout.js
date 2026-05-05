// src/components/Layout.js
import React from 'react';
import Navbar from './Navbar';
import Header from './Header';
import { Outlet } from 'react-router-dom';
import '../assets/styles/Layout.css'; // Optional: Create this CSS file for styling

function Layout({ children }) {
  return (
    <div className='container'>   
      <div className="layout">
      <Header />
      <Navbar />
      <div className="content">
      <Outlet /> {/* This renders the nested routes */}
      </div>
    </div>
    </div>
 
  );
}
  
export default Layout;
