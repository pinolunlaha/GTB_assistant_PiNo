// src/components/Navbar.js
import React,{useState,useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/styles/Navbar.css'; // Optional: Create this CSS file for styling

function Navbar() {
      const [username, setUsername] = useState('');

      useEffect(() => {
          // Retrieve the username from local storage
          const storedUsername = localStorage.getItem('username');
          if (storedUsername) {
              setUsername(storedUsername.toLocaleLowerCase());
          }
      }, []);
  return (
    <nav className="navbar">
      
         <ul> Reports
            <li>    
                  <Link to="/assistant/reportdps">ລາຍງານເງິນຝາກ</Link>
            </li>
            <li>   
                  <Link to="/assistant/reportprd">ລາຍງານຜະລິດຕະພັນ</Link>
            </li>
            
        </ul>
        <ul>Accounts
            <li> 
                  <Link to="/assistant/allacc">ຈຳນວນບັນຊີລວມ</Link>
            </li>
            <li> 
                  <Link to="/assistant/searchacc">ຄົ້ນຫາບັນຊີ</Link>
            </li>
            { username === 'admin'  &&(
            <li> 
                  <Link to="/assistant/uploadacc">ອັບໂຫຼດບັນຊີໃໝ່</Link>
            </li>
               )}
                  { username === 'admin'  &&(
            <li> 
                  <Link to="/assistant/updateacc">ແກ້ໄຂບັນຊີຈຳນວນຫຼາຍ</Link>
            </li>
               )}
                  { username === 'admin'  &&(
            <li> 
                  <Link to="/assistant/balanceupdate">ອັບເດດຍອດເງິນ</Link>
            </li>
              )}
        </ul>
        <ul>Tools
            <li> 
                  <Link to="/assistant/billprint">ພິມໃບບິນ</Link>
            </li>
        </ul>
        { ( username === 'admin' || username === 'HBSENGDAV' ) &&(
        <ul>Analytics
             {/* <li> 
                 <Link to="/assistant/cuscount">ສະຖິຕິລູກຄ້າໃຊ້ບໍລິການ</Link>
             </li> */}
             <li> 
                 <Link to="/assistant/working">ຕິດຕາມໜ້າວຽກພະນັກງານ</Link>
             </li>
        </ul>
             )}
        { username === 'admin'  && (
        <ul>SharePrepaid
                  <li> 
                        <Link to="/assistant/sharePrepaidCreate">ສ້າງລາຍການໃຫມ່</Link>
                  </li>
                  <li> 
                        <Link to="/assistant/sharePPReport">ລາຍການແບ່ງສ່ວນຈ່າຍ</Link>
                  </li>
        </ul>
           )}
        { username === 'admin'  &&(
            <ul>Register
            <li> 
                 <Link to="/assistant/register">Register</Link>
                  </li>
            </ul>
            )}
      
    </nav>
  );
}

export default Navbar;
