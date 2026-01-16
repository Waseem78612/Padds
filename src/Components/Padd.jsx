import React from "react";

export default function Padd({ padd, on, handleClicked, id }) {
  return (
    <div>
      <button
        style={{
          backgroundColor: on ? padd.color || "#222222" : "black",
          color: on ? "black" : "white",
          height: "100px",
          width: "100px",
          cursor: "pointer",
        }}
        onClick={() => handleClicked(id)}
        className={on ? "on" : ""}
      >
        {on ? "ON" : "OFF"}
      </button>
    </div>
  );
}
