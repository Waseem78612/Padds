import { useState } from "react";
import "./App.css";
import paddData from "./padd";
import Padd from "./Components/Padd";

function App({ darkmode }) {
  const [padds, setPadds] = useState(paddData);

  function handleClicked(id) {
    setPadds((prevPadds) => {
      return prevPadds.map((padd) => {
        return padd.id === id ? { ...padd, on: !padd.on } : padd;
      });
    });
  }

  const paddItems = padds.map((padd) => (
    <Padd
      key={padd.id}
      padd={padd}
      darkmode={darkmode}
      on={padd.on}
      id={padd.id}
      handleClicked={handleClicked}
    />
  ));

  return (
    <>
      <header style={{ textAlign: "center", color: "white" }}>
        <h1>Color Padds</h1>
      </header>
      <div
        className="paddContainer"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        {paddItems}
      </div>
    </>
  );
}

export default App;
