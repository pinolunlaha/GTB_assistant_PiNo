import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../../assets/styles/Cuscount.css';
import { utilscustomAlert } from '../../utils/alertUtils'; // Adjust the import path as needed
import GraphComponent from '../../components/GraphComponent';
import * as XLSX from 'xlsx'; // Import xlsx for exporting
import { useNavigate } from 'react-router-dom';

function Cuscount(){
    const [servicetype,setServiceType] = useState('');
    const [teller,setTeller] = useState('');
    const [count,setCount] = useState(1);
    const [resultsData, setResultsData] = useState([]);
    const [rowsToShow, setRowsToShow] = useState(100); // Start with 10 rows
    const [event_year,setEventYear] = useState('0');
    const [event_quarter,setEventQuarter] = useState('0');
    const [event_month,setEventMonth] = useState('0');
    const [event_day,setEventDay] = useState('0');
    const [teller_souksakh,setTellerSouksakh] = useState('0');
    const [teller_noy,setTellerNoy] = useState('0');
    const [teller_soulita,setTellerSoulita] = useState('0');
    const [teller_nalita,setTellerNalita] = useState('0');
    const [service_open,setServiceOpen] = useState('0');
    const [service_close,setServiceClose] = useState('0');
    const [service_deposit,setServiceDeposit] = useState('0');
    const [service_withdraw,setServiceWithdraw] = useState('0');
    const [service_transfer,setServiceTransfer] = useState('0');
    const [service_ldbtrust,setServiceLdbtrust] = useState('0');
    const [service_atm,setServiceAtm] = useState('0');
    const [service_others,setServiceOthers] = useState('0');
    const [service_exchange,setServiceExchange] = useState('0');
    const [service_unknown,setServiceUnknown] = useState('0');
    const [testtime,settesttime] = useState([]);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    
    const fetchDataList = async () =>{
        try {
            const response1 = await axios.post('/customer/service/count/list');
            setResultsData(response1.data.result);

            const response2 = await axios.post('/customer/service/count/total');
            if(response2.data.total_count_perdate){
                settesttime(response2.data.total_count_perdate);
            }
            if(response2.data.total_count_year){
                setEventYear(response2.data.total_count_year);
            }
            if(response2.data.total_count_quarter){
                setEventQuarter(response2.data.total_count_quarter);
            }
            if(response2.data.total_count_month){
                setEventMonth(response2.data.total_count_month);
            }
            if(response2.data.total_count_day){
                setEventDay(response2.data.total_count_day);
            }
            if(response2.data.total_count_souksakh){
                setTellerSouksakh(response2.data.total_count_souksakh);
            }
            if(response2.data.total_count_noy){
                setTellerNoy(response2.data.total_count_noy);
            }
            if(response2.data.total_count_soulita){
                setTellerSoulita(response2.data.total_count_soulita);
            }
            if(response2.data.total_count_nalita){
                setTellerNalita(response2.data.total_count_nalita);
            }

            if(response2.data.total_count_open){
                setServiceOpen(response2.data.total_count_open);
            }
            if(response2.data.total_count_close){
                setServiceClose(response2.data.total_count_close);
            }
            if(response2.data.total_count_deposit){
                setServiceDeposit(response2.data.total_count_deposit);
            }
            if(response2.data.total_count_withdraw){
                setServiceWithdraw(response2.data.total_count_withdraw);
            }
            if(response2.data.total_count_transfer){
                setServiceTransfer(response2.data.total_count_transfer);
            }
            if(response2.data.total_count_ldbtrust){
                setServiceLdbtrust(response2.data.total_count_ldbtrust);
            }
            if(response2.data.total_count_atm){
                setServiceAtm(response2.data.total_count_atm);
            }
            if(response2.data.total_count_exchange){
                setServiceExchange(response2.data.total_count_exchange);
            }
            
            if(response2.data.total_count_others){
                setServiceOthers(response2.data.total_count_others);
            }
            if(response2.data.total_count_unknown){
                setServiceUnknown(response2.data.total_count_unknown);
            }

        }catch(error){
            console.error('Error fetching data:', error);
        }
    };
    
    useEffect(() => {
        const storedUsername = localStorage.getItem('username');
        if (storedUsername) {
            setTeller(storedUsername);
        }
        fetchDataList();
    },[])

 const handleinsert = async (e) =>{
    if (e) {
        e.preventDefault();
    }   
    if (!servicetype || !teller || !count) {
        utilscustomAlert('ຕື່ມຂໍ້ມູນໃຫ້ຄົບຖ້ວນ!', 'error', 'custom-alert', 'close-alert-btn');
        return; // Stop the submission if either is empty
    }
    try{
        const response = await axios.post('/customer/service/count/insert',{
            servicetype,
            teller,
            count },{
                headers: {'Authorization': token}
            }
        );
        fetchDataList();
    }catch(error){
        console.log('Full error response:', error.response); // For debugging
        if ( error.response.status === 401|| error.response.status === 402|| error.response.status === 403) {
            navigate('/assistant/login'); // Navigate to the login page
          } 
    }
 }
 const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Add leading zero
    const day = date.getDate().toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    return `${year}/${month}/${day} ${hours}:${minutes}:${seconds}`;
};

