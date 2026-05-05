import React, { useState,useEffect } from 'react';
import axios from 'axios';
import Modal from 'react-modal'; // Import react-modal
import '../../assets/styles/Workingstatus.css';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { utilscustomAlert } from '../../utils/alertUtils'; // Adjust the import path as needed
import { Pie,Bar } from 'react-chartjs-2';
import Chart from 'chart.js/auto';
import { useNavigate } from 'react-router-dom';
// Register the plugin
Chart.register(ChartDataLabels);

function Workingstatus() {
    const [activeMenu, setActiveMenu] = useState('internal'); // Default active menu
    const [internalIsPopupOpen, setInternalIsPopupOpen] = useState(false);
    const [inwardIsPopupOpen, setInwardIsPopupOpen] = useState(false);
    const [outwardIsPopupOpen, setOutwardIsPopupOpen] = useState(false);
    const [orderDate, setOrderDate] = useState("");    //ວັນທີ່ຮັບວຽກ
    const [orderFrom, setOrderForm] = useState("");    //ຮັບວຽກຈາກພາກສ່ວນ
    const [orderDetail, setOrderDetail] = useState("");  // ເນື້ອໃນໜ້າວຽກ
    const [orderTo ,setOrderTo] = useState("");    // ພາກສ່ວນຮັບວຽກ
    const [orderStartDate, setOrderStartDate] = useState("");  // ວັນທີ່ຈັດຕັ້ງປະຕິບັດ
    const [orderWillCompleteDate, setOrderWillCompleteDate] = useState("");  // ຄາດຄະເນສຳເລັດ
    const [deadLine, setDeadline] = useState("");   
    const [orderStatus, setOrderStatus] = useState("");  // ສະຖານະ
    const [inwardNumber, setInwardNumber] = useState("001");  // ເລກທີ່ຂາເຂົ້າ
    const [outwardNumber, setOutwardNumber] = useState("001");  // ເລກທີ່ຂາອອກ
    const [inwardDate, setinwardDate] = useState("");  // ວັນທີ່ຂາເຂົ້າ
    const [outwardDate, setoutwardDate] = useState("");  // ວັນທີ່ຂາອອກ
    const [docType, setDocType] = useState("");  // ປະເພດເອກະສານ
    const [docNumber, setDocNumber] = useState("");  // ເລກທີ່ເອກະສານ
    const [docDate, setDocDate] = useState("");  // ເອກະສານລົງວັນທີ່
    const [docWriter, setDocWriter] = useState("");  // ຜູ້ຮ່າງເອກະສານ
    const [writerDepartment, setWriterDepartment] = useState("");  // ຜູ້ຮ່າງຂະແໜງ
    const [sentDate, setSentDate] = useState("");  // ສົ່ງອອກວັນທີ່
    const [internalResultsData, setInternalResultsData] = useState([]);
    const [inwardResultsData, setInwardResultsData] = useState([]);
    const [outwardResultsData, setOutwardResultsData] = useState([]);
    const[searchByOrderFrom,setSearchByOrderFrom] = useState("");
    const[searchByOrderTo,setSearchByOrderTo] = useState("");
    const[allDataResult,setAllDataResult] = useState([]);
    const[internalDataResult,setInternalDataResult] = useState([]);
    const[inwardDataResult,setInwardDataResult] = useState([]);
    const[docLink,setDocLink] = useState("");
    const[searchByKeyword,setSearchByKeyword] = useState("");
    const [totalInternal, setTotalInternal] = useState(0);
    const [totalInward, setTotalInward] = useState(0);
    const [totalOutward, setTotalOutward] = useState(0);
    const [orderToCounts, setOrderToCounts] = useState({});
    const [animatedInternal, setAnimatedInternal] = useState(0);
    const [animatedInward, setAnimatedInward] = useState(0);
    const [animatedOutward, setAnimatedOutward] = useState(0);
    const [currentSlide, setCurrentSlide] = useState(0);

    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const fetchDataListAll = async () => {
        try {   
            const response1 = await axios.post(`/working/fetchdataall/internal/list`);
            setInternalResultsData(response1.data.result);
            const response2 = await axios.post(`/working/fetchdataall/inward/list`);
            setInwardResultsData(response2.data.result);
            const response3 = await axios.post(`/working/fetchdataall/outward/list`);
            setOutwardResultsData(response3.data.result);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    useEffect(() => {
        fetchDataListAll();
    }, []);

       
    useEffect(() => {
        // Count the number of internal and inward records
        const internalCount = internalResultsData.length;
        const inwardCount =inwardResultsData.length;
        const outwardCount = outwardResultsData.length;
        setTotalInternal(internalCount);
        setTotalInward(inwardCount);
        setTotalOutward(outwardCount);
        
        // Count the occurrences of each order_To value
      
       
            const  countsInternalWorker = internalResultsData.reduce((acc, item) => {
            acc[item.order_To] = (acc[item.order_To] || 0) + 1;
            return acc;
             }, {});
      
            const  countsInwardWorker = inwardResultsData.reduce((acc, item) => {
            acc[item.order_To] = (acc[item.order_To] || 0) + 1;
            return acc;
              }, {});

      

            if (activeMenu === 'internal') {
                setOrderToCounts(countsInternalWorker);
            } else if (activeMenu === 'inward') {
                setOrderToCounts(countsInwardWorker);
            }
            else if (activeMenu === 'outward') {
                setOrderToCounts({});
            }
              console.log(orderToCounts);  
 

    }, [internalResultsData, inwardResultsData, activeMenu]);

    useEffect(() => {
        let internalInterval;
        let inwardInterval;
        let outwardInterval;

        if (totalInternal > 0) {
            internalInterval = setInterval(() => {
                setAnimatedInternal(prev => {
                    if (prev < totalInternal) {
                        return prev + 1;
                    } else {
                        clearInterval(internalInterval);
                        return prev;
                    }
                });
            }, 30); // Adjust the interval time as needed
        }

        if (totalInward > 0) {
            inwardInterval = setInterval(() => {
                setAnimatedInward(prev => {
                    if (prev < totalInward) {
                        return prev + 1;
                    } else {
                        clearInterval(inwardInterval);
                        return prev;
                    }
                });
            }, 30); // Adjust the interval time as needed
        }

        if (totalOutward > 0) {
            outwardInterval = setInterval(() => {
                setAnimatedOutward(prev => {
                    if (prev < totalOutward) {
                        return prev + 1;
                    } else {
                        clearInterval(outwardInterval);
                        return prev;
                    }
                });
            }, 30); // Adjust the interval time as needed
        }

        return () => {
            clearInterval(internalInterval);
            clearInterval(inwardInterval);
            clearInterval(outwardInterval);
        };
    }, [totalInternal, totalInward,totalOutward]);



    const fetchDataList = async (type) => {
        try {
            const response = await axios.post(`/working/${type}/list`);
            if (type === 'internal') {
                setInternalResultsData(response.data.result);
            } else if (type === 'inward') {
                setInwardResultsData(response.data.result);
            } else if (type === 'outward') {
                setOutwardResultsData(response.data.result);
            }
            
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
  
    useEffect(() => {
        fetchDataList(activeMenu);
    }, [activeMenu]);

    // Function to toggle the pop-up
    const togglePopupInternal = ()=> {
        setInternalIsPopupOpen(!internalIsPopupOpen);  
    };
    const togglePopupInward = async ()=> {
        try {
            const response = await axios.post('/working/inward/getInwardNumber');
            if (response) {
                setInwardNumber(String(Number(response.data.inward_Number) + 1).padStart(3, '0'));
            }
        } catch (error) {
            console.error('Error fetching inward number:', error);
        }
        setInwardIsPopupOpen(!inwardIsPopupOpen);  
    };

    const togglePopupOutward = async ()=> {
        try {
            const response = await axios.post('/working/outward/getOutwardNumber');
            if (response) {
                setOutwardNumber(String(Number(response.data.outward_Number) + 1).padStart(3, '0'));
            }
        } catch (error) {
            console.error('Error fetching outward number:', error);
        }
        setOutwardIsPopupOpen(!outwardIsPopupOpen);  
    };

    // Function to handle form submission
    const handleSubmit = async (e, formType) => {
        e.preventDefault();
       
        try {
            if (formType === 'internal') {
                await axios.post('/working/internal/create', {
                    orderDate,
                    orderFrom,
                    orderDetail,
                    orderTo,
                    orderStartDate,
                    orderWillCompleteDate,
                    deadLine,
                    orderStatus
                },
                 {
                headers: {  
                    'Authorization': token,
                }
            });
                setInternalIsPopupOpen(false); // Close the pop-up after submission
            } else if (formType === 'inward') {
                await axios.post('/working/inward/create', {
                    inwardNumber,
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
                    docLink
                },
                {
               headers: {  
                   'Authorization': token,
               }
           });
                setInwardIsPopupOpen(false); // Close the pop-up after submission
            }else if (formType === 'outward') {
                await axios.post('/working/outward/create', {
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
                    docLink
                },
                {
               headers: {  
                   'Authorization': token,
               }
           });
                setOutwardIsPopupOpen(false); // Close the pop-up after submission
            }

            await utilscustomAlert('ສ້າງລາຍການສຳເລັດ!', 'success', 'custom-alert', 'close-alert-btn');
            fetchDataListAll();
            fetchDataList(activeMenu);
      }catch(error){
        console.log('Full error response:', error.response); // For debugging
        if ( error.response.status === 401|| error.response.status === 402|| error.response.status === 403) {
            navigate('/assistant/login'); // Navigate to the login page
          }
    }
     
    };
    
 const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Add leading zero
    const day = date.getDate().toString().padStart(2, '0');
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    return `${year}/${month}/${day}`;
};

const handleStatusChange = async (value,id) => {
    try {
        if(activeMenu === 'internal'){
        await axios.post('/working/internal/updateStatus', {
            value,
            id
        }
        ,{
            headers: {  
                'Authorization': token,
            }
        });
        // await utilscustomAlert('ປັບປຸງສະຖານະສຳເລັດ!', 'success', 'custom-alert', 'close-alert-btn');
        await  fetchDataListAll();
        await  fetchDataList(activeMenu);
    }else if(activeMenu === 'inward'){
        
        await axios.post('/working/inward/updateStatus', {
            value,
            id
        }
        ,{
            headers: {  
                'Authorization': token,
            }
        });
        // await utilscustomAlert('ປັບປຸງສະຖານະສຳເລັດ!', 'success', 'custom-alert', 'close-alert-btn');
        await  fetchDataListAll();
        await  fetchDataList(activeMenu);
    }
    else if(activeMenu === 'outward'){
        
        await axios.post('/working/outward/updateStatus', {
            value,
            id
        }
        ,{
            headers: {  
                'Authorization': token,
            }
        });
        // await utilscustomAlert('ປັບປຸງສະຖານະສຳເລັດ!', 'success', 'custom-alert', 'close-alert-btn');
        await  fetchDataListAll();
        await  fetchDataList(activeMenu);
    }

    } catch (error) {
        console.error('Error updating status:', error);
        if ( error.response.status === 401|| error.response.status === 402|| error.response.status === 403) {
            navigate('/assistant/login'); // Navigate to the login page
          }
    }
};

const handleSearch = async (e) => {
    if (e) {
        e.preventDefault();
    }
  try {
            const response = await axios.post(`/working/${activeMenu}/search`, {
                searchByOrderFrom,
                searchByOrderTo,
                searchByKeyword
            },
        {
            headers: {
                'Authorization': token,
            }
        });
            
        if (response.data && activeMenu === 'internal') {
            setInternalResultsData(response.data.results);
        } 
        if (response.data && activeMenu === 'inward') {
            setInwardResultsData(response.data.results);
        }
        if (response.data && activeMenu === 'outward') {
            setOutwardResultsData(response.data.results);
        }

    } catch (error) {
        if ( error.response.status === 401|| error.response.status === 402|| error.response.status === 403) {
            navigate('/assistant/login'); // Navigate to the login page
          }
       if (error.response && error.response.status === 404) {
            await utilscustomAlert('ບໍ່ພົບຂໍ້ມູນທີ່ຄົ້ນຫາ', 'error', 'custom-alert', 'close-alert-btn');       
            setInternalResultsData([]); 
        }
        
       
    }
};


// Function to count the number of records for each status
const getStatusCounts = (data) => {
    const statusCounts = {
        notstart: 0,
        processing: 0,
        trouble: 0,
        success: 0
    };

    data.forEach(item => {
        statusCounts[item.order_Status] += 1;
    });

    return statusCounts;
};

let StatusCounts= {};
if(activeMenu === 'internal'){
    StatusCounts= getStatusCounts(internalResultsData);  // Get the status counts for internal records

}else if(activeMenu === 'inward'){
    StatusCounts = getStatusCounts(inwardResultsData);   // Get the status counts for inward records
}
else if(activeMenu === 'outward'){
    StatusCounts = getStatusCounts(outwardResultsData);   // Get the status counts for inward records
}

// Data for the pie chart

const  labels= ['ຍັງບໍ່ເລີ່ມ', 'ກຳລັງດຳເນີນການ', 'ຄົງຄ້າງ', 'ສຳເລັດ']
const backgroundColor = ['#083464', '#0074a1', '#00b8c3', '#69e6ba'];
const data = {
    labels: labels,
    datasets: [
        {
            label: 'ສະຖານະໜ້າວຽກ',
            data: [
                StatusCounts.notstart,
                StatusCounts.processing,
                StatusCounts.trouble,
                StatusCounts.success
            ],
            backgroundColor: backgroundColor,
            hoverBackgroundColor: backgroundColor,
            borderWidth: 0 // Remove the border
        },
        
    ]
};
// Pie chart options
const options = {
    plugins: {
        legend: {
            display: false // Hide the default legend
        },
        datalabels: {
            color: '#fff',
            formatter: (value, context) => {
                return value;
            },
            anchor: 'end',
            align: 'start',
            offset: 5,
            borderWidth: 2,
            borderColor: '#fff',
            borderRadius: 30,
            backgroundColor: (context) => {
                return context.dataset.backgroundColor[context.dataIndex];
            },
            font: {
                weight: 'bold',
                size: '10'
            }
        }
    },
    hover: {
        mode: 'nearest',
        intersect: true,
        animationDuration: 400, // Duration of the hover animation
        scale: 1.1 // Scale up the segment on hover
    },
    animation: {
        animateScale: true, // Enable scaling animation
        animateRotate: true // Enable rotation animation
    },
    responsive: true,
    maintainAspectRatio: false,
    
};


// Bar chart data and options
const barData = {
    labels: Object.keys(orderToCounts),
    datasets: [
        {
            label: 'ຈຳນວນວຽກທີ່ໄດ້ຮັບ',
            data: Object.values(orderToCounts),
            backgroundColor: Object.values(orderToCounts).map(value => 
                value === Math.max(...Object.values(orderToCounts)) ? '#71faca' : '#fff' // Set color to red for the highest value
            ),
            hoverBackgroundColor: Object.values(orderToCounts).map(value => 
                value === Math.max(...Object.values(orderToCounts)) ? '#71faca' : '#71faca' // Set hover color to red for the highest value
            ),
            borderWidth: 0,
            color: '#fff',
          
        }
    ]
};

// Bar chart options
const barOptions = {
    plugins: {
        legend: {
            display: true ,// Hide the default legend
            labels: {
                color: '#fff'
            }
        },
        datalabels: {
            color: '#003261',
        }
    },
    scales: {
        x: {
            grid: {
                display: false // Hide the grid lines on the x-axis
            },
            ticks: {
                color: '#fff' // Change the color of the x-axis labels
            }
        },
        y: {
            grid: {
                display: false // Hide the grid lines on the y-axis
            },
            ticks: {
                color: '#fff' // Change the color of the x-axis labels
            }
        }
    },
    responsive: true,
    maintainAspectRatio: false
};

useEffect(() => {
    handleSlide(activeMenu);
}, [activeMenu]);

const handleSlide = (menu) => {
    if (menu === 'internal') {
        setCurrentSlide(0);
    } else if (menu === 'inward') {
        setCurrentSlide(1);
    } else if (menu === 'outward') {
        setCurrentSlide(2);
    }
};

// Update the useEffect to slide based on the active menu
useEffect(() => {
    const items = document.querySelectorAll('.sub-onecon-1 .item');
    items.forEach((item, index) => {
        item.style.transform = `translateX(-${currentSlide * 100}%)`;
    });
}, [currentSlide]);

    return(
        <div className='working-container'>
               <div id="custom-alert" className="custom-alert hidden">
                            <div className="custom-alert-box">
                            <div id="alert-icon"></div>
                            <div id="alert-message"></div>
                            <button id="close-alert-btn">Close</button>
                            </div>
                </div>
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
            <link rel="stylesheet" href="https://fonts.googleapis.com/icon?family=Material+Icons"></link>
            <div className='one-container'>

                <div className='sub-onecon-1'>
                <div className='item'>
                    <div className='element1'><span class="material-symbols-outlined">location_away</span></div>
                    <div className='element1'><h1>{animatedInternal}</h1></div>
                    <div className='element1'>ວຽກງານພາຍໃນ</div>
                </div>
                <div className='item'>
                    <div className='element2'><span class="material-symbols-outlined">download</span></div>
                    <div className='element2'> <h1>{animatedInward}</h1></div>
                    <div className='element2'> ວຽກງານຂາເຂົ້າ</div>
                </div>
                <div className='item'>
                    <div className='element3'><span class="material-symbols-outlined">upload</span></div>
                    <div className='element3'> <h1>{animatedOutward}</h1></div>
                    <div className='element3'> ວຽກງານຂາອອກ</div>
                </div>
                </div>

                <div className='sub-onecon-2'>
                    <div className='item1'>  <Pie data={data} options={options}  /></div> 
                    <div className='item2'>
                    {labels.map((label, index) => (
                            <div key={index} className={`element${index + 1}`} style={{ backgroundColor: backgroundColor[index]}}>
                                {label}
                            </div>
                        ))}
                        
                    </div>
                    <div className='item3'>ສະຖານະໜ້າວຽກ</div> 
                </div>
                <div className='sub-onecon-3'>
                <Bar data={barData} options={barOptions} />
                </div>
            </div>
            <div className='two-container'>
            <div className="switch">
                <div   className={`switch-item ${activeMenu === 'internal' ? 'active' : ''}`}     onClick={() => setActiveMenu('internal')} >
                   ວຽກງານພາຍໃນ
                </div>
                <div   className={`switch-item ${activeMenu === 'inward' ? 'active' : ''}`}    onClick={() => setActiveMenu('inward')}>
                  ວຽກງານຂາເຂົ້າ   
                </div>
                <div   className={`switch-item ${activeMenu === 'outward' ? 'active' : ''}`}    onClick={() => setActiveMenu('outward')}>
                  ວຽກງານຂາອອກ   
                </div>
            </div>

            <div className="menu-container">
                <div  className={`record-detail-internal ${activeMenu === 'internal' ? 'active' : ''}`}>
                    <div className="record-detail-search">
                        <form className='submit-search-form' onSubmit={handleSearch}>
                        <select onChange={(e) => setSearchByOrderFrom(e.target.value)} >
                            <option value="">ວຽກຈາກພາກສ່ວນ</option>
                            <option value="ຫົວໜ້າສາຂາ">ຫົວໜ້າສາຂາ</option>
                            <option value="ຮອງສາຂາ">ຮອງສາຂາ</option>
                            <option value="ຫົວໜ້າຂະແໜງບໍລິການ">ຫົວໜ້າຂະແໜງບໍລິການ</option>
                            <option value="ຫົວໜ້າຂະແໜງການຕະຫຼາດ">ຫົວໜ້າຂະແໜງການຕະຫຼາດ</option>
                            <option value="ຫົວໜ້າຂະແໜງບໍລິຫານ">ຫົວໜ້າຂະແໜງບໍລິຫານ</option>
                            <option value="ຫົວໜ້າຂະແໜງAML">ຫົວໜ້າຂະແໜງAML</option>
                            <option value="ຫົວໜ້າໜ່ວຍດອກງິ້ວຄຳ">ຫົວໜ້າໜ່ວຍດອກງິ້ວຄຳ</option>
                        </select>               
                      
                        <select  onChange={(e) => setSearchByOrderTo(e.target.value)}>
                            <option value="">ພາກສ່ວນຮັບວຽກ</option>
                            <option value="ຫົວໜ້າສາຂາ">ຫົວໜ້າສາຂາ</option>
                            <option value="ຮອງສາຂາ">ຮອງສາຂາ</option>
                            <option value="ຂະແໜງບໍລິການ">ຂະແໜງບໍລິການ</option>
                            <option value="ຂະແໜງການຕະຫຼາດ">ຂະແໜງການຕະຫຼາດ</option>
                            <option value="ຂະແໜງບໍລິຫານ">ຂະແໜງບໍລິຫານ</option>
                            <option value="ຂະແໜງAML">ຂະແໜງAML</option>
                            <option value="ຂະແໜງບັນຊີ-ໄອທີ">ຂະແໜງບັນຊີ-ໄອທີ</option>
                            <option value="ໜ່ວຍດອກງິ້ວຄຳ">ໜ່ວຍດອກງິ້ວຄຳ</option> 
                            <option value="ນາງ ມະນິນາ ລາດຊະວົງ">ນາງ ມະນິນາ ລາດຊະວົງ</option>
                            <option value="ນາງ ນ້ອຍ ພິມມະວົງ">ນາງ ນ້ອຍ ພິມມະວົງ</option>
                            <option value="ນາງ ສຸກສາຄອນ ພົມມະຈັນ">ນາງ ສຸກສາຄອນ ພົມມະຈັນ</option>
                            <option value="ທ່ານ ເພັດສະໝອນ ເລືອງວິຫານ">ທ່ານ ເພັດສະໝອນ ເລືອງວິຫານ</option>
                            <option value="ນາງ ທິດາພອນ ອາລຸນພົງ">ນາງ ທິດາພອນ ອາລຸນພົງ</option>
                            <option value="ທ່ານ ນິລັນດອນ ອິນທອງໄຊ">ທ່ານ ນິລັນດອນ ອິນທອງໄຊ</option>
                            <option value="ທ່ານ ລັດອາລິນ ເຊືອຍສົມບັດ">ທ່ານ ລັດອາລິນ ເຊືອຍສົມບັດ</option>
                            <option value="ທ່ານ ຈິນດາ ລາວເບຼຍຢ່າທໍ່">ທ່ານ ຈິນດາ ລາວເບຼຍຢ່າທໍ່</option>
                            <option value="ທ່ານ ອາດິດສອນ ທິບພະວັນ">ທ່ານ ອາດິດສອນ ທິບພະວັນ</option>    
                            <option value="ທ່ານ ສຸທິລາດ ອຸ່ນທະແສງ">ທ່ານ ສຸທິລາດ ອຸ່ນທະແສງ</option>
                            <option value="ນາງ ນິດພາພອນ ຄຳວານວົງສາ">ນາງ ນິດພາພອນ ຄຳວານວົງສາ</option>
                            <option value="ທ່ານ ອາຢົງ ວາງ">ທ່ານ ອາຢົງ ວາງ</option>
                            <option value="ທ່ານ ບຸນໄຟ ອໍ່ຕ໋ອງຫວັນ">ທ່ານ ບຸນໄຟ ອໍ່ຕ໋ອງຫວັນ</option>
                            <option value="ນາງ ລັດຕະນະ ອິນສີຊຽງໃໝ່">ນາງ ລັດຕະນະ ອິນສີຊຽງໃໝ່</option>
                            <option value="ນາງ ຄຳພ້ອມ ທຳມະວົງ">ນາງ ຄຳພ້ອມ ທຳມະວົງ</option>
                            <option value="ນາງ ສະຖາພອນ ວົງວິຫານ">ນາງ ສະຖາພອນ ວົງວິຫານ</option>
                            <option value="ນາງ ສຸລິຕາ ຈະເລີນສຸກ">ນາງ ສຸລິຕາ ຈະເລີນສຸກ</option>
                            <option value="ນາງ ນາລິຕາ ໂກມົນສິນ">ນາງ ນາລິຕາ ໂກມົນສິນ</option>
                        </select>
                        <button className='working-search-button'><span class="material-symbols-outlined">search</span></button>
                        </form>
                    </div>

                    <div className="record-detail-list">
                                {internalResultsData.length > 0 ? (
                            <table>
                                <thead>
                                    <tr>
                                        <th>­ວັນທີຮັບວຽກ</th>
                                        <th>ວຽກຈາກພາກສ່ວນ</th>
                                        <th>ພາກສ່ວນຮັບວຽກ</th>
                                        <th>ເນື້ອໃນໜ້າວຽກ</th>
                                        <th>ວັນທີ່ຈັດຕັ້ງປະຕິບັດ</th>
                                        <th>ຄາດຄະເນສຳເລັດ</th>
                                        <th>deadLine</th>
                                        <th>ສະຖານະ</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {internalResultsData.slice(0).reverse().map((result, index) => (
                                        <tr key={index}>
                                            <td> {formatDateTime(result.order_Date)}</td>
                                            <td>{result.order_From}</td>
                                            <td>{result.order_To}</td>
                                            <td>{result.order_Detail}</td>
                                            <td>{formatDateTime(result.order_StartDate)}</td>
                                            <td>{formatDateTime(result.order_WillCompleteDate)}</td>
                                            <td>{formatDateTime(result.dead_Line)}</td>
                                            <td><select style={{  fontWeight:'bold', color : result.order_Status === 'success' ? '#fff':'', background: result.order_Status === 'success' ? 'linear-gradient(to right, rgba(0,50,97,100), rgba(13,127,203,100))' : ''   }} className='select-status' value={result.order_Status} onChange={(e) => handleStatusChange(e.target.value,result.id)}>                                              
                                                <option value="notstart">   ຍັງບໍ່ເລີ່ມ </option>   
                                                <option value="processing">   ກຳລັງດຳເນີນການ </option>    
                                                <option value="trouble">   ຄົງຄ້າງ </option>      
                                                <option value="success">   ສຳເລັດ </option>   
                                                </select>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            // Display "No data found" only if search was performed
                            <p className='nodata'>No data found!</p>
                        )}
                    </div>
                    <div className="create-new-work" onClick={togglePopupInternal}>
                        <span className="material-symbols-outlined transition-transform duration-300 ease-in-out transform hover:scale-110">
                          add_circle
                        </span>
                    </div>
                </div>

             {/* Pop-up Window for internal*/}
             {internalIsPopupOpen && (
                            <div className="popup-overlay">
                            <div className="popup-content">
                                <h2>ວຽກງານພາຍໃນ</h2>
                                <form onSubmit={(e) => handleSubmit(e, 'internal')}>
                                <div className="form-group">
                                    <label htmlFor="orderdate">ວັນທີ່ຮັບວຽກ</label>
                                    <input type="date" id="orderdate" name="orderdate" onChange={(e) => setOrderDate(e.target.value)} required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="recordDetails">ວຽກຈາກພາກສ່ວນ</label>
                                    <select onChange={(e) => setOrderForm(e.target.value)} required>
                                        <option value="">select</option>
                                        <option value="ຫົວໜ້າສາຂາ">ຫົວໜ້າສາຂາ</option>
                                        <option value="ຮອງສາຂາ">ຮອງສາຂາ</option>
                                        <option value="ຫົວໜ້າຂະແໜງບໍລິການ">ຫົວໜ້າຂະແໜງບໍລິການ</option>
                                        <option value="ຫົວໜ້າຂະແໜງການຕະຫຼາດ">ຫົວໜ້າຂະແໜງການຕະຫຼາດ</option>
                                        <option value="ຫົວໜ້າຂະແໜງບໍລິຫານ">ຫົວໜ້າຂະແໜງບໍລິຫານ</option>
                                        <option value="ຫົວໜ້າຂະແໜງAML">ຫົວໜ້າຂະແໜງAML</option>
                                        <option value="ຫົວໜ້າໜ່ວຍດອກງິ້ວຄຳ">ຫົວໜ້າໜ່ວຍດອກງິ້ວຄຳ</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="recordDetails">ພາກສ່ວນຮັບວຽກ</label>
                                    <select onChange={(e) => setOrderTo(e.target.value)} required>
                                        <option value="">select</option>
                                        <option value="ຫົວໜ້າສາຂາ">ຫົວໜ້າສາຂາ</option>
                                        <option value="ຮອງສາຂາ">ຮອງສາຂາ</option>
                                        <option value="ຂະແໜງບໍລິການ">ຂະແໜງບໍລິການ</option>
                                        <option value="ຂະແໜງການຕະຫຼາດ">ຂະແໜງການຕະຫຼາດ</option>
                                        <option value="ຂະແໜງບໍລິຫານ">ຂະແໜງບໍລິຫານ</option>
                                        <option value="ຂະແໜງAML">ຂະແໜງAML</option>
                                        <option value="ຂະແໜງບັນຊີ-ໄອທີ">ຂະແໜງບັນຊີ-ໄອທີ</option>
                                        <option value="ໜ່ວຍດອກງິ້ວຄຳ">ໜ່ວຍດອກງິ້ວຄຳ</option> 
                                        <option value="ນາງ ມະນິນາ ລາດຊະວົງ">ນາງ ມະນິນາ ລາດຊະວົງ</option>
                                        <option value="ນາງ ນ້ອຍ ພິມມະວົງ">ນາງ ນ້ອຍ ພິມມະວົງ</option>
                                        <option value="ນາງ ສຸກສາຄອນ ພົມມະຈັນ">ນາງ ສຸກສາຄອນ ພົມມະຈັນ</option>
                                        <option value="ທ່ານ ເພັດສະໝອນ ເລືອງວິຫານ">ທ່ານ ເພັດສະໝອນ ເລືອງວິຫານ</option>
                                        <option value="ນາງ ທິດາພອນ ອາລຸນພົງ">ນາງ ທິດາພອນ ອາລຸນພົງ</option>
                                        <option value="ທ່ານ ນິລັນດອນ ອິນທອງໄຊ">ທ່ານ ນິລັນດອນ ອິນທອງໄຊ</option>
                                        <option value="ທ່ານ ລັດອາລິນ ເຊືອຍສົມບັດ">ທ່ານ ລັດອາລິນ ເຊືອຍສົມບັດ</option>
                                        <option value="ທ່ານ ຈິນດາ ລາວເບຼຍຢ່າທໍ່">ທ່ານ ຈິນດາ ລາວເບຼຍຢ່າທໍ່</option>
                                        <option value="ທ່ານ ອາດິດສອນ ທິບພະວັນ">ທ່ານ ອາດິດສອນ ທິບພະວັນ</option>
                                        <option value="ທ່ານ ສຸທິລາດ ອຸ່ນທະແສງ">ທ່ານ ສຸທິລາດ ອຸ່ນທະແສງ</option>
                                        <option value="ນາງ ນິດພາພອນ ຄຳວານວົງສາ">ນາງ ນິດພາພອນ ຄຳວານວົງສາ</option>
                                        <option value="ທ່ານ ອາຢົງ ວາງ">ທ່ານ ອາຢົງ ວາງ</option>
                                        <option value="ທ່ານ ບຸນໄຟ ອໍ່ຕ໋ອງຫວັນ">ທ່ານ ບຸນໄຟ ອໍ່ຕ໋ອງຫວັນ</option>
                                        <option value="ນາງ ລັດຕະນະ ອິນສີຊຽງໃໝ່">ນາງ ລັດຕະນະ ອິນສີຊຽງໃໝ່</option>
                                        <option value="ນາງ ຄຳພ້ອມ ທຳມະວົງ">ນາງ ຄຳພ້ອມ ທຳມະວົງ</option>
                                        <option value="ນາງ ສະຖາພອນ ວົງວິຫານ">ນາງ ສະຖາພອນ ວົງວິຫານ</option>
                                        <option value="ນາງ ສຸລິຕາ ຈະເລີນສຸກ">ນາງ ສຸລິຕາ ຈະເລີນສຸກ</option>
                                        <option value="ນາງ ນາລິຕາ ໂກມົນສິນ">ນາງ ນາລິຕາ ໂກມົນສິນ</option>
                                        <option value="ພະນັກງານທຸກທ່ານ">ພະນັກງານທຸກທ່ານ</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                <label htmlFor="recordDetails">ເນື້ອໃນໜ້າວຽກ</label>
                                    <textarea onChange={(e) => setOrderDetail(e.target.value)} required></textarea>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="recordName">ວັນທີ່ຈັດຕັ້ງປະຕິບັດ</label>
                                    <input type="date" id="recordName" name="recordName" onChange={(e) => setOrderStartDate(e.target.value)} required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="recordName">ຄາດຄະເນສຳເລັດ</label>
                                    <input type="date" id="recordName" name="recordName" onChange={(e) => setOrderWillCompleteDate(e.target.value)} required  />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="recordName">deadLine</label>
                                    <input type="date" id="recordName" name="recordName" onChange={(e) => setDeadline(e.target.value)}  />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="recordDetails">ສະຖານະ</label>
                                    <select onChange={(e) => setOrderStatus(e.target.value)} required>
                                        <option value="">select</option>
                                        <option value="notstart">ຍັງບໍ່ເລີ່ມ</option>
                                        <option value="processing">ກຳລັງດຳເນີນການ</option>
                                        <option value="trouble">ຄົງຄ້າງ</option>
                                        <option value="success">ສຳເລັດ</option>
                                    </select>
                                </div>
                                <div className="form-actions">
                                    <button type="submit">Create</button>
                                    <button type="button" onClick={togglePopupInternal}>Cancel</button>
                                </div>
                                </form>
                            </div>
                            </div>
                        )}


                <div  className={`record-detail-inward ${activeMenu === 'inward' ? 'active' : ''}`} >
                <div className="record-detail-search">
                <form className='submit-search-form' onSubmit={handleSearch}>
                    <input className='input-search-keyword' type="text" placeholder="ຄົ້ນຫາ" onChange={(e) => setSearchByKeyword(e.target.value)} />
                        <button className='working-search-button'><span class="material-symbols-outlined">search</span></button>
                        </form>
                    </div>
                    <div className="record-detail-list">
                    {inwardResultsData.length > 0 ? (
                            <table>
                                <thead>
                                    <tr>
                                        <th>ເລກທີຂາເຂົ້າ</th>
                                        <th>ວັນທີ່ຂາເຂົ້າ</th>
                                        <th>ປະເພດເອກະສານ</th>
                                        <th>ເລກທີເອກະສານ</th>
                                        <th>ເອກະສານລົງວັນທີ່</th>
                                        <th>ວຽກຈາກພາກສ່ວນ</th>
                                        <th>ພາກສ່ວນຮັບວຽກ</th>
                                        <th>ເນື້ອໃນໜ້າວຽກ</th>
                                        <th>ວັນທີ່ຈັດຕັ້ງປະຕິບັດ</th>
                                        <th>ຄາດຄະເນສຳເລັດ</th>
                                        <th>Deadline</th>
                                        <th>File ເອກະສານ</th>
                                        <th>ສະຖານະ</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {inwardResultsData.slice(0).reverse().map((result, index) => (
                                        <tr key={index}>
                                             <td> {result.inward_Number}</td>
                                             <td> {formatDateTime(result.inward_Date)}</td>
                                             <td> {result.doc_type}</td>
                                             <td> {result.doc_Number}</td>
                                             <td> {formatDateTime(result.doc_Date)}</td>
                                            <td>{result.order_From === 'headofbranch' ? 'ຫົວໜ້າສາຂາ' : 
                                                result.order_From === 'viceheadofbranch' ? 'ຮອງສາຂາ' :
                                                result.order_From === 'headservice' ? 'ຫົວໜ້າຂະແໜງບໍລິການ' :
                                                result.order_From === 'headmarketting' ? 'ຫົວໜ້າຂະແໜງການຕະຫຼາດ' :
                                                result.order_From === 'headoffice' ? 'ຫົວໜ້າຂະແໜງບໍລິຫານ' :
                                                result.order_From === 'headaml' ? 'ຫົວໜ້າຂະແໜງAML' :
                                                result.order_From ===  'headdsl' ? 'ຫົວໜ້າໜ່ວຍດອກງິ້ວຄຳ':result.order_From}</td>
                                            <td>{result.order_To === 'viceheadofbranch' ? 'ຮອງສາຂາ' : 
                                                result.order_To === 'service' ? 'ຂະແໜງບໍລິການ' : 
                                                result.order_To === 'maketting' ? 'ຂະແໜງການຕະຫຼາດ' : 
                                                result.order_To === 'office' ? 'ຂະແໜງບໍລິຫານ' : 
                                                result.order_To === 'aml' ? 'ຂະແໜງAML' : 
                                                result.order_To === 'it' ? 'ຂະແໜງບັນຊີ-ໄອທີ' : 
                                                result.order_To === 'dsl' ? 'ໜ່ວຍດອກງິ້ວຄຳ' : 
                                                result.order_To === 'manina' ? 'ນາງ ມະນິນາ ລາດຊະວົງ' : 
                                                result.order_To === 'noy' ? 'ນາງ ນ້ອຍ ພິມມະວົງ' : 
                                                result.order_To === 'souksakhone' ? 'ນາງ ສຸກສາຄອນ ພົມມະຈັນ' : 
                                                result.order_To === 'phetsamone' ? 'ທ່ານ ເພັດສະໝອນ ເລືອງວິຫານ' : 
                                                result.order_To === 'thidaphone' ? 'ນາງ ທິດາພອນ ອາລຸນພົງ' : 
                                                result.order_To === 'nilundone' ? 'ທ່ານ ນິລັນດອນ ອິນທອງໄຊ' : 
                                                result.order_To === 'latalin' ? 'ທ່ານ ລັດອາລິນ ເຊືອຍສົມບັດ' : 
                                                result.order_To === 'jinda' ? 'ທ່ານ ຈິນດາ ລາວເບຼຍຢ່າທໍ່' : 
                                                result.order_To === 'aditsone' ? 'ທ່ານ ອາດິດສອນ ທິບພະວັນ' : 
                                                result.order_To === 'southilath' ? 'ທ່ານ ສຸທິລາດ ອຸ່ນທະແສງ' : 
                                                result.order_To === 'nitphphone' ? 'ນາງ ນິດພາພອນ ຄຳວານວົງສາ' : 
                                                result.order_To === 'ayong' ? 'ທ່ານ ອາຢົງ ວາງ' :
                                                result.order_To === 'bounfai' ? 'ທ່ານ ບຸນໄຟ ອໍ່ຕ໋ອງຫວັນ' :
                                                result.order_To === 'latana' ? 'ນາງ ລັດຕະນະ ອິນສີຊຽງໃໝ່' :
                                                result.order_To === 'khamphrm' ? 'ນາງ ຄຳພ້ອມ ທຳມະວົງ' :
                                                result.order_To === 'sathaphone' ? 'ນາງ ສະຖາພອນ ວົງວິຫານ' :
                                                result.order_To === 'soulita' ? 'ນາງ ສຸລິຕາ ຈະເລີນສຸກ' :
                                                result.order_To === 'nalita' ? 'ນາງ ນາລິຕາ ໂກມົນສິນ' :
                                                result.order_To}</td>
                                            <td>{result.order_Detail}</td>
                                            <td>{formatDateTime(result.order_StartDate)}</td>
                                            <td>{formatDateTime(result.order_WillCompleteDate)}</td>
                                            <td>{formatDateTime(result.dead_Line)}</td>
                                           
                                            <td>
                                                <button className='open-link-button' onClick={() => window.open(result.doc_Link, '_blank')}>
                                                <span class="material-symbols-outlined">file_open</span>
                                                </button>
                                            </td>
                                            <td><select style={{  fontWeight:'bold',color : result.order_Status === 'success' ? '#fff':'', background: result.order_Status === 'success' ? 'linear-gradient(to right, rgba(0,50,97,100), rgba(0, 198, 190, 1))' : ''   }} className='select-status' value={result.order_Status} onChange={(e) => handleStatusChange(e.target.value,result.id)}>                                              
                                                <option value="notstart">   ຍັງບໍ່ເລີ່ມ </option>   
                                                <option value="processing">   ກຳລັງດຳເນີນການ </option>    
                                                <option value="trouble">   ຄົງຄ້າງ </option>      
                                                <option value="success">   ສຳເລັດ </option>   
                                                </select>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            // Display "No data found" only if search was performed
                            <p className='nodata'>No data found!</p>
                        )}
                    </div>
                     <div className="create-new-work" onClick={togglePopupInward}>
                        <span className="material-symbols-outlined transition-transform duration-300 ease-in-out transform hover:scale-110">
                          add_circle
                        </span>
                    </div>
                </div>
    {/* Pop-up Window for inward*/}
                {inwardIsPopupOpen && (
                            <div className="popup-overlay">
                            <div className="popup-content">
                                <h2>ວຽກງານຂາເຂົ້າ</h2>
                                <form onSubmit={(e) => handleSubmit(e, 'inward')}>
                                <div className="form-group">
                                    <label htmlFor="orderdate">ເລກທີ່ຂາເຂົ້າ</label>
                                    <input type="text" value={inwardNumber}  required disabled/>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="recordName">ວັນທີ່ຂາເຂົ້າ</label>
                                    <input type="date"  onChange={(e) => setinwardDate(e.target.value)} required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="recordDetails">ປະເພດເອກະສານ</label>
                                    <input type='text' placeholder='ex:ແຈ້ງການ,ຂໍ້ຕົກລົງ...' onChange={(e) => setDocType(e.target.value)} required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="orderdate">ເລກທີ່ເອກະສານ</label>
                                    <input placeholder='ex:0199/ສຫຼຄ.ທພລ ' type="text" onChange={(e) => setDocNumber(e.target.value)} required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="recordName">ເອກະສານລົງວັນທີ່</label>
                                    <input type="date"  onChange={(e) => setDocDate(e.target.value)} required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="recordDetails">ເອກະສານຈາກພາກສ່ວນ</label>
                                    <input type='text' placeholder='ex:ສຳນັກງານໃຫຍ່,ຝ່າຍບໍລິການ... ' onChange={(e) => setOrderForm(e.target.value)} required />
                                    
                                </div>
                                <div className="form-group">
                                    <label htmlFor="recordDetails">ເຖິງພາກສ່ວນ</label>
                                    <select onChange={(e) => setOrderTo(e.target.value)} required>
                                        <option value="">select</option>
                                        <option value="ຫົວໜ້າສາຂາ">ຫົວໜ້າສາຂາ</option>
                                        <option value="ຮອງສາຂາ">ຮອງສາຂາ</option>
                                        <option value="ຄະນະສາຂາ">ຄະນະສາຂາ</option>
                                        <option value="ຂະແໜງບໍລິການ">ຂະແໜງບໍລິການ</option>
                                        <option value="ຂະແໜງການຕະຫຼາດ">ຂະແໜງການຕະຫຼາດ</option>
                                        <option value="ຂະແໜງບໍລິຫານ">ຂະແໜງບໍລິຫານ</option>
                                        <option value="ຂະແໜງAML">ຂະແໜງAML</option>
                                        <option value="ຂະແໜງບັນຊີ-ໄອທີ">ຂະແໜງບັນຊີ-ໄອທີ</option>
                                        <option value="ໜ່ວຍດອກງິ້ວຄຳ">ໜ່ວຍດອກງິ້ວຄຳ</option> 
                                        <option value="ຄະນະຂະແໜງ">ຄະນະຂະແໜງ</option>
                                        <option value="ນາງ ມະນິນາ ລາດຊະວົງ">ນາງ ມະນິນາ ລາດຊະວົງ</option>
                                        <option value="ນາງ ນ້ອຍ ພິມມະວົງ">ນາງ ນ້ອຍ ພິມມະວົງ</option>
                                        <option value="ນາງ ສຸກສາຄອນ ພົມມະຈັນ">ນາງ ສຸກສາຄອນ ພົມມະຈັນ</option>
                                        <option value="ທ່ານ ເພັດສະໝອນ ເລືອງວິຫານ">ທ່ານ ເພັດສະໝອນ ເລືອງວິຫານ</option>
                                        <option value="ນາງ ທິດາພອນ ອາລຸນພົງ">ນາງ ທິດາພອນ ອາລຸນພົງ</option>
                                        <option value="ທ່ານ ນິລັນດອນ ອິນທອງໄຊ">ທ່ານ ນິລັນດອນ ອິນທອງໄຊ</option>
                                        <option value="ທ່ານ ລັດອາລິນ ເຊືອຍສົມບັດ">ທ່ານ ລັດອາລິນ ເຊືອຍສົມບັດ</option>
                                        <option value="ທ່ານ ຈິນດາ ລາວເບຼຍຢ່າທໍ່">ທ່ານ ຈິນດາ ລາວເບຼຍຢ່າທໍ່</option>
                                        <option value="ທ່ານ ອາດິດສອນ ທິບພະວັນ">ທ່ານ ອາດິດສອນ ທິບພະວັນ</option>
                                        <option value="ທ່ານ ສຸທິລາດ ອຸ່ນທະແສງ">ທ່ານ ສຸທິລາດ ອຸ່ນທະແສງ</option>
                                        <option value="ນາງ ນິດພາພອນ ຄຳວານວົງສາ">ນາງ ນິດພາພອນ ຄຳວານວົງສາ</option>
                                        <option value="ທ່ານ ອາຢົງ ວາງ">ທ່ານ ອາຢົງ ວາງ</option>
                                        <option value="ທ່ານ ບຸນໄຟ ອໍ່ຕ໋ອງຫວັນ">ທ່ານ ບຸນໄຟ ອໍ່ຕ໋ອງຫວັນ</option>
                                        <option value="ນາງ ລັດຕະນະ ອິນສີຊຽງໃໝ່">ນາງ ລັດຕະນະ ອິນສີຊຽງໃໝ່</option>
                                        <option value="ນາງ ຄຳພ້ອມ ທຳມະວົງ">ນາງ ຄຳພ້ອມ ທຳມະວົງ</option>
                                        <option value="ນາງ ສະຖາພອນ ວົງວິຫານ">ນາງ ສະຖາພອນ ວົງວິຫານ</option>
                                        <option value="ນາງ ສຸລິຕາ ຈະເລີນສຸກ">ນາງ ສຸລິຕາ ຈະເລີນສຸກ</option>
                                        <option value="ນາງ ນາລິຕາ ໂກມົນສິນ">ນາງ ນາລິຕາ ໂກມົນສິນ</option>
                                        <option value="ພະນັກງານທຸກທ່ານ">ພະນັກງານທຸກທ່ານ</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                <label htmlFor="recordDetails">ເນື້ອໃນໜ້າວຽກ</label>
                                    <textarea  onChange={(e) => setOrderDetail(e.target.value)} required></textarea>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="recordName">ວັນທີ່ຈັດຕັ້ງປະຕິບັດ</label>
                                    <input type="date" id="recordName" name="recordName" onChange={(e) => setOrderStartDate(e.target.value)} required />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="recordName">ຄາດຄະເນສຳເລັດ</label>
                                    <input type="date" id="recordName" name="recordName" onChange={(e) => setOrderWillCompleteDate(e.target.value)} required  />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="recordName">deadLine</label>
                                    <input type="date" id="recordName" name="recordName" onChange={(e) => setDeadline(e.target.value)}  />
                                </div>
                                <div className="form-group">
                                <label htmlFor="recordDetails">Link ເອກະສານ</label>
                                    <input placeholder='https://drive.google.com/file/...' onChange={(e) => setDocLink(e.target.value)} required></input>
                                </div>
                                <div className="form-group">
                                    <label htmlFor="recordDetails">ສະຖານະ</label>
                                    <select onChange={(e) => setOrderStatus(e.target.value)} required>
                                        <option value="">select</option>
                                        <option value="notstart">ຍັງບໍ່ເລີ່ມ</option>
                                        <option value="processing">ກຳລັງດຳເນີນການ</option>
                                        <option value="trouble">ຄົງຄ້າງ</option>
                                        <option value="success">ສຳເລັດ</option>
                                    </select>
                                </div>
                                <div className="form-actions">
                                    <button type="submit">Create</button>
                                    <button type="button" onClick={togglePopupInward}>Cancel</button>
                                </div>
                                </form>
                            </div>
                            </div>
                        )}

    <div  className={`record-detail-outward ${activeMenu === 'outward' ? 'active' : ''}`} >
                <div className="record-detail-search">
                <form className='submit-search-form' onSubmit={handleSearch}>
                    <input className='input-search-keyword' type="text" placeholder="ຄົ້ນຫາ" onChange={(e) => setSearchByKeyword(e.target.value)} />
                        <button className='working-search-button'><span class="material-symbols-outlined">search</span></button>
                        </form>
                    </div>
                    <div className="record-detail-list">
                    {outwardResultsData.length > 0 ? (
                            <table>
                                <thead>
                                    <tr>
                                        <th>ເລກທີ່ຂາອອກ</th>
                                        <th>ວັນທີ່ຂາອອກ</th>
                                        <th>ປະເພດເອກະສານ</th>
                                        <th>ເລກທີເອກະສານ</th>
                                        <th>ສົ່ງອອກວັນທີ່</th>
                                        <th>ຜູ້ຮ່າງເອກະສານ</th>
                                        <th>ຂະແໜງ</th>
                                        <th>ເຖິງພາກສ່ວນ</th>
                                        <th>ເນື້ອໃນໜ້າວຽກ</th>
                                        <th>File ເອກະສານ</th>
                                        <th>ສະຖານະ</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {outwardResultsData.slice(0).reverse().map((result, index) => (
                                        <tr key={index}>
                                             <td> {result.outward_Number}</td>
                                             <td> {formatDateTime(result.outward_Date)}</td>
                                             <td> {result.doc_type}</td>
                                             <td> {result.doc_Number}</td>
                                             <td> {formatDateTime(result.sent_Date)}</td>
                                            <td>{result.doc_writer}</td>
                                            <td>{result.writer_department}</td>
                                            <td>{result.order_To}</td>
                                            <td>{result.order_Detail}</td>
                                            <td>
                                                <button className='open-link-button' onClick={() => window.open(result.doc_Link, '_blank')}>
                                                <span class="material-symbols-outlined">file_open</span>
                                                </button>
                                            </td>
                                            <td><select style={{  fontWeight:'bold',
                                                color : result.order_Status === 'success' ? '#fff':'', 
                                                background: result.order_Status === 'success' ? 'linear-gradient(to right, rgba(0,50,97,100), rgba(0, 198, 190, 1))' : ''   }} 
                                                className='select-status' 
                                                value={result.order_Status} 
                                                onChange={(e) => handleStatusChange(e.target.value,result.id)}
                                                >                                              
                                                <option value="notstart">   ຍັງບໍ່ເລີ່ມ </option>   
                                                <option value="processing">   ກຳລັງດຳເນີນການ </option>    
                                                <option value="trouble">   ຄົງຄ້າງ </option>      
                                                <option value="success">   ສຳເລັດ </option>   
                                                </select>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            // Display "No data found" only if search was performed
                            <p className='nodata'>No data found!</p>
                        )}
                    </div>
                     <div className="create-new-work" onClick={togglePopupOutward}>
                        <span className="material-symbols-outlined transition-transform duration-300 ease-in-out transform hover:scale-110">
                          add_circle
                        </span>
                    </div>
                </div>

                 {/* Pop-up Window for inward*/}
                 {outwardIsPopupOpen && (
                            <div className="popup-overlay">
                            <div className="popup-content">
                                <h2>ວຽກງານຂາອອກ</h2>
                                <form onSubmit={(e) => handleSubmit(e, 'outward')}>
                                <div className="form-group">
                                    <label htmlFor="orderdate">ເລກທີ່ຂາອອກ</label>
                                    <input type="text" value={outwardNumber}  required disabled/>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="recordName">ວັນທີ່ຂາອອກ</label>
                                    <input type="date"  onChange={(e) => setoutwardDate(e.target.value)} required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="recordDetails">ປະເພດເອກະສານ</label>
                                    <input type='text' placeholder='ex:ແຈ້ງການ,ຂໍ້ຕົກລົງ...' onChange={(e) => setDocType(e.target.value)} required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="orderdate">ເລກທີ່ເອກະສານ</label>
                                    <input placeholder='ex:0199/ສຫຼຄ.ທພລ ' type="text" onChange={(e) => setDocNumber(e.target.value)} required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="recordName">ສົ່ງອອກວັນທີ່</label>
                                    <input type="date"  onChange={(e) => setSentDate(e.target.value)} required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="recordDetails">ຜູ້ຮ່າງເອກະສານ</label>
                                    <input type='text' placeholder='ex:ທ່ານ, ທ່ານ ນາງ... ' onChange={(e) => setDocWriter(e.target.value)} required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="recordDetails">ຂະແໜງ</label>
                                    <select onChange={(e) => setWriterDepartment(e.target.value)} required>
                                        <option value="">select</option>
                                        <option value="ຫົວໜ້າສາຂາ">ຫົວໜ້າສາຂາ</option>
                                        <option value="ຮອງສາຂາ">ຮອງສາຂາ</option>
                                        <option value="ຂະແໜງບໍລິການ">ຂະແໜງບໍລິການ</option>
                                        <option value="ຂະແໜງການຕະຫຼາດ">ຂະແໜງການຕະຫຼາດ</option>
                                        <option value="ຂະແໜງບໍລິຫານ">ຂະແໜງບໍລິຫານ</option>
                                        <option value="ຂະແໜງAML">ຂະແໜງAML</option>
                                        <option value="ຂະແໜງບັນຊີ-ໄອທີ">ຂະແໜງບັນຊີ-ໄອທີ</option>
                                        <option value="ໜ່ວຍດອກງິ້ວຄຳ">ໜ່ວຍດອກງິ້ວຄຳ</option> 
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="recordDetails">ເຖິງພາກສ່ວນ</label>
                                    <input type='text' placeholder='ex:ສຳນັກງານໃຫຍ່,ຝ່າຍບໍລິການ... ' onChange={(e) => setOrderTo(e.target.value)} required />
                                </div>

                                <div className="form-group">
                                <label htmlFor="recordDetails">ເນື້ອໃນໜ້າວຽກ</label>
                                    <textarea  onChange={(e) => setOrderDetail(e.target.value)} required></textarea>
                                </div>

                                <div className="form-group">
                                <label htmlFor="recordDetails">Link ເອກະສານ</label>
                                    <input placeholder='https://drive.google.com/file/...' onChange={(e) => setDocLink(e.target.value)} required></input>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="recordDetails">ສະຖານະ</label>
                                    <select onChange={(e) => setOrderStatus(e.target.value)} required>
                                        <option value="">select</option>
                                        <option value="notstart">ຍັງບໍ່ເລີ່ມ</option>
                                        <option value="processing">ກຳລັງດຳເນີນການ</option>
                                        <option value="trouble">ຄົງຄ້າງ</option>
                                        <option value="success">ສຳເລັດ</option>
                                    </select>
                                </div>
                                <div className="form-actions">
                                    <button type="submit">Create</button>
                                    <button type="button" onClick={togglePopupOutward}>Cancel</button>
                                </div>
                                </form>
                            </div>
                            </div>
                        )}

            </div>
            </div>
           
        </div>

    )

}
export default Workingstatus;