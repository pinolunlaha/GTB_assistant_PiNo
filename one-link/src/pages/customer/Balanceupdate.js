import React, { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import * as XLSX from 'xlsx';
import axios from 'axios';
import '../../assets/styles/Uploadacc.css';
import '../../assets/styles/Searchacc.css';
import { useNavigate } from 'react-router-dom';
function Balanceupdate(){
    const [file, setFile] = useState(null);
    const [excelData, setExcelData] = useState([]);
    const [errors, setErrors] = useState([]);
    const [loading, setLoading] = useState(false); // Track loading state
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const onDrop = (acceptedFiles) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            const binaryStr = event.target.result;
            const workbook = XLSX.read(binaryStr, { type: 'binary' });

            const sheetName = workbook.SheetNames[0];
            const sheet = workbook.Sheets[sheetName];

            const data = XLSX.utils.sheet_to_json(sheet); // Convert Excel sheet to JSON
            setExcelData(data); // Store the parsed data
        };
        reader.readAsBinaryString(acceptedFiles[0]);
        setFile(acceptedFiles[0]);
        setErrors([]); // Clear any previous errors
    };
    
    function customAlert(message, type) {
        const alertBox = document.getElementById('custom-alert');
        const alertMessage = document.getElementById('alert-message');
        const alertIcon = document.getElementById('alert-icon');
        const closeBtn = document.getElementById('close-alert-btn');
    
        // Show the custom alert box
        alertBox.classList.remove('hidden');
        
        // Set the alert message
        alertMessage.innerText = message;
    
        // Reset the icon content
        alertIcon.innerHTML = ''; // Clear previous icon
    
        // Conditionally set the Google Material icon based on the type (success or error)
        if (type === 'success') {
            alertIcon.innerHTML = '<span style="color:#003261;font-size:65px;font-weight:bold;margin-bottom:15px;" class="material-symbols-outlined">check_circle</span>';
        } else if (type === 'error') {
            alertIcon.innerHTML = '<span style="color:#003261;font-size:65px;font-weight:bold;margin-bottom:15px;" class="material-symbols-outlined">warning</span>';
        }
    
        // Close the alert box when the OK button is clicked
        closeBtn.addEventListener('click', function() {
            alertBox.classList.add('hidden');
            window.location.reload();
        });
    }
    

    const handleUpload = async () => {
        setLoading(true); // Show loading indicator when starting the request
        try {
            if(file.name!=="BALANCE_UPDATE.xlsx"){
                customAlert('ຊື່ file ບໍ່ຖືກຕ້ອງ!','error');
                return;
            }
            const response = await axios.post('/customer/excelupdatebalance', excelData, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization':token,
                },
            });
            console.log(response.data);
            customAlert(response.data.message,'success');
            setErrors([]); // Clear any previous errors
            // Refresh the page after a successful upload

        } catch (error) {
            console.log('Full error response:', error.response); // For debugging
            if ( error.response.status === 401|| error.response.status === 402|| error.response.status === 403) {
                navigate('/assistant/login'); // Navigate to the login page
              }
            if (error.response && error.response.status === 400) {
               if (error.response.data.error) {
                    // Handle other 400 errors like "No data provided"
                    customAlert('ບໍ່ພົບຂໍ້ມູນໃນ excel','error');
                }
                else if (error.response.data.nonMatching) {
                    // Handle duplicate values case
                    customAlert('ບໍ່ພົບບັນຊີນີ້: ' + error.response.data.nonMatching.map(d => d.CONTRACT).join(' '),'error');
                    // Optionally, you can store duplicates in a state if needed
                    // setDuplicateContracts(error.response.data.duplicates);
                }
                else if (error.response.data.validationErrors) {
                    setErrors(error.response.data.validationErrors); 
                  
                }
               
            } else {
                console.error('Error uploading file:', error);
            }
        }finally{
            setLoading(false); // Hide loading indicator when request completes
        }
    };

    const { getRootProps, getInputProps } = useDropzone({ onDrop });

    return (
            <div className='upload-container'>
                <div className='upload-innercontainer'>
                <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
                <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons"></link>
            <div className='upload-title'>
            <span class="material-symbols-outlined">
            paid
            </span>
            <h1>Update ຍອດເງິນໃນບັນຊີ</h1>
            <h4>(ສູງສຸດບໍ່ເກີນ 2000 ບັນຊີຕໍ່ຄັ້ງ)</h4>
            </div>
            
            <div {...getRootProps()} className="dropzone">
            <span class="material-symbols-outlined">cloud_upload</span>
                <input {...getInputProps()} />
                {file ? <p>{file.name}</p> : <p>Drag and drop an Excel file here, or click to select a file</p>}
            </div>

            {file && (
                <div className='insert-button'> 
                    <button onClick={handleUpload}>Validate and Upload </button>
                </div>
            )}

            {errors.length > 0 && (
                <div className='validation'>
                    <h3>Validation Errors:</h3>
                    <ul>
                        {errors.map((error, index) => (
                            <li key={index}>
                                Row {error.rowIndex+1}: {error.errors.join(', ')}
                            </li>
                        ))}
                    </ul>
                </div>
            )}

        <div id="custom-alert" className="custom-alert hidden">
            <div className="custom-alert-box">
                <span id="alert-icon"></span>
                <span id="alert-message"></span>
                <button id="close-alert-btn">OK</button>
                
            </div>
        </div>
        </div>
        {loading && <div className="loading-box">
                <div className='loading-alert-box'> 
                     <span id="alert-icon">
                      <i class="material-icons loading-icon">autorenew</i>
                    </span>
                    <span id="loading-message">Loading...</span>
        </div>
                </div>}
        </div>
   
    );
}


export default Balanceupdate;