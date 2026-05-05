// src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import BillPrint from './pages/billprints/BillPrint';
import Contact from './pages/Contact';
import Layout from './components/Layout';
import Allacc from './pages/customer/Allacc';
import Reportdps from './pages/report/Reportdps';
import Reportprd from './pages/report/Reportprd';
import Searchacc from './pages/customer/Searchacc';
import Uploadacc from './pages/customer/Uploadacc';
import Updateacc from './pages/customer/Updateacc';
import Login from './pages/login/Login';
import Balanceupdate from './pages/customer/Balanceupdate';
import Cuscount from './pages/customer/Cuscount';
import Workingstatus from './pages/working/workingstatus';
import Register from './pages/login/Register';
import ProtectedRoute from './components/ProtectedRoute';
import SharePrepaidCreate from './pages/sharePrepaid/SharePPCreate';
import SharePPReport from './pages/sharePrepaid/SharePPReport';


function App() {
  return (
    <Router>
      <Routes>
  
        <Route path="assistant/login" element={<Login />} />
        <Route path="*" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
          <Route path="assistant/home" element={<Home />} />
          <Route path="assistant/reportdps" element={<Reportdps />} />
          <Route path="assistant/reportprd" element={<Reportprd />} />
          <Route path="assistant/billprint" element={<BillPrint />} />
          <Route path="assistant/contact" element={<Contact />} />
          <Route path="assistant/allacc" element={<Allacc />} />
          <Route path="assistant/searchacc" element={<Searchacc />} />
          <Route path="assistant/uploadacc" element={<Uploadacc />} />
          <Route path="assistant/updateacc" element={<Updateacc />} />
          <Route path="assistant/balanceupdate" element={<Balanceupdate />} />
          <Route path="assistant/cuscount" element={<Cuscount />} />
          <Route path="assistant/working" element={<Workingstatus />} />
          <Route path="assistant/sharePrepaidCreate" element={<SharePrepaidCreate />} />
          <Route path="assistant/sharePPReport" element={<SharePPReport />} />
          <Route path="assistant/register" element={<Register />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
