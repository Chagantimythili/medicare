// import React from "react";
// import "./App.css";

// import Landing from "./Landing/Landing";
// import Navbar from "./Navbar/Navbar";
// import Home from "./Home/Home";
// import Login from"./Login/Login";
// function App() {
//   return (
//     <div className="App">
//       <Navbar />
//       <Landing  />
    
//       <Home />
//       <About/>
//       <Contact/>
//       <Login/>
//       <Register/>
//     </div>
//   );
// }

// export default App;


import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./Landing/Landing";
import Navbar from "./Navbar/Navbar";
import Home from "./Home/Home";
import Departments from "./Departments/Departments";
import Appointment from "./Appointment/Appointment";
import About from "./About/About";
import Contact from "./Contact/Contact";
import Login from "./Login/Login";
import Register from "./Register/Register";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Landing />
        <Navbar />

        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/Login" element={<Login/>}/>
          <Route path="/Register" element={<Register/>}/>
        </Routes>
        <footer>
          <p>© Medicare Clinic. All rights reserved</p>
        </footer>
      </div>
    </BrowserRouter>
  
  );
}

export default App;

