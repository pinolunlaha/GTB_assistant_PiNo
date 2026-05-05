// src/pages/About.js
import React, { useState,useEffect } from 'react';
import Deposit from './Deposit';
import Withdraw from './Withdraw';
import Transfer from './Transfer';
import Cheque from './Cheque';
import '../../assets/styles/BillPrint.css';
import { use } from 'react';
import axios from 'axios';

function BillPrint() {

  const [billcurrency, setbillCurrency] = useState('');
  const [selectedComponent, setSelectedComponent] = useState('Withdraw');
  const [currencySymbol, setSymbol] = useState({
    symbolText:'₭',
    symbolNum:'1'
  });

  const [amount,setAmount] = useState ({
    amount1:'',
    amount2:'',
    amount3:'',
    amount4:'',
    amount5:'',
    amount6:'',
    amount7:'',
    amount8:'',
    amount9:'',
   totalAmount:''
  });

   const[txn, setTxn] = useState('');
  
  const [lastUpdate, setLastUpdate] = useState('');
 useEffect(() => {
  const fetchData = async () => {
    const response = await axios('/BillPrint/lastupdate');
    console.log("response"+response.data[0]);
    const data = response.data[0];
    // Convert ISO string to local date and format as YYYYMMDD
    const date = new Date(data.lastupdate);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    data.lastupdate = `${year}-${month}-${day}`;
    console.log(data.lastupdate);
    setLastUpdate(data.lastupdate);

  };  
  fetchData();
 }, []);
    
  const handleSelectChange = (event) => {
    setSelectedComponent(event.target.value);
  };

  // Function to format numbers with commas
  const formatAmount = (value, isDecimalAllowed = false) => {
    if (!value) return "";

    // Split the value into integer and decimal parts
    const [integerPart, decimalPart] = value.split(".");

    // Format the integer part with commas
    const formattedInteger = parseInt(integerPart, 10).toLocaleString("en-US");

    // Return combined formatted integer and decimal parts
    return decimalPart !== undefined
      ? `${formattedInteger}.${decimalPart}`
      : formattedInteger;
  };

  const handleAmountChange = (e) => {
    const { name, value } = e.target;

    let numericValue;

    if (name === "amount9") {
      // For amount9, allow only numbers and one decimal point
      numericValue = value.replace(/[^0-9.]/g, "");

      // Allow only one decimal point
      const parts = numericValue.split(".");
      if (parts.length > 2) {
        numericValue = parts[0] + "." + parts[1];
      }
    } else {
      // For other fields, allow only whole numbers
      numericValue = value.replace(/[^0-9]/g, "");
    }

    // Update the state with the raw numeric value (without formatting)
    setAmount((prevAmount) => ({
      ...prevAmount,
      [name]: numericValue,
    }));
  };

  // Use useEffect to calculate the total whenever any amount changes
  useEffect(() => {
    const total = 
      (parseFloat(amount.amount1) || 0) +
      (parseFloat(amount.amount2) || 0) +
      (parseFloat(amount.amount3) || 0) +
      (parseFloat(amount.amount4) || 0) +
      (parseFloat(amount.amount5) || 0) +
      (parseFloat(amount.amount6) || 0) +
      (parseFloat(amount.amount7) || 0) +
      (parseFloat(amount.amount8) || 0) +
      (parseFloat(amount.amount9) || 0);

    setAmount((prevAmount) => ({
          ...prevAmount,
          totalAmount: total.toFixed(2) // Keeping total to 2 decimal places for example
        }));
        }, [amount.amount1, amount.amount2, amount.amount3, amount.amount4, amount.amount5, amount.amount6,amount.amount7,amount.amount8,amount.amount9]);

     // Format totalAmount to accounting format
  const formatTotalAmount = new Intl.NumberFormat('en-US', {
            minimumFractionDigits: 2
       }).format(amount.totalAmount);

  // Callback function to handle changes from the child component
  const handleCurrencyChange = (newCurrency) => {
    setbillCurrency(newCurrency);
  };

  const [cash, setCash] = useState({
    cash1: '100,000',
    cash2: '50,000',
    cash3: '20,000',
    cash4: '10,000',
    cash5: '5,000',
    cash6: '2,000',
    cash7: '1,000',
    cash8: '500',
    cash9: '0',
  })

  useEffect(() => {
  
    if (billcurrency.toUpperCase() === 'USD') {
      setCash({
        cash1: '100',
        cash2: '50',
        cash3: '20',
        cash4: '10',
        cash5: '5',
        cash6: '2',
        cash7: '1',
        cash8: '0',
        cash9: '0',
      });
      setSymbol({symbolText:'$',symbolNum:'3'});
    } else if (billcurrency.toUpperCase() === 'CNY') {
      setCash({
        cash1: '100',
        cash2: '50',
        cash3: '20',
        cash4: '10',
        cash5: '5',
        cash6: '1',
        cash7: '0',
        cash8: '0',
        cash9: '0',
      });
      setSymbol({symbolText:'¥',symbolNum:'4'});

    }
    else if (billcurrency.toUpperCase() === 'THB') {
      setCash({
        cash1: '1000',
        cash2: '500',
        cash3: '100',
        cash4: '50',
        cash5: '20',
        cash6: '10',
        cash7: '5',
        cash8: '1',
        cash9: '0',
      });
      setSymbol({symbolText:'฿',symbolNum:'2'});
    }
    
    else if (billcurrency.toUpperCase() === 'LAK') {
      setCash({
        cash1: '100,000',
        cash2: '50,000',
        cash3: '20,000',
        cash4: '10,000',
        cash5: '5,000',
        cash6: '2,000',
        cash7: '1,000',
        cash8: '500',
        cash9: '0',
      });
      setSymbol({symbolText:'₭',symbolNum:'1'});
    }
    // Add more conditions for other currencies as needed
  }, [billcurrency]); // Dependency array ensures this runs when 'currency' changes
  let textCurrency=''; //define out of function because I will set to prop
  function currencyToText(mynum,mycurrency){
    if (mynum < 0 ) {throw new Error("Number out of range."); }
    const unit = ['','ໜື່ງ','ສອງ','ສາມ','ສີ່','ຫ້າ','ຫົກ','ເຈັດ','ແປດ','ເກົ້າ'];
    const unit_elevent = ['','ເອັດ','ສອງ','ສາມ','ສີ່','ຫ້າ','ຫົກ','ເຈັດ','ແປດ','ເກົ້າ'];
    const ten =['','ສິບ','ຊາວ','ສາມສິບ','ສີ່ສິບ','ຫ້າສິບ','ຫົກສິບ','ເຈັດສິບ','ແປດສິບ','ເກົ້າສິບ'];
    const hundred =['','ໜື່ງຮ້ອຍ','ສອງຮ້ອຍ','ສາມຮ້ອຍ','ສີ່ຮ້ອຍ','ຫ້າຮ້ອຍ','ຫົກຮ້ອຍ','ເຈັດຮ້ອຍ','ແປດຮ້ອຍ','ເກົ້າຮ້ອຍ'];
    const thousand =['','ໜື່ງພັນ','ສອງພັນ','ສາມພັນ','ສີ່ພັນ','ຫ້າພັນ','ຫົກພັນ','ເຈັດພັນ','ແປດພັນ','ເກົ້າພັນ'];
    const thousand_elevent =['ພັນ','ເອັດພັນ','ສອງພັນ','ສາມພັນ','ສີ່ພັນ','ຫ້າພັນ','ຫົກພັນ','ເຈັດພັນ','ແປດພັນ','ເກົ້າພັນ',''];
    const hdThousand =['','ໜື່ງແສນ','ສອງແສນ','ສາມແສນ','ສີ່ແສນ','ຫ້າແສນ','ຫົກແສນ','ເຈັດແສນ','ແປດແສນ','ເກົ້າແສນ'];
    const million =['ລ້ານ','ໜື່ງລ້ານ','ສອງລ້ານ','ສາມລ້ານ','ສີ່ລ້ານ','ຫ້າລ້ານ','ຫົກລ້ານ','ເຈັດລ້ານ','ແປດລ້ານ','ເກົ້າລ້ານ'];
    const million_elevent =['ລ້ານ','ເອັດລ້ານ','ສອງລ້ານ','ສາມລ້ານ','ສີ່ລ້ານ','ຫ້າລ້ານ','ຫົກລ້ານ','ເຈັດລ້ານ','ແປດລ້ານ','ເກົ້າລ້ານ'];
    const billion =['','ໜື່ງຕື້','ສອງຕື້','ສາມຕື້','ສີ່ຕື້','ຫ້າຕື້','ຫົກຕື້','ເຈັດຕື້','ແປດຕື້','ເກົ້າຕື້'];
    const Int_Float = ['','ຖ້ວນ','ແລະ'];
     textCurrency = ['','ກີບ','ບາດ','ໂດລາ','ຢວນ'];
    const ortherCurrencyUnit = ['','ອັດ','ສະຕາງ','ເຊັນ','ເຟິນ']
    let checkInt_Float = ''; //1=int 0 =flaot
    let setInt_Float ='';
    let setOrtherCurrencyUnit = '';
    let setFloat = '';
    
    //convert num to string
    const mynumArray = mynum.toString().split('');

    //slice string to get unit
    const myFloatArray = mynumArray.slice(-2);
    const getUnit = mynumArray.slice(-4);
    const getTen = mynumArray.slice(-5);
    const getHundred = mynumArray.slice(-6);
    const getthousand = mynumArray.slice(-8);
    const getTenthousand = mynumArray.slice(-9);
    const getHdThousand = mynumArray.slice(-10);
    const getMillion = mynumArray.slice(-12);
    const getTenMillion = mynumArray.slice(-13);
    const getHdMillion = mynumArray.slice(-14);
    const getBillion = mynumArray.slice(-16);

    //get float
    if(myFloatArray[0] == 0 && myFloatArray[1] == 0){
      setInt_Float = Int_Float[1];
      checkInt_Float = 1;
    }
    else{
      setInt_Float = Int_Float[2];
      checkInt_Float = 0;
      if(myFloatArray[0] == 0){
       setFloat = unit[myFloatArray[1]];
       setOrtherCurrencyUnit = ortherCurrencyUnit[mycurrency];
      }else if(myFloatArray[0] > 0 && myFloatArray[0] <= 2){
        setFloat = ten[myFloatArray[0]] + unit_elevent[myFloatArray[1]];
        setOrtherCurrencyUnit = ortherCurrencyUnit[mycurrency];
      }else if(myFloatArray[0] >= 3 && myFloatArray[0] <= 99 ){
        setFloat = unit[myFloatArray[0]] + ten[1] + unit_elevent[myFloatArray[1]];
        setOrtherCurrencyUnit = ortherCurrencyUnit[mycurrency];
      }     
    }

    //gernerate 
    if(mynumArray.length == 4){ //unit
      return unit[getUnit[0]] + (getUnit[0] == 0 ? '':textCurrency[mycurrency]) + (getUnit[0] == 0 ? '':setInt_Float) + setFloat + setOrtherCurrencyUnit;
    }
    if(mynumArray.length == 5){ //Ten
      return ten[getTen[0]] + unit_elevent[getUnit[0]] + textCurrency[mycurrency] + setInt_Float + setFloat + setOrtherCurrencyUnit;
    }
    if(mynumArray.length == 6){ //Hundred
      return hundred[getHundred[0]] + ten[getTen[0]] + (ten[getTen[0]] == 0 ? unit[getUnit[0]] : unit_elevent[getUnit[0]]) + textCurrency[mycurrency] + setInt_Float + setFloat + setOrtherCurrencyUnit;
    }
    if(mynumArray.length == 8){//thousand
      return thousand[getthousand[0]] + hundred[getHundred[0]] + ten[getTen[0]] + (ten[getTen[0]] == 0 ? unit[getUnit[0]] : unit_elevent[getUnit[0]]) + textCurrency[mycurrency] + setInt_Float + setFloat + setOrtherCurrencyUnit;
    }
    if(mynumArray.length == 9){//Tenthousand
      return ten[getTenthousand[0]] + thousand_elevent[getthousand[0]] + hundred[getHundred[0]] + ten[getTen[0]] + (ten[getTen[0]] == 0 ? unit[getUnit[0]] : unit_elevent[getUnit[0]]) + textCurrency[mycurrency] + setInt_Float + setFloat + setOrtherCurrencyUnit;
    }
    if(mynumArray.length == 10){//HdThousand
      return hdThousand[getHdThousand[0]] + ten[getTenthousand[0]] + (getTenthousand[0] == 0 ? '':thousand_elevent[getthousand[0]]) + (getTenthousand[0] == 0 ? thousand[getthousand[0]]: '') + hundred[getHundred[0]] + ten[getTen[0]] + (ten[getTen[0]] == 0 ? unit[getUnit[0]] : unit_elevent[getUnit[0]]) + textCurrency[mycurrency] + setInt_Float + setFloat + setOrtherCurrencyUnit;
    }
    if(mynumArray.length == 12){//Million
      return million[getMillion[0]] + hdThousand[getHdThousand[0]] + ten[getTenthousand[0]] + (getTenthousand[0] == 0 ? '':thousand_elevent[getthousand[0]]) + (getTenthousand[0] == 0 ? thousand[getthousand[0]]: '') + hundred[getHundred[0]] + ten[getTen[0]] + (ten[getTen[0]] == 0 ? unit[getUnit[0]] : unit_elevent[getUnit[0]]) + textCurrency[mycurrency] + setInt_Float + setFloat + setOrtherCurrencyUnit;
    }
    if(mynumArray.length == 13){//TenMillion
      return ten[getTenMillion[0]] + million_elevent[getMillion[0]] + hdThousand[getHdThousand[0]] + ten[getTenthousand[0]] + (getTenthousand[0] == 0 ? '':thousand_elevent[getthousand[0]]) + (getTenthousand[0] == 0 ? thousand[getthousand[0]]: '') + hundred[getHundred[0]] + ten[getTen[0]] + (ten[getTen[0]] == 0 ? unit[getUnit[0]] : unit_elevent[getUnit[0]]) + textCurrency[mycurrency] + setInt_Float + setFloat + setOrtherCurrencyUnit;
    }
    if(mynumArray.length == 14){//hundredMillion
      return  hundred[getHdMillion[0]] + ten[getTenMillion[0]] + (getTenMillion[0] == 0 ? '':million_elevent[getMillion[0]]) + (getTenMillion[0] == 0 ? million[getMillion[0]]  :'')+ hdThousand[getHdThousand[0]] + ten[getTenthousand[0]] + (getTenthousand[0] == 0 ? '':thousand_elevent[getthousand[0]]) + (getTenthousand[0] == 0 ? thousand[getthousand[0]]: '') + hundred[getHundred[0]] + ten[getTen[0]] + (ten[getTen[0]] == 0 ? unit[getUnit[0]] : unit_elevent[getUnit[0]]) + textCurrency[mycurrency] + setInt_Float + setFloat + setOrtherCurrencyUnit;
    }
    if(mynumArray.length == 16){//Billion
      return  billion[getBillion[0]] +hundred[getHdMillion[0]] + ten[getTenMillion[0]] + (getTenMillion[0] == 0 ? '':million_elevent[getMillion[0]]) + (getTenMillion[0] == 0 && getHdMillion[0] != 0 ? million[getMillion[0]]  :'')+ (getTenMillion[0] == 0 && getMillion[0] != 0 ? million[getMillion[0]]:'') + hdThousand[getHdThousand[0]] + ten[getTenthousand[0]] + (getTenthousand[0] == 0 ? '':thousand_elevent[getthousand[0]]) + (getTenthousand[0] == 0 ? thousand[getthousand[0]]: '') + hundred[getHundred[0]] + ten[getTen[0]] + (ten[getTen[0]] == 0 ? unit[getUnit[0]] : unit_elevent[getUnit[0]]) + textCurrency[mycurrency] + setInt_Float + setFloat + setOrtherCurrencyUnit;
    }                                  
  }
  
  //Date
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth()+1).padStart(2,'0');
  const day = String(date.getDate());
  const today = `${day}/${month}/${year}`;



  
  const openPrintTxn = () => {
    const openPrintTxn = window.open('','','width = 1000,height=800');
    openPrintTxn.document.write('<html><head><title>Print</title>');
    openPrintTxn.document.write('<style>');
    openPrintTxn.document.write(`
       body {
         font-family: NotoSansLaoUI-Regular, Roboto-Regular;
        font-size: 14px;
        margin:0 auto;
        
      }
    .container{
      display: grid;
      grid-template-columns: repeat(8,1fr);
      margin: -20px 30px 0px 30px; 

    }
    .item-top{
     grid-column: 1/9;
     text-align:end;
     height:32px;
    }
      
      .item-top-date{
      grid-column: 1/9;
      text-align: right;
      padding-right:20px;
      padding-top:14px;
      
      }

    `); // Add your custom styles here
    openPrintTxn.document.write('</style>');
    openPrintTxn.document.write('</head><body>');
    openPrintTxn.document.write(`<div class = "container">`);
    openPrintTxn.document.write(`<div class = "item-top">`);
    openPrintTxn.document.write(`<div class="item-top-date">${txn}</div>`);
    openPrintTxn.document.write(`</div>`);
   
      openPrintTxn.document.write(`</div>`);
    openPrintTxn.document.write('</body></html>');
    openPrintTxn.document.close();
    openPrintTxn.onload = () => {
        openPrintTxn.print();
      };
  }


  return (
    <div className='BillPrint_Container'>
       <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" rel="stylesheet" />
      <div className='billselect'>
      <i class="fa-solid fa-list-check"></i>
      <select value={selectedComponent} onChange={handleSelectChange} >
       <option value="Withdraw">ໃບຖອນ</option>
        <option value="Deposit">ໃບມອບ</option>
        <option value="Transfer">ໃບໂອນ</option>
        <option value="Cheque">ແຊັກ</option>
      </select>
      </div>

      <div className='billType'>
        {selectedComponent === 'Deposit' && <Deposit onCurrencyChange={handleCurrencyChange} ParentsAmount = {amount} ParentsCash = {cash} ParentsTotal = {formatTotalAmount} ParentsSymbol = {currencySymbol} ParentsTotalText = {currencyToText(formatTotalAmount,currencySymbol.symbolNum)} ParentsTextCurrency = {textCurrency[currencySymbol.symbolNum]} ParentsDate = {today} /> }
        {selectedComponent === 'Withdraw' && <Withdraw  onCurrencyChange={handleCurrencyChange} ParentsAmount = {amount} ParentsCash = {cash} ParentsTotal = {formatTotalAmount} ParentsSymbol = {currencySymbol} ParentsTotalText = {currencyToText(formatTotalAmount,currencySymbol.symbolNum)} ParentsTextCurrency = {textCurrency[currencySymbol.symbolNum]} ParentsDate = {today} />}
        {selectedComponent === 'Transfer' && <Transfer onCurrencyChange={handleCurrencyChange} ParentsAmount = {amount} ParentsCash = {cash} ParentsTotal = {formatTotalAmount} ParentsSymbol = {currencySymbol} ParentsTotalText = {currencyToText(formatTotalAmount,currencySymbol.symbolNum)} ParentsTextCurrency = {textCurrency[currencySymbol.symbolNum]} ParentsDate = {today} />}
        {selectedComponent === 'Cheque' && <Cheque/>}
        <div className='txn'>
                 <input type='text' placeholder='ລະຫັດທຸລະກຳ...' id='input_Txn' name='txn' value={txn}  onChange={(e) => setTxn(e.target.value)}  required/>    
                 <button onClick={openPrintTxn}><i class="fa-solid fa-print"></i></button>
            </div> 
      </div>

      <div className='billamount'>
            <div className='billamount_detail'>
                 <div className='item1'>
                    <label>{cash.cash1}:</label>
                  </div> 
                 <div className='item2'>
                    <input type='text' name='amount1'  value={formatAmount(amount.amount1)} onChange={handleAmountChange}></input>
                  </div> 
            </div>
            <div className='billamount_detail'>
                 <div className='item1'>
                    <label>{cash.cash2}:</label>
                 </div> 
                 <div className='item2'>
                    <input type='text' name='amount2' value={formatAmount(amount.amount2)} onChange={handleAmountChange}></input>
                </div> 
            </div>
            <div className='billamount_detail'>
                <div className='item1'>
                   <label>{cash.cash3}:</label>
                </div> 
                <div className='item2'>
                   <input type='text' name='amount3' value={formatAmount(amount.amount3)} onChange={handleAmountChange}></input>
                </div> 
            </div>
            <div className='billamount_detail'>
                 <div className='item1'>
                     <label>{cash.cash4}:</label>
                 </div> 
                 <div className='item2'>
                    <input type='text' name='amount4' value={formatAmount(amount.amount4)} onChange={handleAmountChange}></input>
                </div>
            </div>
            <div className='billamount_detail'>
                 <div className='item1'>
                     <label>{cash.cash5}:</label>
                  </div> 
                  <div className='item2'>
                      <input type='text' name='amount5' value={formatAmount(amount.amount5)} onChange={handleAmountChange}></input>
                      </div> 
            </div>
            <div className='billamount_detail'>
                  <div className='item1'>
                      <label>{cash.cash6}:</label>
                  </div> 
                  <div className='item2'>
                      <input type='text' name='amount6' value={formatAmount(amount.amount6)} onChange={handleAmountChange}></input>
                   </div> 
            </div>
            <div className='billamount_detail'>
                <div className='item1'>
                  <label>{cash.cash7}:</label>
                 </div> 
                 <div className='item2'>
                    <input type='text' name='amount7' value={formatAmount(amount.amount7)} onChange={handleAmountChange}></input>
                  </div> 
            </div>
            <div className='billamount_detail'>
                <div className='item1'>
                   <label>{cash.cash8}:</label>
                  </div> 
                  <div className='item2'>
                       <input type='text' name='amount8' value={formatAmount(amount.amount8)} onChange={handleAmountChange}></input>
                   </div>
            </div>
            <div className='billamount_detail'>
                 <div className='item1'>
                    <label>{cash.cash9}:</label>
                  </div>
                  <div className='item2'>
                   <input type='text' name="amount9"  value={formatAmount(amount.amount9, true)} onChange={handleAmountChange}></input>
                 </div>
            </div>  
            <div className='Total'>
              <div className='Total_number'>
                <label>ລວມ:</label>
                <label>{formatTotalAmount}{currencySymbol.symbolText}</label>  
              </div>
              <div className='Total_text'>
                <label>{currencyToText(formatTotalAmount,currencySymbol.symbolNum)}</label>
              </div>
            </div>
      </div>
      <div style={{color:'#fff',fontSize:'10px',position: 'absolute', bottom: '22px',right:'2.5%'}}>
       {lastUpdate ? `Lastupdate: ${lastUpdate}` : 'error...'}
      </div>
    </div>
  );
}

export default BillPrint;
