// import Seat from "./Seat.jsx"
// //import React from 'react'

// function SeatGrid({seats}) {
//     const seats = Array.from({ length: 12 }, (_, index) => ({
//         id: index + 1,
//         status: "available",
//         timeLeft: 0,
//     }))
//     return (
//         <div className="grid grid-cols-3 gap-4">
//             {seats.map((Seat) => (
//                     <Seat key={Seat.id} 
//                         seat={Seat} />
//                 ))}
//         </div>
//     )
// }

// export default SeatGrid;





import Seat from "./Seat.jsx";

function SeatGrid({ seats = [], onSelectSeat }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {seats.map((seat) => (
        <Seat
          key={seat.id}
          seat={seat}
          onSelect={onSelectSeat ? () => onSelectSeat(seat.id) : undefined}
        />
      ))}
    </div>
  );
}

export default SeatGrid;