import React from "react";
import {BrowserRouter,Routes,Route} from 'react-router'
import Product from "./Components/Product";
import Home from "./Pages/Home";
import Bus from "./Pages/Bus";
import Booking from "./Pages/Booking";
import Signup from "./Pages/Signup";
import Login from "./Pages/Login";
import ForgotPassword from "./Pages/ForgotPassword";
import Verify from "./Pages/Verify";
import ResetPassword from "./Pages/ResetPassword";
import Success from "./Pages/Success";



function App()
{
return(
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Product/>}>
    <Route index element={<Home/>}/>
    </Route>
    <Route path="/bus" element={<Bus/>}/>
    <Route path="/book" element={<Booking/>}/> 
    <Route path="/signup" element={<Signup/>}/> 
    <Route path="/login" element={<Login/>}/> 
    <Route path="/forgot-password" element={<ForgotPassword/>}/> 
    <Route path="/verify" element={<Verify/>}/> 
    <Route path="/reset" element={<ResetPassword/>}/>  
    <Route path="/success" element={<Success/>}/>   
  </Routes>
  </BrowserRouter>
)
}
export default App