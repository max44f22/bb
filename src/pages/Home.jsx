// // Home.jsx
// import React, { useState, useEffect, useMemo, useCallback, memo } from "react";
// import "./home.css";
// import logo from "../assets/logo.jpg";
// import Footer from "../components/Footer";
// import { CgProfile } from "react-icons/cg";
// import { FiSearch } from "react-icons/fi";
// import { FaMicrophone } from "react-icons/fa";
// import { FaHeart } from "react-icons/fa";
// import { IoTimer } from "react-icons/io5";
// import FoodIcon from "../components/FoodIcon";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../hooks/CartContext";
// import CartBar from "../components/CartBar";

// const DATA = new Array(10).fill(0).map((_, i) => ({
//   id: i,
//   name: "Tata Salt Tata Salt Tata Salt Tata Salt Tata Salt Tata Salt Tata Sal Tata Sal Tata Sal Tata Sal Tata Sal",
//   qtyorsize: ["500gm", "Pack"],
//   mrp: 100,
//   img: "https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=720/da/cms-assets/cms/product/32305cec-d574-4bf4-b64e-203e83021d10.png",
//   veg: "brown"
// }));

// const getDiscount = q => (q >= 5 ? 0.5 : q ? 0.2 : 0);

// const useQty = (setQty, id, qty) => {
//   const add = useCallback(e => { e.stopPropagation(); setQty(id, 5); }, [id, setQty]);
//   const inc = useCallback(e => { e.stopPropagation(); qty < 5 && setQty(id, qty + 1); }, [qty, id, setQty]);
//   const dec = useCallback(e => { e.stopPropagation(); setQty(id, qty - 1); }, [qty, id, setQty]);
//   return { add, inc, dec };
// };

// const Stack = memo(({ src, count }) => (
//   <div className="stackWrap">
//     {Array.from({ length: count }).map((_, i) => {
//       const c = i - (count - 1) / 2;
//       return (
//         <img
//           key={i}
//           src={src}
//           className="stackImg"
//           style={{ "--i": c }}
//           alt=""
//         />
//       );
//     })}
//   </div>
// ));

// const QtyControl = memo(({ qty, onAdd, onInc, onDec }) => {
//   if (!qty) return <button className="addbutton" onClick={onAdd}>ADD</button>;
//   return (
//     <div className="qtyBox">
//       <button onClick={onDec}>-</button>
//       <span>{qty}</span>
//       <button onClick={onInc}>+</button>
//     </div>
//   );
// });

// const Card = memo(({ p, qty, setQty, fav, toggleFav, }) => {
//   const navigate = useNavigate();
//   const baseCount = qty || 5;
//   const discount = getDiscount(baseCount);
//   const percent = Math.round(discount * 100);
//   const mrpTotal = p.mrp * baseCount;
//   const final = Math.round(mrpTotal * (1 - discount));
//   const perPiece = Math.round(final / baseCount);
//   const { add, inc, dec } = useQty(setQty, p.id, qty);


//   const handleNavigate=()=>{
    
//    navigate(`/product/${p.id}`)
//   }
 

//   return (
//     <div className="card" onClick={handleNavigate}>
//       <FaHeart
//         className="favicon"
//         color={fav ? "red" : "white"}
//         fill={fav ? "red" : "lightgrey"}
//         onClick={e => { e.stopPropagation(); toggleFav(); }}
//         size={12}
//       />

//       <Stack src={p.img} count={baseCount} />

//       <QtyControl qty={qty} onAdd={add} onInc={inc} onDec={dec} />

//       <div className="meta">
//         <div className="sizes">
//           {p.veg && <FoodIcon color={p.veg} size={15} />}
//           {p.qtyorsize.map((s, i) => <span key={i}>{s}</span>)}
//         </div>

//         <div className="pname">{p.name}</div>

//         <div className="offcontainer">
//           <div className="time">
//             <IoTimer color="#0a8f2f" />
//             <span>10 MINS</span>
//           </div>
//           <div className="off">{percent}% OFF</div>
//         </div>

//         <div className="price">
//           ₹{final}
//           <span>MRP <s>₹{mrpTotal}</s></span>
//         </div>

//         <div style={{ fontSize: 11, fontWeight: 600, color: "#666", marginTop: "-4px" }}>
//           ₹{perPiece} / piece
//         </div>
//       </div>
//     </div>
//   );
// });



// //   return (
// //     <div className="cartBar">
// //       <div className="leftCart">
// //         <div className="cartIcon"><MdShoppingCart /></div>
// //         <div>
// //           <div style={{ fontWeight: 300, fontSize: "10px" }}>{items} items</div>
// //           <h5>₹ {final} <span></span></h5>
// //           <div style={{ fontSize: 10, opacity: .75, fontWeight: 450 }}>
// //             MRP <span style={{ textDecoration: "line-through" }}> ₹{mrpTotal}</span> • Saved ₹{discount}
// //           </div>
// //         </div>
// //       </div>
// //       <button>Buy Now</button>
// //     </div>
// //   );
// // });

