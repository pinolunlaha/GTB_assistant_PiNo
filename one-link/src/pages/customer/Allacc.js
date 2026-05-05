import React, { useState,useEffect } from 'react';
import axios from 'axios';
import '../../assets/styles/Allacc.css';
function Allacc(){
    const [total, setTotal] = useState(null);
    const [gtb, setGtb] = useState(null);
    const [hox, setHox] = useState(null);
    const [san, setSan] = useState(null);
    const [lpb, setLpb] = useState(null);
    const [lnt, setLnt] = useState(null);
    const [psl, setPsl] = useState(null);
    const [odx, setOdx] = useState(null);
    const [xkh, setXkh] = useState(null);
    const [dsl, setDsl] = useState(null);
    const [thx, setThx] = useState(null);
    const [vip, setVip] = useState(null);
    const [novip, setNoVip] = useState(null);
    const [doca, setDoca] = useState(null);
    const [docb, setDocb] = useState(null);
    const [docc, setDocc] = useState(null);
    const [risklow, setRiskLow] = useState(null);
    const [riskmedium, setRiskMedium] = useState(null);
    const [riskhigh, setRiskHigh] = useState(null);
    const [zerobal, setZeroBal] = useState(null);

        useEffect(() => {
          // Define an async function to fetch data
          const fetchData = async () => {
            try {
              const response = await axios.post('/customer/count/Allacc');
              setTotal(response.data.total_acc); // Set the fetched data to state
              setGtb(response.data.gtb_acc);
              setDsl(response.data.dsl_acc);
              setPsl(response.data.psl_acc);
              setLnt(response.data.lnt_acc);
              setHox(response.data.hox_acc);
              setOdx(response.data.odx_acc);
              setLpb(response.data.lpb_acc);
              setSan(response.data.san_acc);
              setXkh(response.data.xkh_acc);
              setThx(response.data.thx_acc);
              setVip(response.data.vip_acc);
              setNoVip(response.data.novip_acc);
              setDoca(response.data.doc_a);
              setDocb(response.data.doc_b);
              setDocc(response.data.doc_c);
              setRiskLow(response.data.risk_low);
              setRiskMedium(response.data.risk_medium);
              setRiskHigh(response.data.risk_high);
              setZeroBal(response.data.zero_bal);
            } catch (error) {
              console.error('Error fetching data:', error);
            }
          };
      
          // Call the async function to fetch data
          fetchData();
        }, []); // Empty dependency array means it only runs once, when the component is mounted
      
       
    return(
        <div className='container'>
            <div className='innercontainer'>
          <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200" />
            <div className='title'><h1>ບັນຊີລູກຄ້າສາຂາສາມຫຼ່ຽມຄຳ</h1></div>
            <div className='item-out'>
                <div className='item-in'>
                    <div className='icon'><i class="material-symbols-outlined">assignment</i></div>
                    <div className='detail left'>ບັນຊີທັງໝົດ</div>
                    <div className='total right'>{total}</div>
                </div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">stat_0</span></div>
                <div className='detail left'>19.ສາມຫຼ່ຽມຄຳ</div>
                    <div className='total right'>{gtb}</div>
                </div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">stat_0</span></div>
                <div className='detail left'>ໜ່ວຍດອກງິ້ວຄຳ</div>
                <div className='total right'>{dsl}</div>
                </div>
                <div className='item-in'> </div>
            </div>
            <div className='item-out'>
              <div className='title'><label>ບັນຊີຕ່າງແຂວງ</label></div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">stat_0</span></div>
                <div className='detail left'>02.ຜົ້ງສາລີ</div>
                <div className='total right'>{psl}</div>
                </div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">stat_0</span></div>
                <div className='detail left'>03.ຫຼວງນ້ຳທາ</div>
                <div className='total right'>{lnt}</div>
                </div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">stat_0</span></div>
                <div className='detail left'>04.ຫ້ວຍຊາຍ</div>
                <div className='total right'>{hox}</div>
                </div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">stat_0</span></div>
                <div className='detail left'>05.ອຸດົມໄຊ</div>
                <div className='total right'>{odx}</div>
                </div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">stat_0</span></div>
                <div className='detail left'>06.ຫຼວງພະບາງ</div>
                <div className='total right'>{lpb}</div>
                </div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">stat_0</span></div>
                <div className='detail left'>08.ຫົວພັນ</div>
                <div className='total right'>{san }</div>
                </div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">stat_0</span></div>
                <div className='detail left'>09.ຊຽງຂວາງ
                </div>
                <div className='total right'>{xkh}</div>
                </div>
                
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">stat_0</span></div>
                <div className='detail left'>ໜ່ວຍຕົ້ນເຜີ້ງ</div>
                <div className='total right'>{thx}</div>
                </div>
            </div>
            <div className='item-out'>
            <div className='title'><label>ຍຸດທະສາດ/ທົ່ວໄປ</label></div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">star_half</span></div>
                <div className='detail left'>ລູກຄ້າຍຸດທະສາດ</div>
                <div className='total right'>{vip}</div>
                </div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">groups</span></div>
                <div className='detail left'>ລູກຄ້າທົ່ວໄປ</div>
                <div className='total right'>{novip}</div>
                </div>  
            </div>
            <div className='item-out'>
            <div className='title'><label>ເກດຄວາມຄົບຖ້ວນຂອງເອກະສານເປີດບັນຊີ</label></div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">inventory</span></div>
                <div className='detail left'>ເກດ A</div>
                <div className='total right'>{doca}</div>
                </div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">inventory</span></div>
                <div className='detail left'>ເກດ B</div>
                <div className='total right'>{docb}</div>
                </div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">inventory</span></div>
                <div className='detail left'>ເກດ C</div>
                <div className='total right'>{docc}</div>
                </div>
                <div className='item-in'></div>
            </div>
            <div className='item-out'>
            <div className='title'><label>ຈັດລຳດັບຄວາມສ່ຽງ</label></div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">inventory</span></div>
                <div className='detail left'>LOW</div> 
                <div className='total right'>{risklow}</div>
                </div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">inventory</span></div>
                <div className='detail left'>MEDIUM</div>
                <div className='total right'>{riskmedium}</div>
                </div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">inventory</span></div>
                <div className='detail left'>HIGH</div> 
                <div className='total right'>{riskhigh}</div>
                </div>
                <div className='item-in'></div>
            </div>
            <div className='item-out'>
            <div className='title'><label>ບັນຊີຍອດ 0</label></div>
                <div className='item-in'>
                <div className='icon'><span class="material-symbols-outlined">counter_0</span></div>
                <div className='detail left'>ບັນຊີຍອດ 0</div> 
                <div className='total right'>{zerobal}</div>
                </div>
                <div className='item-in'></div>
            </div>
            </div>
        </div>
    )

}
export default Allacc;