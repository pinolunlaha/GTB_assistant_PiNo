import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../../assets/styles/BillPrint.css';
import { useNavigate } from 'react-router-dom';
import CNY from '../../assets/img/CNY.png';
import USD from '../../assets/img/USD.png';
import THB from '../../assets/img/THB.png';


function Withdraw ({ onCurrencyChange,ParentsAmount,ParentsCash,ParentsTotal,ParentsSymbol,ParentsTotalText,ParentsTextCurrency,ParentsDate}){
    const[searchAcc, setSearchAcc] = useState('');
    const [resultsAccDetail, setResultsAccDetail] = useState({
        CUSTOMER: '',
        TEL:'',
        Addr:'',
        CURRENCY:'',
        PAYTO:''
    });
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const handleSearchAcc = async (e) => {
        e.preventDefault(); // Prevent default form submission
    try {
        const response = await axios.post('/BillPrint/SearchAcc', { 
          searchAcc 
        }, {
          headers: {'Authorization':token }
        });
        if (response.data && response.data.length > 0) {
             const customer = response.data[0].CUSTOMER; 
            setResultsAccDetail(response.data[0]);
            setResultsAccDetail(prevState => ({
              ...prevState,
              PAYTO: customer // Set PAYTO directly after search
          }));
        }
        else{
            setResultsAccDetail({CUSTOMER:'NoData',TEL:'Nodata',Addr:'Nodata',CURRENCY:'Nodata'});
        }
 
      } catch (error) {
        if ( error.response.status === 401|| error.response.status === 402|| error.response.status === 403) {
          navigate('/assistant/login'); // Navigate to the login page
        }
      }
    
    };

//  // Set PAYTO to CUSTOMER when the component first renders
//  useEffect(() => {
//   setResultsAccDetail(prevState => ({
//     ...prevState,
//     PAYTO: prevState.CUSTOMER  // Set PAYTO to the value of CUSTOMER
//   }));
// }, [resultsAccDetail.CUSTOMER]);  //  this runs only once when resultsAccDetail.CUSTOMER value is change that mean after search account detail

// Use useEffect to watch for changes in resultsAccDetail.CURRENCY
    useEffect(() => {
    onCurrencyChange(resultsAccDetail.CURRENCY);
  }, [resultsAccDetail.CURRENCY, onCurrencyChange]);

// Handle input change and call the parent's callback function
const handleChange = (e) => {
    const { name, value } = e.target;
    setResultsAccDetail(prevState => ({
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
      grid-template-columns: repeat(8,1fr);
      margin: 4px 30px 0px 30px; 

    }
    .item-top{
     grid-column: 1/9;
     text-align:end;
     height:32px;
    }
      
      .item-top-date{
      grid-column: 1/9;
      text-align: right;
      padding-right:40px;
      padding-top:15px;
      }

     .item-left{
     display: grid;
     grid-template-columns: repeat(4,1fr);
     margin:30px 0 0 0;
     height:100px;
     grid-column: 1/6;
     position:relative;
    }
    .item-left-one-six-left{
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
     grid-column: 1/5;
     height:23px;
    }
     .currency-image {
     height:50px;
     position:absolute;
      top:20px;
      left:85%;
    }
    .item-left-seven-left{
     grid-column: 1/2;
     height:35px;
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
    }
    .item-left-seven-center{
     grid-column: 2/4;
     height:35px;
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
    }
    .item-left-seven-right{
     grid-column: 4/5;
     height:35px;
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
    }
    .item-left-eight{
     grid-column: 1/5;
     height:40px;
     display: flex; /* Use flexbox layout */
     align-items: center; /* Vertically center the text */
     justify-content: center; /* Horizontally center the text (optional) */
    }
    .item-right{
      display: grid;
      grid-template-columns: repeat(4,1fr);
      grid-column: 6/9;
      height:100px;
      padding: 0 0 0 20px;
      margin:40px 0 0 0;
    }

    .cash_amount{
      grid-column: 3/4;
      margin: 40px 15px 0 0;
      display: grid;
      grid-template-columns: auto auto;
      
    }
      .cash {
      height:30px;
      grid-column: 1/2;
      padding-left:25px;
       text-align:end;
      }
      .amount{
      height:30px;
      padding-left:25px;
      grid-column: 2/5;
      text-align:end;
      }
      .total{
      margin-top:30px;
      grid-column: 2/5;
      text-align: right;
      }
      .symbol{
      margin:30px 20px 0 0;
      grid-column: 5/5;
      }
    `); // Add your custom styles here
    printWindow.document.write('</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write(`<div class = "container">`);
    printWindow.document.write(`<div class = "item-top">`);
    printWindow.document.write(`<div class="item-top-date">${ParentsDate}</div>`);
    printWindow.document.write(`</div>`);
    printWindow.document.write(`<div class = "item-left">`);
    printWindow.document.write(`<div class="item-left-one-six-left">${resultsAccDetail.CUSTOMER}</div>`);
    printWindow.document.write(`<div class="item-left-one-six-left">${resultsAccDetail.Addr}</div>`);
    let currencyImage = '';
    if (resultsAccDetail.CURRENCY === 'CNY') {
      currencyImage = CNY;
    } else if (resultsAccDetail.CURRENCY === 'USD') {
      currencyImage = USD;
    } else if (resultsAccDetail.CURRENCY === 'THB') {
      currencyImage = THB;
        }
        else if (resultsAccDetail.CURRENCY === 'LAK') {
        currencyImage = null; // Set to null to disable the img tag
        }
    
    // Only render the image div if currencyImage is not empty
    if (currencyImage) {
      printWindow.document.write(`<div class="currency-image {"><img src="${currencyImage}" alt="" style="width:60px;height:auto;"></div>`);
    }
    printWindow.document.write(`<div class="item-left-one-six-left">${resultsAccDetail.TEL}</div>`);
    printWindow.document.write(`<div class="item-left-one-six-left">${resultsAccDetail.PAYTO}</div>`);
    printWindow.document.write(`<div class="item-left-one-six-left">${resultsAccDetail.Addr}</div>`);
    printWindow.document.write(`<div class="item-left-one-six-left">${searchAcc}</div>`);
   
    printWindow.document.write(`<div class="item-left-seven-left">${resultsAccDetail.CURRENCY}</div>`);
    printWindow.document.write(`<div class="item-left-seven-center">${ParentsTotal}</div>`);
    printWindow.document.write(`<div class="item-left-seven-right">${ParentsTextCurrency}</div>`);
    printWindow.document.write(`<div class="item-left-eight">${ParentsTotalText}</div>`);
    printWindow.document.write(`</div>`);

    printWindow.document.write(`<div class = "item-right">`);
    printWindow.document.write(`<div class="cash">${ParentsCash.cash1}</div>`);  
    printWindow.document.write(`<div class="amount">${new Intl.NumberFormat('en-US').format(ParentsAmount.amount1)}</div>`);
    printWindow.document.write(`<div class="cash">${ParentsCash.cash2}</div>`);
    printWindow.document.write(`<div class="amount">${new Intl.NumberFormat('en-US').format(ParentsAmount.amount2)}</div>`);
    printWindow.document.write(`<div class="cash">${ParentsCash.cash3}</div>`);
    printWindow.document.write(`<div class="amount">${new Intl.NumberFormat('en-US').format(ParentsAmount.amount3)}</div>`)
    printWindow.document.write(`<div class="cash">${ParentsCash.cash4}</div>`);
    printWindow.document.write(`<div class="amount">${new Intl.NumberFormat('en-US').format(ParentsAmount.amount4)}</div>`);
    printWindow.document.write(`<div class="cash">${ParentsCash.cash5}</div>`);
    printWindow.document.write(`<div class="amount">${new Intl.NumberFormat('en-US').format(ParentsAmount.amount5)}</div>`);
    printWindow.document.write(`<div class="cash">${ParentsCash.cash6}</div>`);
    printWindow.document.write(`<div class="amount">${new Intl.NumberFormat('en-US').format(ParentsAmount.amount6)}</div>`);
    printWindow.document.write(`<div class="cash">${ParentsCash.cash7}</div>`);
    printWindow.document.write(`<div class="amount">${new Intl.NumberFormat('en-US').format(ParentsAmount.amount7)}</div>`);
    printWindow.document.write(`<div class="cash">${ParentsCash.cash8}</div>`);
    printWindow.document.write(`<div class="amount">${new Intl.NumberFormat('en-US').format(ParentsAmount.amount8)}</div>`);
    printWindow.document.write(`<div class="cash">${ParentsCash.cash9}</div>`);
    printWindow.document.write(`<div class="amount">${ParentsAmount.amount9}</div>`);
    printWindow.document.write(`<div class="total">${ParentsTotal}</div>`);
    printWindow.document.write(`<div class="symbol">${ParentsSymbol.symbolText}</div>`);
    printWindow.document.write(`</div>`);
   
         printWindow.document.write(`</div>`);
    printWindow.document.write('</body></html>');
    printWindow.document.close();
    printWindow.onload = () => {
        printWindow.print();
      };
  }

    return(
      
        <div className='Container'>
          <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet" />
            <div className='input_detail'>        
                    <form className='searchAccForm' onSubmit={handleSearchAcc}>
                      <i id='accicon' class="fa-solid fa-list"></i>
                      <input type='text' id='input_Acc'  placeholder='ເລກບັນຊີ...' value={searchAcc} onChange={(e) => setSearchAcc(e.target.value)} required/>
                      <div className='tag_name' id='hide_Acc'> ເລກບັນຊີ </div>
                      <button type='submit'>  <i class="fas fa-search"></i></button> 
                    </form> 
                  
            </div>
            <div className='input_detail'>
                <i id='inputicon' class="fa-regular fa-circle-user"></i>
                <input type='text' placeholder='ຊື່ບັນຊີ...' id='input_Name' name='CUSTOMER' value={resultsAccDetail.CUSTOMER}  onChange={handleChange} required/>
                <div className='tag_name' id='hide_Name'> ຊື່ບັນຊີ </div>
            </div>
            <div className='input_detail'>
                <i id='inputicon' class="fa-regular fa-id-card"></i>
                <input type='text' placeholder='ຈ່າຍໃຫ້ທ່ານ...' id='input_Payto' name='PAYTO' value={resultsAccDetail.PAYTO}  onChange={handleChange}required/>
                <div className='tag_name' id='hide_Payto'> ຈ່າຍໃຫ້ທ່ານ </div>
            </div>
            <div className='input_detail'>
                <i id='inputicon' class="fa-solid fa-phone"></i>
                <input type='text' placeholder='ເບີໂທ...' id='input_Tel' name='TEL' value={resultsAccDetail.TEL}  onChange={handleChange} required/>
                <div className='tag_name' id='hide_Tel'> ເບີໂທ </div>
            </div>
            <div className='input_detail'>
               <i id='inputicon' class="fa-solid fa-location-dot"></i>
               <input type='text' placeholder='ທີ່ຢູ່...' id='input_Adrr' name='Addr' value={resultsAccDetail.Addr}  onChange={handleChange}  required/>    
               <div className='tag_name' id='hide_Adrr'> ທີ່ຢູ່ </div>
            </div>
            <div className='input_detail'>
                <i id='inputicon' class="fa-solid fa-dollar-sign"></i>
               <input type='text' placeholder='ສະກຸນເງິນ...' id='input_Curr' name='CURRENCY' value={resultsAccDetail.CURRENCY}  onChange={handleChange}  required/>    
               <div className='tag_name' id='hide_Curr'> ສະກຸນເງິນ </div>
            </div>
            <div className='printsubmit'>
                <button onClick={openPrintWindow}><i class="fa-solid fa-print"></i>print</button>
            </div>

        </div>
    )
}
export default Withdraw;