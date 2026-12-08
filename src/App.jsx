// import React from 'react';
import { useState } from "react";
import SeatGrid from "./components/SeatGrid.jsx";
function App() {
  const [seats]=useState(
    Array.from({length:12},(_,i)=>
    ({
      id:i+1,
      status:"Available",
      timeLeft:0,
    }))
  );
  return (

    <div>
      <h1>Bus Seat Booking</h1>
      <SeatGrid seats={seats}/>
    </div>
  );
}

export default App;
