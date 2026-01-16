import React from "react";

export default function Padd({ padd, on, handleClicked, id }) {
  let label = "";
  let gifUrl = "";

  // Switch statement to handle different hardware types
  switch (id) {
    case 1:
      label = "Fan";
      gifUrl =
        "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExYm43YzlhdDd6cDN5M2p5ZjF6YXduZDJvNDExa3o1YmQzM2N3YnAwMCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/J3APAdlm8HY0v6E7Ie/giphy.gif";
      break;
    case 2:
      label = "Light";
      gifUrl =
        "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMXd4YnI3cTFtOHBwODlqMjY5azM4czVzb3g2OTh1b2w0amN3bGg4OCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l2JebisijdzVL2Cqs/giphy.gif";
      break;
    case 3:
      label = "AC";
      gifUrl =
        "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExNmN6eXN6eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4JmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/3o7TKMGpxxcaat969O/giphy.gif";
      break;
    default:
      label = on ? "ON" : "OFF";
      gifUrl = "";
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        margin: "15px",
        minWidth: "120px",
      }}
    >
      <button
        style={{
          backgroundColor: on ? padd.color || "#222222" : "black",
          color: on ? "black" : "white",
          height: "100px",
          width: "100px",
          cursor: "pointer",
          borderRadius: "12px",
          border: "none",
          fontWeight: "bold",
          transition: "0.2s",
        }}
        onClick={() => handleClicked(id)}
      >
        {label}
      </button>

      {/* Gif Display Area */}
      <div style={{ height: "110px", marginTop: "10px" }}>
        {on && gifUrl && (
          <img
            src={gifUrl}
            alt={label}
            style={{
              width: "100px",
              height: "100px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />
        )}
      </div>
    </div>
  );
}
