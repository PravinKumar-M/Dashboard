import React from 'react'
import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import Usestore from './Usestore'
function Login()  {
const [name,setname]=useState("");
const [pass,setpass]=useState("");
 const loginuser=Usestore((state)=>state.loginuser);
 const navigate=useNavigate();
const dologin=()=>{
if(name.trim() !== ""){
    loginuser(name);
    navigate("/dashboard")
}
else{
    alert("please enter your name");
}
}

  return (
    <div>
<center><div className="login">
      <input type="text"
      value={name}
      onChange={(e)=>setname(e.target.value)}
      placeholder='Username' />
    </div>


    <div>
      <input type="password"
      value={pass}
      onChange={(e)=>setpass(e.target.value)}
      placeholder='password' />
    </div>

    <br />
    <button onClick={dologin}>Login</button>
    <div>
    <a href="">Forget Password</a></div></center>
    </div>
  )
}

export default Login