// export default function Home({}) {
//   const words = ["Books", "Fruits", "Snacks", "Drinks", "Groceries"];
//   const [index, setIndex] = useState(0);
//   const [fav, setFav] = useState({});
//   const {cart,setCart}=useCart()
//   const navigate=useNavigate()
  

//   useEffect(() => {
//     const id = setInterval(() => setIndex(i => (i + 1) % words.length), 2000);
//     return () => clearInterval(id);
//   }, []);

//   const setQty = useCallback((id, value) => {
//     setCart(c => {
//       const v = Math.max(0, value);
//       if (!v) {
//         const copy = { ...c };
//         delete copy[id];
//         return copy;
//       }
//       return { ...c, [id]: v };
//     });
//   }, []);

//   const toggleFav = useCallback(id => {
//     setFav(f => ({ ...f, [id]: !f[id] }));
//   }, []);

//   const totals = useMemo(() => {
//     let items = 0, mrpTotal = 0, final = 0;
//     Object.entries(cart).forEach(([id, qty]) => {
//       const p = DATA[id];
//       const mrp = p.mrp * qty;
//       const price = mrp * (1 - getDiscount(qty));
//       items += qty;
//       mrpTotal += mrp;
//       final += price;
//     });
//     return {
//       items,
//       mrpTotal: Math.round(mrpTotal),
//       discount: Math.round(mrpTotal - final),
//       final: Math.round(final)
//     };
//   }, [cart]);

//   return (
//     <div className="app">
//       <div className="header">
//         <div className="headerTop">
//           <img src={logo} alt="" width={90} />
//           <CgProfile size={24} />
//         </div>

//         <div className="addressRow">
//           <div>
//             <div className="home">Delivering in 10 Mins</div>
//             <div className="address">to your doorstep</div>
//           </div>
//         </div>

//         <div className="search">
//           <FiSearch size={14} />
//           <input placeholder={`Search "${words[index]}"`} />
//           <FaMicrophone size={14} />
//         </div>
//       </div>

//       <div className="section">
//         <div className="productRow">
//           {DATA.map(p => (
//             <Card
//               key={p.id}
//               p={p}
//               qty={cart[p.id] || 0}
//               setQty={setQty}
//               fav={fav[p.id]}
//               toggleFav={() => toggleFav(p.id)}
//             />
//           ))}
//         </div>
//       </div>

//       <Footer />

//       <CartBar onBuy={()=>navigate("/checkout")} />

     
//     </div>
//   );
// }

import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
  memo,
  useRef
} from "react";
import "./home.css";
import logo from "../assets/logo.jpg";
import Footer from "../components/Footer";
import { CgProfile } from "react-icons/cg";
import { FiSearch } from "react-icons/fi";
import { FaMicrophone, FaHeart } from "react-icons/fa";
import { IoTimer } from "react-icons/io5";
import FoodIcon from "../components/FoodIcon";
import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/CartContext";
import CartBar from "../components/CartBar";

/* ---------------- CONFIG ---------------- */

const PAGE_SIZE = 4;
const API_URL = "https://devxilll.yzz.me/backend/products.php";

/* ---------------- HELPERS ---------------- */

const getDiscount = q => (q >= 5 ? 0.5 : q ? 0.2 : 0);

/* ---------------- SKELETON ---------------- */

const SkeletonCard = () => (
  <div className="card skeleton">
    <div className="skeleton-img" />
    <div className="skeleton-line w80" />
    <div className="skeleton-line w60" />
    <div className="skeleton-line w40" />
  </div>
);

/* ---------------- STACK ---------------- */

const Stack = memo(({ images, count }) => (
  <div className="stackWrap">
    {Array.from({ length: count }).map((_, i) => {
      const c = i - (count - 1) / 2;
      return (
        <img
          key={i}
          src={images[0]}
          className="stackImg"
          style={{ "--i": c }}
          alt=""
          loading="lazy"
        />
      );
    })}
  </div>
));

/* ---------------- QTY CONTROL ---------------- */

const QtyControl = memo(({ qty, onAdd, onInc, onDec }) => {
  if (!qty) return <button className="addbutton" onClick={onAdd}>ADD</button>;
  return (
    <div className="qtyBox">
      <button onClick={onDec}>-</button>
      <span>{qty}</span>
      <button onClick={onInc}>+</button>
    </div>
  );
});

/* ---------------- CARD ---------------- */

