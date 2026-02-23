import React, { memo, useMemo } from "react";
import { MdShoppingCart } from "react-icons/md";
import { useCart } from "../hooks/CartContext";
import "./cartbar.css"
/* same discount logic */
const getDiscount = q => (q >= 5 ? 0.5 : q ? 0.2 : 0);

/* same DATA source (must match your product data source) */
const DATA = new Array(10).fill(0).map((_, i) => ({
  id: i,
  mrp: 100
}));

const CartBar = memo(({ onBuy,paymentPage }) => {
  const { cart } = useCart();

  const totals = useMemo(() => {
    let items = 0,
      mrpTotal = 0,
      final = 0;

    Object.entries(cart).forEach(([id, qty]) => {
      const p = DATA[id];
      if (!p) return;

      const mrp = p.mrp * qty;
      const price = mrp * (1 - getDiscount(qty));

      items += qty;
      mrpTotal += mrp;
      final += price;
    });

    return {
      items,
      mrpTotal: Math.round(mrpTotal),
      discount: Math.round(mrpTotal - final),
      final: Math.round(final)
    };
  }, [cart]);

  if (!totals.items) return null;

  return (
    <div className={paymentPage?"cartBar-payment":"cartBar"}>
      <div className="leftCart">
        <div className="cartIcon">
          <MdShoppingCart />
        </div>

        <div>
          <div style={{ fontWeight: 300, fontSize: 10 }}>
            {totals.items} items
          </div>

          <h5>₹ {totals.final}</h5>

          <div style={{ fontSize: 10, opacity: 0.75, fontWeight: 450 }}>
            MRP{" "}
            <span style={{ textDecoration: "line-through" }}>
              ₹{totals.mrpTotal}
            </span>{" "}
            • Saved ₹{totals.discount}
          </div>
        </div>
      </div>

      <button onClick={onBuy}>{paymentPage ?"Place Order": "Buy Now"}</button>
    </div>
  );
});

export default CartBar;