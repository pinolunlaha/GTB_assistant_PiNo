const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const app = express();
const port = 5001;
const fs = require('fs');
const path = require('path');
require('dotenv').config();


app.use(cors());
app.use(express.json({ limit: '10mb' }));

//create database connection 
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password:'root',
    database:'gtbassistant',
    port:3307
});

//connect to database
db.connect(err =>{
    if(err){
        console.error('connection error',err);
        return;
    }
    console.log('connected to onelink');
})
//export log
const logFileName = `server-${new Date().toISOString().split('T')[0]}.log`; 
const logStream = fs.createWriteStream(path.join(__dirname, logFileName), { flags: 'a' });

const logMessage = (message) => {
    const timestamp = new Date().toLocaleString('en-US', { timeZone: 'Asia/Vientiane' });
    logStream.write(`[${timestamp}] ${message}`);
};




// Request counter object to store counts per endpoint per day
const requestCounts = {};
// Middleware to track request counts per endpoint per day
app.use((req, res, next) => {
    const endpoint = req.originalUrl;
    const currentDate = new Date().toISOString().slice(0, 10); // Get the date in YYYY-MM-DD format

    if (!requestCounts[endpoint]) {
        requestCounts[endpoint] = {};
    }

    if (!requestCounts[endpoint][currentDate]) {
        requestCounts[endpoint][currentDate] = 0;
    }

    requestCounts[endpoint][currentDate] += 1;
    console.log(`Request count for ${endpoint} on ${currentDate}: ${requestCounts[endpoint][currentDate]}`);
    logMessage(`Request count for ${endpoint} \n`);
    next(); // Proceed to the next middleware or route handler
});
// Trust proxy if behind a reverse proxy (e.g., Nginx, Heroku)
app.set('trust proxy', true);

// Middleware to log IP addresses
app.use((req, res, next) => {
    let ipAddress = req.ip; // Basic IP address

    // Check if the request is behind a proxy, and use 'x-forwarded-for' header to get the real IP
    if (req.headers['x-forwarded-for']) {
        ipAddress = req.headers['x-forwarded-for'].split(',').shift(); // Get the first IP if there are multiple
    }

    console.log(`Visitor IP: ${ipAddress}`);
    logMessage(`Visitor IP: ${ipAddress}\n`);
    // Optionally store the IP in the database or log it somewhere
    // You could insert it into a database table if you need to store it:
    // const query = 'INSERT INTO visitor_logs (ip_address, visited_at) VALUES (?, NOW())';
    // db.query(query, [ipAddress], (err) => { if (err) console.error('Error logging IP:', err); });

    next();
});



// Middleware to verify JWT
const verifyToken = (req, res, next) => {
    console.log('Verifying token...');
    const token = req.headers['authorization'];
    if (!token) {
        return res.status(403).json({ error: 'No token provided' });
    }
    jwt.verify(token, secretKey, (err, decoded) => {
        if (err) {
            return res.status(402).json({ error: 'Failed to authenticate token' });
        }
        // Check if the session is active
        if (activeSessions[decoded.id] !== token) {
            return res.status(401).json({ error: 'Session invalid or expired' });
        }
        req.userId = decoded.id;
        next();
    });
};




//API endpoint billprint SearchAcc
app.post('/BillPrint/SearchAcc',verifyToken, (req,res) => {
    const  {searchAcc}  = req.body;
    console.log('___________');
    console.log('---billprint:'+searchAcc);
    if (!searchAcc) {
        return res.status(400).send('Bad Request: Missing searchAcc');
    }

    const query = 'SELECT * FROM billprint_userdata WHERE CONTRACT LIKE ?';
    db.query(query,[`${searchAcc}`], (err, results) => {
        if(err){
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return;
        }
        console.log(results);
        res.json(results);
      
    });
});


//API endpoint billprint last update
app.get('/BillPrint/lastupdate',(req,res) => {
    console.log('___________');
 
    const query = 'SELECT max(last_update) as lastupdate FROM gtbassistant.billprint_userdata;';
    db.query(query, (err, results) => {
        if(err){
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return;
        }
        console.log(results);
        res.json(results);
      
    });
});

//API endpoint count allacc
app.post('/customer/count/Allacc',(req,res) => {
    console.log('___________');
    console.log('---Allacc:');
    const query1 = 'SELECT COUNT(*) AS total_acc FROM customer_acc WHERE ACC_STATUS = "ACTIVE"';
    db.query(query1, (err1, results1) => {
        if(err1){
            console.error('Error executing query:', err1);
            res.status(500).send('Server error');
            return;
        }
        const query2 = 'SELECT COUNT(*) AS gtb_acc FROM customer_acc WHERE BRANCH = "LA0011901" AND ACC_STATUS = "ACTIVE"';
        db.query(query2, (err2, results2) => {
                if(err2){
                    console.error('Error executing query:', err2);
                    res.status(500).send('Server error');
                    return;
                }    
        const query3 = 'SELECT COUNT(*) AS dsl_acc FROM customer_acc WHERE BRANCH = "LA0011902" AND ACC_STATUS = "ACTIVE"';
        db.query(query3, (err3, results3) => {
                if(err3){
                    console.error('Error executing query:', err3);
                    res.status(500).send('Server error');
                    return;
                }
        const query4 = 'SELECT COUNT(*) AS psl_acc FROM customer_acc WHERE BRANCH = "LA0010201" AND ACC_STATUS = "ACTIVE"';
        db.query(query4, (err4, results4) => {
                if(err4){
                    console.error('Error executing query:', err4);
                    res.status(500).send('Server error');
                    return;
                }
        const query5 = 'SELECT COUNT(*) AS lnt_acc FROM customer_acc WHERE BRANCH = "LA0010301" AND ACC_STATUS = "ACTIVE"';
        db.query(query5, (err5, results5) => {
                if(err5){
                    console.error('Error executing query:', err5);
                    res.status(500).send('Server error');
                    return;
                }
        const query6 = 'SELECT COUNT(*) AS hox_acc FROM customer_acc WHERE BRANCH = "LA0010401" AND ACC_STATUS = "ACTIVE"';
        db.query(query6, (err6, results6) => {
                if(err6){
                    console.error('Error executing query:', err6);
                    res.status(500).send('Server error');
                    return;
                }
        const query7 = 'SELECT COUNT(*) AS odx_acc FROM customer_acc WHERE BRANCH = "LA0010501" AND ACC_STATUS = "ACTIVE"';
        db.query(query7, (err7, results7) => {
                if(err7){
                    console.error('Error executing query:', err7);
                    res.status(500).send('Server error');
                    return;
                }
        const query8 = 'SELECT COUNT(*) AS lpb_acc FROM customer_acc WHERE BRANCH = "LA0010601" AND ACC_STATUS = "ACTIVE"';
        db.query(query8, (err8, results8) => {
                if(err8){
                    console.error('Error executing query:', err8);
                    res.status(500).send('Server error');
                    return;
                }
        const query9 = 'SELECT COUNT(*) AS san_acc FROM customer_acc WHERE BRANCH = "LA0010801" AND ACC_STATUS = "ACTIVE"';
        db.query(query9, (err9, results9) => {
                if(err9){
                    console.error('Error executing query:', err9);
                    res.status(500).send('Server error');
                    return;
                }
        const query10 = 'SELECT COUNT(*) AS xkh_acc FROM customer_acc WHERE BRANCH = "LA0010901" AND ACC_STATUS = "ACTIVE"';
        db.query(query10, (err10, results10) => {
                if(err10){
                    console.error('Error executing query:', err10);
                    res.status(500).send('Server error');
                    return;
                }
        const query11 = 'SELECT COUNT(*) AS thx_acc FROM customer_acc WHERE BRANCH = "LA0010403" AND ACC_STATUS = "ACTIVE"';
        db.query(query11, (err11, results11) => {
                if(err11){
                    console.error('Error executing query:', err11);
                    res.status(500).send('Server error');
                    return;
                }
        const query12 = 'SELECT COUNT(*) AS vip_acc FROM customer_acc WHERE VIP = "YES" AND ACC_STATUS = "ACTIVE"';
        db.query(query12, (err12, results12) => {
                if(err12){
                    console.error('Error executing query:', err12);
                    res.status(500).send('Server error');
                    return;
                }
                        
        const query13 = 'SELECT COUNT(*) AS novip_acc FROM customer_acc WHERE VIP = "NO" AND ACC_STATUS = "ACTIVE"';
        db.query(query13, (err13, results13) => {
                if(err13){
                    console.error('Error executing query:', err13);
                    res.status(500).send('Server error');
                    return;
                }
        const query14 = 'SELECT COUNT(*) AS doc_a FROM customer_acc WHERE DOC_GRADE = "A" AND ACC_STATUS = "ACTIVE"';
        db.query(query14, (err14, results14) => {
                if(err14){
                    console.error('Error executing query:', err14);
                    res.status(500).send('Server error');
                    return;
                }
        const query15 = 'SELECT COUNT(*) AS doc_b FROM customer_acc WHERE DOC_GRADE = "B" AND ACC_STATUS = "ACTIVE"';
        db.query(query15, (err15, results15) => {
                if(err15){
                    console.error('Error executing query:', err15);
                    res.status(500).send('Server error');
                    return;
                }
        const query16 = 'SELECT COUNT(*) AS doc_c FROM customer_acc WHERE DOC_GRADE = "C" AND ACC_STATUS = "ACTIVE"';
        db.query(query16, (err16, results16) => {
                if(err16){
                    console.error('Error executing query:', err16);
                    res.status(500).send('Server error');
                    return;
                }
        const query17 = 'SELECT COUNT(*) AS risk_low FROM customer_acc WHERE RISKLEVEL = "LOW" AND ACC_STATUS = "ACTIVE" ';
        db.query(query17, (err17, results17) => {
                if(err17){
                    console.error('Error executing query:', err17);
                    res.status(500).send('Server error');
                    return;
                }
        const query18 = 'SELECT COUNT(*) AS risk_medium FROM customer_acc WHERE RISKLEVEL = "MEDIUM" AND ACC_STATUS = "ACTIVE" ';
        db.query(query18, (err18, results18) => {
        if(err18){
            console.error('Error executing query:', err18);
            res.status(500).send('Server error');
            return;
        } 
        const query19 = 'SELECT COUNT(*) AS risk_high FROM customer_acc WHERE RISKLEVEL = "HIGH" AND ACC_STATUS = "ACTIVE" ';
        db.query(query19, (err19, results19) => {
        if(err19){
            console.error('Error executing query:', err19);
            res.status(500).send('Server error');
            return;
        }
        const query20 = 'SELECT COUNT(*) AS zero_bal FROM customer_acc WHERE BALANCE = "0" AND ACC_STATUS = "ACTIVE" ';
        db.query(query20, (err20, results20) => {
        if(err20){
            console.error('Error executing query:', err20);
            res.status(500).send('Server error');
            return;
        }        
        

      // Send both results together
      res.json({
        total_acc: results1[0].total_acc,
        gtb_acc: results2[0].gtb_acc,
        dsl_acc: results3[0].dsl_acc,
        psl_acc: results4[0].psl_acc,
        lnt_acc: results5[0].lnt_acc,
        hox_acc: results6[0].hox_acc,
        odx_acc: results7[0].odx_acc,
        lpb_acc: results8[0].lpb_acc,
        san_acc: results9[0].san_acc,
        xkh_acc: results10[0].xkh_acc,
        thx_acc: results11[0].thx_acc,
        vip_acc: results12[0].vip_acc,
        novip_acc: results13[0].novip_acc,
        doc_a: results14[0].doc_a,
        doc_b: results15[0].doc_b,
        doc_c: results16[0].doc_c,
        risk_low: results17[0].risk_low,
        risk_medium: results18[0].risk_medium,
        risk_high: results19[0].risk_high,
        zero_bal: results20[0].zero_bal
         });
        });}); });});});});});});});});});});});});});});});});});});
    
});

