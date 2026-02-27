import About from"../About/About";
import Home from"../Home/Home";
import Departments from "../Departments/Departments";
import Appointment from"../Appointment/Appointment";
import Login from"../Login/Login";
import Register from"../Register/Register";

import{BrowserRouter,Routes,Route} from"react-router-dom"
function Links(){
    return(
    <>
    
    <BrowserRouter>
    <Routes>
    
    <Route path="/"element={<Login/>}/>
    <Route path="/Home"element={<Home/>}/>
    <Route path="/About"element={<About/>}/>
    <Route path="/Login"element={<Login/>}/>
    <Route path="/Register"element={<Register/>}/>
    <Route path="/Departments"element={<Departments/>}/>
    <Route path="/Appointment"element={<Appointment/>}/>



    </Routes>
    
    </BrowserRouter>
    
    </>
)
}
export default Links;



