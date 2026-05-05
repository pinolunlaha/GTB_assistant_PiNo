import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../assets/styles/BillPrint.css';
import { useNavigate } from 'react-router-dom';
import CNY from '../../assets/img/CNY.png';
import USD from '../../assets/img/USD.png';
import THB from '../../assets/img/THB.png';


function Transfer ({ onCurrencyChange,ParentsAmount,ParentsCash,ParentsTotal,ParentsSymbol,ParentsTotalText,ParentsTextCurrency,ParentsDate}){ 
    const[searchAccDebit, setSearchAccDebit] = useState('');
    const[searchAccCredit, setSearchAccCredit] = useState('');
    const [resultsAccDetailDebit, setresultsAccDetailDebit] = useState({
        CUSTOMER: '',
        TEL:'',
        Addr:'',
        CURRENCY:'',
        TRANSFERBY:'',
        DESC:''
    });
    const [resultsAccDetailCredit, setresultsAccDetailCredit] = useState({
      CUSTOMER: ''
    });
    
    const [npsAccDetail , setnpsAccDetail] = useState({
        BANK:'',
        CUSTOMER:'',
        ACCNUMBER:''
    })
    const [cheQueDetail , setcheQueDetail] = useState({
      CHEQUENUMBER:'',
      ISSUEDATE:''
  })

  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const handleSearchAccDebit = async (e) => {
        e.preventDefault(); // Prevent default form submission
    try {
        const response = await axios.post('/BillPrint/SearchAcc', { searchAcc : searchAccDebit } , {
          headers: {'Authorization':token }
        });
        if (response.data && response.data.length > 0) {
          const customer = response.data[0].CUSTOMER; 
            setresultsAccDetailDebit(response.data[0]);
            setresultsAccDetailDebit(prevState => ({
              ...prevState,
              TRANSFERBY: customer // Set PAYBY to the value of CUSTOMER
            }));
        }
        else{
            setresultsAccDetailDebit({CUSTOMER:'NoData',TEL:'Nodata',Addr:'Nodata',CURRENCY:'Nodata'});
        }
 
      } catch (error) {
        if (error.response || error.response.status === 500) {
          navigate('/assistant/login'); // Navigate to the login page
        }
      }
    
    };

  const handleSearchAccCredit = async (e) => {
      e.preventDefault(); // Prevent default form submission
  try {
      const response = await axios.post('/BillPrint/SearchAcc', { searchAcc : searchAccCredit } , {
        headers: {'Authorization':token }
      });
      if (response.data && response.data.length > 0) {
      
          setresultsAccDetailCredit(response.data[0]);
      }
      else{
          setresultsAccDetailCredit({CUSTOMER:'NoData',TEL:'Nodata',Addr:'Nodata',CURRENCY:'Nodata'});
      }

    } catch (error) {
      if ( error.response.status === 401|| error.response.status === 402|| error.response.status === 403) {
        navigate('/assistant/login'); // Navigate to the login page
      }
    }
  
  };

//  // Set PAYBY to CUSTOMER when the component first renders
//  useEffect(() => {
//   setresultsAccDetailDebit(prevState => ({
//     ...prevState,
//     TRANSFERBY: prevState.CUSTOMER,  // Set PAYBY to the value of CUSTOMER
//   }));
// }, [resultsAccDetailDebit.CUSTOMER]);  //  this runs only once when resultsAccDetailDebit.CUSTOMER value is change that mean after search account detail


// Use useEffect to watch for changes in resultsAccDetailDebit.CURRENCY
    useEffect(() => {
    onCurrencyChange(resultsAccDetailDebit.CURRENCY);
  }, [resultsAccDetailDebit.CURRENCY, onCurrencyChange]);


// Handle input change and call the parent's callback function
const handleDebitChange = (e) => {
    const { name, value } = e.target;
    setresultsAccDetailDebit(prevState => ({
      ...prevState,
      [name]: value
    }));
  };
  
  // Handle input change and call the parent's callback function
const handleCreditChange = (e) => {
  const { name, value } = e.target;
  setresultsAccDetailCredit(prevState => ({
    ...prevState,
    [name]: value
  }));
};

  // Handle input change and call the parent's callback function
  const handleNpsChange = (e) => {
    const { name, value } = e.target;
    setnpsAccDetail(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Handle input change and call the parent's callback function
  const handleChequeChange = (e) => {
    const { name, value } = e.target;
    setcheQueDetail(prevState => ({
      ...prevState,
      [name]: value
    }));
  };


  const openPrintWindow = () => {
    const printWindow = window.open('','','width = 1000,height=800');
    printWindow.document.write('<html><head><title>Print</title>');
    printWindow.document.write('<style>');
    printWindow.document.write(`
     body {
        font-family: NotoSansLaoUI-Regular, Roboto-Regular;
        font-size: 14px;
        margin:0 auto;
     }
     .container{
      display: grid;
      grid-template-columns: repeat(9,1fr);
      margin: 6px 30px 0px 30px;
     }
     .item-top{
     grid-column: 1/10;
     text-align:end;
     height:25px;
     position:relative;
     }
      .currency-image {
     height:50px;
     position:absolute;
      top:10px;
      left:60%;
    }
     .item-top-date{
      grid-column: 1/10;
      text-align: right;
      padding-right:40px;
      padding-top:25px;
     }
     .item{
     display: grid;
     grid-template-columns: repeat(4,1fr);
     margin:28px 0 0 0;
     grid-column: 1/10;
     }
     .item-one-left{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 1/4;
     height:28px;

    }
     .item-one-right{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 4/5;
     height:28px;

    }
     
    .item-two{
     grid-column: 1/4;
     height:25px;
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: left; /* Horizontally center the text (optional) */
     padding-left:200px;

    }
    .item-blank{
     grid-column: 1/5;
     height:28px;
    }
    .item-three-left{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 1/3;
     height:29px;

    }
    .item-three-right{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     grid-column: 3/5;
     height:29px;
     padding-left: 115px;
    
    }
     .item-four-left{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 1/3;
     height:25px;

    }
      .item-four-right{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     grid-column: 3/5;
     height:25px;
     padding-left:135px;
 
    }
    .item-five-left{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 1/3;
     height:20px;
  background-color:red;
    }
      .item-five-right{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 3/5;
     height:20px;
 background-color:red;
    }
     .item-six-left{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 1/3;
     height:25px;
  background-color:red;
    }
    .item-six-right{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 3/5;
     height:25px;
     padding-left:5px;
     background-color:red;
    }
     .item-seven-left{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 1/3;
     height:25px;
     

    }
      .item-seven-right{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 3/5;
     height:25px;
    
    }
    .item-eight-left{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 1/2;
     height:26px;
     margin:5px 0 0 0;

    }
    .item-eight-right{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 2/5;
     height:26px;
     margin:5px 0 0 0;

    }
      .item-nine{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 1/5;
     height:25px;

    }
     .item-ten{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 1/5;
     height:25px;

    }
    `); // Add your custom styles here
    printWindow.document.write('</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write(`<div class = "container">`);
    printWindow.document.write(`<div class = "item-top">`);
    printWindow.document.write(`<div class="item-top-date">${ParentsDate}</div>`);
     let currencyImage = '';
            if (resultsAccDetailDebit.CURRENCY === 'CNY') {
              currencyImage = CNY;
            } else if (resultsAccDetailDebit.CURRENCY === 'USD') {
              currencyImage = USD;
            } else if (resultsAccDetailDebit.CURRENCY === 'THB') {
              currencyImage = THB;
                }
                else if (resultsAccDetailDebit.CURRENCY === 'LAK') {
                currencyImage = null; // Set to null to disable the img tag
                }
            
            // Only render the image div if currencyImage is not empty
            if (currencyImage) {
              printWindow.document.write(`<div class="currency-image {"><img src="${currencyImage}" alt="" style="width:60px;height:auto;"></div>`);
            }
    printWindow.document.write(`</div>`);
    printWindow.document.write(`<div class = "item">`);
         printWindow.document.write(`<div class="item-one-left">${resultsAccDetailDebit.TRANSFERBY}</div>`);     printWindow.document.write(`<div class="item-one-right">${resultsAccDetailDebit.TEL}</div>`);
         printWindow.document.write(`<div class="item-two">${resultsAccDetailDebit.Addr}</div>`);
         printWindow.document.write(`<div class="item-blank"></div>`);
         printWindow.document.write(`<div class="item-three-left"></div>`);                                      printWindow.document.write(`<div class="item-three-right">${npsAccDetail.CUSTOMER}</div>`);
         printWindow.document.write(`<div class="item-four-left">${cheQueDetail.CHEQUENUMBER}</div>`);           printWindow.document.write(`<div class="item-four-right">${npsAccDetail.ACCNUMBER}</div>`);
         printWindow.document.write(`<div class="item-five-left">${cheQueDetail.ISSUEDATE}</div>`);              printWindow.document.write(`<div class="item-five-right">${npsAccDetail.BANK}</div>`);
         printWindow.document.write(`<div class="item-blank"></div>`);
         printWindow.document.write(`<div class="item-six-left">${resultsAccDetailDebit.CUSTOMER}</div>`);       printWindow.document.write(`<div class="item-six-right">${resultsAccDetailCredit.CUSTOMER}</div>`);
         printWindow.document.write(`<div class="item-seven-left">${searchAccDebit}</div>`);                     printWindow.document.write(`<div class="item-seven-right">${searchAccCredit}</div>`);
         printWindow.document.write(`<div class="item-eight-left">${resultsAccDetailDebit.CURRENCY}</div>`);           printWindow.document.write(`<div class="item-eight-right">${ParentsTotal} &nbsp; ${ParentsTextCurrency}</div>`);    
         printWindow.document.write(`<div class="item-nine">${ParentsTotalText}</div>`);         
         printWindow.document.write(`<div class="item-ten">${resultsAccDetailDebit.DESC}</div>`);
    printWindow.document.write(`</div>`);
    printWindow.document.write(`</div>`);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.onload = () => {
        printWindow.print();
      };
  }
    return(
        <div className='Container_transfer'>
          <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet" />
          <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
          <div className='title_transfer'>ໂອນພາຍໃນ</div>
          <div className='internal_transfer'>
                    <div className='input_detail'>        
                            <form className='searchAccForm' onSubmit={handleSearchAccDebit}>
                            <i id='accicon' class="fa-solid fa-list"></i>
                            <input type='text' id='input_id'  placeholder='ເລກບັນຊີເບື້ອງໜີ້...' value={searchAccDebit} onChange={(e) => setSearchAccDebit(e.target.value)} required/>
                            <div className='tag_name' id='hide_leftside'> ເລກບັນຊີເບື້ອງໜີ້ </div>
                            <button type='submit'>  <i class="fas fa-search"></i></button> 
                            </form> 
                        
                    </div>
                    <div className='input_detail'>        
                            <form className='searchAccForm' onSubmit={handleSearchAccCredit}>
                            <i id='accicon' class="fa-solid fa-list"></i>
                            <input type='text' id='input_id'  placeholder='ເລກບັນຊີເບື້ອງມີ...' value={searchAccCredit} onChange={(e) => setSearchAccCredit(e.target.value)} required/>
                            <div className='tag_name' id='hide_rightside'> ເລກບັນຊີເບື້ອງມີ </div>
                            <button type='submit'>  <i class="fas fa-search"></i></button> 
                            </form> 
                        
                    </div>
                    <div className='input_detail'>
                        <i id='inputicon' class="fa-regular fa-circle-user"></i>
                        <input type='text' placeholder='ຊື່ບັນຊີເບື້ອງໜີ້...' id='input_id' name='CUSTOMER' value={resultsAccDetailDebit.CUSTOMER}  onChange={handleDebitChange} required/>
                        <div className='tag_name' id='hide_leftside'> ຊື່ບັນຊີເບື້ອງໜີ້ </div>
                    </div>
                    <div className='input_detail'>
                        <i id='inputicon' class="fa-regular fa-circle-user"></i>
                        <input type='text' placeholder='ຊື່ບັນຊີເບື້ອງມີ...' id='input_id' name='CUSTOMER' value={resultsAccDetailCredit.CUSTOMER}  onChange={handleCreditChange} required/>
                        <div className='tag_name' id='hide_rightside'> ຊື່ບັນຊີເບື້ອງມີ </div>
                    </div>
                    <div className='input_detail'>
                        <i id='inputicon' class="fa-regular fa-id-card"></i>
                        <input type='text' placeholder='ຜູ້ສັ່ງໂອນ...' id='input_id' name='TRANSFERBY' value={resultsAccDetailDebit.TRANSFERBY}  onChange={handleDebitChange}required/>
                        <div className='tag_name' id='hide_leftside'> ຜູ້ສັ່ງໂອນ </div>
                    </div>
                    <div className='input_detail'>
                        <i id='inputicon' class="fa-solid fa-phone"></i>
                        <input type='text' placeholder='ເບີໂທ...' id='input_id' name='TEL' value={resultsAccDetailDebit.TEL}  onChange={handleDebitChange} required/>
                        <div className='tag_name' id='hide_rightside'> ເບີໂທ </div>
                    </div>
                    <div className='input_detail'>
                    <i id='inputicon' class="fa-solid fa-location-dot"></i>
                    <input type='text' placeholder='ທີ່ຢູ່...' id='input_id' name='Addr' value={resultsAccDetailDebit.Addr}  onChange={handleDebitChange}  required/>    
                    <div className='tag_name' id='hide_leftside'> ທີ່ຢູ່ </div>
                    </div>
                    <div className='input_detail'>
                        <i id='inputicon' class="fa-solid fa-dollar-sign"></i>
                    <input type='text' placeholder='ສະກຸນເງິນ...' id='input_id' name='CURRENCY' value={resultsAccDetailDebit.CURRENCY}  onChange={handleDebitChange}  required/>    
                    <div className='tag_name' id='hide_rightside'> ສະກຸນເງິນ </div>
                    </div>
          </div>
          <div className='description'>
            <div className='input_detail'>
                 <i id='inputicon' class="fa-regular fa-clipboard"></i>
                 <input type='text' placeholder='ເນື້ອໃນການໂອນ...' id='input_id' name='DESC' value={resultsAccDetailDebit.DESC}  onChange={handleDebitChange}  required/>    
                 <div className='tag_name' id='hide_leftside'> ເນື້ອໃນການໂອນ </div>
            </div>
            </div>
            <div className='title_transfer'>ໂອນNPS</div>
            <div className='nps_transfer'>
                    <div className='input_detail'>        
                    <span id='inputicon'  class="material-symbols-outlined"> account_balance</span>
                            <input type='text' id='input_id'  placeholder='ຊື່ທະນາຄານ...' name='BANK' value={npsAccDetail.BANK} onChange={handleNpsChange} required/>
                            <div className='tag_name' id='hide_leftside'> ຊື່ທະນາຄານ </div>               
                    </div>
                    <div className='input_detail'>        
                            <i id='inputicon' class="fa-solid fa-list"></i>
                            <input type='text' id='input_id'  placeholder='ເລກບັນຊີ...' name='ACCNUMBER' value={npsAccDetail.ACCNUMBER} onChange={handleNpsChange} required/>
                            <div className='tag_name' id='hide_leftside'> ເລກບັນຊີ </div>               
                    </div>
                    <div className='input_detail'>
                        <i id='inputicon' class="fa-regular fa-circle-user"></i>
                        <input type='text' placeholder='ຊື່ບັນຊີ...' id='input_id' name='CUSTOMER' value={npsAccDetail.CUSTOMER}  onChange={handleNpsChange} required/>
                        <div className='tag_name' id='hide_leftside'> ຊື່ບັນຊີ </div>
                    </div>
            </div>

            <div className='title_transfer'>ໂອນແຊັກ</div>
            <div className='cheque_transfer'>
                 <div className='input_detail'>
                 <span id='inputicon'  class="material-symbols-outlined">pin </span>
                            <input type='text' placeholder='ເລກທີແຊັກ...' id='input_id' name='CHEQUENUMBER' value={cheQueDetail.CHEQUENUMBER}  onChange={handleChequeChange} required/>
                            <div className='tag_name' id='hide_leftside'> ເລກທີແຊັກ </div>
                    </div>
                 <div className='input_detail'>        
                 <span id='inputicon' class="material-symbols-outlined">calendar_month </span>
                            <input type='text' id='input_id'  placeholder='ລົງວັນທີ...' name='ISSUEDATE' value={cheQueDetail.ISSUEDATE} onChange={handleChequeChange} required/>
                            <div className='tag_name' id='hide_leftside'> ລົງວັນທີ </div>               
            </div>
            </div>          
            
            <div className='printsubmit'>
                <button onClick={openPrintWindow}><i class="fa-solid fa-print"></i>print</button>
            </div>

        </div>
    );

}
export default Transfer;