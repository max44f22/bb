import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import "./productPage.css";
import { FaRegHeart } from "react-icons/fa";
import { IoTimer } from "react-icons/io5";
import { FiSearch } from "react-icons/fi";
import { FaChevronDown } from "react-icons/fa6";
import { PiExportBold } from "react-icons/pi";
import FoodIcon from "../components/FoodIcon";
import { MdShoppingCart } from "react-icons/md";
import Footer from "../components/Footer";
import { useNavigate, useParams } from "react-router-dom";
import CartBar from "../components/CartBar";
import { useCart } from "../hooks/CartContext";

/* same product dataset logic as home */
const DATA = new Array(10).fill(0).map((_, i) => ({
  id: i,
  name: "Tata Salt Tata Salt Tata Salt Tata Salt Tata Salt Tata Salt Tata Sal Tata Sal Tata Sal Tata Sal Tata Sal",
  qtyorsize: ["500gm", "Pack"],
  mrp: 100,
  veg: "brown"
}));

/* same discount logic */
const getDiscount = q => (q >= 5 ? 0.5 : q ? 0.2 : 0);

/* images */
const IMAGES = [
  "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/da/cms-assets/cms/product/32305cec-d574-4bf4-b64e-203e83021d10.png",
  "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/da/cms-assets/cms/product/8d7f3901-6a41-48fe-8dab-8f7051f3b952.png",
  "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/da/cms-assets/cms/product/32305cec-d574-4bf4-b64e-203e83021d10.png"
];

export default function ProductPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const pid = Number(id);

  const { cart, setCart } = useCart();

  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);

  const product = DATA[pid];
  const qty = cart[pid] || 0;

  /* carousel */
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setIndex(i => (i + 1) % IMAGES.length);
    }, 3000);
    return () => clearInterval(timerRef.current);
  }, []);

  /* qty logic same as home */
  const setQty = useCallback(
    value => {
      setCart(c => {
        const v = Math.max(0, value);
        if (!v) {
          const copy = { ...c };
          delete copy[pid];
          return copy;
        }
        return { ...c, [pid]: v };
      });
    },
    [pid, setCart]
  );

  const add = () => setQty(5);
  const inc = () => qty < 5 && setQty(qty + 1);
  const dec = () => setQty(qty - 1);

  /* pricing logic same as home */
  const priceData = useMemo(() => {
    const base = qty || 5;
    const discount = getDiscount(base);
    const percent = Math.round(discount * 100);
    const mrpTotal = product.mrp * base;
    const final = Math.round(mrpTotal * (1 - discount));
    const perPiece = Math.round(final / base);

    return { base, percent, mrpTotal, final, perPiece };
  }, [qty, product]);

  if (!product) return null;

  return (
    <main className="pgp-page">
      
      {/* IMAGE SECTION */}
      <section className="pgp-carousel">
        <div className="pgp-icons">
          <div onClick={() => navigate(-1)}><FaChevronDown/></div>
          <div><FaRegHeart/><FiSearch/><PiExportBold/></div>
        </div>

        <img
          src={IMAGES[index]}
          alt="product"
          className="pgp-img"
        />

        <div className="pgp-dots">
          {IMAGES.map((_, i) => (
            <span key={i} className={i === index ? "active" : ""}/>
          ))}
        </div>
      </section>

      {/* INFO CARD */}
      <section className="pgp-card">

        <div className="pgp-offcontainer">
          <div className="pgp-time">
            <IoTimer color="#0a8f2f" size={15}/>
            <span>10 MINS</span>
          </div>

          <FoodIcon color={product.veg} size={14}/>
        </div>

        <h4 className="pgp-title">{product.name}</h4>

        <p className="pgp-stock">
          Pack of 5: 50% OFF | Less than 5: 20% OFF
        </p>

        <div className="pgp-priceRow">

          <div>
            <div className="pgp-price">
              ₹{priceData.final}
              <span>MRP <s>₹{priceData.mrpTotal}</s></span>
            </div>

            <div style={{ fontSize: 11, fontWeight: 600, color: "#666", marginTop:"-4px" }}>
              ₹{priceData.perPiece} / piece
            </div>
          </div>

          {/* SAME BUTTON LOGIC AS HOME */}
          {!qty ? (
            <button className="pgp-cart" onClick={add}>
              <MdShoppingCart size={13}/>
              <span>ADD</span>
            </button>
          ) : (
            <div className="pgp-qtyBox">
              <button onClick={dec}>-</button>
              <span>{qty}</span>
              <button onClick={inc}>+</button>
            </div>
          )}

        </div>
      </section>

      <CartBar onBuy={() => navigate("/checkout")} />
      <Footer/>
    </main>
  );
}