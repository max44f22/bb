import { useState } from "react";
import "./address.css";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

const STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa",
  "Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala",
  "Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland",
  "Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura",
  "Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh"
];

export default function Address(){

  const navigate = useNavigate();

  const [form,setForm] = useState({
    name:"",
    phone:"",
    pincode:"",
    city:"",
    state:"",
    address:"",
  });

  const [errors,setErrors] = useState({});

  /* number-only handler */
  const onlyNumber=(value,max)=>{
    return value.replace(/\D/g,"").slice(0,max);
  };

  const handleChange=e=>{
    const {name,value}=e.target;

    if(name==="phone")
      return setForm({...form,phone:onlyNumber(value,10)});

    if(name==="pincode")
      return setForm({...form,pincode:onlyNumber(value,6)});

    setForm({...form,[name]:value});
  };

  const validate=()=>{
    const e={};

    if(!form.name.trim()) e.name="Required";
    if(form.phone.length!==10) e.phone="Enter valid number";
    if(form.pincode.length!==6) e.pincode="Invalid pincode";
    if(!form.city.trim()) e.city="Required";
    if(!form.state) e.state="Select state";
    if(!form.address.trim()) e.address="Required";

    setErrors(e);
    return Object.keys(e).length===0;
  };

  const submit=e=>{
    e.preventDefault();
    if(validate()){
      console.log("Saved Address",form);
      navigate("/payments");
    }
  };

  return(
    <div className="address-page">

      {/* HEADER */}
      <header className="address-header">
        <div className="address-back" onClick={()=>navigate(-1)}>
          <FaArrowLeft/>
        </div>
        <h3>Add Address</h3>
        <div style={{width:30}}/>
      </header>

      {/* FORM */}
      <form className="address-card" onSubmit={submit}>

        <Field label="Full Name" name="name" {...{form,errors,handleChange}}/>

        <Field label="Mobile Number" name="phone" {...{form,errors,handleChange}}/>

        <Field label="Pincode" name="pincode" {...{form,errors,handleChange}}/>

        {/* CITY + STATE */}
        <div className="address-row2">

          <Field label="City" name="city" {...{form,errors,handleChange}}/>

          <div className="address-field">
            <label>State</label>
            <select
              name="state"
              value={form.state}
              onChange={handleChange}
              className="address-select"
            >
              <option value="">Select</option>
              {STATES.map(s=>(
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {errors.state && <span className="address-error">{errors.state}</span>}
          </div>

        </div>

        <Field label="Full Address" name="address" textarea {...{form,errors,handleChange}}/>

        <button className="address-saveBtn">Save Address</button>
      </form>
      <Footer/>
    
    </div>
  );
}

/* reusable field */
function Field({label,name,form,errors,handleChange,textarea}){

  return(
    <div className="address-field">
      <label>{label}</label>

      {textarea ? (
        <textarea
          name={name}
          value={form[name]}
          onChange={handleChange}
        />
      ):(
        <input
          name={name}
          value={form[name]}
          onChange={handleChange}
        />
      )}

      {errors[name] && <span className="address-error">{errors[name]}</span>}
    </div>
  );
}