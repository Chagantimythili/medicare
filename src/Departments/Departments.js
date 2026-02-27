

// function Departments() {
//   const departments = [
//     "Cardiology",
//     "Neurology",
//     "Orthopedics",
//     "Dermatology",
//     "ENT (Ear, Nose, Throat)",
//     "Pediatrics",
//     "General Medicine",
//     "Gynecology",
//     "Dentistry",
//     "Radiology"
//   ];

//   return (
//     <div className="departments-container">
//       <h2>Our Departments</h2>
//       <ul className="departments-list">
//         {departments.map((dept, index) => (
//           <li key={index} className="department-item">{dept}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default Departments;


function Departments() {
  return (
    <section className="departments-section">
      <h2>Departments</h2>

      <div className="departments-container">
        
        <div className="department-card">
          <h3>General Medicine</h3>
          <p>General health checkups</p>
        </div>

        <div className="department-card">
          <h3>Pediatrics</h3>
          <p>Child care & treatment</p>
        </div>

        <div className="department-card">
          <h3>Cardiology</h3>
          <p>Heart related issues</p>
        </div>

        <div className="department-card">
          <h3>Orthopedics</h3>
          <p>Bones & joints treatment</p>
        </div>

      </div>
    </section>
  );
}

export default Departments;
