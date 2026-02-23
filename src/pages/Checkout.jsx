import "./checkout.css";
import { FaArrowLeft } from "react-icons/fa";
import { FiShare2 } from "react-icons/fi";
import { IoTimer } from "react-icons/io5";
import CartBar from "../components/CartBar";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import { useCart } from "../hooks/CartContext";
import { useMemo, useCallback, useEffect } from "react";

/* SAME DATA SOURCE AS HOME */
const DATA = new Array(10).fill(0).map((_, i) => ({
  id: i,
  name: "Tata Salt Tata Salt Tata Salt Tata Salt Tata Salt Tata Salt",
  size: "500gm",
  mrp: 100,
  img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/da/cms-assets/cms/product/32305cec-d574-4bf4-b64e-203e83021d10.png"
}));

/* SAME DISCOUNT LOGIC */
const getDiscount = q => (q >= 5 ? 0.5 : q ? 0.2 : 0);

export default function Checkout(){

  const navigate = useNavigate();
  const { cart, setCart } = useCart();

  /* quantity update — SAME AS HOME */
  const setQty = useCallback((id,value)=>{
    setCart(c=>{
      const v=Math.max(0,value);
      if(!v){
        const copy={...c};
        delete copy[id];
        return copy;
      }
      return {...c,[id]:v};
    });
  },[setCart]);

  const inc=id=> setQty(id,(cart[id]||0)+1);
  const dec=id=> setQty(id,(cart[id]||0)-1);

  /* cart products only */
  const items = Object.keys(cart).map(id=>{
    const p = DATA[id];
    const qty = cart[id];

    const mrpTotal = p.mrp * qty;
    const discount = getDiscount(qty);
    const final = Math.round(mrpTotal*(1-discount));

    return {
      ...p,
      qty,
      mrpTotal,
      final,
      percent: Math.round(discount*100)
    };
  });

  /* totals */
  const totals = useMemo(()=>{
    let items=0,mrp=0,final=0;

    Object.entries(cart).forEach(([id,qty])=>{
      const p=DATA[id];
      const m=p.mrp*qty;
      const f=m*(1-getDiscount(qty));
      items+=qty;
      mrp+=m;
      final+=f;
    });

    return{
      items,
      mrpTotal:Math.round(mrp),
      final:Math.round(final),
      discount:Math.round(mrp-final)
    };
  },[cart]);

  useEffect(()=>{
  if(Object.keys(cart).length===0){
    navigate("/");
  }
},[cart,navigate]);

  return (
    <div className="chkt-checkout">

      {/* HEADER */}
      <header className="chkt-checkout-header">
        <div className="chkt-back" onClick={()=>navigate(-1)}>
          <FaArrowLeft/>
        </div>
        <h3>Checkout</h3>
        <div className="chkt-share"><FiShare2/> Share</div>
      </header>

      {/* DELIVERY */}
      <div className="chkt-deliveryCard">
        <div className="chkt-clock"><IoTimer/></div>
        <div>
          <h4>Free delivery in 10 minutes</h4>
          <p>Shipment of {totals.items} items</p>
        </div>
      </div>

      {/* ITEMS */}
      <div className="chkt-itemsBox">

        {items.map(item=>(
          <div key={item.id} className="chkt-itemRow">

            <img src={item.img} className="chkt-itemImg"/>

            <div className="chkt-info">
              <h6>{item.name}</h6>
              <span className="chkt-size">
                {item.size} (Pack of {item.qty})
              </span>

              {/* REMOVE ITEM */}
              <div
                className="chkt-wishlist"
                onClick={()=>setQty(item.id,0)}
              >
                Move to wishlist
              </div>
            </div>

            <div className="chkt-qtypriceContainer">

              {/* QTY CONTROLS */}
              <div className="chkt-qtyBox">
                <button onClick={()=>dec(item.id)}>-</button>
                <span>{item.qty}</span>
                <button onClick={()=>{cart[item.id] < 5 && inc(item.id)}}>+</button>
              </div>

              {/* PRICE */}
              <div className="chkt-price">
                <div className="chkt-mrp">₹{item.mrpTotal}</div>
                <div className="chkt-final">₹{item.final}</div>
              </div>

              <div className="chkt-off">{item.percent}% OFF</div>
            </div>

          </div>
        ))}

      </div>

      {/* CART BAR */}
      <CartBar onBuy={()=>navigate("/address")}/>

      <Footer/>
    </div>
  );
}