// API endpoint to select accounts
app.post('/customer/select',verifyToken, (req, res) => {
    console.log('___________');
    console.log('---select:');
    const { searchByAccount, searchByName, searchByOpenDate, searchByriskLevel, searchByBranch,searchByBalance,searchByVip,searchByStatus,searchByDocGrade,searchByBolLine,searchByNational } = req.body;
    // If no search conditions are provided, select all records
    let query = 'SELECT * FROM customer_acc';
    const queryValues = [];
    let queryConditions = [];

    // Build the query based on available search conditions
    if (searchByAccount) {
        queryConditions.push('CONTRACT LIKE ?');
        queryValues.push(`%${searchByAccount}%`);
    }
    if (searchByName) {
        queryConditions.push('CUSTOMER LIKE ?');
        queryValues.push(`%${searchByName}%`);
    }
    if (searchByOpenDate) {
        queryConditions.push('OPENING_DATE LIKE ?');
        queryValues.push(`%${searchByOpenDate}%`);
    }
    if (searchByriskLevel) {
        queryConditions.push('RISKLEVEL LIKE ?');
        queryValues.push(`%${searchByriskLevel}%`);
    }
    if (searchByBranch) {
        queryConditions.push('BRANCH LIKE ?');
        queryValues.push(`%${searchByBranch}%`);
    }
    if (searchByBalance === '0') {
            queryConditions.push('BALANCE = 0');
        }
     if (searchByBalance === '1') {
        queryConditions.push('BALANCE != 0');
    }
    if (searchByVip) {
        queryConditions.push('VIP LIKE ?');
        queryValues.push(`%${searchByVip}%`);
    }
    if (searchByStatus) {
        queryConditions.push(' ACC_STATUS LIKE ?');
        queryValues.push(`%${searchByStatus}%`);
    }
    if (searchByDocGrade) {
        queryConditions.push(' DOC_GRADE LIKE ?');
        queryValues.push(`%${searchByDocGrade}%`);
    }
    if (searchByBolLine) {
        queryConditions.push(' BOL_LINE LIKE ?');
        queryValues.push(`%${searchByBolLine}%`);
    }
    if (searchByNational) {
        queryConditions.push(' NATIONALITY LIKE ?');
        queryValues.push(`%${searchByNational}%`);
    }

    
    // Add conditions to the query if any search criteria are provided
    if (queryConditions.length > 0) {
        query += ' WHERE ' + queryConditions.join(' AND ');
    }

    // Execute the query
    db.query(query, queryValues, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return;
        }
      
        // Send results if found, or indicate no records found
        
        if (results.length > 0) {
            res.json(results);
        } else {
            // Send a detailed response if no records are found
        res.status(404).json({
            message: 'No records found for the provided search criteria',
            searchCriteria: {
                account: req.body.searchByAccount || 'N/A',
                name: req.body.searchByName || 'N/A',
                opendate: req.body.searchByOpenDate || 'N/A',
                riskLevel: req.body.searchByriskLevel || 'N/A',
                branch: req.body.searchByBranch || 'N/A',
                passport: req.body.searchByPassport || 'N/A',
                vip: req.body.searchByVip || 'N/A',
                status: req.body.searchByStatus || 'N/A',
                docgrade: req.body.searchByDocGrade || 'N/A',
                bolline: req.body.searchByBolLine || 'N/A'
            }
        });
        }
    });
});


