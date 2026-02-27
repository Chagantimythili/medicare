
// import './Navbar.css';
// import { Link } from "react-router-dom";


// function Navbar() {
//   return (
//     <nav>
//       <ul>
//         <li><Link to="/Home">Home</Link></li>
//         <li><Link to="/About">About</Link></li>
//         <li><Link to="/Contact">Contact</Link></li>
//         <li><Link to="/Login">Login</Link></li>
//         <li><Link to="/Register">Register</Link></li>
//       </ul>
//     </nav>
//   );
// }

// export default Navbar;

import { Link } from "react-router-dom";
import "./Navbar.css";
import Home from "../Home/Home";

function Navbar() {
  return (
    <nav>
      <ul>
      <Link to="/Home">Home</Link>
      <Link to="/About">About</Link>
      <Link to="/Contact">Contact</Link>
      {/* <Link to="/Login">Login</Link>
      <Link to="/Register">Register</Link> */}
      <Link to="/Departments">Departments</Link>
      <Link to="/Appointment">Appointment</Link>
    </ul>
    </nav>
  );
}


export default Navbar;
