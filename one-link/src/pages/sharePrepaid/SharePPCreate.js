import React, { useEffect, useRef,useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NumericFormat } from 'react-number-format';
import axios from 'axios';
import '../../assets/styles/SharePrepaidCreate.css'; // Optional: Create this CSS file for styling

function SharePrepaidCreate() {
    const [sharePpDetail,setSharePpDetail] = useState('');
    const [balance, setBalance] = useState(0);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [shareTime, setShareTime] = useState(0);
    const [sharePricePerTime, SetSharePricePerTime] = useState(0);
    const [debit, setDebit] = useState('');
    const [credit, setCredit] = useState('');
    const token = localStorage.getItem('token');
    const navigate = useNavigate();
    useEffect(() => {
        if (startDate && endDate) {
            const start = new Date(startDate);
            const end = new Date(endDate);
            const months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + 1; // Include start month
            setShareTime(months);
        }
    }, [startDate, endDate]);


    useEffect(() => {
        SetSharePricePerTime((Number(balance) / shareTime).toFixed(2));
        }, [balance, shareTime]);

    const startDateRef = useRef(null);
    const endDateRef = useRef(null);
    const handleDateClick = (ref) => {
        ref.current.showPicker();
    };

    const handleSharePrepaidCreate = async (e) => {

        try {
            await axios.post('/sharePrepaid/create', {
                sharePpDetail,
                balance,
                startDate,
                endDate,
                shareTime,
                sharePricePerTime,
                debit,
                credit
            },{
                headers: {  
                    'Authorization': token,
                }
            });
            alert('Share prepaid created successfully!');
        } catch (error) {
            console.error('Error creating share prepaid:', error);
        }
    }

    return (
        <div className='SharePrepaidcontainer'>
              <div className='innercontainer'> 
              <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
              <div className='title'><h1>New ແບ່ງສ່ວນຈ່າຍ</h1></div>
                 <div className='div-item-out'>  
                    <form className='form-share' onSubmit={handleSharePrepaidCreate}>
                         <div className='div-item-in'>
                            <label>ເນື້ອໃນແບ່ງສ່ວນຈ່າຍ</label>
                            <span class="material-symbols-outlined">description</span>
                            <input type="text" placeholder="" onChange={(e) => setSharePpDetail(e.target.value)}  required />
                         </div>
                         <div className='div-item-in'>  <label>ຈຳນວນເງິນທັງໝົດ</label>
                            <span class="material-symbols-outlined">paid</span>
                            <NumericFormat 
                                thousandSeparator={true} 
                                prefix={''} 
                                className="accounting-input" 
                                placeholder="" 
                                onValueChange={(values) => setBalance(values.floatValue)}
                                required
                            />
                         </div>
                         <div className='div-item-in'>  <label>ເລີ່ມວັນທີ</label>
                            <span class="material-symbols-outlined">calendar_month</span>
                            <input className='date-input' type="date" ref={startDateRef} onChange={(e) => setStartDate(e.target.value)}  onClick={() => handleDateClick(startDateRef)}   />
                         </div>
                         <div className='div-item-in'>  <label>ສິ້ນສຸດວັນທີ</label>
                            <span class="material-symbols-outlined">calendar_month</span>
                            <input className='date-input' type="date" ref={endDateRef}  onChange={(e) => setEndDate(e.target.value)}   onClick={() => handleDateClick(endDateRef)}  />
                         </div>
                         <div className='div-item-in'>  <label>ຈຳນວນງວດ</label>
                            <span class="material-symbols-outlined">share</span>
                            <input type="text" placeholder="" value={shareTime} disabled />
                         </div>
                         <div className='div-item-in'>  <label>ຊຳລະຕໍ່ງວດ</label>
                         <span class="material-symbols-outlined">price_check</span>
                         <NumericFormat 
                                thousandSeparator={true} 
                                prefix={''} 
                                className="accounting-input" 
                                placeholder="" 
                                value={sharePricePerTime}
                                required
                            />
                            {/* <input type="text" placeholder="" value={sharePricePerTime} disabled /> */}
                         </div>
                         <div className='div-item-in'>  <label>Debit</label>
                         <span class="material-symbols-outlined">credit_card</span>
                            <input type="text" placeholder="" onChange={(e)=> setDebit(e.target.value)} required />
                         </div>
                         <div className='div-item-in'>  <label>Credit</label>
                         <span class="material-symbols-outlined">credit_card</span>
                            <input type="text" placeholder="" onChange={(e)=> setCredit(e.target.value)} required />
                         </div>
                         <div className='div-item-in'> 
                            <button type='submit' className='create-button'> Create </button>
                         </div>
                    </form>
                     </div>
                     
              </div>
        </div>
    );
}
export default SharePrepaidCreate;