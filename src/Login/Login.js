// import './Login.css';
// import { useState } from 'react';   // FIXED

// function Login() {
//   const [name, setName] = useState("");  // FIXED

//   return (
//     <>
//       <input
//         type="text"
//         onChange={(e) => setName(e.target.value)}
//       />
//       <p>{name}</p>
//     </>
//   );
// }
// export default Login;





// function Login() {
//   function add() {
//     const a = document.getElementById("num1").value;
//     const b = document.getElementById("num2").value;
//     const sum = Number(a) + Number(b);
//     document.getElementById("result").innerText = sum;  
//     console.log(sum);
//   }

//   return (
//     <>
//       <div className="login-container">
//         <h1>Hello example for using JSX expressions</h1>

//         <input type="number" id="num1" />
//         <input type="number" id="num2" />

//         <button onClick={add}>Add</button>
//         <h2 id="result"></h2>
//       </div>
//     </>
//   );
// }

// export default Login;


import "./Login.css";
import { useState } from "react";

function Login() {
  const [name, setName] = useState("");

  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Enter Username"
          onChange={(e) => setName(e.target.value)}
          className="input"
        /><br/>

        <input
          type="password"
          placeholder="Enter Password"
          className="input"
        /><br/>

        <button className="login-btn">Login</button>

        <p className="preview-text">
          You typed: <span>{name}</span>
        </p>
      </div>
    </div>
  );
}

export default Login;
   

// src/Login/Login.js

// function Login(){
// return(
//   <>
//   <label>username:</label>
//   <input type="text" placeholder="username"/>

//   </>
// )
// }