// Assuming your service values are stored in an object or an array
const serviceData = {
    open: service_open,
    close: service_close,
    deposit: service_deposit,
    withdraw: service_withdraw,
    transfer: service_transfer,
    ldbtrust: service_ldbtrust,
    atm: service_atm,
    others: service_others,
    exchange: service_exchange
    
};

// Get the highest value among the services to determine scale
const maxServiceValue = Math.max(...Object.values(serviceData));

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
    XLSX.writeFile(workbook, `GTB_CusCount_${formattedDate}.xlsx`); // Download the file
};

    return(
        <div className='cuscount-container'>
              <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
              <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons"></link>
                            <div id="custom-alert" className="custom-alert hidden">
                            <div className="custom-alert-box">
                            <div id="alert-icon"></div>
                            <div id="alert-message"></div>
                            <button id="close-alert-btn">Close</button>
                            </div>
                            </div>
           <div className='insert-container'>
                <form onSubmit={handleinsert} className='insert-form'>
                <div className='item'>
                    <select value={servicetype} onChange={(e) => setServiceType(e.target.value)}>
                        <option value="">ປະເພດບໍລິການ</option>
                        <option value="open">ເປີດບັນຊີໃໝ່</option>
                        <option value="close">ປິດບັນຊີ</option>
                        <option value="deposit">ຝາກເງິນ</option>
                        <option value="withdraw">ຖອນເງິນ</option>
                        <option value="transfer">ເງີນໂອນ</option>
                        <option value="ldbtrust">ທຸລະກຳ LDB TRUST</option>
                        <option value="atm">ທຸລະກຳ ATM</option>
                        <option value="exchange">ແລກປ່ຽນ</option>
                        <option value="others">ສອບຖາມຂໍ້ມູນອື່ນໆ</option>
                    </select>
                </div>
                <div className='item'>
                    <select>
                        <option value={teller}>{teller}</option>
                    </select>
                </div>
                <div className='item'>
                       <button className='service-insert-button' type='submit'>submit</button>
                </div>
                <div className='item'>
                        <input type='number' min="0" value={count} onChange={(e) => setCount(e.target.value)} required />
                </div>
                </form>
           </div>
           <div className='analysis-container'>
                <div className='item1'>
                    <label className='box-name'>Total</label>
                    <div className='in-item'>
                    <div className='total-day'>
                    <div className='total-header'>DAY</div>
                    <div className='total-number'>{event_day}</div>
                    <div className='footer-number'>ລວມມື້ນີ້</div>
                    </div>
                    <div className='total'>
                        <div className='total-header'>YEAR</div>
                        <div className='total-number'>{event_year}</div>
                        <div className='footer-number'>ລວມປີ2024</div>
                    </div>
                    <div className='total'>
                        <div className='total-header'>QUARTER</div>
                        <div className='total-number'>{event_quarter}</div>
                        <div className='footer-number'>ລວມໄຕມາດນີ້</div>
                    </div>
                    <div className='total'>
                    <div className='total-header'>MONTH</div>
                    <div className='total-number'>{event_month}</div>
                    <div className='footer-number'>ລວມເດືອນນີ້</div>
                    </div>
                    </div>
                </div>
                <div className='item2'>
                <label className='box-name'>Teller today</label>
                <div className='in-item'>
                    <div className='item-box'>
                        <div className='total-header'>
                            <div className='icon'><span class="material-symbols-outlined">face</span></div>
                            <label className='teller-name'>GTBSOUKSAKH</label>
                        </div>
                        <div className='total-number'>{teller_souksakh}</div>
                    </div>
                    <div className='item-box'>
                        <div className='total-header'>
                            <div className='icon'><span class="material-symbols-outlined">face</span></div>
                            <label className='teller-name'>GTBNOY</label>
                        </div>
                        <div className='total-number'>{teller_noy}</div>
                    </div>
                    <div className='item-box'>
                        <div className='total-header'>
                            <div className='icon'><span class="material-symbols-outlined">face</span></div>
                            <label className='teller-name'>GTBSOULITA</label>
                        </div>
                        <div className='total-number'>{teller_soulita}</div>
                    </div>
                    <div className='item-box'>
                        <div className='total-header'>
                            <div className='icon'><span class="material-symbols-outlined">face</span></div>
                            <label className='teller-name'>DSLNALITA</label>
                        </div>
                        <div className='total-number'>{teller_nalita}</div>
                    </div>
                </div>
            

                </div>
                <div className='item3'>
                <label className='box-name'>ປະເພດບໍລິການ</label>
                <div className='in-item'>
                <div className="in-item">
                        {Object.entries(serviceData).map(([serviceName, value]) => (
                            <div
                                key={serviceName}
                                className="bar"
                                style={{
                                    height: `${(value / maxServiceValue) * 100}%`,
                                   
                                }}
                            >
                               {serviceName.charAt(0).toUpperCase() + serviceName.slice(1)}: {value}
                            </div>
                        ))}
                    </div>
                          
                </div>

                </div>
                <div className='item4'>
                <label className='box-name'>ກາບສະຖິຕິ</label>
                <div className='in-item'><GraphComponent testtime={testtime}/></div>
                </div>
                {/* <i id="icon" class="material-symbols-outlined">download</i> */}
                <button onClick={exportToExcel} className='export-button'>
                    Export to Excels
                </button>
                {/* Calculate and display the sum of the balance field */}
           </div>
           
           <div className='record-container'>
            
           {resultsData.length > 0 ? (
                <table>
                    <thead>
                        <tr>
                            <th>Date_time</th>
                            <th>ປະເພດບໍລິການ</th>
                            <th>TELLER</th>
                            <th>ຈຳນວນ</th>
                        </tr>
                    </thead>
                    <tbody>
                        {resultsData.slice(0, rowsToShow).map((result, index) => (
                            <tr key={index}>
                                <td>{formatDateTime(result.event_date)}</td>
                                <td> {result.service_type === 'open' ? 'ເປີດບັນຊີໃໝ່' : 
                                    result.service_type === 'close' ? 'ປິດບັນຊີ' : 
                                    result.service_type === 'deposit' ? 'ຝາກເງິນ' : 
                                    result.service_type === 'withdraw' ? 'ຖອນເງິນ' : 
                                    result.service_type === 'transfer' ? 'ເງີນໂອນ' : 
                                    result.service_type === 'ldbtrust' ? 'ທຸລະກຳ LDB TRUST' : 
                                    result.service_type === 'atm' ? 'ທຸລະກຳ ATM' : 
                                    result.service_type === 'others' ? 'ສອບຖາມຂໍ້ມູນອື່ນໆ' :
                                    result.service_type === 'exchange' ? 'ແລກປ່ຽນ' :
                                    result.service_type}</td>
                                <td>{result.teller}</td>
                                <td>{result.counter}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                 // Display "No data found" only if search was performed
                <p className='nodata'>No data found!</p>
            )}
           </div>
        </div>
    )

}
export default Cuscount;