// Reusable function for data validation
const validateData = (row,seenContracts) => {
    const errors = [];
      // Convert all row values to strings
      const convertedRow = {};
      for (let key in row) {
          if (row.hasOwnProperty(key)) {
              convertedRow[key] = String(row[key]); // Convert each value to a string
          }
      }
    // Check for duplicate contracts within the Excel file
    if (seenContracts.has(convertedRow.CONTRACT)) {
        errors.push(`ບັນຊີຊ້ຳກັນ: ${convertedRow.CONTRACT}`);
    } else {
        seenContracts.add(convertedRow.CONTRACT); // Add contract to the set if not duplicate
    }

     if (!convertedRow.BOL_LINE || convertedRow.BOL_LINE.trim() === ''|| convertedRow.BOL_LINE !='2201300' && convertedRow.BOL_LINE !='2201100' && convertedRow.BOL_LINE !='2201500') {
         errors.push('BOL_LINE ບໍ່ຖືກຕ້ອງ!');
     }
     if (!convertedRow.BRANCH || convertedRow.BRANCH.trim() === '' || !['LA0011901', 'LA0011902', 'LA0010201', 'LA0010301', 'LA0010401', 'LA0010501', 'LA0010601', 'LA0010801', 'LA0010901', 'LA0010403', 'LA0013101','LA0010701','LA0012201','LA0012401','LA0011001'].includes(convertedRow.BRANCH)) {
        errors.push('BRANCH ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.CONTRACT || convertedRow.CONTRACT.trim() === '' || convertedRow.CONTRACT.includes(' ')) {
        errors.push('CONTRACT ບໍ່ຖືກຕ້ອງ!');
    }
   
    if (convertedRow.BOL_LINE ==='2201300') {
        if(convertedRow.CONTRACT ==='LDB****'){}
        else if(convertedRow.CONTRACT.length!==16){errors.push('CONTRACT OR BOL_LINE ບໍ່ຖືກຕ້ອງ!');}
        // else if(convertedRow.CONTRACT.slice(7,9)!=='41'){errors.push('CONTRACT OR BOL_LINE ບໍ່ຖືກຕ້ອງ!');}
        else if(convertedRow.CURRENCY === 'LAK'){
            if(convertedRow.CONTRACT.slice(5,7)!=='00'){errors.push('CONTRACT OR CURRENCY ບໍ່ຖືກຕ້ອງ!');}
        }
        else if(convertedRow.CURRENCY === 'USD'){
            if(convertedRow.CONTRACT.slice(5,7)!=='01'){errors.push('CONTRACT OR CURRENCY ບໍ່ຖືກຕ້ອງ!');}
        }
        else if(convertedRow.CURRENCY === 'THB'){
            if(convertedRow.CONTRACT.slice(5,7)!=='02'){errors.push('CONTRACT OR CURRENCY ບໍ່ຖືກຕ້ອງ!');}
        }
        else if(convertedRow.CURRENCY === 'CNY'){
            if(convertedRow.CONTRACT.slice(5,7)!=='10'){errors.push('CONTRACT OR CURRENCY ບໍ່ຖືກຕ້ອງ!');}
        }
        
    }
    if (convertedRow.BOL_LINE ==='2201100') {
        if(convertedRow.CONTRACT.length!==16){errors.push('CONTRACT OR BOL_LINE ບໍ່ຖືກຕ້ອງ!');}
        else if(convertedRow.CONTRACT.slice(7,9)!=='01'){errors.push('CONTRACT OR BOL_LINE ບໍ່ຖືກຕ້ອງ!');}
        else if(convertedRow.CURRENCY === 'LAK'){
            if(convertedRow.CONTRACT.slice(5,7)!=='00'){errors.push('CONTRACT OR CURRENCY ບໍ່ຖືກຕ້ອງ!');}
        }
        else if(convertedRow.CURRENCY === 'USD'){
            if(convertedRow.CONTRACT.slice(5,7)!=='01'){errors.push('CONTRACT OR CURRENCY ບໍ່ຖືກຕ້ອງ!');}
        }
        else if(convertedRow.CURRENCY === 'THB'){
            if(convertedRow.CONTRACT.slice(5,7)!=='02'){errors.push('CONTRACT OR CURRENCY ບໍ່ຖືກຕ້ອງ!');}
        }
        else if(convertedRow.CURRENCY === 'CNY'){
            if(convertedRow.CONTRACT.slice(5,7)!=='10'){errors.push('CONTRACT OR CURRENCY ບໍ່ຖືກຕ້ອງ!');}
        }
    }
    if (convertedRow.BOL_LINE ==='2201500') {
        if(convertedRow.CONTRACT.length==16 && convertedRow.CONTRACT.slice(7,8)=='6' && convertedRow.CONTRACT.slice(0,2)=='03'){ }
        else if(convertedRow.CONTRACT.length == 12 && convertedRow.CONTRACT.slice(0,2)=='LD'){}
        else{errors.push('CONTRACT OR BOL_LINE ບໍ່ຖືກຕ້ອງ!');}
    }
    if (!convertedRow.CURRENCY || convertedRow.CURRENCY.trim() === '' || !['USD', 'CNY', 'LAK', 'THB'].includes(convertedRow.CURRENCY)) {
        errors.push('CURRENCY ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.CUSTOMER || convertedRow.CUSTOMER.trim() === '') {
        errors.push('CUSTOMER ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.OPENING_DATE || convertedRow.OPENING_DATE.trim() === '' || convertedRow.OPENING_DATE.length!=8) {
        errors.push('OPENING_DATE ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.CUSTOMER_ID || convertedRow.CUSTOMER_ID.trim() === '') {
        errors.push('CUSTOMER_ID ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.TEL || convertedRow.TEL.trim() === '') {
        errors.push('TEL ບໍ່ຖືກຕ້ອງ!');
    }   
    if (!convertedRow.DOB || convertedRow.DOB.trim() === '' || convertedRow.DOB.length!=8) {
        errors.push('DOB ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.PASSBOOK_NO || convertedRow.PASSBOOK_NO.trim() === '') {
        errors.push('PASSBOOK_NO ບໍ່ຖືກຕ້ອງ!');
    } 

    if (!convertedRow.OPENING_TELLER || convertedRow.OPENING_TELLER.trim() === '' || !['GTBSOUKSAKH','GTBNOY','GTBSOULITA','DSLNALITA','Unknown'].includes(convertedRow.OPENING_TELLER)) {
        errors.push('OPENING_TELLER ບໍ່ຖືກຕ້ອງ!');
    } 
    if (!convertedRow.OUTWARD_RMTT || convertedRow.OUTWARD_RMTT.trim() === '' || !['A','B','C','D','NO'].includes(convertedRow.OUTWARD_RMTT)) {
        errors.push('OUTWARD_RMTT ບໍ່ຖືກຕ້ອງ!');
    } 
    if (!convertedRow.SECTOR || convertedRow.SECTOR.trim() === '' ) {
        errors.push('SECTOR ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.RISKLEVEL || convertedRow.RISKLEVEL.trim() === '' || !['LOW','MEDIUM','HIGH','NULL'].includes(convertedRow.RISKLEVEL)) {
        errors.push('RISKLEVEL ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.NATIONALITY || convertedRow.NATIONALITY.trim() === '' ) {
        errors.push('NATIONALITY ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.VIP || convertedRow.VIP.trim() === '' || !['YES','NO','NULL'].includes(convertedRow.VIP)) {
        errors.push('VIP ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.DOC_GRADE || convertedRow.DOC_GRADE.trim() === '' || !['A','B','C','NULL'].includes(convertedRow.DOC_GRADE)) {
        errors.push('DOC_GRADE ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.LAO_ID || convertedRow.LAO_ID.trim() === ''|| !['YES','NO','NULL'].includes(convertedRow.LAO_ID)) {
        errors.push('LAO_ID ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.FR_PASSPORT || convertedRow.FR_PASSPORT.trim() === '') {
        errors.push('FR_PASSPORT ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.FR_PERMIT || convertedRow.FR_PERMIT.trim() === '') {
        errors.push('FR_PERMIT ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.GRT_LETTER || convertedRow.GRT_LETTER.trim() === '') {
        errors.push('GRT_LETTER ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.RRT_SAMEDAY || convertedRow.RRT_SAMEDAY.trim() === '') {
        errors.push('RRT_SAMEDAY ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.ENT_CERT || convertedRow.ENT_CERT.trim() === '') {
        errors.push('ENT_CERT ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.BIZ_LICENSE || convertedRow.BIZ_LICENSE.trim() === '') {
        errors.push('BIZ_LICENSE ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.TAX_REG || convertedRow.TAX_REG.trim() === '') {
        errors.push('TAX_REG ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.LGP_ID || convertedRow.LGP_ID.trim() === '') {
        errors.push('LGP_ID ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.ACT_ENT || convertedRow.ACT_ENT.trim() === '') {
        errors.push('ACT_ENT ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.KAPOK_CERT || convertedRow.KAPOK_CERT.trim() === '') {
        errors.push('KAPOK_CERT ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.MM_LCN || convertedRow.MM_LCN.trim() === '') {
        errors.push('MM_LCN ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.AUTHZ_CACC || convertedRow.AUTHZ_CACC.trim() === '') {
        errors.push('AUTHZ_CACC ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.MM_EE_CARD || convertedRow.MM_EE_CARD.trim() === '') {
        errors.push('MM_EE_CARD ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.MM_TRK_BOOK || convertedRow.MM_TRK_BOOK.trim() === '') {
        errors.push('MM_TRK_BOOK ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.MM_ID || convertedRow.MM_ID.trim() === '') {
        errors.push('MM_ID ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.PAYROLL || convertedRow.PAYROLL.trim() === '') {
        errors.push('PAYROLL ບໍ່ຖືກຕ້ອງ!');
    }
    if (!convertedRow.AVG_INCOME || convertedRow.AVG_INCOME.trim() === '') {
        errors.push('AVG_INCOME ບໍ່ຖືກຕ້ອງ!');
    }if (!convertedRow.ACC_STATUS || convertedRow.ACC_STATUS.trim() === ''|| !['ACTIVE','CLOSED'].includes(convertedRow.ACC_STATUS)) {
        errors.push('ACC_STATUS ບໍ່ຖືກຕ້ອງ!');
    }

    return errors;
};

// POST API to handle Excel data upload
app.post('/customer/upload',verifyToken, (req, res) => {
    console.log('___________');
    console.log('---upload:');
    const excelData = req.body; // The parsed Excel data sent from the frontend
    if (!excelData || excelData.length === 0) {
        return res.status(400).json({ error: 'No data found in Excel file' });
    }

    const contractsToCheck = excelData.map(row => row.CONTRACT);
    const sqlCheckDuplicates = `SELECT CONTRACT FROM customer_acc WHERE CONTRACT IN (?)`;
    db.query(sqlCheckDuplicates, [contractsToCheck], (err, results) => {
        if (err) {
            console.error('Error querying for duplicates:', err);
            return res.status(500).json({ error: 'Database query CheckDuplicates error' });
        }

        const existingContracts = results.map(row => row.CONTRACT);
        const duplicateRows = excelData.filter(row => existingContracts.includes(row.CONTRACT));

        if (duplicateRows.length > 0) {
            return res.status(400).json({ message: 'Duplicate contracts found in the database', duplicates: duplicateRows });
        }
    // Initialize a Set to track seen contracts within the Excel file
    const seenContracts = new Set();
        // Validation process
        const validationErrors = [];
        const validatedData = [];

        excelData.forEach((row, index) => {
            const errors = validateData(row,seenContracts);
            if (errors.length > 0) {
                validationErrors.push({ rowIndex: index + 1, errors });
            } else {
                validatedData.push([
                    row.BOL_LINE,row.BRANCH,row.CONTRACT,row.CURRENCY,row.CUSTOMER,"0","0",
                    row.OPENING_DATE,row.CUSTOMER_ID,row.TEL,row.DOB,row.PASSBOOK_NO,row.OPENING_TELLER,
                    row.OUTWARD_RMTT,row.BD_ALERT,row.SECTOR,row.RISKLEVEL,row.NATIONALITY,row.VIP,
                    row.CUS_GRP,row.DOC_GRADE,row.LAO_ID,row.FR_PASSPORT,row.FR_PERMIT,row.GRT_LETTER,
                    row.RRT_SAMEDAY,row.ENT_CERT,row.BIZ_LICENSE,row.TAX_REG,row.LGP_ID,row.ACT_ENT,
                    row.KAPOK_CERT,row.MM_LCN,row.AUTHZ_CACC,row.MM_EE_CARD,row.MM_TRK_BOOK,row.MM_ID,
                    row.PAYROLL,row.AVG_INCOME,row.ACC_STATUS,row.BUSINESS_BRANCH]);
            }
        });
      
        if (validationErrors.length > 0) {
            return res.status(400).json({ message: 'Validation errors occurred', validationErrors });
        }

        // Insert into the database
        const sql = `INSERT INTO customer_acc (BOL_LINE,BRANCH,CONTRACT,CURRENCY,CUSTOMER,BALANCE,KIP_BAL,OPENING_DATE,CUSTOMER_ID,TEL,
                    DOB,PASSBOOK_NO,OPENING_TELLER,OUTWARD_RMTT,BD_ALERT,SECTOR,RISKLEVEL,NATIONALITY,VIP,CUS_GRP,
                    DOC_GRADE,LAO_ID,FR_PASSPORT,FR_PERMIT,GRT_LETTER,RRT_SAMEDAY,ENT_CERT,BIZ_LICENSE,TAX_REG,
                    LGP_ID,ACT_ENT,KAPOK_CERT,MM_LCN,AUTHZ_CACC,MM_EE_CARD,MM_TRK_BOOK,MM_ID,PAYROLL,AVG_INCOME,ACC_STATUS,BUSINESS_BRANCH) VALUES ?`;
        db.query(sql, [validatedData], (err, result) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(500).json({ error: 'Error inserting data into the database' });
            }
            res.json({ message: `ອັບໂຫລດບັນຊີໃຫມ່ສຳເລັດ! ${result.affectedRows} ບັນຊີ` });
        });
    });
});

// POST API to handle Excel data update
app.post('/customer/excelupdate',verifyToken, (req, res) => {
    console.log('---update from Excel:');
    const excelData = req.body; // The parsed Excel data sent from the frontend
    if (!excelData || excelData.length === 0) {
        return res.status(400).json({ error: 'No data found in Excel file' });
    }
    const checkstatus = excelData.map(row => row.ACC_STATUS);
    const contractsToUpdate = excelData.map(row => row.CONTRACT);
    const sqlFindMatches = `SELECT CONTRACT FROM customer_acc WHERE CONTRACT IN (?)`;
    
    db.query(sqlFindMatches, [contractsToUpdate], (err, results) => {
        if (err) {
            console.error('Error querying for matches:', err);
            return res.status(500).json({ error: 'Database query error' });
        }
        const existingContracts = results.map(row => row.CONTRACT);
        const recordsToUpdate = excelData.filter(row => existingContracts.includes(row.CONTRACT));
        const nonMatchingContracts = excelData.filter(row => !existingContracts.includes(row.CONTRACT));
        console.log('nonMatchingContracts:'+nonMatchingContracts.length);
        console.log('checkstatus:'+checkstatus[0]);
        if (nonMatchingContracts.length > 0 && checkstatus[0] !=='CLOSED') {
            return res.status(400).json({ 
                message: 'Some contracts do not exist in the database', 
                nonMatching: nonMatchingContracts 
            });
        }

        // Initialize a Set to track seen contracts within the Excel file
        const seenContracts = new Set();
        const validationErrors = [];
        const validatedData = [];
        const finaldataupdate = [];
        let sqlUpdate = '';
   

        if(checkstatus[0] === 'CLOSED'){
            sqlUpdate = `UPDATE customer_acc  SET ACC_STATUS = ?  WHERE CONTRACT = ?`;    
            recordsToUpdate.forEach((row, index) => {
                finaldataupdate.push([ row.ACC_STATUS, row.CONTRACT  ]); // Add row.CONTRACT for WHERE clause
            });
        }else{
            sqlUpdate = `UPDATE customer_acc 
            SET 
                BOL_LINE = ?, BRANCH = ?, CONTRACT = ?, CURRENCY = ?, CUSTOMER = ?, BALANCE = ?, KIP_BAL = ?, OPENING_DATE = ?, 
                CUSTOMER_ID = ?, TEL = ?, DOB = ?, PASSBOOK_NO = ?, OPENING_TELLER = ?, OUTWARD_RMTT = ?, BD_ALERT = ?, SECTOR = ?, 
                RISKLEVEL = ?, NATIONALITY = ?, VIP = ?, CUS_GRP = ?, DOC_GRADE = ?, LAO_ID = ?, FR_PASSPORT = ?, FR_PERMIT = ?, 
                GRT_LETTER = ?, RRT_SAMEDAY = ?, ENT_CERT = ?, BIZ_LICENSE = ?, TAX_REG = ?, LGP_ID = ?, ACT_ENT = ?, KAPOK_CERT = ?, 
                MM_LCN = ?, AUTHZ_CACC = ?, MM_EE_CARD = ?, MM_TRK_BOOK = ?, MM_ID = ?, PAYROLL = ?, AVG_INCOME = ?, ACC_STATUS = ? , BUSINESS_BRANCH = ? 
            WHERE CONTRACT = ?`;
            recordsToUpdate.forEach((row, index) => {
                const errors = validateData(row, seenContracts);
            
                if (errors.length > 0) {
                    validationErrors.push({ rowIndex: index + 1, errors });
                } else {
                    finaldataupdate.push([
                        row.BOL_LINE, row.BRANCH, row.CONTRACT, row.CURRENCY, row.CUSTOMER, row.BALANCE, row.KIP_BAL,
                        row.OPENING_DATE, row.CUSTOMER_ID, row.TEL, row.DOB, row.PASSBOOK_NO, row.OPENING_TELLER,
                        row.OUTWARD_RMTT, row.BD_ALERT, row.SECTOR, row.RISKLEVEL, row.NATIONALITY, row.VIP,
                        row.CUS_GRP, row.DOC_GRADE, row.LAO_ID, row.FR_PASSPORT, row.FR_PERMIT, row.GRT_LETTER,
                        row.RRT_SAMEDAY, row.ENT_CERT, row.BIZ_LICENSE, row.TAX_REG, row.LGP_ID, row.ACT_ENT,
                        row.KAPOK_CERT, row.MM_LCN, row.AUTHZ_CACC, row.MM_EE_CARD, row.MM_TRK_BOOK, row.MM_ID,
                        row.PAYROLL, row.AVG_INCOME, row.ACC_STATUS, row.BUSINESS_BRANCH, row.CONTRACT  // Add row.CONTRACT for WHERE clause
                    ]);
                }
            });
        }

        if (validationErrors.length > 0) {
            return res.status(400).json({ message: 'Validation errors occurred', validationErrors });
        }

        // Construct SQL query for batch updating records
      
        const updatePromises = finaldataupdate.map(row => {
            return new Promise((resolve, reject) => {
                db.query(sqlUpdate, row, (err, result) => {
                    if (err) {
                        console.error('Error updating data:', err);
                        reject(err);
                    } else {
                        resolve(result);
                    }
                });
            });
        });

        // Execute all update queries
        Promise.all(updatePromises)
            .then(results => {
                const updatedRecords = results.filter(result => result.affectedRows > 0).length;
                res.json({ message: `${updatedRecords} records ແກ້ໄຂສຳເລັດ` });
                
            })
            .catch(error => {
                console.error('Error during updates:', error);
                res.status(500).json({ error: 'Error updating data in the database' });
            });
    });
});


// POST API to handle Excel data update
app.post('/customer/excelupdatebalance', verifyToken,(req, res) => {
    console.log('---update from Excel:');
    const excelData = req.body; // The parsed Excel data sent from the frontend
    if (!excelData || excelData.length === 0) {
        return res.status(400).json({ error: 'No data found in Excel file' });
    }
   // Set all BALANCE and KIP_BAL fields to 0 first
   const sqlResetBalances = `UPDATE customer_acc SET BALANCE = 0, KIP_BAL = 0`;
   db.query(sqlResetBalances, (err, resetResult) => {
       if (err) {
           console.error('Error resetting balances:', err);
           return res.status(500).json({ error: 'Database reset error' });
       }
       else(console.log("reseted to 0"));

    });

    const contractsToUpdate = excelData.map(row => row.CONTRACT);
    const sqlFindMatches = `SELECT CONTRACT FROM customer_acc WHERE CONTRACT IN (?)`;
    const finaldataupdate = [];
    db.query(sqlFindMatches, [contractsToUpdate], (err, results) => {
        if (err) {
            console.error('Error querying for matches:', err);
            return res.status(500).json({ error: 'Database query error' });
        }

 
        const existingContracts = results.map(row => row.CONTRACT);
        const recordsToUpdate = excelData.filter(row => existingContracts.includes(row.CONTRACT));
        const sqlUpdate = `UPDATE customer_acc  SET BALANCE = ?, KIP_BAL = ?  WHERE CONTRACT = ?`;

        recordsToUpdate.forEach((row, index) => {
            finaldataupdate.push([ row.BALANCE, row.KIP_BAL, row.CONTRACT  ]); // Add row.CONTRACT for WHERE clause
        });
        // Construct SQL query for batch updating records
      
        const updatePromises = finaldataupdate.map(row => {
            return new Promise((resolve, reject) => {
                db.query(sqlUpdate, row, (err, result) => {
                    if (err) {
                        console.error('Error updating data:', err);
                        reject(err);
                    } else {
                        resolve(result);
                    }
                });
            });
        });

        // Execute all update queries
        Promise.all(updatePromises)
            .then(results => {
                const updatedRecords = results.filter(result => result.affectedRows > 0).length;
                res.json({ message: `ອັບເດດຍອດເງິນສຳເລັດ ${updatedRecords} ບັນຊີ` });
            })
            .catch(error => {
                console.error('Error during updates:', error);
                res.status(500).json({ error: 'Error updating data in the database' });
            });
    });
});

// PUT API to update customer record
app.put('/customer/update',verifyToken, (req, res) => {
    console.log('___________');
    console.log('---updated:');
    const editedRecord = req.body;
    // Initialize seenContracts for the update validation
    const seenContracts = new Set();
   
    // Validate the data using the same validation function
    const validationErrors = validateData(editedRecord,seenContracts);
   
    if (validationErrors.length > 0) {
        return res.status(400).json({ message: 'Validation errors occurred', validationErrors });
    }
    console.log('editedRecord:'+ editedRecord.CONTRACT);
    // SQL query to update the record
    const updateQuery = `
        UPDATE customer_acc
        SET CUSTOMER = ?,BALANCE = ?, KIP_BAL = ?, OPENING_DATE = ?, TEL = ?, DOB = ?, PASSBOOK_NO = ?, OPENING_TELLER = ?, NATIONALITY = ?, OUTWARD_RMTT = ?, SECTOR = ?, RISKLEVEL = ?, VIP = ?,
         CUS_GRP = ?, DOC_GRADE = ?, LAO_ID = ?, FR_PASSPORT = ?, FR_PERMIT = ?, RRT_SAMEDAY = ?, GRT_LETTER = ?, ENT_CERT = ?, BIZ_LICENSE = ?, TAX_REG = ?, LGP_ID = ?,
          ACT_ENT = ?, KAPOK_CERT = ?, MM_LCN = ?, AUTHZ_CACC = ?, MM_EE_CARD = ?, MM_TRK_BOOK = ?, MM_ID = ?,PAYROLL = ?, AVG_INCOME = ?, ACC_STATUS = ?, BUSINESS_BRANCH = ?
        WHERE CONTRACT = ?
    `;
    db.query(updateQuery, [ 
        editedRecord.CUSTOMER, editedRecord.BALANCE, editedRecord.KIP_BAL, editedRecord.OPENING_DATE, editedRecord.TEL, editedRecord.DOB, editedRecord.PASSBOOK_NO, 
        editedRecord.OPENING_TELLER, editedRecord.NATIONALITY, editedRecord.OUTWARD_RMTT, editedRecord.SECTOR, 
        editedRecord.RISKLEVEL, editedRecord.VIP, editedRecord.CUS_GRP, editedRecord.DOC_GRADE, editedRecord.LAO_ID, 
        editedRecord.FR_PASSPORT, editedRecord.FR_PERMIT, editedRecord.RRT_SAMEDAY, editedRecord.GRT_LETTER, 
        editedRecord.ENT_CERT, editedRecord.BIZ_LICENSE, editedRecord.TAX_REG, editedRecord.LGP_ID, editedRecord.ACT_ENT, 
        editedRecord.KAPOK_CERT, editedRecord.MM_LCN, editedRecord.AUTHZ_CACC, editedRecord.MM_EE_CARD, 
        editedRecord.MM_TRK_BOOK, editedRecord.MM_ID, editedRecord.PAYROLL, editedRecord.AVG_INCOME, editedRecord.ACC_STATUS, editedRecord.BUSINESS_BRANCH, editedRecord.CONTRACT
    ], (err, result) => {
        if (err) {
            console.error('Error updating record:', err);
            return res.status(500).json({ message: 'Error updating record' });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Record not found' });
        }
        res.status(200).json({ message: 'Record updated successfully' });
    });
});

// Delete customer by CUSTOMER_ID
app.delete('/customer/delete/:CONTRACT',verifyToken, (req, res) => {
    console.log('___________');
    console.log('---deleted:');
    const cus_contract = req.params.CONTRACT;
    const deleteQuery = 'DELETE FROM customer_acc WHERE CONTRACT = ?';

    db.query(deleteQuery, [cus_contract], (err, result) => {
        if (err) {
            console.error('Error deleting customer:', err);
            return res.status(500).json({ error: 'Failed to delete customer' });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Customer not found' });
        }

        res.status(200).json({ message: 'Customer deleted successfully' });
        console.log(cus_contract);
    });
});

app.post('/customer/service/count/insert',verifyToken,(req,res) =>{
    console.log('___________');
    console.log('---service/count/insert:');
    const {servicetype,teller,count} = req.body;
    const now = new Date();
    const formattedDate = `${now.getFullYear()}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getDate().toString().padStart(2, '0')} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
    let sql=`INSERT INTO customer_count (event_date,service_type,teller,counter) VALUES (?,?,?,?)`;
    const value = [formattedDate,servicetype,teller,count];
    db.query(sql,value, (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(500).json({ error: 'Error inserting data into the database' });
        }
        res.json({ message: `insert success` });
    });

})

app.post('/customer/service/count/list',(req,res) => {
    console.log('___________');
    console.log('---service/count/list:');
    let sql = `SELECT * FROM customer_count ORDER BY event_date DESC`;
    db.query(sql,(err,result) => {
        if(err){
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return
        }
        res.json({result});
    });

})
app.post('/customer/service/count/total',(req,res) => {
    console.log('___________');
    console.log('---service/count/total:');
    const year = new Date().getFullYear();
    const month = new Date().getMonth() + 1;
    const day = new Date().getDate();
    const quarter = Math.ceil((new Date().getMonth() + 1) / 3);
    
    // Create queries as promises
    const queryYear = new Promise((resolve, reject) => {
        const sqlYear = `SELECT SUM(counter) AS total_count_year FROM customer_count WHERE YEAR(event_date) = ?`;
        db.query(sqlYear, [year], (err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_year);
        });
    });
    
    const queryMonth = new Promise((resolve, reject) => {
        const sqlMonth = `SELECT SUM(counter) AS total_count_month FROM customer_count WHERE YEAR(event_date) = ? AND MONTH(event_date) = ?`;
        db.query(sqlMonth, [year, month], (err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_month);
        });
    });
    
    const queryDay = new Promise((resolve, reject) => {
        const sqlDay = `SELECT SUM(counter) AS total_count_day FROM customer_count WHERE DATE(event_date) = CURDATE()`;
        db.query(sqlDay, (err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_day);
        });
    });
    
    const queryQuarter = new Promise((resolve, reject) => {
        const sqlQuarter = `SELECT SUM(counter) AS total_count_quarter FROM customer_count WHERE YEAR(event_date) = ? AND QUARTER(event_date) = ?`;
        db.query(sqlQuarter, [year, quarter], (err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_quarter);
        });
    });
    
    const queryCountSouksakh = new Promise((resolve,reject) => {
        const sqlCountTeller = `SELECT  SUM(counter) AS total_count_souksakh FROM customer_count WHERE teller = 'GTBSOUKSAKH' AND  DATE(event_date) = CURDATE()   `;

        db.query(sqlCountTeller, (err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_souksakh);

        });
    });
    const queryCountNoy = new Promise((resolve,reject) => {
        const sqlCountTeller = `SELECT  SUM(counter) AS total_count_noy FROM customer_count WHERE teller = 'GTBNOY' AND  DATE(event_date) = CURDATE()  `;

        db.query(sqlCountTeller, (err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_noy);

        });
    });
    const queryCountSoulita = new Promise((resolve,reject) => {
        const sqlCountTeller = `SELECT  SUM(counter) AS total_count_soulita FROM customer_count WHERE teller = 'GTBSOULITA' AND  DATE(event_date) = CURDATE()  `;

        db.query(sqlCountTeller, (err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_soulita);

        });
    });
    const queryCountNalita = new Promise((resolve,reject) => {
        const sqlCountTeller = `SELECT  SUM(counter) AS total_count_nalita FROM customer_count WHERE teller = 'DSLNALITA' AND  DATE(event_date) = CURDATE() `;

        db.query(sqlCountTeller, (err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_nalita);

        });
    });

    const queryCountOpen= new Promise((resolve,reject) => {
        const sqlCountServiceType = `SELECT  SUM(counter) AS total_count_open FROM customer_count WHERE service_type = 'open' AND  YEAR(event_date) = ? `;

        db.query(sqlCountServiceType,[year], (err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_open);

        });
    });
    const queryCountClose= new Promise((resolve,reject) => {
        const sqlCountServiceType = `SELECT  SUM(counter) AS total_count_close FROM customer_count WHERE service_type = 'close' AND  YEAR(event_date) = ? `;

        db.query(sqlCountServiceType, [year],(err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_close);

        });
    });
    const queryCountDeposit= new Promise((resolve,reject) => {
        const sqlCountServiceType = `SELECT  SUM(counter) AS total_count_deposit FROM customer_count WHERE service_type = 'deposit' AND  YEAR(event_date) = ?  `;

        db.query(sqlCountServiceType, [year],(err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_deposit);

        });
    });
    const queryCountWithdraw= new Promise((resolve,reject) => {
        const sqlCountServiceType = `SELECT  SUM(counter) AS total_count_withdraw FROM customer_count WHERE service_type = 'withdraw' AND  YEAR(event_date) = ?  `;

        db.query(sqlCountServiceType,[year], (err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_withdraw);

        });
    });
    const queryCountTransfer= new Promise((resolve,reject) => {
        const sqlCountServiceType = `SELECT  SUM(counter) AS total_count_transfer FROM customer_count WHERE service_type = 'transfer' AND  YEAR(event_date) = ?  `;

        db.query(sqlCountServiceType, [year],(err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_transfer);

        });
    });
    const queryCountLdbtrust= new Promise((resolve,reject) => {
        const sqlCountServiceType = `SELECT  SUM(counter) AS total_count_ldbtrust FROM customer_count WHERE service_type = 'ldbtrust' AND  YEAR(event_date) = ?  `;

        db.query(sqlCountServiceType, [year],(err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_ldbtrust);

        });
    });
    const queryCountAtm= new Promise((resolve,reject) => {
        const sqlCountServiceType = `SELECT  SUM(counter) AS total_count_atm FROM customer_count WHERE service_type = 'atm' AND  YEAR(event_date) = ? `;

        db.query(sqlCountServiceType, [year],(err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_atm);

        });
    });
    const queryCountExchange= new Promise((resolve,reject) => {
        const sqlCountServiceType = `SELECT  SUM(counter) AS total_count_exchange FROM customer_count WHERE service_type = 'exchange' AND  YEAR(event_date) = ?  `;

        db.query(sqlCountServiceType, [year], (err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_exchange);

        });
    });
    const queryCountOthers= new Promise((resolve,reject) => {
        const sqlCountServiceType = `SELECT  SUM(counter) AS total_count_others FROM customer_count WHERE service_type = 'others' AND YEAR(event_date) = ? `;

        db.query(sqlCountServiceType, [year], (err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_others);

        });
    });
    const queryCountUnknown = new Promise((resolve,reject) => {
        const sqlCountServiceType = `SELECT  SUM(counter) AS total_count_unknown FROM customer_count WHERE service_type = 'unknown' `;

        db.query(sqlCountServiceType, (err, result) => {
            if (err) return reject(err);
            resolve(result[0].total_count_unknown);

        });
    });

    const queryPerDateTotal = new Promise((resolve,reject) => {
        const sqlPerDateTotal = `SELECT DATE_FORMAT(CONVERT_TZ(event_date, '+00:00', '+07:00'), '%Y-%m-%d') AS event_date,
       SUM(counter) AS total_counter
FROM customer_count
GROUP BY DATE(CONVERT_TZ(event_date, '+00:00', '+07:00'))
ORDER BY event_date;

                                `;

        db.query(sqlPerDateTotal, (err, result) => {
            if (err) return reject(err);
            resolve(result); // Resolve the entire result array
           
        });
    });
  
    // const checksql = `SELECT event_date, counter
    // FROM customer_count
    // ORDER BY event_date`;
    // db.query(checksql, (err, result) => {
    //     console.log("result:"+result[0].event_date)

    // });
 

 
    // Run all queries and wait for all of them to complete
    Promise.all([queryYear, queryMonth, queryDay, queryQuarter,queryCountSouksakh,queryCountNoy,queryCountSoulita,queryCountNalita,queryCountOpen,queryCountClose,queryCountDeposit,queryCountWithdraw,queryCountTransfer,queryCountLdbtrust,queryCountAtm,queryCountOthers,queryCountUnknown,queryPerDateTotal,queryCountExchange])
        .then(([totalYear, totalMonth, totalDay, totalQuarter,totalSouksakh,totalNoy,totalSoulita,totalNalita,totalOpen,totalClose,totalDeposit,totalWithdraw,totalTransfer,totalLdbtrust,totalAtm,totalOthers,totalUnknown,totalPerDate,totalExchange]) => {
            res.json({
                total_count_year: totalYear,
                total_count_month: totalMonth,
                total_count_day: totalDay,
                total_count_quarter: totalQuarter,
                total_count_souksakh: totalSouksakh,
                total_count_noy: totalNoy,
                total_count_soulita: totalSoulita,
                total_count_nalita: totalNalita,
                total_count_open: totalOpen,
                total_count_close: totalClose,
                total_count_deposit: totalDeposit,
                total_count_withdraw: totalWithdraw,
                total_count_transfer: totalTransfer,
                total_count_ldbtrust: totalLdbtrust,
                total_count_atm: totalAtm,
                total_count_others: totalOthers,
                total_count_unknown: totalUnknown,
                total_count_perdate: totalPerDate,
                total_count_exchange: totalExchange
            });
        })
        .catch((err) => {
            console.error('Error executing queries:', err);
            res.status(500).send('Server error');
        });

})


app.post('/working/internal/create',verifyToken,(req,res) => {
    console.log('___________');
    console.log('---/working/internal/create:');
    const { orderDate,orderFrom,orderTo,orderDetail,orderStartDate,orderWillCompleteDate,deadLine,orderStatus} = req.body;
    let sql=`INSERT INTO working_status_internal (order_Date,order_From,order_To,order_Detail,order_StartDate,order_WillCompleteDate,dead_Line,order_Status) VALUES (?,?,?,?,?,?,?,?)`;
    const value = [orderDate,orderFrom,orderTo,orderDetail,orderStartDate,orderWillCompleteDate,deadLine,orderStatus];
    db.query(sql,value, (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(500).json({ error: 'Error inserting data into the database' });
        }
        res.json({ message: `insert success` });
    });
})

app.post('/working/inward/create',verifyToken,(req,res) => {
    console.log('___________');
    console.log('---/working/inward/create:');
    const {inwardNumber,
        inwardDate,
        docType,
        docNumber,
        docDate,
        orderFrom,
        orderDetail,
        orderTo,
        orderStartDate,
        orderWillCompleteDate,
        deadLine,
        orderStatus,
        docLink} = req.body;
    let sql=`INSERT INTO working_status_inward (inward_Number,inward_Date,doc_type,doc_Number,doc_Date,order_From,order_To,order_Detail,order_StartDate,order_WillCompleteDate,dead_Line,order_Status,doc_Link) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`;
    const value = [inwardNumber,inwardDate,docType,docNumber,docDate,orderFrom,orderTo,orderDetail,orderStartDate,orderWillCompleteDate,deadLine,orderStatus,docLink];
    db.query(sql,value, (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(500).json({ error: 'Error inserting data into the database' });
        }
        res.json({ message: `insert success` });
    });

})

app.post('/working/outward/create',verifyToken,(req,res) => {
    console.log('___________');
    console.log('---/working/outward/create:');
    const {
        outwardNumber,
        outwardDate,
        docType,
        docNumber,
        sentDate,
        docWriter,
        writerDepartment,
        orderTo,
        orderDetail,
        orderStatus,
        docLink} = req.body;
    let sql=`INSERT INTO working_status_outward 
    (outward_Number,
    outward_Date,
    doc_type,
    doc_Number,
    sent_Date,
    doc_writer,
    writer_department,
    order_To,
    order_Detail,
    order_Status
    ,doc_Link) VALUES (?,?,?,?,?,?,?,?,?,?,?)`;
    const value = 
    [outwardNumber,
        outwardDate,
        docType,
        docNumber,
        sentDate,
        docWriter,
        writerDepartment,
        orderTo,
        orderDetail,
        orderStatus,
        docLink];
    db.query(sql,value, (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(500).json({ error: 'Error inserting data into the database' });
        }
        res.json({ message: `insert success` });
    });

})

//working status
app.post('/working/internal/list',(req,res) => {
    console.log('___________');
    console.log('---working/internal/list:');
    let sql = `SELECT * FROM working_status_internal`;
    db.query(sql,(err,result) => {
        if(err){
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return
        }
        res.json({result});
       
    });
})

//working status
app.post('/working/inward/list',(req,res) => {
    console.log('___________');
    console.log('---working/inward/list:');
    let sql = `SELECT * FROM working_status_inward`;
    db.query(sql,(err,result) => {
        if(err){
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return
        }
        res.json({result});

    });
})

//working status
app.post('/working/outward/list',(req,res) => {
    console.log('___________');
    console.log('---working/inward/list:');
    let sql = `SELECT * FROM working_status_outward`;
    db.query(sql,(err,result) => {
        if(err){
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return
        }
        res.json({result});

    });
})
app.post('/working/fetchdataall/internal/list',(req,res) => {
    console.log('___________');
    console.log('---working/fetchdataall/internal/list:');
    let sql = `SELECT * FROM working_status_internal `;
    db.query(sql,(err,result) => {
        if(err){
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return
        }
        res.json({result});

    });
}
)


app.post('/working/fetchdataall/inward/list',(req,res) => {
    console.log('___________');
    console.log('---working/fetchdataall/inward/list:');
    let sql = `SELECT * FROM working_status_inward `;
    db.query(sql,(err,result) => {
        if(err){
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return
        }
        res.json({result});

    });
}
)


app.post('/working/fetchdataall/outward/list',(req,res) => {
    console.log('___________');
    console.log('---working/fetchdataall/outward/list:');
    let sql = `SELECT * FROM working_status_outward `;
    db.query(sql,(err,result) => {
        if(err){
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return
        }
        res.json({result});

    });
}
)


//update working status  internal
app.post('/working/internal/updateStatus',verifyToken,(req,res) => {
    console.log('___________');
    console.log('---working/internal/updateStatus:');
    const {value,id} =req.body;
    let sql = `UPDATE working_status_internal SET order_Status = ? WHERE id = ? `;
    db.query(sql,[value,id],(err,result) => {
        if(err){
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return
        }
        let sql = `SELECT * FROM working_status_internal`;
        db.query(sql,(err,result) => {
            if(err){
                console.error('Error executing query:', err);
                res.status(500).send('Server error');
                return
            }
            res.json({result});
           
        });
       
    });
})


//update working status  inward
app.post('/working/inward/updateStatus',verifyToken,(req,res) => {
    console.log('___________');
    console.log('---working/inward/updateStatus:');
    const {value,id} =req.body;
    let sql = `UPDATE working_status_inward SET order_Status = ? WHERE id = ? `;
    db.query(sql,[value,id],(err,result) => {
        if(err){
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return
        }
        let sql = `SELECT * FROM working_status_inward`;
        db.query(sql,(err,result) => {
            if(err){
                console.error('Error executing query:', err);
                res.status(500).send('Server error');
                return
            }
            res.json({result});
           
        });
       
    });
})



//update working status  outward
app.post('/working/outward/updateStatus',verifyToken,(req,res) => {
    console.log('___________');
    console.log('---working/outward/updateStatus:');
    const {value,id} =req.body;
    let sql = `UPDATE working_status_outward SET order_Status = ? WHERE id = ? `;
    db.query(sql,[value,id],(err,result) => {
        if(err){
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return
        }
        let sql = `SELECT * FROM working_status_outward`;
        db.query(sql,(err,result) => {
            if(err){
                console.error('Error executing query:', err);
                res.status(500).send('Server error');
                return
            }
            res.json({result});
           
        });
       
    });
})




app.post('/working/internal/search',verifyToken,(req,res) => {
    console.log('___________');
    console.log('---working/internal/search:');
    const {searchByOrderFrom,searchByOrderTo} = req.body;
    let query = 'SELECT * FROM working_status_internal';
    const queryValues = [];
    let queryConditions = [];

    // Build the query based on available search conditions
    if (searchByOrderFrom) {
        queryConditions.push('order_From = ?');
        queryValues.push(`${searchByOrderFrom}`);
    }
    if (searchByOrderTo) {
        queryConditions.push('order_To = ?');
        queryValues.push(`${searchByOrderTo}`);
    }   
    
    // Add conditions to the query if any search criteria are provided
    if (queryConditions.length > 0) {
        query += ' WHERE ' + queryConditions.join(' AND ');
    }
    //Execute the query
    db.query(query, queryValues, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return;
        }
        
        // Send results if found, or indicate no records found
        if (results.length > 0) {
            res.json({results});
        } else { 
            // Send a detailed response if no records are found
        res.status(404).json({
            message: 'No records found for the provided search criteria',
            searchCriteria: {
                from: req.body.searchByOrderFrom || 'N/A',
                to: req.body.searchByOrderTo || 'N/A'
            }
        });
        }
    });
})


app.post('/working/inward/search',verifyToken,(req,res) => {
    console.log('___________');
    console.log('---working/inward/search:');
    const { searchByKeyword } = req.body;
    let query = 'SELECT * FROM working_status_inward';
    const queryValues = [];
    let queryConditions = [];

    if (searchByKeyword) {
        queryConditions.push(`(
            inward_Number LIKE ? OR
            inward_Date LIKE ? OR
            doc_type LIKE ? OR
            doc_Number LIKE ? OR
            doc_Date LIKE ? OR
            order_From LIKE ? OR
            order_To LIKE ? OR
            order_Detail LIKE ? OR
            order_StartDate LIKE ? OR
            order_WillCompleteDate LIKE ? OR
            dead_Line LIKE ? OR
            order_Status LIKE ? OR
            doc_Link LIKE ?
        )`);
        const keyword = `%${searchByKeyword}%`;
        queryValues.push(keyword, keyword, keyword, keyword, keyword, keyword, keyword, keyword, keyword, keyword, keyword, keyword, keyword);
    }

    if (queryConditions.length > 0) {
        query += ' WHERE ' + queryConditions.join(' AND ');
    }

    //Execute the query
    db.query(query, queryValues, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return;
        }
        
        // Send results if found, or indicate no records found
        if (results.length > 0) {
            res.json({results});
       
        } else { 
            // Send a detailed response if no records are found
            res.status(404).json({
                message: 'No records found for the provided search criteria',
                searchCriteria: {
                    keyword: req.body.searchByKeyword || 'N/A'
                }
            });
        }
    });
})



app.post('/working/outward/search',verifyToken,(req,res) => {
    console.log('___________');
    console.log('---working/outward/search:');
    const { searchByKeyword } = req.body;
    let query = 'SELECT * FROM working_status_outward';
    const queryValues = [];
    let queryConditions = [];

    if (searchByKeyword) {
        queryConditions.push(`(
            outward_Number LIKE ? OR
            outward_Date LIKE ? OR
            doc_type LIKE ? OR
            doc_Number LIKE ? OR
            sent_Date LIKE ? OR
            doc_writer LIKE ? OR
            writer_department LIKE ? OR
            order_To LIKE ? OR
            order_Detail LIKE ? OR
            order_Status LIKE ? OR
            doc_Link LIKE ?
        )`);
        const keyword = `%${searchByKeyword}%`;
        queryValues.push(keyword, keyword, keyword, keyword, keyword, keyword, keyword, keyword, keyword, keyword, keyword);
    }

    if (queryConditions.length > 0) {
        query += ' WHERE ' + queryConditions.join(' AND ');
    }

    //Execute the query
    db.query(query, queryValues, (err, results) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return;
        }
        
        // Send results if found, or indicate no records found
        if (results.length > 0) {
            res.json({results});
       
        } else { 
            // Send a detailed response if no records are found
            res.status(404).json({
                message: 'No records found for the provided search criteria',
                searchCriteria: {
                    keyword: req.body.searchByKeyword || 'N/A'
                }
            });
        }
    });
})


app.post('/working/inward/getInwardNumber', (req, res) => {
    console.log('___________');
    console.log('---working/inward/getInwardNumber:');
    const sql = `SELECT inward_Number FROM working_status_inward ORDER BY inward_Number DESC LIMIT 1`;
    db.query(sql, (err, result) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return;
        }
        res.json(result.length > 0 ? result[0] : { inward_Number: null });
    });
});

app.post('/working/outward/getOutwardNumber', (req, res) => {
    console.log('___________');
    console.log('---working/outward/getOutwardNumber:');
    const sql = `SELECT outward_Number FROM working_status_outward ORDER BY outward_Number DESC LIMIT 1`;
    db.query(sql, (err, result) => {
        if (err) {
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return;
        }
        res.json(result.length > 0 ? result[0] : { outward_Number: null });
    });
});

const secretKey = process.env.JWT_SECRET;
// In-memory store for active sessions
const activeSessions = {};
const jwt = require('jsonwebtoken');
// Endpoint to check login credentials
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    console.log('___________');
    console.log('---/login:');
    // Query to find the user by username
    const query = 'SELECT * FROM login_users WHERE username = ?';
    db.query(query, [username], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        if (results.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const user = results[0];
        // Compare the provided password with the hashed password in the database
        bcrypt.compare(password, user.password, (err, isMatch) => {
           
            if (err) {
                return res.status(500).json({ error: 'Error comparing passwords' });
            }
            if (!isMatch) {
                return res.status(401).json({ error: 'Invalid credentials' });
            }
              // Invalidate any existing session for the user
              if (activeSessions[user.id]) {
                delete activeSessions[user.id];
            }
            // Successful login
            const token = jwt.sign({ id: user.id, username: user.username }, secretKey, { expiresIn: '2h' });
            // Store the new session
            activeSessions[user.id] = token;
            res.json({ message: 'Login successful', token });
        });
    });
});


// Endpoint to verify token
app.post('/api/verify-token', verifyToken, (req, res) => {
    res.json({ message: 'Token is valid', userId: req.userId });
});

// Endpoint to register a new user
app.post('/assistant/register', (req, res) => {
    const { username, password } = req.body;
    console.log('___________');
    console.log('---/assistant/register:');
   
    // Check if the username already exists
    const query = 'SELECT * FROM login_users WHERE username = ?';
    db.query(query, [username], (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }

        if (results.length > 0) {
            return res.status(400).json({ error: 'Username already exists' });
        }

        // Hash the password before storing it
        bcrypt.hash(password, 10, (err, hashedPassword) => {
            if (err) {
                return res.status(500).json({ error: 'Error hashing password' });
            }

            // Insert the new user into the database
            const insertQuery = 'INSERT INTO login_users (username, password) VALUES (?, ?)';
            db.query(insertQuery, [username, hashedPassword], (err, result) => {
                if (err) {
                    return res.status(500).json({ error: 'Database error' });
                }

                res.json({ message: 'User registered successfully' });
            });
        });
    });
});


app.post('/sharePrepaid/create',verifyToken,(req,res) => {
    console.log('___________');
    console.log('---/sharePrepaid/create:');
    const {
        sharePpDetail,
        balance,
        startDate,
        endDate,
        shareTime,
        sharePricePerTime,
        debit,
        credit} = req.body;

        let sql=`INSERT INTO share_prepaid (sharePp_Detail,balance,startDate,endDate,shareTime,sharePricePerTime,debit,credit,lastBalance) VALUES (?,?,?,?,?,?,?,?,?)`;
        const value = [sharePpDetail,balance,startDate,endDate,shareTime,sharePricePerTime,debit,credit,balance];
        db.query(sql,value, (err, result) => {
            if (err) {
                console.error('Error inserting data:', err);
                return res.status(500).json({ error: 'Error inserting data into the database' });
            }
            res.json({ message: `insert success` });
        });
    })

app.post('/sharePrepaid/fetchdatalist',(req,res) => {
        console.log('___________');
        console.log('---/sharePrepaid/fetchdatalist:');
        let sql = `SELECT * FROM share_prepaid `;
        db.query(sql,(err,result) => {
            if(err){
                console.error('Error executing query:', err);
                res.status(500).send('Server error');
                return
            }
            res.json({result});
    
        });
    }
    )
    
app.post('/sharePrepaid/updateAfterPay',verifyToken,(req,res) => {
    console.log('___________');
    console.log('---   /sharePrepaid/lastCreditDate');
    const {id,currentMonth,calculateLastBalance} = req.body;
    sql = `UPDATE share_prepaid SET lastCreditDate= ?, lastBalance= ? WHERE id = ?`;
    db.query(sql,[currentMonth,calculateLastBalance,id],(err,result) => {
        if(err){
            console.error('Error executing query:', err);
            res.status(500).send('Server error');
            return
        }
        res.json({result});
    });

}
)
 


// Route to view the request counts (for debugging or monitoring)
app.get('/api/request-counts', (req, res) => {
    res.json(requestCounts);
});


//start server 
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
})
