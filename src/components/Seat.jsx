//import React from 'react'

function Seat({seat}) {
  return (
    <div className="bg-green-100 border-2 border-green-400 p-5 rounded-xl">
      <h2>Seat {seat.id}</h2>
      <p>{seat.status}</p>
    </div>
  )
}
export default Seat;
