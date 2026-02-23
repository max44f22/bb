import "./payment.css";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Footer from "../components/Footer";
import CartBar from "../components/CartBar";
import phonepeLogo from "../assets/phonepe.webp"
import gpayLogo from "../assets/gpay.webp"
import paytmLogo from "../assets/paytm.webp"
import bhimupiLogo from "../assets/bhim.webp"
import logo from "../assets/logo.jpg"

const METHODS = [
  {
    id:"phonepe",
    name:"PhonePe",
    link:"https://www.phonepe.com/pay",
    logo:phonepeLogo
  },
  {
    id:"gpay",
    name:"Google Pay",
    link:"https://pay.google.com/",
    logo:gpayLogo
  },
  {
    id:"paytm",
    name:"Paytm",
    link:"https://paytm.com/",
    logo:paytmLogo
  },
  {
    id:"bhim",
    name:"BHIM UPI",
    link:"https://www.bhimupi.org.in/",
    logo:bhimupiLogo
  }
];

export default function Payment(){

  const navigate = useNavigate();
  const [selected,setSelected] = useState("phonepe");

  const current = METHODS.find(m=>m.id===selected);

  return (
    <div className="pay-page">
   
      {/* HEADER */}
       
      <header className="pay-header">
        <div className="pay-back" onClick={()=>navigate(-1)}>
          <FaArrowLeft/>
        </div>
        <h3>Select Payment Method</h3>
        <div style={{width:30}}/>

      </header>
<div style={{
  display: 'flex',
  alignItems: 'center',
  height: '80px',
  background: "linear-gradient(180deg, #FEE140 0%, #FEE140 70%, #fff 100%)",
  color: 'black',
  padding: '0 20px',
  fontFamily: 'Arial, sans-serif',
  gap: '15px',
}}>
  <img 
    src={logo}
    alt="Blinkit Logo" 
    style={{ height: '32px', width: 'auto' }}
  />
  <span style={{ fontSize: '15px' }}>
    Get groceries in 10 mins!  <strong>Shop Now →</strong>
  </span>
</div>
      {/* METHODS */}
      <div className="pay-list">
        {METHODS.map(method=>(
          <label
            key={method.id}
            className={`pay-card ${selected===method.id?"active":""}`}
          >
            <div className="pay-left">
              <img src={method.logo} alt="" />
              <span>{method.name}</span>
            </div>

            <input
              type="radio"
              checked={selected===method.id}
              onChange={()=>setSelected(method.id)}
            />
          </label>
        ))}
      </div>

      {/* PAY BUTTON */}
      <CartBar onBuy={()=>window.location.href=current.link} paymentPage={true}/>
     

      <Footer/>
    </div>
  );
}