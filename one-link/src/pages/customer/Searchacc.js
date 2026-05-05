import React, { useState } from 'react';
import axios from 'axios';
import Modal from 'react-modal'; // Import react-modal
import * as XLSX from 'xlsx'; // Import xlsx for exporting
import '../../assets/styles/Searchacc.css';
import { utilscustomAlert } from '../../utils/alertUtils'; // Adjust the import path as needed
import { useNavigate } from 'react-router-dom';

function Searchacc() {
    const [searchByAccount, setSearchByAccount] = useState('');
    const [searchByName, setSearchByName] = useState('');
    const [searchByOpenDate, setSearchByOpenDate] = useState('');
    const [searchByriskLevel, setSearchByRiskLevel] = useState(''); // State to handle the select value
    const [searchByBranch, setSearchByBranch] = useState(''); // State to handle the select value
    const [searchByPassport, setSearchByPassport] = useState(''); // State to handle the select value
    const [searchByVip, setSearchByVip] = useState(''); // State to handle the select value
    const [searchByStatus, setSearchByStatus] = useState('ACTIVE'); // State to handle the select value
    const [searchByDocGrade, setSearchByDocGrade] = useState(''); // State to handle the select value
    const [searchByBolLine, setSearchByBolLine] = useState(''); // State to handle the select value
    const [searchBySector, setSearchBySector] = useState(''); // State to handle the select value
    const [searchByNational, setSearchByNational] = useState(''); // State to handle the select value
     const [searchByBalance, setSearchByBalance] = useState(''); // State to handle the select value
    
    const [resultsData, setResultsData] = useState([]);
    const [modalIsOpen, setModalIsOpen] = useState(false); // State to manage modal visibility
    const [selectedRecord, setSelectedRecord] = useState(null); // State to store the selected record
    // State to track how many rows to show
    const [rowsToShow, setRowsToShow] = useState(100); // Start with 10 rows
    const [hasSearched, setHasSearched] = useState(false); // State to track if search was performed
    const [noDataMessage, setNoDataMessage] = useState(''); // State for no data message
    const [loading, setLoading] = useState(false); // Track loading state
    const [editModalIsOpen, setEditModalIsOpen] = useState(false);
    const [editedRecord, setEditedRecord] = useState(null);

    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleSearchData = async (e) => {
        console.log("entry handleSearchData");
      // Only call preventDefault if an event object is passed
    if (e) {
        e.preventDefault();
    }
        setHasSearched(true); // Mark as searched when search button is clicked
        setLoading(true); // Show loading indicator when starting the request
        try {
            const response = await axios.post('/customer/select', {
                searchByAccount,
                searchByName,
                searchByOpenDate,
                searchByriskLevel,
                searchByBranch,
                searchByBalance,
                searchByVip,
                searchByStatus,
                searchByDocGrade,
                searchByBolLine,
                searchByNational},
                {headers:{ 'Authorization':token  }
            });
            if (response.data && response.data.length > 0) {
                setResultsData(response.data); // Store all results in state
                setNoDataMessage(''); // Clear any previous no data message
            } else {
                setResultsData([{ CUSTOMER: 'No Data', TEL: 'No Data', Addr: 'No Data', CURRENCY: 'No Data' }]);
            }
        

        } catch (error) {
            if (error.response && error.response.status === 404) {
            // Handle the case where no records are found
            const { message, searchCriteria } = error.response.data;
            setNoDataMessage(`${message}. Account: ${searchCriteria.account}, Name: ${searchCriteria.name}, Customer ID: ${searchCriteria.opendate}`);
            setResultsData([]); // Clear the previous results if no data is found
        } 
        if ( error.response.status === 401|| error.response.status === 402|| error.response.status === 403) {
            navigate('/assistant/login'); // Navigate to the login page
          } 
        else {
            console.error('Error searching for account:', error);
        }
        }finally {
            setLoading(false); // Hide loading indicator when request completes
        }

    };

    // Function to export data to Excel
    const exportToExcel = () => {
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-based
        const day = String(today.getDate()).padStart(2, '0');
        const formattedDate = `${year}${month}${day}`;
        const worksheet = XLSX.utils.json_to_sheet(resultsData); // Convert JSON to worksheet
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Results');
        XLSX.writeFile(workbook, `GTB_ONELINK_${formattedDate}.xlsx`); // Download the file
    };

    const openModal = (record) => {
        setSelectedRecord(record);
        setModalIsOpen(true);
    };

    const closeModal = () => {
        setModalIsOpen(false);
        setSelectedRecord(null);
    };
  
   // Function to load more rows
   const loadMoreRows = () => {
       setRowsToShow(prevRowsToShow => prevRowsToShow + 50); // Increase the number of rows shown by 10
   };

   const openEditModal = (record) => {
    setEditedRecord(record);
    setEditModalIsOpen(true);
};

const closeEditModal = () => {
    setEditModalIsOpen(false);
    setEditedRecord(null);
};

    // Function to handle saving edited data
    const handleSaveEdit = async () => {
        setLoading(true);
        try {
            const response = await axios.put('/customer/update', editedRecord,{
                headers:{ 'Authorization':token  }
            });
            if (response.status === 200) {
                setLoading(false);
                await utilscustomAlert('ແກ້ໄຂສຳເລັດ!', 'success', 'custom-alert', 'close-alert-btn');
                setEditModalIsOpen(false);
                // Optionally refresh the results after edit
                handleSearchData();
            }
        } catch (error) {
            if ( error.response.status === 401|| error.response.status === 402|| error.response.status === 403) {
                navigate('/assistant/login'); // Navigate to the login page
              } 
            if (error.response.data.validationErrors) {
                utilscustomAlert(error.response.data.validationErrors, 'error', 'custom-alert', 'close-alert-btn');
            }

        } finally {
            setLoading(false);
        }
    };
    const handleRemove = async (record) => {
        const confirmDelete = window.confirm(`Confirm to remove  ${record.CONTRACT}?`);
        if (!confirmDelete) return;

        setLoading(true);
        try {
            const response = await axios.delete(`/customer/delete/${record.CONTRACT}`,{
                headers:{ 'Authorization':token  }
            });
            if (response.status === 200) {
                // utilscustomAlert('Record deleted successfully!', 'success', 'custom-alert', 'close-alert-btn');
                handleSearchData(); // Refresh data after deletion
            }
        } catch (error) {
            if ( error.response.status === 401|| error.response.status === 402|| error.response.status === 403) {
                navigate('/assistant/login'); // Navigate to the login page
              } 
            console.error('Error deleting record:', error);
            // utilscustomAlert('Error deleting record', 'error', 'custom-alert', 'close-alert-btn');
        } finally {
            setLoading(false);
        }
    };

    // Total Balance in LAK
const totalLAK = resultsData.reduce((total, item) => {  return item.CURRENCY === 'LAK' ? total + Number(item.BALANCE) : total; }, 0);
const totalLAKtokip = resultsData.reduce((total, item) => {  return item.CURRENCY === 'LAK' ? total + Number(item.KIP_BAL) : total; }, 0);
// Total Balance in CNY
const totalCNY = resultsData.reduce((total, item) => {  return item.CURRENCY === 'CNY' ? total + Number(item.BALANCE) : total;}, 0);
const totalCNYtokip = resultsData.reduce((total, item) => {  return item.CURRENCY === 'CNY' ? total + Number(item.KIP_BAL) : total;}, 0);
    // Total Balance in LAK
const totalTHB = resultsData.reduce((total, item) => {  return item.CURRENCY === 'THB' ? total + Number(item.BALANCE) : total; }, 0);
const totalTHBtokip = resultsData.reduce((total, item) => {  return item.CURRENCY === 'THB' ? total + Number(item.KIP_BAL) : total; }, 0);
// Total Balance in CNY
const totalUSD = resultsData.reduce((total, item) => {  return item.CURRENCY === 'USD' ? total + Number(item.BALANCE) : total;}, 0);
const totalUSDtokip = resultsData.reduce((total, item) => {  return item.CURRENCY === 'USD' ? total + Number(item.KIP_BAL) : total;}, 0);

const grandtotal = totalLAKtokip+totalCNYtokip+totalTHBtokip+totalUSDtokip;


    return (
        <div className='Searchacc-container'>
         
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
            <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons"></link>
            <div>
            <form onSubmit={handleSearchData} className='search-detail'>
                <div className='search-input-container' >
                <div className='label-name'><label>ເລກບັນຊີ</label></div>
                <div className='input-item'> 
                    <input
                    type='text'
                    placeholder=""
                    onChange={(e) => setSearchByAccount(e.target.value)}
                    />
                    </div>
               
                </div>
                <div className='search-input-container' >
                <div className='label-name'><label>ຊື່ບັນຊີ</label></div>
                <div className='input-item'> 
                    <input
                    type='text'
                    placeholder=""
                    onChange={(e) => setSearchByName(e.target.value)}
                    />
                    </div>
               
                </div>
                <div className='search-input-container' >
                <div className='label-name-long'><label>VIP/ທົ່ວໄປ</label></div>
                <div className='input-item-long'> 
                <select  
                className='select'
                value={searchByVip} // Bind the state to the select element
                onChange={(e) => setSearchByVip(e.target.value)} // Handle value change
                >
                        <option  value="">Select</option>
                        <option  value="YES">VIP</option>
                        <option  value="NO">ທົ່ວໄປ</option>
                </select>
                </div>
               
                </div>
                <div className='search-input-container' >
                <div className='label-name'><label>ເກດເອກະສານລູກຄ້າ</label></div>
                <div className='input-item'> 
                <select className='select'
                value={searchByDocGrade} // Bind the state to the select element
                onChange={(e) => setSearchByDocGrade(e.target.value)} // Handle value change
                >
                        <option value="">Select</option>
                        <option value="NULL">NULL</option>
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="C">C</option>
                </select>
                    </div>
                    
                </div>
                <div className='search-input-container' >
                <div className='label-name-long'><label>ລະດັບຄວາມສ່ຽງ</label></div>
                <div className='input-item-long'> 
                <select
                    className='select'
                    value={searchByriskLevel} // Bind the state to the select element
                    onChange={(e) => setSearchByRiskLevel(e.target.value)} // Handle value change
                    >
                        <option value="">Select</option>
                        <option value="null">NULL</option>
                        <option value="low">low</option>
                        <option value="medium">medium</option>
                        <option value="high">high</option>
                </select>
                    </div>
               
                </div>
                <div className='search-input-container' >
                <div className='label-name'><label>ມື້ເປີດບັນຊີ</label></div>
                <div className='input-item'> 
                    <input
                    type='text'
                    placeholder=""
                    onChange={(e) => setSearchByOpenDate(e.target.value)}
                    />
                    </div>
               
                </div>
                <div className='search-input-container' >
                <div className='label-name'><label>ສາຂາ</label></div>
                <div className='input-item'> 
                <select  className='select'
                    value={searchByBranch} // Bind the state to the select element
                    onChange={(e) => setSearchByBranch(e.target.value)} // Handle value change
                    >
                        <option value="">Select</option>
                        <option value="LA0011901">ສາມຫຼ່ຽມຄຳ</option>
                        <option value="LA0011902">ໜ່ວຍດອກງິ້ວຄຳ</option>
                        <option value="LA0010201">ຜົ້ງສາລີ</option>
                        <option value="LA0010301">ຫຼວງນ້ຳທາ</option>
                        <option value="LA0010401">ຫ້ວຍຊາຍ</option>
                        <option value="LA0010501">ອຸດົມໄຊ</option>
                        <option value="LA0010601">ຫຼວງພະບາງ</option>
                        <option value="LA0010801">ຫົວພັນ</option>
                        <option value="LA0010901">ຊຽງຂວາງ</option>
                        <option value="LA0010403">ໜ່ວຍຕົ້ນເຜີ້ງ</option>
                        <option value="LA0013101">ໜ່ວຍຊັງຈຽງ</option>
                </select>
                    </div>
               
                </div>
              <div className='search-input-container' >
                <div className='label-name-long'><label>ບັນຊີຍອດ 0</label></div>
                <div className='input-item-long'> 
                <select
                    className='select'
                    value={searchByBalance} // Bind the state to the select element
                    onChange={(e) => setSearchByBalance(e.target.value)} // Handle value change
                    >
                        <option value="">Select</option>
                        <option value="1">ຍອດບໍ່ 0</option>
                        <option value="0">ຍອດ 0</option>
                      
                </select>
                    </div>
               
                </div>
                <div className='search-input-container' >
                <div className='label-name'><label>ສະຖານະ</label></div>
                <div className='input-item'> 
                <select
                    className='select'
                    value={searchByStatus} // Bind the state to the select element
                    onChange={(e) => setSearchByStatus(e.target.value)} // Handle value change
                    >
                        <option value="">Select</option>
                        <option value="ACTIVE" >ACTIVE</option>
                        <option value="CLOSED">CLOSED</option>
                </select>
                    </div>
               
                </div>
                <div className='search-input-container' >
                <div className='label-name'><label>ປະເພດເງິນຝາກ</label></div>
                <div className='input-item'> 
                <select
                    className='select'
                    value={searchByBolLine} // Bind the state to the select element
                    onChange={(e) => setSearchByBolLine(e.target.value)} // Handle value change
                    >
                        <option value="">Select</option>
                        <option value="2201300" >ຝາກປະຢັດ</option>
                        <option value="2201100">ກະແສລາຍວັນ</option>
                        <option value="2201500">ຝາກປະຈຳ</option>
                </select>
                    </div>
                </div>
                <div className='search-input-container' >
                <div className='label-name'><label>ສັນຊາດ</label></div>
                <div className='input-item'> 
                <input
                    type='text'
                    placeholder=""
                    onChange={(e) => setSearchByNational(e.target.value)}
                    />
                    </div>
                </div>

                <div className='search-input-container' >
                    <div className='submit-item'>
                <button type='submit' className='submit-button'>Search</button>
                </div>
                </div>
            </form>

            <p className='record-count'>{resultsData.length > 0 ?("( "+resultsData.length+" records"+" )"):("")}</p>
             {/* Export Button */}
             {resultsData.length > 0 && (
            <div className='export-button-container'>
            <i id="icon" class="material-symbols-outlined">download</i>
                <button onClick={exportToExcel} className='export-button'>
                    Export to Excels
                </button>
                {/* Calculate and display the sum of the balance field */}
        <div className="balance-summary">
            <div>
           <div className='cur-item'> LAK &nbsp; {new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(totalLAK)}</div>
           <div className='cur-item'> CNY &nbsp; {new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(totalCNY)}</div>
           <div className='cur-item'> THB &nbsp; {new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(totalTHB)}</div>
           <div className='cur-item'> USD &nbsp; {new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(totalUSD)}</div>
           </div>
           <div>
           <div className='cur-item'> LAK &nbsp; {new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(totalLAKtokip)}</div>
           <div className='cur-item'> LAK &nbsp; {new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(totalCNYtokip)}</div>
           <div className='cur-item'> LAK &nbsp; {new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(totalTHBtokip)}</div>
           <div className='cur-item'> LAK &nbsp; {new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(totalUSDtokip)}</div>
           </div>
           <div></div>
           <div></div>
           <div></div>
           <div></div>
           <div className='grand-cur-item'> Grandtotal:</div>
           <div>  <div className='grand-cur-item'> LAK &nbsp; {new Intl.NumberFormat('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(grandtotal)}</div></div>
        </div>
            </div>
        )}
        
        </div>
             
          
        <div className='results-table'>
            {/* Display results in a table */}
            {resultsData.length > 0 ? (
                <table>
                    <thead>
                        <tr>
                          {/*  <th>Cus_ID</th> */}  
                            <th>ເລກບັນຊີ</th>
                            <th>ຊື່ບັນຊີ</th>
                            <th>ສະກຸນເງີນ</th>
                            <th>ຍອດເງິນ</th>
                            <th>ທຽບເທົ່າກີບ</th>
                            <th>ເບີໂທ</th>
                            <th>ວັນທີ່ເປີດບັນຊີ</th>
                            <th>ວັນເດືອນປີເກີດ</th>
                            <th>ສາຂາ</th>
                            <th>ສະຖານະ</th>
                            <th>ເພີ່ມເຕີມ</th>
                        </tr>
                    </thead>
                    <tbody>
                        {resultsData.slice(0, rowsToShow).map((result, index) => (
                            <tr key={index}>
                                {/* <td>{result.CUSTOMER_ID}</td> */}
                                <td>{result.CONTRACT}</td>
                                <td className='CUSTOMER-td'>{result.CUSTOMER}</td>
                                <td>{result.CURRENCY}</td>
                                <td> {new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(result.BALANCE)}
                                    {result.CURRENCY === 'USD' && ' $'}
                                    {result.CURRENCY === 'LAK' && ' ₭'}
                                    {result.CURRENCY === 'THB' && ' ฿'}
                                    {result.CURRENCY === 'CNY' && ' ¥ '}</td>
                                <td>{new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(result.KIP_BAL)}</td>
                                <td>{result.TEL}</td>
                                <td>{result.OPENING_DATE}</td>
                                <td>{result.DOB}</td>
                                <td> {/* Conditional to check the branch value */}
                                    {result.BRANCH === 'LA0011901' ? 'ສາມຫຼ່ຽມຄຳ' : 
                                    result.BRANCH === 'LA0011902' ? 'ໜ່ວຍດອກງິ້ວຄຳ' : 
                                    result.BRANCH === 'LA0010201' ? 'ຜົ້ງສາລີ' : 
                                    result.BRANCH === 'LA0010301' ? 'ຫຼວງນ້ຳທາ' : 
                                    result.BRANCH === 'LA0010401' ? 'ຫ້ວຍຊາຍ' : 
                                    result.BRANCH === 'LA0010501' ? 'ອຸດົມໄຊ' : 
                                    result.BRANCH === 'LA0010601' ? 'ຫຼວງພະບາງ' : 
                                    result.BRANCH === 'LA0010801' ? 'ຫົວພັນ' :
                                    result.BRANCH === 'LA0010901' ? 'ຊຽງຂວາງ' :
                                    result.BRANCH === 'LA0010403' ? 'ໜ່ວຍຕົ້ນເຜີ້ງ' :
                                    result.BRANCH === 'LA0013101' ? 'ໜ່ວຍຊັງຈຽງ' :  result.BRANCH}
                                    </td>
                                    <td style={{  fontWeight:'bold', color: result.ACC_STATUS === 'ACTIVE' ? '#00ff0a' : result.ACC_STATUS === 'CLOSED' ? '#f12525' : ''   }} >
                                        {result.ACC_STATUS}
                                    </td>
                      
                                <td>
                                
                                    <button className='detail-button' onClick={() => openModal(result)}>ລາຍລະອຽດ</button>
                                    <button className='detail-button' onClick={() => openEditModal(result)}>ແກ້ໄຂ<span class="material-symbols-outlined">edit_document</span></button> {/* New edit button */}
                                    <button className='detail-button-remove' onClick={() => handleRemove(result)}><span class="material-symbols-outlined">delete</span></button> {/* New remove button */}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                 // Display "No data found" only if search was performed
                 hasSearched && <p className='nodata'>No data found!</p>
            )}
            

            {/* Modal for showing additional details */}
            <Modal
                isOpen={modalIsOpen}
                onRequestClose={closeModal}
                contentLabel="Account Details"
                ariaHideApp={false} // This is needed when working with React StrictMode
            >
                {selectedRecord ? (
                    <div>
                        <div className='edit-container'>
                        <div className='general-info'>
                                <h3>ຂໍ້ມູນ ທົ່ວໄປ</h3>
                                <div className='edit-item'> 
                                     <div className='edit-label-general'>  
                                         <label>ID: </label>
                                     </div>
                                      <div className='edit-box-general'> 
                                        <label>{selectedRecord.CUSTOMER_ID}</label>
                                         </div> 
                                </div> 
                                <div className='edit-item'> 
                                    <div className='edit-label-general'>  
                                    <label>ເລກບັນຊີ:</label>
                                    </div> 
                                    <div className='edit-box-general'> 
                                    <label>{selectedRecord.CONTRACT}</label>
                                    </div> 
                                </div> 
                                <div className='edit-item'> 
                                    <div className='edit-label-general'>  
                                    <label>ຊື່ບັນຊີ:</label>
                                    </div> 
                                    <div className='edit-box-general'> 
                                    <label> {selectedRecord.CUSTOMER}</label>
                                    </div> 
                                </div> 
                                <div className='edit-item'> 
                                    <div className='edit-label-general'>  
                                    <label>ວັນທີເປີດ:</label>
                                    </div> 
                                    <div className='edit-box-general'> 
                                    <label> {selectedRecord.OPENING_DATE}</label>
                                    </div> 
                                 </div> 
                                 <div className='edit-item'> 
                                    <div className='edit-label-general'>  
                                    <label>ເບີໂທ:</label>
                                    </div> 
                                    <div className='edit-box-general'> 
                                    <label>
                                    {selectedRecord.TEL}</label>
                                    </div> 
                                 </div>
                                 <div className='edit-item'> 
                                    <div className='edit-label-general'>  
                                    <label>ວັນເດືອນປີເກີດ:</label> 
                                    </div> 
                                    <div className='edit-box-general'> 
                                    <label>
                                    {selectedRecord.DOB}</label>
                                    </div> 
                                 </div>
                                 <div className='edit-item'> 
                                    <div className='edit-label-general'>  
                                    <label>ເລກທີ່ປື້ມບັນຊີ:</label> 
                                    </div> 
                                    <div className='edit-box-general'> 
                                    <label>{selectedRecord.PASSBOOK_NO}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label-general'>  
                                    <label>ເທວເລີ້ຜູ້ເປີດ:</label>  
                                    </div> 
                                    <div className='edit-box-general'> 
                                    <label>{selectedRecord.OPENING_TELLER}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label-general'>  
                                    <label>ສັນຊາດ:</label>  
                                    </div> 
                                    <div className='edit-box-general'> 
                                    <label>{selectedRecord.NATIONALITY}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label-general'>  
                                    <label>ສະຖານະບັນຊີ:</label>  
                                    </div> 
                                    <div className='edit-box-general'> 
                                    <label>{selectedRecord.ACC_STATUS}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label-general'>  
                                    <label>ຈຳນວນເງິນ:</label>  
                                    </div> 
                                    <div className='edit-box-general'> 
                                    <label>                              
                                    {new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(selectedRecord.BALANCE)} 
                                    {selectedRecord.CURRENCY === 'USD' && ' $'}
                                    {selectedRecord.CURRENCY === 'LAK' && ' ₭'}
                                    {selectedRecord.CURRENCY === 'THB' && ' ฿'}
                                    {selectedRecord.CURRENCY === 'CNY' && ' ¥ '}
                                    </label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label-general'>  
                                    <label>ທຽບເທົ່າກີບ:</label>  
                                    </div> 
                                    <div className='edit-box-general'> 
                                    <label>
                                    {new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(selectedRecord.KIP_BAL)} ₭
                                    </label>
                                    </div> 
                                </div>
                        </div>
                        <div className='general-info'>
                                <h3>ຂໍ້ມູນ ເຊີງເລິກ</h3>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ໂອນເງິນຕ່າງປະເທດ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>{selectedRecord.OUTWARD_RMTT}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ອາຊີບ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label> {selectedRecord.SECTOR}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ຂະແໜງທຸລະກິດ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label> {selectedRecord.BUSINESS_BRANCH}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ລະດັບຄວາມສ່ຽງ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label> {selectedRecord.RISKLEVEL}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>VIP:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>  {selectedRecord.VIP}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ກຸ່ມເຄືອລູກຄ້າ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>{selectedRecord.CUS_GRP}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ເກດຄວາມຄົບຖ້ວນເອກະສານ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>  {selectedRecord.DOC_GRADE}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label> ເອກະສານຢັ້ງຢືນຕົວຕົນ(ຄົນລາວ):</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>{selectedRecord.LAO_ID}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>Passport: </label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>{selectedRecord.FR_PASSPORT}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label> Workpermit ຫຼື Staypermit:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label> {selectedRecord.FR_PERMIT}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ການຈັດຄວາມສ່ຽງ ພາຍໃນມື້:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>  {selectedRecord.RRT_SAMEDAY}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ໃບຮັບປະກັນຈາກຄົນລາວ ຫຼື ບໍລິສັດ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>   {selectedRecord.GRT_LETTER}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ຜ່ານເງິນເດືອນ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>   {selectedRecord.PAYROLL}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ລາຍໄດ້ສຸດທິ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>   {selectedRecord.AVG_INCOME}</label>
                                    </div> 
                                </div>
                            
                        </div>
                        <div className='general-info'>
                                <h3>ຂໍ້ມູນບັນຊີບໍລິສັດ</h3>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ໃບທະບຽນວິສາຫະກິດ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>  {selectedRecord.ENT_CERT}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ໃບອະນຸຍາດດຳເນີນທຸລະກິດ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>  {selectedRecord.BIZ_LICENSE}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ໃບທະບຽນອາກອນ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>  {selectedRecord.TAX_REG}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label> ເອກະສານຢັ້ງຢືນຕົວຕົນຄົນທີ່ມີເງື່ອນໄຂສັ່ງຈ່າຍ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label> {selectedRecord.LGP_ID}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ຊື່ຂອງທະບຽນວິຫາສະກິດ active ຢູ່ໃນກະຊວງອຸດສາຫະກຳການຄ້າ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>{selectedRecord.ACT_ENT}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label> Workpermit ຫຼື Staypermit:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label> {selectedRecord.FR_PERMIT}</label>
                                    </div> 
                                </div>
                        </div>
                        <div className='general-info'>
                              <h3>ຂໍ້ມູນບັນຊີມຽນມາ</h3>
                              <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ໃບຢັ້ງຢືນຈາກບໍລິສັດດອກງີ້ວຄຳ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label> {selectedRecord.KAPOK_CERT}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ບັນຊີທີ່ເປັນບຸກຄົນພະມ້າມີຊື່ທີ່ເປັນຊື່ພະມ້າໃນພາສາລາວ ແລະ ຊື່ຈີນ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>  {selectedRecord.MM_LCN}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ໃບມອບສິດການປິດບັນຊີ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>   {selectedRecord.AUTHZ_CACC}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ບັດພະນັກງານພະມ້າ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>    {selectedRecord.MM_EE_CARD}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ປື້ມຕິດຕາມພະມ້າ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label> {selectedRecord.MM_TRK_BOOK}</label>
                                    </div> 
                                </div>
                                <div className='edit-item'> 
                                    <div className='edit-label'>
                                    <label>ບັດປະຈຳຕົວພະມ້າ:</label>  
                                    </div>   
                                    <div className='edit-box'> 
                                    <label>  {selectedRecord.MM_ID}</label>
                                    </div> 
                                </div>
                        </div>
                        {/* You can add more details here if available */}
                      
                    </div>

                      <div className='edit-button'> <button onClick={closeModal}>Close</button> </div>
                       </div>
                ) : (
                    <p>No details available</p>
                )}
            </Modal>

            {/* Modal for editing data */}
            <Modal
                isOpen={editModalIsOpen}
                onRequestClose={closeEditModal}
                contentLabel="Edit Record"
                ariaHideApp={false}
            >
                {editedRecord ? (
                    <div>
                            <div id="custom-alert" className="custom-alert hidden">
                            <div className="custom-alert-box">
                            <div id="alert-icon"></div>
                            <div id="alert-message"></div>
                            <button id="close-alert-btn">Close</button>
                            </div>
                        </div>
                        <form className=''>
                        <div className='edit-container'>
                        <div className='general-info'>
                         <h3>ຂໍ້ມູນທົ່ວໄປ: </h3>
                         <div className='edit-item'>
                         <div className='edit-label-general'> <label>ເລກບັນຊີ:</label>  </div>
                         <div className='edit-box-general'>  <input  type='text'  value={editedRecord.CONTRACT} onChange={(e) => setEditedRecord({ ...editedRecord, CONTRACT: e.target.value })}  disabled  /> </div>
                            </div>
                            <div className='edit-item'>
                            <div className='edit-label-general'>   <label>ຊື່ບັນຊີ:</label> </div>
                            <div className='edit-box-general'>  <input type='text' value={editedRecord.CUSTOMER} onChange={(e) => setEditedRecord({ ...editedRecord, CUSTOMER: e.target.value })}/></div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label-general'>   <label>ວັນທີເປີດ:</label> </div>
                              <div className='edit-box-general'>  <input  type='text' class="datepicker form-control form-control-sm hasDatepicker"   value={editedRecord.OPENING_DATE} onChange={(e) => setEditedRecord({ ...editedRecord, OPENING_DATE: e.target.value })}    />    </div> 
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label-general'>   <label>ເບີໂທ:</label> </div>
                              <div className='edit-box-general'> <input type='text' value={editedRecord.TEL} onChange={(e) => setEditedRecord({ ...editedRecord, TEL: e.target.value })} /> </div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label-general'> <label>ວັນເດືອນປີເກີດ:</label> </div>
                              <div className='edit-box-general'> <input  type='text' value={editedRecord.DOB} onChange={(e) => setEditedRecord({ ...editedRecord, DOB: e.target.value })}/></div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label-general'><label>ເລກທີ່ປື້ມບັນຊີ:</label></div>
                              <div className='edit-box-general'>  <input  type='text' value={editedRecord.PASSBOOK_NO} onChange={(e) => setEditedRecord({ ...editedRecord, PASSBOOK_NO: e.target.value })} /></div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label-general'><label>ເທວເລີ້ຜູ້ເປີດ:</label></div>
                              <div className='edit-box-general'> 
                                <select  value={editedRecord.OPENING_TELLER} onChange={(e) =>  setEditedRecord({ ...editedRecord, OPENING_TELLER: e.target.value })   }  >  
                                    <option value="Unknown">Unknown</option>                         
                                    <option value="GTBSOUKSAKH">GTBSOUKSAKH</option>
                                    <option value="GTBNOY">GTBNOY</option>
                                    <option value="GTBSOULITA">GTBSOULITA</option>
                                    <option value="DSLNALITA">DSLNALITA</option>
                                 </select>                      
                                 </div>                                    
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label-general'> <label>ສັນຊາດ:</label></div>
                              <div className='edit-box-general'>   <input type='text'  value={editedRecord.NATIONALITY} onChange={(e) => setEditedRecord({ ...editedRecord, NATIONALITY: e.target.value })} />     </div>                             
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label-general'><label>ສະຖານະບັນຊີ:</label></div>
                              <div className='edit-box-general'> 
                                <select  value={editedRecord.ACC_STATUS} onChange={(e) =>  setEditedRecord({ ...editedRecord, ACC_STATUS: e.target.value })   }  >  
                                    <option value="ACTIVE">ACTIVE</option>                         
                                    <option value="CLOSED">CLOSED</option>
                                 </select>                      
                                 </div>                                    
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label-general'> <label>ຈຳນວນເງິນ:</label></div>
                              <div className='edit-box-general'>   <input type='text'  value={editedRecord.BALANCE} onChange={(e) => setEditedRecord({ ...editedRecord, BALANCE: e.target.value })} />     </div>                             
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label-general'> <label>ທຽບເທົ່າກີບ:</label></div>
                              <div className='edit-box-general'>   <input type='text'  value={editedRecord.KIP_BAL} onChange={(e) => setEditedRecord({ ...editedRecord, KIP_BAL: e.target.value })} />     </div>                             
                              </div>
                            </div>
                            <div className='general-info'>
                            <h3>ຂໍ້ມູນເຊີງເລິກ:</h3>
                            <div className='edit-item'>
                            <div className='edit-label'> <label>ໂອນເງິນຕ່າງປະເທດ:</label></div>
                            <div className='edit-box'> 
                            <select  value={editedRecord.OUTWARD_RMTT}  onChange={(e) => setEditedRecord({ ...editedRecord, OUTWARD_RMTT: e.target.value })} >                           
                                    <option value="A">A</option>
                                    <option value="B">B</option>
                                    <option value="C">C</option>
                                    <option value="D">D</option>
                                    <option value="NO">NO</option>
                                 </select>       
                               </div>
                            </div>
                            <div className='edit-item'>
                            <div className='edit-label'> <label>ອາຊີບ:</label></div>
                            <div className='edit-box'><input  type='text' value={editedRecord.SECTOR} onChange={(e) => setEditedRecord({ ...editedRecord, SECTOR: e.target.value })}/>  </div>   
                              </div>
                            <div className='edit-item'>
                            <div className='edit-label'> <label>ຂະແໜງທຸລະກິດ:</label></div>
                            <div className='edit-box'> 
                            <select  value={editedRecord.BUSINESS_BRANCH}  onChange={(e) => setEditedRecord({ ...editedRecord, BUSINESS_BRANCH: e.target.value })} >  
                                    <option value="Null">Null</option>                         
                                    <option value="ບໍລິການ">ບໍລິການ</option>
                                    <option value="ການຄ້າ">ການຄ້າ</option>
                                    <option value="ຂົນສົ່ງ-ໄປສະນີ">ຂົນສົ່ງ-ໄປສະນີ</option>
                                    <option value="ອຸສາຫະກຳ">ອຸສາຫະກຳ</option>
                                    <option value="SMEທົ່ວໄປ">SMEທົ່ວໄປ</option>
                                    <option value="ລູກຄ້າເງິນຫຼາຍ">ລູກຄ້າເງິນຫຼາຍ</option>
                                    <option value="ພາກລັດ">ພາກລັດ</option>
                                    <option value="ກະສິກຳປ່າໄມ້">ກະສິກຳປ່າໄມ້</option>
                                    <option value="ປະກອບວັດຖຸເຕັກນິກ">ປະກອບວັດຖຸເຕັກນິກ</option>
                                    <option value="ຫັດທະກຳ">ຫັດທະກຳ</option>
                                    <option value="ກໍ່ສ້າງ">ກໍ່ສ້າງ</option>
                                    <option value="ອື່ນໆ">ອື່ນໆ</option>
                                 </select>       
                               </div>
                            </div> 
                              <div className='edit-item'>
                              <div className='edit-label'> <label>ລະດັບຄວາມສ່ຽງ:</label></div>
                              <div className='edit-box'> 
                              <select  value={editedRecord.RISKLEVEL} onChange={(e) => setEditedRecord({ ...editedRecord, RISKLEVEL: e.target.value })} >                           
                                    <option value="NULL">NULL </option>
                                    <option value="LOW">LOW </option>
                                    <option value="MEDIUM">MEDIUM</option>
                                    <option value="HIGH">HIGH</option>
                                 </select>       
                               </div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'> <label>VIP:</label></div>
                              <div className='edit-box'> 
                              <select  value={editedRecord.VIP} onChange={(e) => setEditedRecord({ ...editedRecord, VIP: e.target.value })}>          
                                    <option value="NULL">NULL </option>                 
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select>    
                                </div>                                        
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'>  <label>ກຸ່ມເຄືອລູກຄ້າ:</label></div>
                              <div className='edit-box'> <input type='text' value={editedRecord.CUS_GRP} onChange={(e) => setEditedRecord({ ...editedRecord, CUS_GRP: e.target.value })}/> </div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'> <label>ເກດຄວາມຄົບຖ້ວນເອກະສານ:</label></div>
                              <div className='edit-box'> 
                              <select  value={editedRecord.DOC_GRADE} onChange={(e) => setEditedRecord({ ...editedRecord, DOC_GRADE: e.target.value })} >       
                                   <option value="NULL">NULL </option>                
                                    <option value="A">A</option>
                                    <option value="B">B</option>
                                    <option value="C">C</option>
                                 </select>       
                               </div> 
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'>  <label>ເອກະສານຢັ້ງຢືນຕົວຕົນ(ຄົນລາວ):</label></div>
                              <div className='edit-box'>
                              <select  value={editedRecord.LAO_ID} onChange={(e) => setEditedRecord({ ...editedRecord, LAO_ID: e.target.value })} >                           
                                    <option value="NULL">NULL </option> 
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select>  
                                </div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'> <label>Passport:</label></div>
                              <div className='edit-box'> 
                              <select   value={editedRecord.FR_PASSPORT} onChange={(e) => setEditedRecord({ ...editedRecord, FR_PASSPORT: e.target.value })}  >
                                    <option value="NULL">NULL </option>                            
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select>  
                                </div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'> <label>Workpermit ຫຼື Staypermit:</label></div>
                              <div className='edit-box'>
                              <select value={editedRecord.FR_PERMIT} onChange={(e) => setEditedRecord({ ...editedRecord, FR_PERMIT: e.target.value })} >
                                    <option value="NULL">NULL </option>                            
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select>  
                              </div>    
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'>  <label>ການຈັດຄວາມສ່ຽງ ພາຍໃນມື້:</label></div>
                              <div className='edit-box'> 
                              <select  value={editedRecord.RRT_SAMEDAY} onChange={(e) => setEditedRecord({ ...editedRecord, RRT_SAMEDAY: e.target.value })}  > 
                                   <option value="NULL">NULL </option>                           
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select>  
                              </div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'> <label>ໃບຮັບປະກັນຈາກຄົນລາວ ຫຼື ບໍລິສັດ:</label>  </div>
                              <div className='edit-box'> 
                              <select value={editedRecord.GRT_LETTER} onChange={(e) => setEditedRecord({ ...editedRecord, GRT_LETTER: e.target.value })}   >                           
                                    <option value="NULL">NULL </option> 
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select>  
                                 </div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'> <label>ຜ່ານເງິນເດືອນ:</label>  </div>
                              <div className='edit-box'> 
                              <select value={editedRecord.PAYROLL} onChange={(e) => setEditedRecord({ ...editedRecord, PAYROLL: e.target.value })}   >                           
                                    <option value="NULL">NULL </option> 
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select>  
                                 </div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'> <label>ລາຍໄດ້ສຸດທິ:</label>  </div>
                              <div className='edit-box'> 
                            {console.log("editedRecord.AVG_INCOME:"+editedRecord.AVG_INCOME)}
                              <select value={editedRecord.AVG_INCOME} onChange={(e) => setEditedRecord({ ...editedRecord, AVG_INCOME: e.target.value })}   >                           
                                    <option value="NULL"> NULL </option> 
                                    <option value="<1K"> &lt;1K</option>
                                    <option value="1K-5K">1K-5K</option>
                                    <option value=">5K">&gt;5K</option>
                                 </select>  
                                 </div>
                              </div>
                            </div>
                            <div className='general-info'>
                         <h3>ຂໍ້ມູນບັນຊີບໍລິສັດ: </h3>
                         <div className='edit-item'>
                         <div className='edit-label'>  <label>ໃບທະບຽນວິສາຫະກິດ:</label></div>
                         <div className='edit-box'> 
                         <select value={editedRecord.ENT_CERT}  onChange={(e) => setEditedRecord({ ...editedRecord, ENT_CERT: e.target.value })} >                           
                                    <option value="NULL">NULL </option> 
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select>  
                           </div>
                            </div>
                            <div className='edit-item'>
                            <div className='edit-label'>  <label>ໃບອະນຸຍາດດຳເນີນທຸລະກິດ:</label></div>
                            <div className='edit-box'>  
                            <select value={editedRecord.BIZ_LICENSE}  onChange={(e) => setEditedRecord({ ...editedRecord, BIZ_LICENSE: e.target.value })} >                           
                                    <option value="NULL">NULL </option> 
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select>  
                              </div>    
                            </div>
                            <div className='edit-item'>
                            <div className='edit-label'> <label>ໃບທະບຽນອາກອນ:</label></div>
                            <div className='edit-box'> 
                            <select value={editedRecord.TAX_REG} onChange={(e) => setEditedRecord({ ...editedRecord, TAX_REG: e.target.value })} >                           
                                    <option value="NULL">NULL </option> 
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select>  
                                </div>   
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'>  <label>ເອກະສານຢັ້ງຢືນຕົວຕົນຄົນທີ່ມີເງື່ອນໄຂສັ່ງຈ່າຍ:</label></div>
                              <div className='edit-box'>  
                              <select  value={editedRecord.LGP_ID} onChange={(e) => setEditedRecord({ ...editedRecord, LGP_ID: e.target.value })}  >                           
                                    <option value="NULL">NULL </option> 
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select> 
                                </div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'>   <label>ຊື່ຂອງທະບຽນວິຫາສະກິດ active ຢູ່ໃນກະຊວງອຸດສາຫະກຳການຄ້າ:</label>  </div>
                              <div className='edit-box'>  
                              <select value={editedRecord.ACT_ENT} onChange={(e) => setEditedRecord({ ...editedRecord, ACT_ENT: e.target.value })}  >                           
                                   <option value="NULL">NULL </option> 
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select> 
                             </div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'> <label>Workpermit ຫຼື Staypermit:</label></div>
                              <div className='edit-box'>
                              <select value={editedRecord.FR_PERMIT} onChange={(e) => setEditedRecord({ ...editedRecord, FR_PERMIT: e.target.value })} >
                                    <option value="NULL">NULL </option>                            
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select>  
                              </div>    
                              </div>
                             
                            </div>
                            <div className='general-info'>
                             <h3>ຂໍ້ມູນບັນຊີມຽນມາ:</h3>
                             <div className='edit-item'>
                             <div className='edit-label'> <label>ໃບຢັ້ງຢືນຈາກບໍລິສັດດອກງີ້ວຄຳ:</label>  </div>
                             <div className='edit-box'>
                             <select  value={editedRecord.KAPOK_CERT}  onChange={(e) => setEditedRecord({ ...editedRecord, KAPOK_CERT: e.target.value })}  >                           
                                    <option value="NULL">NULL </option> 
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select>   
                              </div>
                            </div>
                            <div className='edit-item'>
                            <div className='edit-label'> <label>ບັນຊີທີ່ເປັນບຸກຄົນພະມ້າມີຊື່ທີ່ເປັນຊື່ພະມ້າໃນພາສາລາວ ແລະ ຊື່ຈີນ:</label>  </div>
                            <div className='edit-box'> 
                            <select  value={editedRecord.MM_LCN} onChange={(e) => setEditedRecord({ ...editedRecord, MM_LCN: e.target.value })} >                           
                                    <option value="NULL">NULL </option>  
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select> 
                              </div>           
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'> <label>ໃບມອບສິດການປິດບັນຊີ:</label>   </div>
                              <div className='edit-box'>
                              <select  value={editedRecord.AUTHZ_CACC}  onChange={(e) => setEditedRecord({ ...editedRecord, AUTHZ_CACC: e.target.value })}  >                           
                                   <option value="NULL">NULL </option> 
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select> 
                               </div>
                             </div>
                              <div className='edit-item'>
                              <div className='edit-label'>   <label>ບັດພະນັກງານພະມ້າ:</label> </div>
                              <div className='edit-box'> 
                              <select value={editedRecord.MM_EE_CARD} onChange={(e) => setEditedRecord({ ...editedRecord, MM_EE_CARD: e.target.value })}  >                           
                                   <option value="NULL">NULL </option> 
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select> 
                              </div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'>  <label>ປື້ມຕິດຕາມພະມ້າ:</label> </div>
                              <div className='edit-box'>
                              <select  value={editedRecord.MM_TRK_BOOK} onChange={(e) => setEditedRecord({ ...editedRecord, MM_TRK_BOOK: e.target.value })}   >                           
                                   <option value="NULL">NULL </option> 
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select> 
                             </div>
                              </div>
                              <div className='edit-item'>
                              <div className='edit-label'> <label>ບັດປະຈຳຕົວພະມ້າ:</label> </div>
                              <div className='edit-box'>
                              <select  value={editedRecord.MM_ID} onChange={(e) => setEditedRecord({ ...editedRecord, MM_ID: e.target.value })}   >                           
                                    <option value="NULL">NULL </option> 
                                    <option value="YES">YES</option>
                                    <option value="NO">NO</option>
                                 </select> 
                              </div>
                              </div>

                              <div className='hiden-item'>
                              <input  type='text'   value={editedRecord.BOL_LINE}    onChange={(e) => setEditedRecord({ ...editedRecord, BOL_LINE: e.target.value })}   />
                              <input  type='text'   value={editedRecord.BRANCH}    onChange={(e) => setEditedRecord({ ...editedRecord, BRANCH: e.target.value })}   />
                              <input  type='text'   value={editedRecord.CURRENCY}    onChange={(e) => setEditedRecord({ ...editedRecord, CURRENCY: e.target.value })}   />
                              <input  type='text'   value={editedRecord.CUSTOMER_ID}    onChange={(e) => setEditedRecord({ ...editedRecord, CUSTOMER_ID: e.target.value })}   />
                              </div>
                           
                            </div>
                            </div>
                            {/* Add more fields for editing */}
                        </form>
                        <div className='edit-button'>
                        <button onClick={handleSaveEdit}>Save</button>
                        <button onClick={closeEditModal}>Cancel</button>
                        </div>
                    </div>
                ) : (
                    <p>No details available</p>
                )}
            </Modal>


                 {/* Show "Load More" button if there are more rows to load */}
            {rowsToShow < resultsData.length && (
                <button onClick={loadMoreRows} className="load-more-btn">
                    Load More
                </button>
            )}
              {loading && <div className="loading-box">
                <div className='loading-alert-box'> 
                     <span id="alert-icon">
                      <i class="material-icons loading-icon">autorenew</i>
                    </span>
                    <span id="loading-message">Loading...</span>
        </div>
                </div>}


            </div>
        </div>
    );
}

export default Searchacc;
