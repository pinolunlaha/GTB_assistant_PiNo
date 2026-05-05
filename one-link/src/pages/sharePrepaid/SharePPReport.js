import React, { useEffect, useRef,useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NumericFormat } from 'react-number-format';
import axios from 'axios';
import '../../assets/styles/SharePPReport.css'; // Optional: Create this CSS file for styling

function SharePPReport() {
    const [dataResultList, setDataResultList] = useState([]);
    const [currentMonth, setCurrentMonth] = useState('');
    const token = localStorage.getItem('token');
    const navigate = useNavigate();
    const fetchDataListAll = async () => {
        try {
            const response = await axios.post('/sharePrepaid/fetchdatalist');
            setDataResultList(response.data.result);
            console.log(response.data.result);
        } catch (error) {
            console.error('Error fetching data:', error);
          }
          };
    useEffect(() => {
        fetchDataListAll();
        setCurrentMonth(formatDateTime(new Date()));
    }, []);
    const formatDateTime = (dateString) => {
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Add leading zero
        const day = date.getDate().toString().padStart(2, '0');
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const seconds = date.getSeconds().toString().padStart(2, '0');
        return `${month}/${year}`;
    };
    
    const handlePayCheck = async (id) => {
        const item = dataResultList.find(item => item.id === id);
        if (!item) {
            console.error('Item not found');
            return;
        }
        const balance = parseFloat(item.balance);
        const sharePricePerTime = parseFloat(item.sharePricePerTime);
        const startDate = new Date(item.startDate);
        const currentDate = new Date();
        const monthsDifference = (currentDate.getFullYear() - startDate.getFullYear()) * 12 + (currentDate.getMonth() - startDate.getMonth()) + 1;
        const calculateLastBalance = balance - (sharePricePerTime * monthsDifference);
        try {
            await axios.post('/sharePrepaid/updateAfterPay', {   //update payed in current month = lastCreditDate in databse
                id,
                currentMonth,
                calculateLastBalance

            },{
                headers: {  
                    'Authorization': token,
                }
            });
            
            fetchDataListAll();
        } catch (error) {
            console.error('Error paycheck:', error);
        }
    }

    return (
        <div className='SharePPReportContainer'>
            
            <div className='SharePPReportTotal'>
            <h1>ແບ່ງສ່ວນຈ່າຍ</h1>
                <div className='item'>
                   
                    <div className='sub-item1'>
                    <span class="material-symbols-outlined">list_alt</span>
                     <label>ລາຍການທັງໝົດ: </label>
                    </div>
                   
               </div>
               <div className='item'>
                    <div className='sub-item1'>
                    <span class="material-symbols-outlined">paid</span>
                     <label>ຍອດທັງໝົດ: </label>    
                    </div>
                   
               </div>
               <div className='item'>
                    <div className='sub-item1'>
                    <span class="material-symbols-outlined">dangerous</span>
                     <label>ຄ້້ງຊ່ຳລະໃນເດືອນ: </label>    
                    </div>
                   
               </div>
               <div className='item'>
                    <div className='sub-item1'>
                    <span class="material-symbols-outlined">task_alt</span>
                     <label>ແບ່ງຈ່າຍສຳເລັດ: </label>    
                    </div>
                   
               </div>
            </div>
            <div className='SharePPReportList'>
               {/* <div className='search-bar'>
                    <input type='text' placeholder='ຄົ້ນຫາບັນຊີ' />
                    <button>ຄົ້ນຫາ</button>
               </div> */}
                <div className='item-list'>
                  {dataResultList.length > 0 ?  ( 
                            <table>
                                <thead>
                                    <tr>
                                        <th>ລາຍການ</th>
                                        <th>ຈຳນວນເງິນ</th>
                                        <th>ເລີ່ມ</th>
                                        <th>ສິ້ນສຸດ</th>
                                        <th>ຈຳນວນງວດ</th>
                                        <th>ຊ່ຳລະຫຼ້າສຸດ</th>
                                        <th>Debit</th>
                                        <th>Credit</th>
                                        <th>ຊ່ຳລະຕໍ່ງວດ</th>
                                        <th>ຍອດຄ້າງຊ່ຳລະ</th>
                                        <th>ຊ່ຳລະເດຶອນນີ້?</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {dataResultList.map((item, index) => (
                                        <tr key={index}>
                                            <td>{item.sharePp_Detail}</td>
                                            <td>{new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(item.balance)}</td>
                                            <td>{formatDateTime(item.startDate)}</td>
                                            <td>{formatDateTime(item.endDate)}</td>
                                            <td>{item.shareTime}</td>
                                            <td>{item.lastCreditDate}</td>
                                            <td>{item.debit}</td>
                                            <td>{item.credit}</td>
                                            <td>{item.sharePricePerTime}</td>
                                            <td>{new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(item.lastBalance)}</td>
                                            <td>
                                                {item.lastCreditDate === currentMonth ? (
                                                    <span className="material-symbols-outlined">check_circle</span>
                                                ) : (
                                                    <button className='paycheck-button' onClick={() => handlePayCheck(item.id)}>Pay</button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                               </table>
                            ) : (
                            // Display "No data found" only if search was performed
                            <p className='nodata'>No data found!</p>
                        )
                }
                    
               </div>
            </div>
        </div>
    );
}  
export default SharePPReport;