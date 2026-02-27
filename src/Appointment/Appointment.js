// import { useState } from "react";

// function Appointment() {
//   const [patientName, setPatientName] = useState("");
//   const [doctor, setDoctor] = useState("");
//   const [date, setDate] = useState("");
//   const [time, setTime] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const booking = {
//       patientName,
//       doctor,
//       date,
//       time
//     };

//     console.log("Appointment Booked:", booking);
//     alert("Appointment booked successfully!");
//   };

//   return (
//     <div style={{ width: "350px", margin: "40px auto" }}>
//       <h2>Book Appointment</h2>

//       <form onSubmit={handleSubmit}>
//         <label>Patient Name</label><br />
//         <input 
//           type="text"
//           value={patientName}
//           onChange={(e) => setPatientName(e.target.value)}
//         /><br /><br />

//         <label>Select Doctor</label><br />
//         <select value={doctor} onChange={(e) => setDoctor(e.target.value)}>
//           <option value="">Choose Doctor</option>
//           <option value="Dr.Mythili">Dr.Mythili</option>
//           <option value="Dr.Ravi kumar">Dr.Ravi kumar</option>
//           <option value="Dr.Sharmila">Dr.Sharmila</option>
//         </select><br /><br />

//         <label>Date</label><br />
//         <input 
//           type="date"
//           value={date}
//           onChange={(e) => setDate(e.target.value)}
//         /><br /><br />

//         <label>Time</label><br />
//         <input 
//           type="time"
//           value={time}
//           onChange={(e) => setTime(e.target.value)}
//         /><br /><br />

//         <button type="submit">Book Appointment</button>
//       </form>
//     </div>
//   );
// }

// export default Appointment;




function Appointment() {
  return (
    <div>
      <h2>Appointment Page</h2>

      <form>
        <input type="text" placeholder="Enter your name" /><br /><br />

        <input type="text" placeholder="Phone number" /><br /><br />

        <input type="date" /><br /><br />

        <button>Submit</button>
      </form>
    </div>
  );
}

export default Appointment;
