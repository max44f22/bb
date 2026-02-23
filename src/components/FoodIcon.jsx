import React from "react";

export default function FoodIcon({ color = "green", size = 20 }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        border: `1px solid ${color}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 4
      }}
    >
      <div
        style={{
          width: size / 2,
          height: size / 2,
          background: color,
          borderRadius: "50%"
        }}
      />
    </div>
  );
}
