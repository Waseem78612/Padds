import { useState } from "react";
import "./App.css";
import paddData from "./padd";

function App() {
  const [padds, setPadds] = useState(paddData);
  const paddItems = padds.map((padd) => (
    <button key={padd.id} style={{ width: "100px", height: "100px" }}></button>
  ));
  return (
    <>
      <div className="paddContainer">{paddItems}</div>
    </>
  );
}

export default App;