const Card = memo(({ p, qty, setQty, fav, toggleFav }) => {
  const navigate = useNavigate();

  const baseCount = qty || 5;
  const discount = getDiscount(baseCount);
  const percent = Math.round(discount * 100);
  const mrpTotal = p.mrp * baseCount;
  const final = Math.round(mrpTotal * (1 - discount));
  const perPiece = Math.round(final / baseCount);

  const add = e => { e.stopPropagation(); setQty(p.id, 5); };
  const inc = e => { e.stopPropagation(); qty < 5 && setQty(p.id, qty + 1); };
  const dec = e => { e.stopPropagation(); setQty(p.id, qty - 1); };

  return (
    <div className="card" onClick={() => navigate(`/product/${p.id}`)}>
      <FaHeart
        className="favicon"
        color={fav ? "red" : "white"}
        fill={fav ? "red" : "lightgrey"}
        onClick={e => { e.stopPropagation(); toggleFav(p.id); }}
        size={12}
      />

      <Stack images={p.images} count={baseCount} />

      <QtyControl qty={qty} onAdd={add} onInc={inc} onDec={dec} />

      <div className="meta">
        <div className="sizes">
          {p.type && <FoodIcon color={p.type} size={15} />}
          {p.sizes.map((s, i) => <span key={i}>{s}</span>)}
        </div>

        <div className="pname">{p.name}</div>

        <div className="offcontainer">
          <div className="time">
            <IoTimer color="#0a8f2f" />
            <span>10 MINS</span>
          </div>
          <div className="off">{percent}% OFF</div>
        </div>

        <div className="price">
          ₹{final}
          <span>MRP <s>₹{mrpTotal}</s></span>
        </div>

        <div className="perpiece">₹{perPiece} / piece</div>
      </div>
    </div>
  );
});

/* ---------------- HOME ---------------- */

export default function Home() {
  const words = ["Books", "Fruits", "Snacks", "Drinks", "Groceries"];
  const [index, setIndex] = useState(0);

  const [products, setProducts] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [fav, setFav] = useState({});
  const observer = useRef();

  const { cart, setCart } = useCart();
  const navigate = useNavigate();

    useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % words.length), 2000);
    return () => clearInterval(id);
  }, []);

  /* -------- FETCH PRODUCTS -------- */

  const fetchProducts = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const res = await fetch(
        `${API_URL}?limit=${PAGE_SIZE}&offset=${offset}`,
        { cache: "no-store" }
      );
      const json = await res.json();

      if (!json.products || json.products.length === 0) {
        setHasMore(false);
      } else {
        setProducts(p => [...p, ...json.products]);
        setOffset(o => o + PAGE_SIZE);
      }
    } catch (e) {
      console.error("Fetch error", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  /* -------- INFINITE SCROLL -------- */

  const lastRef = useCallback(node => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) fetchProducts();
    });

    if (node) observer.current.observe(node);
  }, [loading]);

  /* -------- CART LOGIC -------- */

  const setQty = useCallback((id, value) => {
    setCart(c => {
      const v = Math.max(0, Math.min(5, value));
      if (!v) {
        const copy = { ...c };
        delete copy[id];
        return copy;
      }
      return { ...c, [id]: v };
    });
  }, []);

  const toggleFav = id =>
    setFav(f => ({ ...f, [id]: !f[id] }));

  /* -------- TOTALS -------- */

  const totals = useMemo(() => {
    let items = 0, mrpTotal = 0, final = 0;
    Object.entries(cart).forEach(([id, qty]) => {
      const p = products.find(x => x.id === +id);
      if (!p) return;
      const mrp = p.mrp * qty;
      const price = mrp * (1 - getDiscount(qty));
      items += qty;
      mrpTotal += mrp;
      final += price;
    });
    return { items, final: Math.round(final) };
  }, [cart, products]);

  /* -------- UI -------- */

  return (
    <div className="app">
      <div className="header">
         <div className="headerTop">
           <img src={logo} alt="" width={90} />
           <CgProfile size={24} />
         </div>

         <div className="addressRow">
           <div>
             <div className="home">Delivering in 10 Mins</div>
             <div className="address">to your doorstep</div>
           </div>
         </div>

         <div className="search">
<FiSearch size={14} />
           <input placeholder={`Search "${words[index]}"`} />
           <FaMicrophone size={14} />
</div>
      </div>
      <div className="section">
        <div className="productRow">
          {products.map((p, i) => (
            <div key={p.id} ref={i === products.length - 1 ? lastRef : null}>
              <Card
                p={p}
                qty={cart[p.id] || 0}
                setQty={setQty}
                fav={fav[p.id]}
                toggleFav={toggleFav}
              />
            </div>
          ))}

          {loading && Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </div>

      <Footer />
      {!!totals.items && (
        <CartBar onBuy={() => navigate("/checkout")} />
      )}
    </div>
  );
}